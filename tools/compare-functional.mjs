// Offline reproducible comparison, using the same validator and paired simulation as the lab.
import {readFileSync} from 'node:fs';
import {compact} from '../src/cards.mjs';
import {parseUpgradeDeck} from '../src/deckUpgrader.mjs';
import {simulateArchitectSample} from '../src/architectSimulation.mjs';
import {landEntryOutcome,tokenPayoffs} from '../src/landfallEvents.mjs';
const fixture=new URL('../tests/fixtures/functional-plan/',import.meta.url);
const [before=new URL('before.txt',fixture),after=new URL('after.txt',fixture),file=new URL('catalog.json',fixture),seed='functional-comparison',turns='10',scenario]=process.argv.slice(2);
const catalog=JSON.parse(readFileSync(file)).map(c=>typeof c.prices?.eur==='string'?compact(c):c);
const load=file=>{
 const deck=parseUpgradeDeck(readFileSync(file,'utf8'),catalog);
 if(deck.errors.length)throw Error(deck.errors.join(' | '));
 return deck;
};
const base=load(before),revised=load(after);
if(base.commander.id!==revised.commander.id)throw Error('Use the same commander for this comparison.');
const options={trials:1000,seed,turnLimit:Number(turns)};
const result={before:simulateArchitectSample(base,options).result,
 after:simulateArchitectSample(revised,{...options,referenceCards:base.cards}).result};
if(scenario){
 const input=JSON.parse(readFileSync(scenario));
 const board=input.board.map(name=>{
  const card=catalog.find(c=>c.name===name);
  if(!card)throw Error('Unknown board card '+name);
  return card;
 });
 result.specifiedLandEntry=landEntryOutcome({...input,board});
 if(input.events)result.specifiedTokenEvents=tokenPayoffs(board,input.events);
}
console.log(JSON.stringify(result,null,2));
