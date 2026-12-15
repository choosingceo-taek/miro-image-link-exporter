import {collectBannerSource} from './banner-scan.mjs';
import {snapshotBanners,mergeBanners} from './banners.mjs';
export async function runBannerQueue(rows,{mode,api,cancelled,onChange,onCommit,onProgress,collect=collectBannerSource}){
 let accessBlocked=false;const jobs=rows.filter(row=>row.selected);for(const row of jobs){row.state='Waiting';row.error='';}await onChange();
 for(const row of jobs){if(cancelled())break;row.state=mode==='collect'?'Collecting':'Reading';await onChange();try{
 if(!row.url)throw Error('Set banner source URL in Admin first.');
 const capture=async page=>{row.staged=mergeBanners(row.staged||[],page.banners||[]);row.warnings=[...new Set([...(row.warnings||[]),...(page.warnings||[])])];if(mode==='collect')await onCommit(row,row.staged);await onChange();};
 if(mode==='gather'){
 if(!row.tabId)throw Error('Read page first to open a banner tab.');
 const tab=await api.tabs.get(row.tabId);if(new URL(tab.url).origin!==new URL(row.url).origin)throw Error('The banner tab moved to another website. Read page again.');
 const [{result}]=await api.scripting.executeScript({target:{tabId:row.tabId},func:snapshotBanners});await capture(result||{});row.state='Ready';
 }else if(mode==='collect'&&(row.complete||row.capped)&&row.staged?.length){await onCommit(row,row.staged);row.state='Completed';}
 else{const continuing=mode!=='read';if(!continuing){row.staged=[];row.warnings=[];row.complete=false;}
 const report=await collect(api,row.url,{keepOpen:true,tabId:continuing?row.tabId:null,cancelled,onTab:async id=>{row.tabId=id;await onChange();},onSnapshot:capture,onProgress:p=>onProgress(row,p)});
 row.complete=report.complete;row.capped=report.reason==='pass_limit_reached';row.state=cancelled()?'Paused':(report.complete||row.capped)?(mode==='collect'?'Completed':'Ready'):'Paused';if(!report.complete)row.error=report.reason;
 }
 }catch(error){row.state='Error';row.error=error.message;await onChange();if(error.accessBlocked){accessBlocked=true;break;}}await onChange();}
 for(const row of jobs)if(row.state==='Waiting')row.state='Pending';await onChange();return {stopped:cancelled()||accessBlocked,accessBlocked};
}
