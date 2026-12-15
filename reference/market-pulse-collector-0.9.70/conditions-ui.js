import {conditionsFor,exclusions} from './conditions.mjs';
export function setupConditions({onSave}){
 const $=id=>document.getElementById(id),dialog=$('conditionsDialog');let current;
 function display(conditions){$('softOnly').checked=!!conditions.softOnly;for(const e of exclusions)$('exclude-'+e.id).checked=conditions.exclude.includes(e.id);}
 const list=$('exclusionChoices');for(const e of exclusions){const label=document.createElement('label'),input=document.createElement('input');input.type='checkbox';input.id='exclude-'+e.id;label.append(input,document.createTextNode(e.label));list.append(label);}
 $('allStyles').onclick=()=>display(conditionsFor('all'));
 $('softPreset').onclick=()=>display(conditionsFor('soft-bottom'));
 $('conditionsClose').onclick=()=>dialog.close();
 $('saveConditions').onclick=async()=>{await onSave(current,{softOnly:$('softOnly').checked,exclude:exclusions.filter(e=>$('exclude-'+e.id).checked).map(e=>e.id)});dialog.close();};
 return row=>{current=row.id;display(row.conditions||conditionsFor());dialog.showModal();};
}
