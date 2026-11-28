import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { openTopic, saveTopic } from './editor-store.mjs';

test('creates, reopens and validates a decision in an editable checkout', async () => {
 const root=await mkdtemp(join(tmpdir(),'tutor-editor-'));
 try {
  await mkdir(join(root,'content/courses'),{recursive:true});
  await writeFile(join(root,'content/courses/course.json'),JSON.stringify({id:'course',topics:[{id:'topic',example:'x = 1\nif x:\n  print(x)'}]}));
  const value={type:'decision',elements:[{id:'condition',label:'x'}, {id:'if',label:'if'}, {id:'else',label:'else'}],scenarios:[{id:'one',label:'One',replacement:{line:1,code:'x = 1'},steps:[{line:2,element:'condition',explanation:'Test'}]}]};
  await saveTopic(root,'course','topic',value);
  assert.deepEqual((await openTopic(root,'course','topic')).walkthrough,value);
  assert.equal(JSON.parse(await readFile(join(root,'content/courses/course.json'))).topics[0].walkthrough,'walkthroughs/course-topic.json');
  value.scenarios[0].steps[0].explanation='Changed';
  await saveTopic(root,'course','topic',value);
  assert.equal((await openTopic(root,'course','topic')).walkthrough.scenarios[0].steps[0].explanation,'Changed');
  value.scenarios[0].steps[0].element='missing';
  await assert.rejects(saveTopic(root,'course','topic',value));
  assert.equal((await openTopic(root,'course','topic')).walkthrough.scenarios[0].steps[0].element,'condition');
 } finally { await rm(root,{recursive:true,force:true}); }
});

test('saves and reopens independent sequence orders with repeated references', async () => {
 const root=await mkdtemp(join(tmpdir(),'tutor-editor-'));
 try {
  await mkdir(join(root,'content/courses'),{recursive:true});
  await writeFile(join(root,'content/courses/course.json'),JSON.stringify({id:'course',topics:[{id:'topic',example:'print(1)'}]}));
  const value={type:'sequence',elements:[{id:'a',label:'A'},{id:'b',label:'B'},{id:'unused',label:'Sin paso'}],steps:[{element:'b',line:1,explanation:'Primero'},{element:'a',line:1,explanation:'Segundo'},{element:'b',line:1,explanation:'Otra vez',output:'1'}]};
  await saveTopic(root,'course','topic',value);
  assert.deepEqual((await openTopic(root,'course','topic')).walkthrough,value);
  value.steps[0].element='missing';
  await assert.rejects(saveTopic(root,'course','topic',value));
 } finally {await rm(root,{recursive:true,force:true});}
});

test('opens a direct Markdown topic and validates its authored SVG resources', async () => {
 const root=await mkdtemp(join(tmpdir(),'tutor-direct-editor-'));
 try {
  await mkdir(join(root,'content/topics'),{recursive:true});
  await mkdir(join(root,'content/walkthroughs/graphics'),{recursive:true});
  await writeFile(join(root,'content/direct-index.json'),JSON.stringify({courses:[{id:'course',title:'Course',topics:[{id:'topic',title:'Topic',file:'topics/topic.md'}]}]}));
  await writeFile(join(root,'content/topics/topic.md'),'# Tema\n\n[Visual](../walkthroughs/demo.json)');
  await writeFile(join(root,'content/walkthroughs/demo.json'),JSON.stringify({type:'svg',graphics:{scene:'walkthroughs/graphics/demo.svg'},scenarios:[{id:'one',label:'Uno',graphic:'scene',steps:[{explanation:'Paso'}]}]}));
  const svg=join(root,'content/walkthroughs/graphics/demo.svg');
  await writeFile(svg,'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><rect width="10" height="10"/></svg>');
  const topic=await openTopic(root,'course','topic');
  assert.match(topic.lessons[0].markdown,/# Tema/);
  assert.equal(topic.lessons[0].walkthroughs.length,1);
  await writeFile(svg,'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><script/></svg>');
  await assert.rejects(openTopic(root,'course','topic'));
 } finally { await rm(root,{recursive:true,force:true}); }
});
