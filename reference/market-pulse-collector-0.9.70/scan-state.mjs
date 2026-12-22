export const listingScanVersion=6;
export function updateItemLimit(row,value){
 const quota=v=>v===''||v==null?Infinity:Number(v),before=quota(row.limit),after=quota(value);
 row.limit=value;
 if(after>before){row.scanDone=false;row.resumeAfterLimitChange=true;row.queueState='Ready to read more';delete row.queueError;}
}
export function needsCategoryScan(row,{readOnly=false,count=0,limit=Infinity}={}){
 return readOnly||!row.scanDone||row.scanVersion!==listingScanVersion||!row.pagination?.length||row.pagination.some(p=>!p.complete)||(row.pagination.some(p=>p.reason==='item_limit_reached')&&count<limit);
}
