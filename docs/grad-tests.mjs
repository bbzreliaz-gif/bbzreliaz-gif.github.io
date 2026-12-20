import assert from 'node:assert/strict';
import {pieces,order,createGraduation,evaluateEnding} from '../game/src/member06/graduation.js';

const base={playerName:'Test',stats:{academic:70,delulu:65,suspicion:99},library:{cardsCollected:5,coffeeUsed:2,completed:true},progress:{completedChapters:[0,1,2,3],campusStamps:['library_survivor']},businessSchool:{completed:true,categories:['academic','delulu','delulu']}};
const s=structuredClone(base);
assert.equal(evaluateEnding(s).personality,'The Delulu CEO');
s.businessSchool.categories[2]='social';assert.equal(evaluateEnding(s).personality,'The Academic Weapon');
s.progress.campusStamps=['library_participant'];assert.equal(evaluateEnding(s).personality,'The Caffeine Addict');
s.library.coffeeUsed=1;assert.equal(evaluateEnding(s).personality,'The Bare Minimum Student');
for(const suspicion of [0,99,100,105]){
 const before=structuredClone(base);before.stats.suspicion=suspicion;
 const snapshot=structuredClone(before);Object.freeze(snapshot);Object.freeze(snapshot.stats);Object.freeze(snapshot.progress);
 let submitted=[],asked=0,steps=[];
 const g=createGraduation({state:snapshot,view:{enable:id=>{},dress(){steps.push(0)},walk(){steps.push(1)},verdict(ok){steps.push(2);assert.equal(ok,suspicion<100)}},complete:r=>submitted.push(r),graduationStampId:'demo_graduation',requestComment:async()=>{asked++;return {graduated:false,personality:'bad',survivalGPA:40,graduationComment:'Fine.',fictionalDegree:'Start-up Studies'}}});
 assert.equal(await g.objectClicked('grad_certificate'),false);g.setPaused(true);assert.equal(await g.objectClicked('grad_cap'),false);g.setPaused(false);
 for(const id of order){await Promise.all([g.objectClicked(id),g.objectClicked(id)]);assert.equal(await g.objectClicked(id),false)}
 assert.deepEqual(snapshot,before);assert.deepEqual(steps,[0,1,2]);assert.equal(submitted.length,1);
 const r=submitted[0],e=r.moduleData.ending;
 assert.equal(r.outcome,'success');assert.equal(r.chapter,4);assert.equal(e.identityExposed,suspicion>=100);assert.equal(e.graduated,!e.identityExposed);assert.equal(asked,suspicion<100?1:0);
 assert.deepEqual(r.stampsAdd,suspicion<100?['demo_graduation']:[]);assert.equal(e.personality,suspicion<100?'The Delulu CEO':'Definitely Not a Student');
 assert.equal(e.survivalGPA,evaluateEnding(before).survivalGPA);g.destroy()
}
for(const mode of ['already','timeout','reject','pause','destroy']) {
 const t=structuredClone(base);if(mode==='already')t.progress.completedChapters.push(4);
 let hits=[],g=createGraduation({state:t,complete:x=>hits.push(x),view:{enable(){},dress(){},walk(){},verdict(){}},timeout:10,requestComment:async()=>{if(mode==='reject')throw Error('offline');return new Promise(()=>{})}});
 for(const id of order.slice(0,2))await g.objectClicked(id);
 const output=g.objectClicked(order[2]);
 if(mode==='pause'){g.setPaused(true);await new Promise(r=>setTimeout(r,25));assert.equal(hits.length,0);g.setPaused(false)}
 if(mode==='destroy')g.destroy();
 await output;
 if(['already','destroy'].includes(mode))assert.equal(hits.length,0);else assert.deepEqual(hits[0].moduleData.ending,evaluateEnding(t));
 g.destroy()
}
assert.equal(pieces.length,24);
console.log('5 personalities, 99/100, order, double clicks, read-only, frozen input, pause, destroy, timeout, rejection and AI scope passed.');


const alt=structuredClone(base);
alt.businessSchool={completed:true,grades:[{choice:'D',matched:'B'},{choice:'C'},{choice:'D',matched:'B'}]};
assert.equal(evaluateEnding(alt).personality,'The Delulu CEO');
alt.businessSchool.categories=['irrelevant','delulu','creative'];
assert.equal(evaluateEnding(alt).personality,'The Academic Weapon');
alt.stats={academic:100,suspicion:0};assert.equal(evaluateEnding(alt).survivalGPA,4);
alt.stats={academic:0,suspicion:100};alt.progress.campusStamps=[];
alt.businessSchool={completed:false};alt.library={};assert.equal(evaluateEnding(alt).survivalGPA,0);
for(const stamp of [undefined,'owned']){
 const state=structuredClone(base);state.progress.campusStamps.push('owned');
 let output,ask;
 const g=createGraduation({state,view:{enable(){},dress(){},walk(){},verdict(){}},
  complete:r=>output=r,graduationStampId:stamp,requestComment:data=>{ask=data;return {graduationComment:'  ',fictionalDegree:'x'.repeat(55)}}});
 for(const id of order)await g.objectClicked(id);
 assert.deepEqual(output.stampsAdd,[]);
 assert.equal(ask.highlights.answered,3);assert.equal(ask.highlights.entrepreneur,true);
 assert.deepEqual(output.moduleData.ending,evaluateEnding(state));
 g.destroy();
}
console.log('Member 05 categories, matched D, GPA bounds, AI payload, invalid text and stamp deduplication passed.');
