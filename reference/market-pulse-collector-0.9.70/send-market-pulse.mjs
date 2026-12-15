export async function sendToMarketPulse(api,payload){
 const origin='https://market-pulse-hansoll.pages.dev';if(new TextEncoder().encode(JSON.stringify(payload)).length>20*1024*1024)throw Error('Research is over 20MB. Use Export JSON or split the research.');
 const tabs=await api.tabs.query({url:origin+'/*'});const tab=tabs[0]||await api.tabs.create({url:origin+'/',active:true});await api.tabs.update(tab.id,{active:true});
 for(let i=0;i<40;i++){const state=await api.tabs.get(tab.id);if(state.status==='complete'){
  const [{result}]=await api.scripting.executeScript({target:{tabId:tab.id},args:[payload,origin],func:async(data,allowedOrigin)=>{
   if(location.origin!==allowedOrigin)return 'wrong_origin';if(document.body.classList.contains('auth-pending'))return 'login_required';
   return new Promise(resolve=>{const request=crypto.randomUUID();const done=event=>{if(event.source!==window||event.origin!==allowedOrigin||event.data?.type!=='market-pulse-collector-received'||event.data.request!==request)return;clearTimeout(timer);window.removeEventListener('message',done);resolve('received');};window.addEventListener('message',done);const timer=setTimeout(()=>{window.removeEventListener('message',done);resolve('not_ready');},1500);window.postMessage({type:'market-pulse-collector-import',request,payload:data},allowedOrigin);});
  }});
  if(result==='received')return;if(result==='login_required')throw Error('Sign in to Market Pulse first, then click Send again.');
 }await new Promise(r=>setTimeout(r,500));}
 throw Error('Market Pulse did not receive the research. Refresh its page and try again, or Export JSON.');
}
