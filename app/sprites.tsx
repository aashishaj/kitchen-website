'use client'
import {useRef,useLayoutEffect} from 'react'
const icons={
 pot:'       ##/      #YY#/   ###DDDD###/  #RRRRRRRRRR#/ #PPPPPPPPPPPP#/ ##############/###RRRRRRRRRR###/#D#RWRRRRRRRD#D#/###RPRRRRRRRD###/  #RPRRRRRRRD#/  #RRRRRRRRRD#/  #DDDDDDDDDD#/   ##########',
 bell:'      ####/     #WWYY#/      ####/       SO/     ######/   ##YYYYYY##/  #YYWWYYYOOS#/  #YWWYYYYYOS#/ #YYWYYYYYYOOS#/#YYYYYYYYYYYOSS#/################/#SSSSSSSSSSSSSS#/ #RRRRRRRRRRDD#/################',
 ticket:'  ############/ #WWWWWWWWWWWW#/#WWRRRRRRRRRRW#/#WWWWWWWWWWWWW#/#WWSSSSWWSSSWW#/#WWWWWWWWWWWWW#/#WWSSSSSSSSSWW#/#WWWWWWWWWWWWW#/#WWSSSSWWWSSWW#/#WWWWWWWWWWWWW#/#WWRRRRRRRRRWW#/#WWWWWWWWWWWWW#/#W####WW###WW##/##    ##   ##',
 plate:'      #GG#/   ###GLG###/  #RRRRGRRRR#/ #RWWRRRRRRRD#/#RRWRRRRRRRRDD#/#RRRRRRRRRRRDD#/#DRRRRRRRRRDDD#/##DDRRRRRDDDD##/#W###########W#/ #WWWWWWWWWWW#/  #MMMMMMMMM#/   #########',
 moon:'     ####/   ##YY#/  #YYW#/ #YYW#/ #YYY#/ #YYY#      #/#YYYYY#    #Y#/#YYYYYY####YY#/ #YYYYYYYYYY#/  #OYYYYYYO#/   ##OOOO##/     ####',
 sun:'      YY/  Y   YY   Y/   Y      Y/     YYYY/    YYYYYY/   YYYYYYYY/YY YYYYYYYY YY/YY YYYYYYYY YY/   YYYYYYYY/    YYYYYY/     YYYY/   Y      Y/  Y   YY   Y/      YY',
 mug:'      M   M/     M   M/      M   M/    ##########/   #OOOOOOOOOO#/   #WWWWWWWWWW###/   #WWWWWWWWWM#W#/   #WWRRWRRWWM#W#/   #WWRRRRRWWM##/   #WWWRRRWWWM#/   #MWWWRWWWM#/    #########/#MMMMMMMMMMMMMM#/  ############',
 heart:'  ###    ###/ #RRR#  #RRR#/#RWPRR##RRRRR#/#RPRRRRRRRRRD#/#RRRRRRRRRRRD#/ #RRRRRRRRRD#/  #RRRRRRRD#/   #RRRRRD#/    #RRRD#/     #RD#/      ##',
 disk:' #############/#BBWWWWWWWSBB#/#BBWWWWWWWSBB#/#BBWWWWWWWSBB#/#BBMMMMMMMSBB#/#BBBBBBBBBBBB#/#BBBBBBBBBBBB#/#B##########B#/#B#MMMSMSMM#B#/#B#MMMSMSMM#B#/#B#MMMSMSMM#B#/#B#MMMMMMMM#B#/ ############',
 toast:'   ##########/ ##YYYYYYYYYY##/#OYYYYYYYYYYYYO#/#OYWWWWWWWWWWYO#/#OYWWWWWWWWWWYO#/ #YWW##WW##WWY#/ #YWW##WW##WWY#/ #YWWWWWWWWWWY#/ #YWWWRRRRWWWY#/ #OYYWWWWWWYYO#/ #OOOOOOOOOOOO#/  ############',
 sound:'      W/     WW   W/    WWW    W/WWWWWWW  W  W/WWWWWWW   W W/WWWWWWW   W W/WWWWWWW  W  W/    WWW    W/     WW   W/      W',
 mute:'      W/     WW/    WWW/WWWWWWW  R  R/WWWWWWW   RR/WWWWWWW   RR/WWWWWWW  R  R/    WWW/     WW/      W'
}
export type Icon=keyof typeof icons
export function Sprite({name}:{name:Icon}){
 const ref=useRef<HTMLCanvasElement>(null)
 useLayoutEffect(()=>{
 const c=ref.current!,g=c.getContext('2d')!,rows=icons[name].split('/')
 const colors:Record<string,string>={'#':'#15131b',W:'#fff2d5',M:'#afa6ad',R:'#fb5634',P:'#ffb275',D:'#ae302c',G:'#45834f',L:'#a1cb56',Y:'#ffcb56',O:'#d87b37',S:'#805239',B:'#7189ad'}
 g.clearRect(0,0,18,18)
 rows.forEach((row,y)=>[...row].forEach((v,x)=>{if(colors[v]){g.fillStyle=colors[v];g.fillRect(x+Math.floor((18-Math.max(...rows.map(r=>r.length)))/2),y+Math.floor((18-rows.length)/2),1,1)}}))
 },[name])
 return <canvas aria-hidden="true" className="sprite" ref={ref} width="18" height="18"/>
}
let audio:AudioContext|undefined
export function chime(bell=false){
 try{
 const a=audio??=new AudioContext()
 void a.resume()
 ;(bell?[988,1976,2964]:[392,523,659]).forEach((f,j)=>{
 const t=a.currentTime+(bell?0:j*.08),o=a.createOscillator(),g=a.createGain()
 o.type=bell?'sine':'triangle';o.frequency.value=f;g.gain.setValueAtTime(.07/(1+j),t);g.gain.exponentialRampToValueAtTime(.0001,t+(bell?1.9:.29));o.connect(g).connect(a.destination);o.start(t);o.stop(t+2)
 })
 }catch{}
}
