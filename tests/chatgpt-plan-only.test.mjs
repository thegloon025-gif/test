import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import {
  createPlanOnly,
  QUOTA_MESSAGE,
  safePlanError,
} from "../src/planOnly.mjs";
import { windowsCredentialEncryption } from "../src/chatgptSdk.mjs";
const config = {
  enabled: true,
  directUseAuthorized: true,
  accountSettingsConfirmed: true,
  creditsSettingReviewed: true,
  weeklyLimitPercent: 25,
  dailyLimit: 3,
  model: "eligible-model",
};
async function fixture(overrides = {}) {
  const dir = await mkdtemp(path.join(os.tmpdir(), "plan-only-")),
    calls = [],
    state = { status: "connected", sharing: true, profileId: "synthetic" },
    sdk = {
      async signIn() {
        return state;
      },
      async getSession() {
        return state;
      },
      async listModels() {
        return [{ slug: "eligible-model", displayName: "Eligible" }];
      },
      async disconnect() {
        state.status = "disconnected";
      },
      cancelSignIn() {},
      async streamResponse(p) {
        calls.push(p);
        p.onDelta('{"ok":true}');
        return { text: '{"ok":true}' };
      },
      ...overrides,
    };
  const file = path.join(dir, "usage.json"),
    factory = async () => sdk,
    c = createPlanOnly({ sdkFactory: factory, historyFile: file });
  return { c, calls, state, file, factory };
}
async function enable(f) {
  await f.c.signIn({ directUseAuthorized: true });
  await f.c.discover();
  await f.c.configure(config);
}
test("disabled by default, confirmation and below-100 limit required", async () => {
  const f = await fixture();
  await assert.rejects(
    f.c.run({ prompt: "x", validate: () => ({ valid: true }) }),
  );
  assert.equal(f.calls.length, 0);
  await assert.rejects(f.c.signIn({ directUseAuthorized: false }));
  await f.c.signIn({ directUseAuthorized: true });
  await f.c.discover();
  for (const changes of [
    { accountSettingsConfirmed: false },
    { directUseAuthorized: false },
    { creditsSettingReviewed: false },
    { weeklyLimitPercent: 100 },
  ])
    await assert.rejects(f.c.configure({ ...config, ...changes }));
  assert.equal(f.calls.length, 0);
});
test("authorized mocked plan, discovered model, no environment API key forwarded", async () => {
  const before = process.env.OPENAI_API_KEY;
  process.env.OPENAI_API_KEY = "DO_NOT_USE_SYNTHETIC_KEY";
  try {
    const f = await fixture();
    await enable(f);
    const x = await f.c.run({
      prompt: "bounded verified cards",
      validate: () => ({ valid: true }),
    });
    assert.equal(x.valid, true);
    assert.equal(f.calls.length, 1);
    assert.equal(f.calls[0].model, "eligible-model");
    assert.ok(!JSON.stringify(f.calls).includes("DO_NOT_USE_SYNTHETIC_KEY"));
    assert.equal(f.calls[0].apiKey, undefined);
    const status = await f.c.status();
    assert.equal(status.strictPlanOnly, true);
    assert.equal(status.paidFallback, false);
    assert.match(
      safePlanError({ code: "revocation_failed" }).message,
      /unconfirmed/,
    );
    assert.equal(status.requestsToday, 1);
  } finally {
    if (before === undefined) delete process.env.OPENAI_API_KEY;
    else process.env.OPENAI_API_KEY = before;
  }
});
for (const code of [
  "subscription_sharing_usage_limit_exceeded",
  "subscription_sharing_user_not_eligible",
  "subscription_sharing_usage_unavailable",
  "model_not_found",
  "sign_in_required",
  "network_error",
  "chatpass_v2_scope_not_authorized",
])
  test("stop without fallback/retry: " + code, async () => {
    const f = await fixture({
      async streamResponse(p) {
        f.calls.push(p);
        throw Object.assign(new Error("secret should not escape"), { code });
      },
    });
    await enable(f);
    await assert.rejects(
      f.c.run({ prompt: "x", validate: () => ({ valid: true }) }),
    );
    await assert.rejects(
      f.c.run({ prompt: "x", validate: () => ({ valid: true }) }),
    );
    assert.equal(f.calls.length, 1);
    assert.equal((await f.c.status()).enabled, false);
    assert.ok(!(await readFile(f.file, "utf8")).includes("secret"));
    if (code === "subscription_sharing_usage_limit_exceeded")
      assert.equal(safePlanError({ code }).message, QUOTA_MESSAGE);
    else
      await assert.rejects(f.c.configure({...config,usageResetConfirmed:true}),{code});
  });
test("an explicit provider usage resume clears the saved quota stop and keeps the daily count",async()=>{
 const quotaCode="subscription_sharing_usage_limit_exceeded";
 let providerLimited=true;
 const f=await fixture({
  async streamResponse(p){
   f.calls.push(p);
   if(providerLimited)throw Object.assign(Error("quota"),{code:quotaCode});
   return {text:'{"ok":true}'};
  },
 });
 const job={prompt:"x",maxRepairs:0,validate:()=>({valid:true})};
 await enable(f);
 await assert.rejects(f.c.run(job),{code:quotaCode});
 const restarted=createPlanOnly({sdkFactory:f.factory,historyFile:f.file});
 await restarted.discover();
 assert.equal((await restarted.status()).stopped.code,quotaCode);
 await assert.rejects(restarted.configure(config),{code:quotaCode});
 await assert.rejects(restarted.configure({...config,usageResetConfirmed:true,creditsSettingReviewed:false}),
  {code:"confirmation_required"});
 await assert.rejects(restarted.configure({...config,usageResetConfirmed:true,dailyLimit:1}),{code:"daily_limit"});
 assert.equal((await restarted.status()).stopped.code,quotaCode);
 assert.equal(f.calls.length,1);

 providerLimited=false;
 await restarted.configure({...config,usageResetConfirmed:true});
 const resumed=await restarted.status();
 assert.equal(resumed.enabled,true);
 assert.equal(resumed.stopped,null);
 assert.equal(resumed.requestsToday,1);
 assert.equal(f.calls.length,1);
 const saved=JSON.parse(await readFile(f.file,"utf8"));
 assert.equal(saved.stopped,null);
 assert.equal(saved.counter.count,1);
 assert.equal(saved.history.at(-1).operation,"usage-resume");
 assert.equal((await restarted.run(job)).valid,true);

 providerLimited=true;
 await assert.rejects(restarted.run(job),{code:quotaCode});
 assert.equal((await restarted.status()).stopped.code,quotaCode);
 assert.equal((await restarted.status()).requestsToday,3);
 await assert.rejects(restarted.configure({...config,usageResetConfirmed:true}),{code:"daily_limit"});
 assert.equal(f.calls.length,3);
});
test("missing direct scope and unsupported discovered model never infer", async () => {
  const f = await fixture();
  f.state.sharing = false;
  await f.c.signIn({ directUseAuthorized: true });
  await assert.rejects(f.c.discover());
  assert.equal(f.calls.length, 0);
  const g = await fixture();
  await g.c.discover();
  await assert.rejects(g.c.configure({ ...config, model: "unavailable" }));
  assert.equal(g.calls.length, 0);
});
test("daily counter persists across restart and stop/auth resets do not erase it", async () => {
  const f = await fixture();
  await enable(f);
  await f.c.configure({ ...config, dailyLimit: 1 });
  await f.c.run({ prompt: "x", validate: () => ({ valid: true }) });
  await assert.rejects(
    f.c.run({ prompt: "x", validate: () => ({ valid: true }) }),
  );
  const other = createPlanOnly({ sdkFactory: f.factory, historyFile: f.file });
  await other.signIn({ directUseAuthorized: true });
  await other.discover();
  await other.configure({ ...config, dailyLimit: 1 });
  await assert.rejects(
    other.run({ prompt: "x", validate: () => ({ valid: true }) }),
  );
  assert.equal(f.calls.length, 1);
});
test("only two local-validation repairs, each counts toward daily maximum", async () => {
  const f = await fixture();
  await enable(f);
  const r = await f.c.run({
    prompt: "x",
    validate: () => ({ valid: false, issues: ["bad deck"] }),
  });
  assert.equal(r.iterations, 3);
  assert.equal(f.calls.length, 3);
  assert.equal((await f.c.status()).requestsToday, 3);
  await assert.rejects(
    f.c.run({ prompt: "x", validate: () => ({ valid: true }) }),
  );
});
test("one active request and stream cancellation; original input immutable", async () => {
  let notify;
  const started = new Promise((r) => (notify = r));
  const f = await fixture({
    async streamResponse(p) {
      f.calls.push(p);
      notify();
      return new Promise((resolve, reject) =>
        p.signal.addEventListener(
          "abort",
          () => reject(Object.assign(Error(), { code: "cancelled" })),
          { once: true },
        ),
      );
    },
  });
  await enable(f);
  const original = { deck: "unmodified" },
    snapshot = JSON.stringify(original),
    job = f.c.run({ prompt: snapshot, validate: () => ({ valid: true }) });
  await started;
  await assert.rejects(
    f.c.run({ prompt: "x", validate: () => ({ valid: true }) }),
  );
  f.c.cancel();
  await assert.rejects(job);
  assert.equal(f.calls.length, 1);
  assert.equal(JSON.stringify(original), snapshot);
});
test("expired/disconnected session and profile switches block before a call", async () => {
  for (const mutate of [
    (s) => (s.status = "reauth_required"),
    (s) => (s.status = "disconnected"),
    (s) => (s.profileId = "changed"),
  ]) {
    const f = await fixture();
    await enable(f);
    mutate(f.state);
    await assert.rejects(
      f.c.run({ prompt: "x", validate: () => ({ valid: true }) }),
    );
    assert.equal(f.calls.length, 0);
  }
});
test("OS encryption unavailable is explicit; no plaintext provider fallback", async () => {
  const p = windowsCredentialEncryption({ platform: "linux" });
  assert.equal(await p.isAvailable(), false);
  await assert.rejects(p.encrypt("secret"));
  let captured;
  const fake = windowsCredentialEncryption({
    platform: "win32",
    runner: async (bytes, decrypt) => {
      captured = { bytes: bytes.toString(), decrypt };
      return Buffer.from(bytes);
    },
  });
  await fake.encrypt("synthetic");
  assert.equal(captured.bytes, "synthetic");
  assert.equal(await fake.isAvailable(), true);
});
test("corrupted usage ledger fails closed, bounded requests do not infer", async () => {
  const f = await fixture();
  await writeFile(f.file, "bad json");
  await assert.rejects(f.c.status());
  assert.equal(f.calls.length, 0);
  const g = await fixture();
  await enable(g);
  await assert.rejects(
    g.c.run({ prompt: "x".repeat(64001), validate: () => ({ valid: true }) }),
  );
  assert.equal(g.calls.length, 0);
});

test("explicit one-request Builder bound never repairs invalid output or functional warnings", async () => {
  const f = await fixture();
  await f.c.discover();
  await f.c.configure(config);
  const r = await f.c.run({
    prompt: "Explicit Builder request",
    maxRepairs: 0,
    validate: () => ({ valid: false, issues: ["100 cards required"] }),
  });
  assert.equal(r.valid, false);
  assert.equal(r.iterations, 1);
  assert.equal(f.calls.length, 1);
  await assert.rejects(
    f.c.run({
      prompt: "invalid bound",
      maxRepairs: 3,
      validate: () => ({ valid: true }),
    }),
  );
  const ok = await f.c.run({
    prompt: "New explicit request",
    maxRepairs: 0,
    validate: () => ({
      valid: true,
      functionalReview: { warnings: [{ code: "unknown-access" }] },
    }),
  });
  assert.equal(ok.valid, true);
  assert.equal(f.calls.length, 2);
});


test("builder invalid output is retained as unvalidated local draft without another request", async () => {
  const f = await fixture({
    async streamResponse(p) {
      f.calls.push(p);
      return { text: '{"deck":"1 Commander *CMDR*\\n1 Wastes"}' };
    },
  });
  await enable(f);
  const r = await f.c.run({
    prompt:"builder", maxRepairs:0,
    validate: () => ({valid:false,issues:["Expected 100 cards, resolved 2."]})
  });
  assert.equal(r.valid,false);
  assert.equal(r.iterations,1);
  assert.match(r.unvalidatedDraft,/Wastes/);
  assert.equal(f.calls.length,1);
  assert.equal((await f.c.status()).requestsToday,1);
  assert.ok(!(await readFile(f.file,"utf8")).includes("Wastes"));
});
test("deadline is distinguishable from manual cancellation; stopped and no paid fallback", async () => {
  const f = await fixture({
    async streamResponse(p) {
      f.calls.push(p);
      return new Promise((resolve,reject) => {
        // A real transport keeps the event loop active while waiting for data.
        const waitingForData = setTimeout(() => reject(Error("Abort was not delivered.")), 1000);
        p.signal.addEventListener("abort", () => {
          clearTimeout(waitingForData);
          reject(Object.assign(new Error("abort"),{code:"cancelled"}));
        },{once:true});
      });
    }
  });
  const ctrl=createPlanOnly({sdkFactory:f.factory,historyFile:f.file,deadlineMs:15});
  await ctrl.signIn({directUseAuthorized:true});
  await ctrl.discover();
  await ctrl.configure(config);
  await assert.rejects(ctrl.run({prompt:"x",maxRepairs:0,validate:()=>({valid:true})}),e => e.code==="timed_out");
  assert.equal(f.calls.length,1);
  const status=await ctrl.status();
  assert.equal(status.stopped.code,"timed_out");
  assert.equal(status.enabled,false);
  assert.equal(status.requestsToday,1);
  assert.match(safePlanError({code:"timed_out"}).message,/165-second/);
  await assert.rejects(ctrl.run({prompt:"x",maxRepairs:0,validate:()=>({valid:true})}));
  assert.equal(f.calls.length,1);
});
test("output-bound abort is reported as response_too_large instead of manual cancellation", async () => {
  const f = await fixture({
    async streamResponse(p) {
      f.calls.push(p);
      p.onDelta("x".repeat(33000));
      throw Object.assign(Error("aborted"),{code:"cancelled"});
    }
  });
  await enable(f);
  await assert.rejects(f.c.run({prompt:"x",maxRepairs:0,validate:()=>({valid:true})}),e=>e.code==="response_too_large");
  assert.equal((await f.c.status()).stopped.code,"response_too_large");
  assert.equal(f.calls.length,1);
});

test("sign-in sends the official authorization URL only to the pending browser handoff", async () => {
  const f = await fixture();
  const endpoint = new URL("https://auth.openai.com/authorize");
  endpoint.search = new URLSearchParams({
    redirect_uri: "http://127.0.0.1:54321/auth/callback",
    response_type: "code",
    code_challenge_method: "S256",
    state: "test-state",
    login_hint: "private@example.test",
  });
  let open, publish, finish;
  const started = new Promise(resolve => {publish = resolve;});
  const wait = new Promise(resolve => {finish = resolve;});
  const ctrl = createPlanOnly({ historyFile: f.file, sdkFactory: async options => {
    open = options.openBrowser;
    return {
      async signIn() {
        await open(endpoint.href);
        return wait;
      },
      cancelSignIn() {},
    };
  }});
  const connecting = ctrl.signIn({directUseAuthorized:true}, {openBrowser: publish});
  const authorizedUrl = new URL(await started);
  assert.equal(authorizedUrl.origin, "https://auth.openai.com");
  assert.equal(authorizedUrl.searchParams.get("state"), "test-state");
  assert.equal(authorizedUrl.searchParams.has("login_hint"), false);
  const status = await ctrl.status();
  assert.equal(status.connecting, true);
  assert.equal(JSON.stringify(status).includes(authorizedUrl.href), false);
  await assert.rejects(ctrl.signIn({directUseAuthorized:true}, {openBrowser: () => assert.fail()}), {code:"busy"});
  finish({status:"connected",sharing:true,profileId:"private-profile-id"});
  assert.deepEqual(await connecting,{status:"connected",sharing:true});
  await assert.rejects(async () => open(endpoint.href), {code:"cancelled"});
});

test("sign-in rejects a non-OpenAI auth URL and requires explicit authorization", async () => {
  const f = await fixture();
  let initialized = 0;
  const ctrl = createPlanOnly({ historyFile: f.file, sdkFactory: async ({openBrowser}) => {
    initialized++;
    return {signIn: () => openBrowser("https://example.test/authorize"),cancelSignIn() {}};
  }});
  await assert.rejects(ctrl.signIn({directUseAuthorized:"true"}), {code:"confirmation_required"});
  assert.equal(initialized,0);
  await assert.rejects(ctrl.signIn({directUseAuthorized:true},{openBrowser: () => assert.fail()}), {code:"discovery_failed"});
  assert.equal((await ctrl.status()).auth.status,"disconnected");
});

test("cancelling during SDK setup prevents the browser from opening later", async () => {
  const f = await fixture();
  let begin, release, invoked = 0;
  const waiting = new Promise(resolve => {begin=resolve;});
  const ready = new Promise(resolve => {release=resolve;});
  const ctrl = createPlanOnly({ historyFile:f.file,sdkFactory:async()=>{
    begin();
    await ready;
    return {signIn(){invoked++;},cancelSignIn(){}};
  }});
  const pending=ctrl.signIn({directUseAuthorized:true});
  await waiting;
  ctrl.cancel();
  release();
  await assert.rejects(pending,{code:"cancelled"});
  assert.equal(invoked,0);
  assert.equal((await ctrl.status()).connecting,false);
});

test("automatic routing selects only discovered model slugs", async () => {
  const {automaticModel} = await import("../src/planOnly.mjs");
  const models = ["other", "gpt-sol", "gpt-astra"].map(slug => ({slug, displayName: slug}));
  assert.equal(automaticModel(models), "gpt-sol");
  assert.equal(automaticModel(models, true), "gpt-astra");
  assert.equal(automaticModel(models.slice(0,2), true), "gpt-sol");
  assert.equal(automaticModel(models.slice(0,1)), "other");
});

test("automatic draft and review send the discovered models and count each request", async () => {
  const models = ["sol", "sol-high", "astra"].map(slug => ({slug, displayName: slug}));
  const f = await fixture({listModels: async () => models});
  await f.c.signIn({directUseAuthorized:true});
  await f.c.discover();
  await f.c.configure({...config, model:"auto"});
  for (const review of [false,true])
    await f.c.run({prompt:"deck",review,validate:()=>({valid:true})});
  assert.deepEqual(f.calls.map(call=>call.model), ["sol-high","astra"]);
  assert.equal((await f.c.status()).requestsToday, 2);
});
