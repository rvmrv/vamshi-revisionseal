import test from 'node:test';
import assert from 'node:assert/strict';
import {actors as a,start,hash} from '../web/engine.mjs';
const x=hash('first'),y=hash('next'),zero='0x'+'0'.repeat(64);
const deny=async (vm,error,...args)=>{
 const n=vm.history.length;
 await assert.rejects(vm.send(...args),{message:error});
 assert.equal(vm.history.length,n);
};
test('Invalid configuration',async()=>{
 await assert.rejects(start('release-log',[a[0]]),/InvalidTeam/);
});
test('ReleaseLog checks reviewer, revision, digest and finality',async()=>{
 const v=await start('release-log');
 await deny(v,'WrongRole',1,'submit',x);
 await deny(v,'InvalidDigest',0,'submit',zero);
 await v.send(0,'submit',x);
 await deny(v,'WrongRole',0,'review',1,x,true);
 await v.send(1,'review',1,x,false);
 await deny(v,'InvalidDigest',0,'submit',x);
 await v.send(0,'submit',y);
 await deny(v,'StaleReview',1,'review',1,y,true);
 await deny(v,'StaleReview',1,'review',2,x,true);
 await v.send(1,'review',2,y,true);
 await deny(v,'WrongPhase',0,'submit',x);
 assert.equal(await v.read('phase'),3n);
});
