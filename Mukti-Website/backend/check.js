import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import worker from './worker.js';

function setup(overrides = {}) {
  const sqlite = new DatabaseSync(':memory:');
  sqlite.exec(readFileSync(new URL('../migrations/0001_initial.sql', import.meta.url), 'utf8'));
  const env = {
    DB: {prepare: sql => ({bind: (...params) => ({first: async () => sqlite.prepare(sql).get(...params) ?? null})})},
    ASSETS: {fetch: async () => new Response('asset')},
    ...overrides
  };
  const send = async (path, body, headers = {}, method = body === undefined ? 'GET' : 'POST') =>
    worker.fetch(new Request('https://mukti.example' + path, {
      method, headers: {'Content-Type':'application/json', ...headers},
      body:body === undefined ? undefined : JSON.stringify(body)
    }),env);
  return {sqlite,env,send};
}
const demo = () => ({
  id:crypto.randomUUID(),lang:'id',name:'Test Customer',email:'demo@example.com',
  company:'Example',material:'Kabel',quantity:'20 kg',pickup_location:'Bekasi',consent:true,service:'transport'
});

test('static routing and private quote database', async () => {
  const {send,sqlite} = setup();
  assert.equal(await (await send('/')).text(),'asset');
  assert.equal((await send('/api/quotes')).status,405);
  assert.equal((await send('/api/quotes/anything')).status,404);
  const info = demo();
  const response = await send('/api/quotes',info);
  assert.equal(response.status,201);
  assert.deepEqual(await response.json(),{id:info.id,saved:true});
  assert.equal(sqlite.prepare('SELECT email FROM quotes WHERE id=?').get(info.id).email,info.email);
  assert.equal((await send('/api/quotes',info)).status,200);
  assert.equal(sqlite.prepare('SELECT count(*) n FROM quotes').get().n,1);
  assert.equal((await send('/api/quotes',{...info,quantity:'10 kg'})).status,409);
  assert.equal((await send('/api/quotes',{...demo(),consent:false})).status,400);
  assert.equal((await send('/api/quotes',{...demo(),email:'not-an-email'})).status,400);
  assert.equal((await send('/api/quotes',{...demo(),material:"x'); DROP TABLE quotes;--"})).status,201);
  assert.equal(sqlite.prepare('SELECT count(*) n FROM quotes').get().n,2);
  assert.equal((await send('/api/quotes',demo(),{Origin:'https://elsewhere.example'})).status,403);
  assert.equal((await send('/api/quotes',{...demo(),material:'x'.repeat(20000)})).status,413);
});

test('quote quota permits retries and returns failure when database unavailable', async () => {
  const {send} = setup({QUOTE_DAILY_LIMIT:'1'});
  const info = demo();
  assert.equal((await send('/api/quotes',info)).status,201);
  assert.equal((await send('/api/quotes',demo())).status,429);
  assert.equal((await send('/api/quotes',info)).status,200);
  assert.equal((await setup({DB:null}).send('/api/quotes',demo())).status,503);
});

test('Gemini adapter, private input handling and daily quota fallback', async () => {
  const {send,sqlite} = setup({GEMINI_API_KEY:'test-key',AI_DAILY_LIMIT:'2'});
  const realFetch=globalThis.fetch;
  const outbound=[];
  globalThis.fetch=async (url,init)=>{
    outbound.push({url,init});
    return new Response(JSON.stringify({candidates:[{content:{parts:[
      {thought:true,text:'hidden thought'},
      {text:JSON.stringify({reply:'Mukti berdiri pada 21 Juni 2004.',source:'profile'})}
    ]}}]}), {status:200});
  };
  try {
    assert.equal((await (await send('/api/chat/status')).json()).mode,'Gemini');
    const info = demo();
    assert.equal((await send('/api/quotes',info)).status,201);
    assert.equal(outbound.length,0);
    const request = {message:'Kapan Mukti berdiri?',lang:'id',history:[
      {role:'user',content:'My email is test@example.com'},
      {role:'assistant',content:'Contact us at info@muktimandirilestari.co.id'}
    ]};
    const answer=await (await send('/api/chat',request)).json();
    assert.equal(answer.mode,'ai');
    assert.equal(answer.source,'profile');
    assert.equal(outbound[0].url,'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent');
    assert.equal(outbound[0].init.headers['x-goog-api-key'],'test-key');
    assert.ok(!outbound[0].init.body.includes(info.email));
    assert.ok(!outbound[0].init.body.includes('test@example.com'));
    assert.equal((await (await send('/api/chat',{message:'email: test@example.com',lang:'en'})).json()).mode,'faq');
    assert.equal(outbound.length,1);
    globalThis.fetch=async ()=>new Response('quota exceeded',{status:429});
    assert.equal((await (await send('/api/chat',{message:'Where is the plant?',lang:'en'})).json()).mode,'faq');
    assert.equal(sqlite.prepare("SELECT count FROM daily_usage WHERE category='ai'").get().count,2);
    globalThis.fetch=async ()=>{assert.fail('daily cap reached')};
    assert.equal((await (await send('/api/chat',request)).json()).mode,'faq');
    assert.equal((await send('/api/chat',{message:'',lang:'id'})).status,400);
    assert.equal((await send('/api/chat',{message:'Open?',lang:'id',history:[null]})).status,400);
    assert.equal((await (await setup().send('/api/chat',{message:'location',lang:'en'})).json()).mode,'faq');
  }finally{
    globalThis.fetch=realFetch;
  }
});
