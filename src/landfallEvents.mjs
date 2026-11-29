// Resolve the supported part of ONE land entry. Callers supply board state;
// numbers describe this event only and cannot be extrapolated to a game rate.
import {oracleText} from './roleEvidence.mjs';

export function landEntryOutcome({board,distinctAtEntry,distinctAtResolution,paidCopies=0,attachedNantukos=0,availableGreen=0,availableOther=0}){
 for(const n of [distinctAtEntry,distinctAtResolution,paidCopies,attachedNantukos,availableGreen,availableOther])
  if(!Number.isSafeInteger(n)||n<0)throw Error('Nonnegative integer board counts required.');
 const texts=board.map(oracleText);
 const count=pattern=>texts.filter(t=>pattern.test(t)).length;
 const extra=count(/if a land entering causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time/i);
 const perSource=1+extra;
 const necro=count(/whenever a land you control enters, create a 0\/1 green Plant creature token\. If you control seven or more lands with different names/i);
 const field=count(/whenever this land or another land you control enters, if you control seven or more lands with different names, create a 2\/2 black Zombie/i);
 const insects=count(/if you didn't create a token this way, create a 1\/1 green Insect/i);
 if(attachedNantukos>insects||paidCopies>attachedNantukos*perSource||paidCopies>availableGreen||paidCopies*2>availableGreen+availableOther)
  throw Error('Each paid copy needs an attached source and a separate {1}{G} payment.');
 const zombies=(distinctAtResolution>=7?necro:0)*perSource+(distinctAtResolution>=7&&distinctAtEntry>=7?field*perSource:0);
 const plants=distinctAtResolution<7?necro*perSource:0;
 return {plants,zombies,insects:insects*perSource-paidCopies,paidCopies,qualifyingTriggersPerSource:perSource,
  scope:'Existing sources at entry. Assumes legal surviving attachments, no responses or additional token replacements. Copied abilities and later events require separate resolution.'};
}

export function tokenPayoffs(board,{created=0,creatureEntries=0,sacrificed=0,left=0,creatureDeaths=0}){
 const counts=[created,creatureEntries,sacrificed,left,creatureDeaths];
 if(counts.some(n=>!Number.isSafeInteger(n)||n<0))throw Error('Supply observed event counts.');
 let lifeLossEach=0,lifeGained=0;
 for(const source of board){
  const t=oracleText(source);
  if(/whenever another creature you control enters, each opponent loses 1 life/i.test(t))lifeLossEach+=creatureEntries;
  if(/whenever you create or sacrifice a token, each opponent loses 1 life/i.test(t))lifeLossEach+=created+sacrificed;
  if(/whenever a token you control leaves the battlefield, each opponent loses 1 life and you gain 1 life/i.test(t)){
   lifeLossEach+=left;lifeGained+=left;
  }
  if(/whenever (?:this creature or another creature|a creature) you control dies, each opponent loses 1 life and you gain 1 life/i.test(t)){
   lifeLossEach+=creatureDeaths;lifeGained+=creatureDeaths;
  }
 }
 return {lifeLossEach,lifeGained,scope:'Already-present payoff sources observing your separate token events. No replacement effects or trigger doublers applied.'};
}
