import test from 'node:test';
import assert from 'node:assert/strict';
import {commanderDirections} from '../src/commanderDirections.mjs';

test('recursion suggests several distinct optional briefs with playable descriptions',()=>{
 const card={type_line:'Legendary Creature',oracle_text:'Whenever another creature you control dies, you get an experience counter. At the beginning of your end step, choose target creature card in your graveyard.'};
 const options=commanderDirections(card);
 assert.deepEqual(options.map(x=>x.name),['Graveyard toolbox','Sacrifice and drain','Reanimator']);
 assert.match(options[0].play,/answers the current board/);
});
test('different commanders get different options and unknown text stays unknown',()=>{
 assert.deepEqual(commanderDirections({oracle_text:'Flying'}),[]);
 const directions=commanderDirections({oracle_text:'Landfall — Whenever a land you control enters, draw a card.'});
 assert.equal(directions.length,2);
 assert.ok(directions.every(x=>x.name.startsWith('Landfall')));
});
