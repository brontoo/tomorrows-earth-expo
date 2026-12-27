import React from 'react';
import {createRoot} from 'react-dom/client';
import {Pet,type StationProps} from './Pet';
import {Station} from './Station';
import {renderArt,products,stationArt} from './rich-media';
import type {Material} from './rich-copy';
const kinds=[null,'paper','aluminium','glass','compost'] as const;
type Item=Omit<StationProps,'active'>&{id:number};
export {products,stationArt};
export function createRich(root:HTMLElement){
 const app=createRoot(root);const sessions=new Map<number,Item>();
 let active=-1;
 function display(){app.render(<>{Array.from(sessions).map(([id,item])=>{
  const kind=kinds[id], visible=active===id;
  return <div hidden={!visible} key={id}>{kind?<Station {...item} kind={kind as Material} active={visible}/>:<Pet {...item} active={visible}/>}</div>;
 })}</>)}
 return {
  open(item:Item){
   const kind=kinds[item.id];
   if(kind)for(const url of [renderArt[kind].product,...renderArt[kind].parts]){const image=new Image();image.src=url;}
   active=item.id;sessions.set(item.id,item);root.hidden=false;display();
   setTimeout(()=>{if(active!==item.id)return;root.querySelector<HTMLElement>('div:not([hidden]) > .pet-shell .pet-lang')?.focus({preventScroll:true});root.scrollIntoView({block:'start'});},80);
  },
  hide(){active=-1;root.hidden=true;display()},
  reset(){active=-1;root.hidden=true;sessions.clear();display()},
 };
}
