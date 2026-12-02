// Printed clauses are evidence of potential interactions. State-dependent outputs
// stay conditional until the required board, timing and costs are supplied.
import {isLandSlot,landFaces,priceOf} from './cards.mjs';
import {normalizedName} from './combos.mjs';
import {manaRole} from './deckQuality.mjs';
import {oracleText,roleEvidence} from './roleEvidence.mjs';

const events = [
 ['land entry', /whenever (?:this land or another land|a land) (?:you control enters|enters the battlefield under your control)/i, /put (?:it|them|that (?:land|card)|a land card from your hand|one) onto the battlefield|play an additional land/i],
 ['token creation', /whenever you create or sacrifice a token|whenever (?:one or more tokens|you create)/i, /create (?:a|an|two|three|X|that many) [^.\n]*token/i],
 ['creature entry', /whenever (?:another|a|a nontoken) creature you control enters/i, /create [^.\n]*creature token/i],
 ['equipment', /whenever you cast an Aura, Equipment, or Vehicle spell|whenever you cast an equipment|whenever an equipment|equipped creatures you control/i, /\bEquip \{/],
 ['spell cast', /whenever you cast an instant or sorcery/i, null],
 ['creature death', /whenever (?:a creature|this creature or another creature) (?:you control )?dies/i, /sacrifice (?:another |a )?creature:/i],
];
export function engineLinks(commander,card){
 const anchor=oracleText(commander),text=oracleText(card);
 const links=[];
 for(const [event,consumer,producer] of events){
  const supplies=(c,t)=>event==='spell cast'?/\b(?:Instant|Sorcery)\b/.test(c.type_line):producer?.test(t);
  if(consumer.test(anchor)&&supplies(card,text)) links.push({event,producer:card.name,consumer:commander.name});
  if(supplies(commander,anchor)&&consumer.test(text)) links.push({event,producer:commander.name,consumer:card.name});
 }
 return links;
}

const basics=['Plains','Island','Swamp','Mountain','Forest'];
export function landSearch(card){
 const t=oracleText(card);
 if(/search your library for a land card with a basic land type/i.test(t))return 'land card with a basic land type';
 const clause=t.match(/search your library for (?:up to (?:two|three) |an? |two )?(basic land|Forest|Plains|Island|Swamp|Mountain|land) cards?\b/i);
 if(!clause)return null;
 return clause[1].toLowerCase();
}
export function searchTarget(land,filter,libraryIsBasic=false){
 if(!isLandSlot(land)||land.layout==='modal_dfc'&&!/\bLand\b/.test(land.card_faces?.[0]?.type_line||''))return false;
 const type=landFaces(land)[0]?.type_line||'';
 const subtypes=(type.split('—')[1]||'').trim().toLowerCase().split(/\s+/);
 if(filter==='land')return true;
 if(filter==='basic land')return /\bBasic\b/.test(type)||libraryIsBasic;
 if(filter==='land card with a basic land type')return basics.some(t=>subtypes.includes(t.toLowerCase()));
 return subtypes.includes(filter);
}

export function functionalInventory(commander,cards){
 const all=[commander,...cards],lands=cards.filter(isLandSlot);
 const libraryModifier=all.filter(c=>/lands you control and land cards in your library are basic/i.test(oracleText(c))).map(c=>c.name);
 const searches=all.filter(c=>landSearch(c)).map(c=>{
  const filter=landSearch(c),targets=lands.filter(l=>searchTarget(l,filter));
  return {card:c.name,filter,targets:targets.map(l=>l.name),withModifier:libraryModifier.length?lands.filter(l=>searchTarget(l,filter,true)).length:null,
   printed:oracleText(c),competition:[]};
 });
 for(const s of searches)s.competition=searches.filter(t=>s!==t&&s.targets.some(n=>t.targets.includes(n))).map(t=>t.card);
 const links=cards.flatMap(c=>engineLinks(commander,c));
 const inventory=[...new Set(cards)].map(c=>{
  const relationships=links.filter(l=>l.producer===c.name||l.consumer===c.name);
  const role=roleEvidence(c),mana=manaRole(c);
  const utility=role.draw!=='none'||role.removal!=='none'||role.shield!=='none'||mana.effective;
  return {name:c.name,manaValue:c.cmc,eur:priceOf(c),role:relationships.length?'direct printed connection':
   searches.some(s=>s.card===c.name)||mana.effective?'resource support':utility||isLandSlot(c)?'independent utility':'association unknown',
   relationships,otherCardsWithSameEvent:[...new Set(links.filter(l=>relationships.some(r=>r.event===l.event)).flatMap(l=>[l.producer,l.consumer]))].filter(n=>n!==commander.name&&n!==c.name),
   mana:mana.kind,access:role.draw,interaction:role.removal,protection:role.shield};
 });
 return {commander:commander.name,oracle:oracleText(commander),resources:resourceEvidence(commander,cards),links,inventory,searches,libraryModifier,
  combatRestrictions:all.filter(c=>/creatures you control can't attack/i.test(oracleText(c))).map(c=>({name:c.name,whileOnBattlefield:oracleText(c)})),
  scope:'Physical target counts before drawing or searching. Shared pools deplete. Trigger frequency, unrecognized interactions and execution remain unknown.'};
}

export function checkListRequirements(p,commander,cards){
 if(!Array.isArray(p.locked??[])||!Array.isArray(p.excludedCards??[]))return ['Card constraints must be lists of exact names.'];
 const problems=[],lands=cards.filter(isLandSlot),names=new Set([commander,...cards].map(c=>normalizedName(c.name)));
 for(const n of p.locked||[])if(!names.has(normalizedName(n)))problems.push('Required card missing: '+n);
 for(const n of p.excludedCards||[])if(names.has(normalizedName(n)))problems.push('Excluded card present: '+n);
 if(p.landCount!=null&&(!Number.isInteger(p.landCount)||lands.length!==p.landCount))problems.push('Required land slots: '+p.landCount+'; resolved '+lands.length+'.');
 if(p.uniqueLands&&new Set(lands.map(c=>c.name)).size!==lands.length)problems.push('Every land slot must have a different name, including basics.');
 return problems;
}

export function planCandidates(commander,cards){
 return cards.map(card=>({card,links:engineLinks(commander,card)})).filter(r=>r.links.length)
  .sort((a,b)=>b.links.length-a.links.length||a.card.cmc-b.card.cmc||(priceOf(a.card)??Infinity)-(priceOf(b.card)??Infinity)||a.card.name.localeCompare(b.card.name)).slice(0,24)
  .map(({card,links})=>({name:card.name,eur:priceOf(card),links,oracle:oracleText(card).slice(0,450)}));
}

export function resourceEvidence(commander,cards){
 const all=[commander,...cards];
 const crimeSources=cards.filter(c=>/target (?:opponent|[^.\n]{1,50} an opponent controls|(?:land |instant or sorcery |creature )?card (?:in|from) (?:an opponent.s|a) graveyard|(?:creature|permanent|land|artifact|enchantment)(?=[., \n]|$)(?! you control))/i.test(oracleText(c))).map(c=>c.name);
 const evidence=[];
 for(const card of all){
  const t=oracleText(card),add=(kind,requires,support=[])=>evidence.push({card:card.name,kind,requires,support,oracle:t});
  if(/play an additional land/i.test(t))add('extra land play','A remaining legal land play and an accessible land in hand or a permitted zone.');
  if(/exile target land card from a graveyard\. Add one mana/i.test(t))add('conditional acceleration','An untapped source past summoning sickness and a target land card still in a graveyard on resolution.');
  if(/search your library[^.\n]*land[^.\n]*into your hand/i.test(t)&&!/onto the battlefield/i.test(t))add('land to hand','Requires a later legal land play.');
  if(/whenever you commit a crime/i.test(t))add('crime payoff','A qualifying targeting event. Printed once-per-turn limits apply; observed candidates may be one-shot.',crimeSources);
  if(/greatest power among non-Human creatures/i.test(t))add('power-based draw','A non-Human creature on resolution. Eligible tokens count.');
  if(/when you cast this spell, search your library for a land card/i.test(t))add('land search on cast','The search triggers on casting. Any kicked exile trigger needs its separate payment and legal target.');
  if(/draw a card and repeat this process/i.test(t))add('bounded repeated land placement','Each iteration needs another land from hand. Dredge replaces a draw only with a legal graveyard card and enough library cards.');
  if(/land cards in your graveyard have dredge/i.test(t))add('optional draw replacement','Return the chosen graveyard land to hand instead of drawing, paying the printed mill requirement.');
  if(/creatures you control can't attack/i.test(t))add('combat restriction','While present, your creatures cannot attack. Damage prevention does not prevent life loss. Read entry and upkeep costs separately.');
 }
 return evidence;
}
