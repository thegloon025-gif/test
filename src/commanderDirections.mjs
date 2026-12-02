import {planFor} from './mechanics.mjs';
import {castOracle} from './cards.mjs';

// These are possible deck briefs, not claims of verified combos or bracket ratings.
export function commanderDirections(card){
 const options=new Map();
 const add=(name,play)=>options.set(name,{name,play});
 for(const need of planFor(card).needs){
  switch(need.kind){
   case 'recursion':
    add('Graveyard toolbox','Bring back the creature that answers the current board. Reuse removal and protection, then finish through creatures and combat.');
    add('Sacrifice and drain','Build a repeatable supply of creatures and sacrifice outlets. Turn those deaths into life loss, with recursion to rebuild.');
    add('Reanimator','Stock the graveyard with expensive threats and use reanimation spells to bring them back early. Use the commander to recover resources.');
    break;
   case 'landfall':
    add('Landfall value','Make repeated land entries pay off over several turns. Use land access and recursion to keep the engine running.');
    add('Landfall combat','Turn bursts of land entries into attackers or combat boosts and build toward a decisive attack.');
    break;
   case 'typed-cast':
    add('Cast-trigger value','Chain affordable '+need.types.join(' or ')+' spells that meet the commander’s trigger requirements, then convert the extra resources into a finish.');
    break;
   case 'lifegain':add('Lifegain payoffs','Gain life repeatedly and use permanents that turn those events into threats or opponent life loss.');break;
   case 'blink':add('Blink toolbox','Reuse creatures with useful enter abilities. Choose targets for removal, card access or a finishing threat as the board changes.');break;
   case 'counters':case 'small-creature-counters':add('Counter-based combat','Grow threats with counters and help them connect through blockers.');break;
   case 'ninjutsu':add('Evasive attackers','Open with cheap creatures that can connect, then use ninjutsu to turn those attacks into rewards.');break;
   case 'token-tribal':add('Token combat','Build a wide board and use team-wide combat boosts to close.');break;
   case 'death-tribal':
    if(need.type.toLowerCase()!=='creature')add('Creature-type sacrifice','Reuse '+need.type+' creatures with sacrifice outlets and death payoffs.');
    break;
  }
 }
 if(/non-Equipment artifacts?.*non-Aura enchantments?/is.test(castOracle(card)))
  add('Animated permanent combat','Play artifacts and enchantments that earn value between attacks, then use evasion or double strike to turn animated permanents into a finish.');
 return [...options.values()];
}
