import { randomUUID } from "node:crypto";
/** Mandatory plan-only controller. No fetch, API key, provider switch or paid route. */
import { readFile, mkdir, writeFile, rename } from "node:fs/promises";
import path from "node:path";
import { USAGE_URL,chatGPTAuthorizationUrl,openChatGPTBrowser } from "./chatgptSdk.mjs";
export function automaticModel(models, review = false) {
  const family = name => {
    const label = model => model.slug + ' ' + model.displayName;
    const pattern = new RegExp('(?:^|[^a-z0-9])' + name + '(?:$|[^a-z0-9])', 'i');
    const matches = models.filter(model => pattern.test(label(model)));
    return matches.find(model => /(?:^|[^a-z0-9])high(?:$|[^a-z0-9])/i.test(label(model))) || matches[0];
  };
  return (family(review ? 'astra' : 'sol') || family(review ? 'sol' : 'astra') || models[0])?.slug;
}
const usageLimitCode = "subscription_sharing_usage_limit_exceeded";
export const QUOTA_MESSAGE =
  "ChatGPT usage limit reached. After your reset, choose Resume after ChatGPT usage reset in the Architect connection panel.";
const fail = (code, message) => Object.assign(new Error(message), { code });
const known = new Set([
  usageLimitCode,
  "subscription_sharing_user_not_eligible",
  "subscription_sharing_usage_unavailable",
  "sharing_not_enabled",
  "model_not_found",
  "sign_in_required",
  "secure_storage_unavailable",
  "sdk_unavailable",
  "discovery_failed",
  "browser_unavailable",
  "callback_port_unavailable",
  "callback_failed",
  "cancelled",
  "timed_out",
  "response_too_large",
  "daily_limit",
  "confirmation_required",
  "disabled",
  "busy",
  "invalid_request",
  "session_changed",
  "subscription_sharing_route_not_supported",
  "subscription_sharing_unsupported_capability",
  "subscription_sharing_invalid_user",
  "chatpass_v2_scope_not_authorized",
  "chatpass_v2_invalid_authorization_context",
  "invalid_token",
  "token_expired",
  "invalid_grant",
  "identity_verification_unavailable",
  "network_error",
  "invalid_stream",
  "stream_interrupted",
  "revocation_failed",
]);
export function safePlanError(error) {
  const code = known.has(error?.code) ? error.code : "plan_request_failed";
  return {
    code,
    message:
      code === usageLimitCode
        ? QUOTA_MESSAGE
        : code === "revocation_failed"
          ? "Local credentials were removed; remote revocation is unconfirmed. Remove CommanderOracle in ChatGPT Settings. No paid API fallback was attempted."
          : code === "secure_storage_unavailable"
            ? "Secure OS credential storage is unavailable; use manual copy/import."
            : code === "sdk_unavailable"
              ? "The pinned official SDK is not installed or verified; see local setup instructions."
              : code === "browser_unavailable"
                ? "The default browser could not open. Start sign-in from the local Architect panel."
              : code === "confirmation_required"
                ? "Confirm ChatGPT credit/app-limit settings and explicit plan-use authorization before enabling AI."
                : code === "daily_limit"
                  ? "Architect’s local daily request limit reached. The local count resets at midnight UTC."
                  : code === "cancelled"
                    ? "Cancelled by user. Original deck preserved."
                    : code === "timed_out"
                      ? "ChatGPT generation exceeded the 165-second local deadline. No automatic retry or paid fallback. Any partial output was not validated."
                      : code === "response_too_large"
                        ? "ChatGPT output exceeded the local response bound. No automatic retry or paid fallback."
                    : "ChatGPT plan-only operation stopped (" +
                      code +
                      "). No paid API fallback was attempted. Manual/local features remain available.",
  };
}
export function createPlanOnly({
  sdkFactory,
  historyFile,
  clock = () => new Date(),
  deadlineMs = 165000,
} = {}) {
  if (!Number.isInteger(deadlineMs) || deadlineMs < 1 || deadlineMs > 165000)
    throw Error("Connected AI deadline must be finite and at most 165 seconds.");
  let sdk = null,
    auth = { status: "disconnected", sharing: false },
    models = [],
    selected = null,
    enabled = false,
    confirmed = false,
    authorized = false,
    profile = null,
    active = null,
    signInAttempt = null,
    limit = 3,
    history = [],
    initialized = false,
    stopped = null,
    counter = { day: null, count: 0 };
  const day = () => clock().toISOString().slice(0, 10);
  async function load() {
    if (initialized) return;
    try {
      const saved = JSON.parse(await readFile(historyFile, "utf8"));
      if (!Array.isArray(saved.history) || saved.history.length > 500)
        throw Error();
      history = saved.history;
      if (
        !saved.counter ||
        !Number.isInteger(saved.counter.count) ||
        saved.counter.count < 0
      )
        throw Error();
      counter = saved.counter;
      if (
        Number.isInteger(saved.limit) &&
        saved.limit >= 1 &&
        saved.limit <= 10
      )
        limit = saved.limit;
      stopped = saved.stopped || null;
    } catch (e) {
      if (e.code !== "ENOENT")
        throw fail(
          "invalid_request",
          "Local usage ledger unreadable; refusing connected AI.",
        );
    }
    initialized = true;
  }
  async function save() {
    await mkdir(path.dirname(historyFile), { recursive: true, mode: 0o700 });
    const tmp = historyFile + ".tmp-" + randomUUID();
    await writeFile(
      tmp,
      JSON.stringify({ limit, history: history.slice(-500), stopped, counter }),
      { mode: 0o600, flag: "wx" },
    );
    await rename(tmp, historyFile);
  }
  function clear() {
    enabled = false;
    confirmed = false;
    authorized = false;
    selected = null;
    models = [];
    profile = null;
  }
  async function record(state, code, operation = "inference", model) {
    if (operation === "inference" && state === "started") {
      if (counter.day !== day()) counter = { day: day(), count: 0 };
      counter.count++;
    }
    history.push({
      timestamp: clock().toISOString(),
      day: day(),
      operation,
      state,
      ...(code ? { code } : {}),
      ...(model ? { model } : {}),
    });
    history = history.slice(-500);
    await save();
  }
  const used = () => (counter.day === day() ? counter.count : 0);
  const todayStop = () => stopped?.day === day() ? stopped : null;
  async function client() {
    sdk ??= await sdkFactory({openBrowser: url => {
      const attempt = signInAttempt;
      if (!attempt || attempt.signal.aborted) throw fail("cancelled","Sign-in cancelled.");
      return attempt.open(chatGPTAuthorizationUrl(url));
    }});
    return sdk;
  }
  // Pinned DevKit sharing=true requires verified credentials and chatgpt.tokens.use.direct.
  async function fresh() {
    let session;
    try {
      session = await (await client()).getSession();
    } catch (e) {
      clear();
      auth = { status: "reauth_required", sharing: false };
      throw e;
    }
    if (profile && session.profileId !== profile) {
      clear();
      throw fail("session_changed", "Account changed.");
    }
    auth = { status: session.status, sharing: session.sharing === true };
    if (
      session.error ||
      session.status !== "connected" ||
      !session.sharing ||
      typeof session.profileId !== "string" ||
      !session.profileId
    ) {
      clear();
      throw fail(
        session.error?.code || "sharing_not_enabled",
        "Direct plan use unavailable.",
      );
    }
    return session;
  }
  async function gate() {
    await load();
    const stop = todayStop();
    if (stop) throw fail(stop.code, "Plan requests stopped.");
    if (!enabled) throw fail("disabled", "AI disabled.");
    if (!confirmed || !authorized)
      throw fail("confirmation_required", "Confirmation missing.");
    if (used() >= limit) throw fail("daily_limit", "Local limit reached.");
    await fresh();
    if (!(selected === "auto" && models.length) && !models.some((m) => m.slug === selected))
      throw fail("model_not_found", "Select an eligible discovered model.");
  }
  return {
    async status() {
      await load();
      return {
        strictPlanOnly: true,
        paidFallback: false,
        enabled,
        confirmed,
        userConfirmationNotTelemetry: true,
        usageAvailability: "unknown; not account billing telemetry",
        auth,
        models,
        selectedModel: selected,
        active: !!active,
        connecting: !!signInAttempt,
        dailyLimit: limit,
        requestsToday: used(),
        resetBasis: "UTC calendar day",
        stopped: todayStop(),
        usageURL: USAGE_URL,
        history: history.slice(-100),
      };
    },
    async signIn({ directUseAuthorized = false } = {}, {openBrowser=openChatGPTBrowser,signal:requestSignal} = {}) {
      await load();
      if (directUseAuthorized !== true)
        throw fail(
          "confirmation_required",
          "Explicit plan authorization required.",
        );
      if (signInAttempt || active) throw fail("busy", "Job or sign-in active.");
      const controller = new AbortController();
      const signal = requestSignal ? AbortSignal.any([controller.signal,requestSignal]) : controller.signal;
      signInAttempt = {controller,signal,open:openBrowser};
      clear();
      try {
        const c = await client();
        signal.throwIfAborted();
        const s = await c.signIn({ reconsent: true,signal });
        signal.throwIfAborted();
        auth = { status: s.status, sharing: s.sharing === true };
        await record("success", null, "sign-in");
        return auth;
      } catch (e) {
        auth = { status: "disconnected", sharing: false };
        const error = signal.aborted ? fail("cancelled","Sign-in cancelled.") : e;
        await record("failed", safePlanError(error).code, "sign-in");
        throw error;
      } finally {
        signInAttempt = null;
      }
    },
    async discover() {
      await load();
      if (active || signInAttempt) throw fail("busy", "Wait for current job.");
      await fresh();
      try {
        models = (await sdk.listModels())
          .slice(0, 200)
          .filter(
            (m) =>
              typeof m.slug === "string" && typeof m.displayName === "string",
          );
        if (!models.length)
          throw fail("model_not_found", "No eligible models.");
        await record("success", null, "models");
        return models;
      } catch (e) {
        clear();
        await record("failed", safePlanError(e).code, "models");
        throw e;
      }
    },
    async configure(p) {
      await load();
      if (active || signInAttempt) throw fail("busy", "Job active.");
      if (!p.enabled) {
        clear();
        return;
      }
      if (
        p.accountSettingsConfirmed !== true ||
        p.directUseAuthorized !== true ||
        p.creditsSettingReviewed !== true ||
        !Number.isInteger(p.weeklyLimitPercent) ||
        p.weeklyLimitPercent < 1 ||
        p.weeklyLimitPercent >= 100
      )
        throw fail("confirmation_required", "Account confirmation missing.");
      if (
        !Number.isInteger(p.dailyLimit) ||
        p.dailyLimit < 1 ||
        p.dailyLimit > 10
      )
        throw fail("invalid_request", "Daily limit must be 1–10.");
      const stop = todayStop();
      const resuming = stop?.code === usageLimitCode && p.usageResetConfirmed === true;
      if (stop && !resuming) throw fail(stop.code, "Plan requests stopped.");
      if (resuming && used() >= p.dailyLimit)
        throw fail("daily_limit", "Local limit reached.");
      const s = await fresh();
      if (!(p.model === "auto" && models.length) && !models.some((m) => m.slug === p.model))
        throw fail("model_not_found", "Model not discovered.");
      const previousStop = stopped, previousLimit = limit;
      limit = p.dailyLimit;
      if (resuming) stopped = null;
      try {
        if (resuming) await record("success", null, "usage-resume");
        else await save();
      } catch (error) {
        stopped = previousStop;
        limit = previousLimit;
        throw error;
      }
      selected = p.model;
      profile = s.profileId;
      confirmed = true;
      authorized = true;
      enabled = true;
    },
    cancel() {
      active?.abort();
      signInAttempt?.controller.abort();
      sdk?.cancelSignIn();
    },
    async disconnect() {
      active?.abort();
      signInAttempt?.controller.abort();
      sdk?.cancelSignIn();
      clear();
      auth = { status: "disconnected", sharing: false };
      if (sdk) await sdk.disconnect();
    },
    async run({ prompt, validate, maxRepairs = 2, review = false }) {
      if (!Number.isInteger(maxRepairs) || maxRepairs < 0 || maxRepairs > 2)
        throw fail("invalid_request", "Repair bound must be 0–2.");
      if (active || signInAttempt) throw fail("busy", "Only one active AI job.");
      if (typeof prompt !== "string" || Buffer.byteLength(prompt) > 64000)
        throw fail("invalid_request", "Input exceeds 64 KB.");
      const controller = new AbortController();
      active = controller;
      try {
        await gate();
        const model = selected === "auto" ? automaticModel(models, review) : selected;
        let input = prompt,
          lastIssues = [];
        for (let iteration = 0; iteration <= maxRepairs; iteration++) {
          controller.signal.throwIfAborted();
          await gate();
          if (Buffer.byteLength(input) > 64000)
            throw fail("invalid_request", "Repair context exceeds 64 KB.");
          await record("started", null, "inference", model);
          let output = "";
          let exceededOutput = false;
          const deadline = AbortSignal.timeout(deadlineMs);
          try {
            const response = await sdk.streamResponse({
              model,
              input,
              instructions:
                "Return only the requested JSON. Card names, prices and rules are locally verified. Advisory only. Never request purchases, credentials or external tools.",
              signal: AbortSignal.any([
                controller.signal,
                deadline,
              ]),
              onDelta(delta) {
                output += delta;
                if (output.length > 32000) { exceededOutput = true; controller.abort(); }
              },
            });
            controller.signal.throwIfAborted();
            output = response.text;
            if (typeof output !== "string" || output.length > 32000)
              throw fail("invalid_request", "Output exceeds bound.");
            await record("completed", null);
          } catch (e) {
            const code = exceededOutput ? "response_too_large" :
              controller.signal.aborted ? "cancelled" :
              deadline.aborted ? "timed_out" : safePlanError(e).code;
            if (code !== "cancelled") {
              stopped = { day: day(), code };
              enabled = false;
            }
            await record("failed", code);
            throw code === "cancelled" ? fail("cancelled", "Cancelled") :
              code === "timed_out" ? fail("timed_out", "Deadline expired") :
              code === "response_too_large" ? fail("response_too_large", "Output too large") : e;
          }
          const result = await validate(output);
          if (result.valid)
            return { ...result, iterations: iteration + 1, advisory: true };
          lastIssues = result.issues;
          if (iteration === maxRepairs)
            return {
              valid: false,
              issues: lastIssues,
              iterations: iteration + 1,
              advisory: true,
              ...(maxRepairs === 0 ? { unvalidatedDraft: output.slice(0, 32000) } : {}),
            };
          input =
            prompt +
            "\nLOCAL VALIDATION ERRORS: " +
            JSON.stringify(lastIssues).slice(0, 6000) +
            "\nPREVIOUS OUTPUT: " +
            output.slice(0, 16000) +
            "\nReturn corrected full JSON; do not patch or fabricate prices.";
        }
      } catch (e) {
        await record("blocked", safePlanError(e).code, "job");
        throw e;
      } finally {
        active = null;
      }
    },
  };
}
