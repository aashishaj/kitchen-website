'use client'
import {useRef,useLayoutEffect} from 'react'
type Props={dish:number;running:boolean;water:boolean;opened:boolean}
export default function Kitchen({dish,running,water,opened}:Props){
 const node=useRef<HTMLCanvasElement>(null)
 useLayoutEffect(()=>{
 const canvas=node.current!,ctx=canvas.getContext('2d')!
 const ink='#1c1823',cream='#fffae8',red='#ef4938',rust='#a12b30',gold='#ffbb46',wood='#94959b',oak='#4d4c54',blue='#51525b',indigo='#31313b',sky='#98cbff',metal='#bbb9c9',green='#398052',lime='#9ac850',gray='#666375'
 function r(x:number,y:number,w:number,h:number,c=ink){ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h)}
 function box(x:number,y:number,w:number,h:number,c:string){r(x,y,w,h);r(x+1,y+1,w-2,h-2,c)}
 const colors:Record<string,string>={X:ink,W:cream,R:red,D:rust,Y:gold,G:green,L:lime,B:blue,N:indigo,O:wood,M:metal,S:gray,H:oak,P:'#ffa58f',A:'#b7ddff'}
 function sprite(x:number,y:number,rows:string){rows.split('/').forEach((line,j)=>[...line].forEach((v,i)=>{if(colors[v])r(x+i,y+j,1,1,colors[v])}))}
 const tomato='...G.G../.XXGGXX./XRRGGRRX/XRWRRRRX/XRRRRRDX/XRRRRDDX/.XDDDDX./..XXXX..'
 function plant(x:number,y:number){
 sprite(x,y,'......XX...../..XX.XLLX..../.XLLXLLGX.XX./.XGLXGGXXLLX./..XGGXXGLGGX./XX.XGXGXGXX../XLLXGXGXX.XX./.XGLGXGXLLGX./..XXGXGGGXX../....XXGXX..../.XXXXXXXXXX../.XPOOOOOOHX../..XOOOOOHX.../..XHOOOHHX.../...XXXXXX....')
 }
 function draw(t:number){
 const night=!canvas.closest('.sunrise')
 ctx.clearRect(0,0,144,89)
 // Glazed tiles behind the worktop
 for(let i=0;i<14;i++)for(let j=0;j<3;j++){
 r(2+8*i,38+j*8,8,8,night?'#1d1c22':'#dfb8b8')
 r(2+8*i,38+j*8,7,7,night?'#393941':'#fff2df')
 if(!((i+j)%2))r(4+8*i,40+j*8,3,3,night?'#504f56':'#ffb1a1')
 }
 // Kitchen window
 box(70,6,37,32,wood);box(72,8,33,28,night?'#22294c':sky)
 if(night){
 for(let i=0;i<16;i++)r(74+i*5%29,10+(i*7)%22,1,1,cream)
 r(93,13,6,6,cream);r(94,12,4,8,cream);r(96,12,4,6,'#22294c')
 }else{
 for(let j=0;j<2;j++){let x=74+(Math.floor(t/530)+14*j)%29,y=15+8*j
 r(x,y,Math.min(104-x,10),2,cream);r(x,y-2,Math.min(104-x,5),2,cream)}
 }
 for(let i=0;i<31;i++){let h=2+Math.round(1.3*Math.sin(i*.56)+1);r(73+i,35-h,1,h,i<13?green:'#60955a')}
 r(87,8,2,28,wood);r(72,20,33,1,wood)
 box(68,36,41,3,wood);r(69,37,39,1,metal)
 for(const x of [69,100]){
 r(x,5,8,4);r(x+1,6,6,2,red)
 for(let j=0;j<25;j++){let w=4+Math.floor(Math.abs(j-16)/5),u=x+(x>80?8-w:0);r(u,9+j,w,1);r(u+1,9+j,w-2,1,j%4<2?'#6c3136':'#a03530');r(u+2,9+j,1,1,j%4<2?'#f05b43':'#e29878')}
 }
 // Small wall cupboard
 box(3,6,33,13,oak)
 for(let j=0;j<2;j++){
 const x=4+j*15
 r(x,7,15,10,wood);r(x,7,15,1,'#c9c8c7')
 r(x+1,9,13,7,blue);r(x+12-j*10,11,1,4,ink)
 }
 r(19,7,1,11,ink)
 // Hanging utensils
 box(5,20,31,3,metal)
 for(let j=0;j<3;j++){const x=10+9*j;r(x,19,2,12);r(x,21,1,6,oak);r(x,22,1,4,wood)}
 sprite(8,29,'.XXXX./XMMMSX/XMWMSX/XMMMSX/.XSSX./..XX..')
 sprite(17,29,'XXXXXX/XMMMMX/XMSMSX/XMSMSX/XMSMSX/XXXXXX')
 sprite(26,29,'.XXXX./XOOOHX/XOOOHX/XHHHHX/.XXXX.')
 // Range hood
 box(46,8,12,14,metal);r(48,9,2,12,cream);r(55,9,2,12,gray)
 for(let i=0;i<7;i++){r(45-i,19+i,14+2*i,1);r(46-i,19+i,12+2*i,1,metal);r(48-i,19+i,2,1,cream)}
 box(37,25,30,5,gray);r(38,26,28,1,metal);r(61,27,2,1,red);r(41,29,21,1,gold)
 // Cabinets
 r(2,59,112,25)
 for(let i=0;i<6;i++){
 const x=3+18*i
 r(x,62,17,20,indigo);r(x+1,64,15,16,blue)
 r(x+1,64,15,1,'#81828a')
 r(x+6,66,6,2);r(x+6,66,5,1,'#aaaab4')
 if(i===1||i===5){r(x,71,17,2);r(x+6,75,6,1,gold)}
 }
 box(1,57,113,6,wood);r(2,58,111,2,'#e1dacf')
 // Sink and tap
 box(73,56,22,4,gray);r(74,57,19,1,sky)
 sprite(80,46,'..XXXXX./.XMMMMMX/XMSXXXMX/XMX..XMX/XMX..XXX/XMX...../XMX...../XMX...../XMX...../XXX.....')
 // Fridge
 box(112,22,30,62,metal);r(113,23,27,58,'#c8c7c2');r(114,24,1,56,'#f5f1e3');r(113,45,28,2)
 for(let y of [34,51])box(116,y,3,8,gray)
 r(125,29,9,10,metal);r(124,28,9,10,'#ffe099');r(127,27,3,2,red);r(126,32,5,1,wood);r(126,34,3,1,wood)
 sprite(128,52,tomato)
 plant(120,7)
 sprite(8,0,'XXX..XXX/XWX..XWX/XRX..XGX/XRX..XLX/XDX..XGX/XXX..XXX')
 sprite(25,0,'XXXXXXX/XOOOOOX/XWWWWMX/XWWWWMX/XMMMMMX/XXXXXXX')

 // Oven and burner
 box(37,57,30,27,metal);r(38,58,28,3,gray);r(38,62,28,1,cream)
 for(let x of [40,45,56,61]){r(x,63,3,3);r(x+1,64,1,1,cream)}
 box(40,67,24,14,gray);r(42,69,20,10);r(42,69,20,1,cream);r(43,71,18,7,'#7f423b')
 sprite(45,72,'...XXXXXXXXXX.../..XYYYYYYYYYYX../.XYYWOYYWOYYWOX./.XOOOOOOOOOOOOX./..XHHHHHHHHHHX../XXXXXXXXXXXXXXXX')
 for(let i=0;i<7;i++){let h=2+Math.floor(1.4+Math.cos(t/180+i*3)*1.3);r(42+i*3,59-h,2,h,red);r(42+i*3,60-h,1,h-1,gold)}
 const pot=[red,'#558ec6','#eb9230',green][dish],shade=[rust,indigo,oak,'#225144'][dish]
 box(38,47,28,4,gray);box(41,45,22,11,pot);r(43,55,18,2);r(43,54,18,2,shade)
 r(44,48,2,5,'#ffded2');r(59,46,3,8,shade)
 const bob=Math.sin(t/310)>.76?1:0
 box(40,44-bob,24,3,pot);r(43,42-bob,18,2);r(44,43-bob,16,2,pot);r(49,40-bob,6,3);r(50,41-bob,4,1,metal)
 for(let i=0;i<3;i++){
 const u=(t/3300+i/3)%1
 ctx.globalAlpha=.97-u*.62
 sprite(Math.round(45+i*6+Math.sin(u*6+i)),Math.round(38-u*8),(i===1?'XXX/X.X/X.X/X.X/XXX':'.X./XX./.X./.X./XXX').replaceAll('X',night?'W':'X'))
 ctx.globalAlpha=1
 }
 plant(3,42)
 sprite(21,48,tomato);sprite(27,49,tomato)
 box(17,56,19,3,oak);r(18,57,17,1,'#f4b570')
 sprite(97,44,'..XXX...../..XYX...../..XXX...../..XGX...../.XLLGX..../XLLLGGX.../XLWLLGX.../XWWWWWX.../XWYYYWX.../XWWWWWX.../XLLLGGX.../XGGGGGX.../.XXXXX....')
 // Tea towel
 box(7,65,12,15,cream)
 for(let i=0;i<10;i++)for(let j=0;j<12;j++){let a=(i>>1)%2+(j>>1)%2;r(8+i,66+j,1,1,[cream,'#ffa79d',red][a])}
 // Order slips on the refrigerator
 r(126,35,4,1,wood)
 if(night){
 r(126,54,1,1,cream)
 for(let j=0;j<5;j++){
 let x=74+j*6,h=3+(j*7)%8
 r(x,35-h,5,h,'#15192f')
 for(let y=0;y<h-2;y+=3)r(x+1,34-y,1,1,Math.cos(t/1000+j+y)>.35?gold:'#4d506e')
 }
 }

 r(127,27,3,2,pot)
 if(water){for(let y=51;y<58;y++)r(86,y,1,1,(y+Math.floor(t/140))%3?sky:cream)}
 if(opened){
 box(113,46,28,37,gray);r(115,48,24,32,'#d6ebde')
 for(let y of [56,67,78])r(115,y,24,2,metal)
 sprite(117,48,tomato);sprite(127,48,tomato)
 sprite(118,58,'XXXXX....XXXXX/XWWWX....XYYYX/XWWWX....XWWWX/XBBBX....XRRRX/XBBBX....XRRRX/XBBBX....XRRRX/XWWWX....XWWWX/XXXXX....XXXXX')
 sprite(122,70,'..XXXXXXXX../.XYYYYYYYYX./XYWYWOYWYOX./XOOOOOOOOOX./.XXXXXXXXX..')
 r(140,46,3,37,cream)
 }
 r(2,84,140,1,night?'#26242a':'#d7aab1')
 }
 let timer:number
 const motion=running&&!matchMedia('(prefers-reduced-motion: reduce)').matches
 function loop(){draw(performance.now());if(motion)timer=window.setTimeout(loop,135)}
 const watch=new IntersectionObserver(([e])=>{clearTimeout(timer);if(e.isIntersecting)loop()})
 const theme=new MutationObserver(()=>draw(performance.now()))
 theme.observe(canvas.parentElement!,{attributes:true,attributeFilter:['class']})
 draw(performance.now());watch.observe(canvas)
 return ()=>{watch.disconnect();theme.disconnect();clearTimeout(timer)}
 },[dish,running,water,opened])
 return <canvas className="kitchen" width="144" height="89" ref={node} role="img" aria-label="Pixel kitchen with a simmering pot and rising binary steam"/>
}
