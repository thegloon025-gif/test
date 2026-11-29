import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {compact} from '../src/cards.mjs';
import {functionalInventory,checkListRequirements,planCandidates} from '../src/functionalPlan.mjs';
import {landEntryOutcome,tokenPayoffs} from '../src/landfallEvents.mjs';
import {purchaseLedger} from '../src/playerCollection.mjs';
import {simulateArchitectDeck} from '../src/architectSimulation.mjs';
import {validateArchitectResult} from '../src/aiArchitect.mjs';
import {parseUpgradeDeck} from '../src/deckUpgrader.mjs';

const fixture=name=>readFileSync(new URL('./fixtures/functional-plan/'+name,import.meta.url),'utf8');
const catalog=JSON.parse(fixture('catalog.json')).map(compact);
const card=name=>catalog.find(c=>c.name===name);
const text=fixture('before.txt'),{commander,cards}=parseUpgradeDeck(text,catalog);
const constraints={landCount:40,uniqueLands:true,locked:['Field of the Dead','Glacial Chasm']};
test('paper deck and explicit land constraints survive validation and reject conflicting imports',()=>{
 const p={...constraints,mode:'builder',commanderName:commander.name,bracket:4,budget:9900,preferences:'land recursion'};
 assert.equal(validateArchitectResult(p,text,catalog).valid,true);
 for(const [from,to,reason] of [['Snow-Covered Forest','Forest',/different name/],['Glacial Chasm','Island',/color|legal/i],['Glacial Chasm','Waterlogged Grove',/unresolved/i],['Glacial Chasm','Elvish Mystic',/Required card/]]){
  const r=validateArchitectResult(p,text.replace('1 '+from+'\n','1 '+to+'\n'),catalog);
  assert.equal(r.valid,false);assert.match(r.issues.join(' '),reason);
 }
 assert.deepEqual(checkListRequirements({},commander,[card('Forest'),card('Forest')]),[]);
});
test('commander text drives candidate selection; distinct library filters share finite pools',()=>{
 const inv=functionalInventory(commander,cards),find=n=>inv.searches.find(x=>x.card===n);
 assert.ok(find('Perilous Forays').targets.includes('Temple Garden'));
 assert.ok(!find('Perilous Forays').targets.includes('Field of the Dead'));
 assert.equal(find('Perilous Forays').targets.length,find('Perilous Forays').withModifier);
 assert.equal(find('Rampant Growth').withModifier,40);
 assert.deepEqual(find("Nature's Lore").targets,find('Three Visits').targets);
 assert.ok(find('Three Visits').competition.includes("Nature's Lore"));
 assert.ok(inv.combatRestrictions.some(r=>r.name==='Glacial Chasm'));
 assert.ok(inv.resources.some(r=>r.card==='Return of the Wildspeaker'&&r.requires.includes('tokens')));
 assert.ok(!planCandidates(commander,[card('Blade of the Bloodchief')]).length);
 assert.equal(planCandidates(card('Sram, Senior Edificer'),[card('Bonesplitter'),card('Corpse Knight')])[0].name,'Bonesplitter');
});
test('a specified land entry resolves additive doublers, distinct names and separate token events',()=>{
 const board=[commander,...['Field of the Dead','Ancient Greenwarden','Ancient Greenwarden','Springheart Nantuko'].map(card)];
 const state={board,distinctAtEntry:7,distinctAtResolution:7,attachedNantukos:1,paidCopies:1,availableGreen:1,availableOther:1};
 const x=landEntryOutcome(state);assert.deepEqual([x.zombies,x.insects,x.paidCopies],[6,2,1]);
 assert.equal(landEntryOutcome({...state,distinctAtEntry:6}).zombies,3);
 assert.equal(landEntryOutcome({...state,distinctAtResolution:6}).plants,3);
 assert.throws(()=>landEntryOutcome({...state,availableOther:0}));
 const payoffs=['Corpse Knight','Mirkwood Bats',"Nadier's Nightblade",'Bastion of Remembrance','Zulaport Cutthroat','Ancient Greenwarden'].map(card);
 const y=tokenPayoffs(payoffs,{created:1,creatureEntries:1,sacrificed:1,left:1,creatureDeaths:1});
 assert.equal(y.lifeLossEach,6);assert.equal(y.lifeGained,3);
});
test('confirmed owned copies offset the final list once and transfers stay separate',()=>{
 const c=(name,eur)=>({...card('Sol Ring'),id:name,oracle_id:name,name,prices:{eur}});
 const held=c('retained',75),cut=c('owned cut',5),rest=c('rest',150),add=c('addition',3);
 const collection={enabled:true,rows:[held,cut,c('maybeboard',10)].map(x=>({id:x.id,quantity:1,reserved:0}))};
 const before=purchaseLedger([held,cut,rest],collection);
 const after=purchaseLedger([held,rest,add],collection,{possibleTransfers:[{id:add.id,quantity:1}]});
 assert.deepEqual([before.fullValue,before.cost,after.fullValue,after.confirmedOwnedAllowance,after.cost,160-after.cost,after.conditionalCost],[230,150,228,75,153,7,150]);
 assert.equal(purchaseLedger([c('unknown',null)],collection).cost,null);
});
test('matched simulation reports observed horizon, missed drops and commander milestone',()=>{
 const opts={trials:100,seed:'fixture',turnLimit:6};
 const a=simulateArchitectDeck({commander,cards},opts);
 assert.deepEqual(a,simulateArchitectDeck({commander,cards},opts));
 assert.equal(a.turns.length,6);assert.equal(typeof a.turns[5].commanderLandThresholdPct,'number');
 assert.ok(a.turns.every(row=>row.rampCastByTurnPct<=row.rampSeenPct));
});

test('conditional engines expose their resource and timing dependencies',()=>{
 const review=list=>functionalInventory(commander,list).resources;
 const lookout=card('Freestrider Lookout'),removal=card('Swords to Plowshares');
 const crime=list=>review(list).find(row=>row.kind==='crime payoff');
 assert.ok(crime([lookout,removal]).support.includes(removal.name));
 assert.deepEqual(crime([lookout]).support,[]);
 for(const [name,kind,requirement] of [
  ['Deathrite Shaman','conditional acceleration',/land card still in a graveyard/],
  ['Sowing Mycospawn','land search on cast',/separate payment/],
  ['Cultivator Colossus','bounded repeated land placement',/enough library cards/],
  ['Glacial Chasm','combat restriction',/does not prevent life loss/]
 ]){
  const item=review([card(name)]).find(row=>row.kind===kind);
  assert.match(item.requires,requirement);
 }
});
