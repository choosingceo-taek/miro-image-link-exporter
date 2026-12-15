export const exclusions=[
 {id:'sweatpants',label:'Sweatpants',pattern:/\bsweat\s*pants?\b/i},
 {id:'joggers',label:'Joggers',pattern:/\bjoggers?\b/i},
 {id:'denim',label:'Denim / Jeans',pattern:/\b(denim|jeans?|jorts?)\b/i},
 {id:'cargo',label:'Cargo',pattern:/\bcargo\b/i},
 {id:'leather',label:'Leather / Suede',pattern:/\b(leather|suede)\b/i},
 {id:'corduroy',label:'Corduroy',pattern:/\bcorduroy\b/i},
 {id:'woven',label:'Woven',pattern:/\b(woven|twill|poplin|flannel|satin|linen|tweed|bengaline)\b/i}
];
export function conditionsFor(preset='all'){
 return {softOnly:preset==='soft-bottom',exclude:preset==='soft-bottom'?exclusions.map(x=>x.id):[]};
}
export function conditionLabel(c){
 if(c?.softOnly&&exclusions.every(x=>c.exclude?.includes(x.id)))return 'Soft Bottom';
 return c?.softOnly||c?.exclude?.length?'Custom conditions':'All styles';
}
export function checkConditions(p,c=conditionsFor()){
 const own=[p.name,p.description,p.material].join(' ');
 const excluded=exclusions.find(x=>c.exclude?.includes(x.id)&&x.pattern.test(own));
 if(excluded)return 'Excluded: '+excluded.label;
 if(c.softOnly&&!/\b(knit(?:ted)?|jersey|ribbed|ponte|leggings?|pointelle|interlock|tricot|yoga)\b/i.test(own))return 'Review: soft construction not confirmed';
 return null;
}
