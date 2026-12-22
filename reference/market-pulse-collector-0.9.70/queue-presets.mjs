export function presetRows(rows){
 return rows.map(row=>({brand:row.brand,category:row.category,subcategory:row.subcategory||'all',limit:row.limit??'',conditions:structuredClone(row.conditions||{}),queueSelected:!!row.queueSelected}));
}
export function restorePresetRows(preset,id=()=>crypto.randomUUID()){
 const any=preset.rows.some(r=>r.queueSelected);
 return presetRows(preset.rows).map(row=>({...row,id:id(),queueSelected:any?row.queueSelected:true}));
}
export async function runBannerJobs(jobs,{cancelled,collect,onProgress,onError}){
 for(let i=0;i<jobs.length;i++){if(cancelled())return false;const job=jobs[i];onProgress(job,i+1,jobs.length);try{await collect(job);}catch(error){await onError(job,error);if(error.accessBlocked)throw error;}}
 return !cancelled();
}
