import {routeMatches} from './brand-settings.mjs';
export async function resumeCategoryTab(api,{route,tabIds=[],lastUrl=null}){
 for(const id of tabIds){try{const tab=await api.tabs.get(id);if(routeMatches(tab.url,route))return {tab,reused:true};}catch{}}
 const url=lastUrl&&routeMatches(lastUrl,route)?lastUrl:route;
 return {tab:await api.tabs.create({url,active:false}),reused:false};
}
