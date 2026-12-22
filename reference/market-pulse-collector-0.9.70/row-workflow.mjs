import {canProcess} from './research-plan.mjs';
export function pendingForRow(candidates,activeRowId,context){return candidates.filter(p=>p.rowId===activeRowId&&canProcess(p,context));}
export function editableRow(rows,rowId,hasData,newId){
 const row=rows.find(r=>r.id===rowId);
 if(!hasData)return row;
 const next={...structuredClone(row),id:newId};delete next.sourceTabIds;
 rows.splice(rows.indexOf(row)+1,0,next);return next;
}
