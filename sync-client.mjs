/** Sincronização incremental. O GitHub continua sendo a fonte central dos registros. */
const LISTS=['profiles','exams','questions','attempts','simulations','flags'];
const clone=x=>JSON.parse(JSON.stringify(x));
export function deltaSince(base,current){
 const changes={};
 for(const name of LISTS){
  const old=new Map((base?.[name]||[]).map(x=>[x.id,JSON.stringify(x)]));
  changes[name]=(current?.[name]||[]).filter(x=>old.get(x.id)!==JSON.stringify(x)).map(clone);
 }
 return changes;
}
// Persist only compact fingerprints, not a second copy of the entire question bank.
function fingerprint(value){
 const str=JSON.stringify(value);let a=2166136261,b=2246822519;
 for(let i=0;i<str.length;i++){const c=str.charCodeAt(i);a=Math.imul(a^c,16777619);b=Math.imul(b^c,3266489917);}
 return str.length.toString(36)+':'+(a>>>0).toString(36)+':'+(b>>>0).toString(36);
}
export function snapshot(state){
 return Object.fromEntries(LISTS.map(name=>[name,Object.fromEntries((state?.[name]||[]).map(item=>[item.id,fingerprint(item)]))]));
}
export function deltaFromSnapshot(base,current){
 return Object.fromEntries(LISTS.map(name=>[name,(current?.[name]||[]).filter(item=>!Object.hasOwn(base?.[name]||{},item.id)||base[name][item.id]!==fingerprint(item)).map(clone)]));
}
export const hasChanges=d=>LISTS.some(k=>(d[k]||[]).length>0);
export function mergeLocal(remote,delta){
 const s=clone(remote);
 for(const name of LISTS){
  const arr=s[name]||[],pos=new Map(arr.map((v,i)=>[v.id,i]));
  for(const item of delta?.[name]||[]){
   if((s.tombstones?.[name]||[]).includes(item.id))continue;
   if(name==='questions'&&(s.tombstones?.exams||[]).includes(item.examId))continue;
   if((name==='attempts'||name==='flags')&&(s.tombstones?.questions||[]).includes(item.questionId))continue;
   if(name==='simulations'&&item.questionIds?.some(id=>(s.tombstones?.questions||[]).includes(id)))continue;
   if(pos.has(item.id))arr[pos.get(item.id)]=clone(item);
   else{pos.set(item.id,arr.length);arr.push(clone(item));}
  }
  s[name]=arr;
 }
 return s;
}
export function createSyncClient({getState,setState,notify,storage,endpoint=''}){
 const KEY='estatistica-provas-sync-base-v2',URLKEY='estatistica-provas-api-v2';
 let url=String(endpoint||storage.getItem(URLKEY)||'').trim().replace(/\/$/,'');
 let base=null,busy=false,timer=null,lastError='',lastSuccess=false;
 function persistBase(value){storage.setItem(KEY,JSON.stringify({url,fingerprints:value}));}
 try{const saved=JSON.parse(storage.getItem(KEY)||'null');if(saved?.url===url){
  base=saved.fingerprints||(saved.state?snapshot(saved.state):null);
  if(saved.state&&base){try{persistBase(base);}catch{/* existing backup is retained */}}
 }}catch{}
 function status(){return !url?'local':busy?'sincronizando':lastError?'pendente':'sincronizado';}
 function show(){notify?.(status(),lastError);}
 function configure(next){
  const normalized=String(next||'').trim().replace(/\/$/,'');
  if(normalized&&!/^https:\/\/[a-z0-9.-]+(?::\d+)?$/i.test(normalized))throw Error('Informe uma URL HTTPS válida.');
  if(normalized!==url){url=normalized;base=null;storage.removeItem(KEY);storage.setItem(URLKEY,url);lastError='';lastSuccess=false;}
  show();if(url)request(0);
 }
 function request(delay=4000){if(!url)return;clearTimeout(timer);timer=setTimeout(()=>sync().catch(()=>{}),delay);}
 async function sync(){
  if(!url||busy)return false;
  busy=true;clearTimeout(timer);show();
  const start=clone(getState());
  const delta=deltaFromSnapshot(base,start);
  try{
   const changed=hasChanges(delta),path=changed?'/api/merge':'/api/state';
   const res=await fetch(url+path,{method:changed?'POST':'GET',headers:{'Content-Type':'application/json'},body:changed?JSON.stringify({delta}):undefined,cache:'no-store'});
   const data=await res.json();
   if(!res.ok)throw Error(data.error||'HTTP '+res.status);
   const remote=data.state||data;
   if(!remote||!Array.isArray(remote.profiles))throw Error('Resposta inválida do servidor.');
   const newer=deltaSince(start,getState());
   const nextBase=snapshot(remote);
   // Display the server response even if browser storage is full.
   const persisted=setState(mergeLocal(remote,newer));
   base=nextBase;
   if(persisted===false)throw Error('Banco atualizado nesta sessão, mas o armazenamento local está cheio. Exporte um backup antes de fechar.');
   persistBase(base);
   lastSuccess=true;lastError='';
   if(hasChanges(newer))request(200);
   return true;
  }catch(error){lastError=error.message||'Conexão indisponível';return false;}
  finally{busy=false;show();}
 }
 return {request,sync,configure,isConfigured:()=>Boolean(url),status,getUrl:()=>url,hasSucceeded:()=>lastSuccess};
}
