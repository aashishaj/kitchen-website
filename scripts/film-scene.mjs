// Deterministic canvas animation. Coordinates inside the app window are shared by both cuts.
export default async function createScene({portrait,fonts,art}){
  for(const [family,src,style,weight] of fonts){
    const face=new FontFace(family,'url(data:font/woff2;base64,'+src+')',{style,weight})
    document.fonts.add(await face.load())
  }
  const canvas=document.createElement('canvas')
  const W=canvas.width=portrait?900:1600,H=canvas.height=portrait?1500:900
  const ctx=canvas.getContext('2d',{alpha:false}),cx=W/2,cy=H/2
  const ink='#27251f',green='#193f34',leaf='#31664f',sage='#bfd49c',cream='#fff4db',red='#a54024',peach='#ffaf80',line='#d9cfba'
  const clamp=v=>Math.min(1,Math.max(0,v))
  const ease=v=>{v=clamp(v);return v*v*(3-2*v)}
  const mix=(a,b,v)=>a+(b-a)*ease(v)
  const rect=(x,y,w,h,c,r=0)=>{ctx.fillStyle=c;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()}
  const text=(s,x,y,size,color=ink,font='500 '+size+'px DM',align='left')=>{
    ctx.textAlign=align;ctx.fillStyle=color;ctx.font=font;ctx.textBaseline='middle';ctx.fillText(s,x,y)
  }
  const display=(s,x,y,size,color,italic=false,align='center')=>text(s,x,y,size,color,(italic?'italic ':'')+'460 '+size+'px News',align)
  const mono=(s,x,y,size,color,align)=>text(s,x,y,size,color,size+'px Mono',align)
  const bold=(s,x,y,size,color,align)=>text(s,x,y,size,color,'700 '+size+'px DM',align)
  const colors={'#':'#1e1917',W:'#fff2d5',M:'#afa6ad',R:'#ec573a',P:'#ffb275',D:'#a83028',G:'#45834f',L:'#a1cb56',Y:'#ffcb56',O:'#d87b37',S:'#805239'}
  let t=0
  function icon(name,x,y,k,hot=false){
    const rows=art[name].split('/'),width=Math.max(...rows.map(s=>s.length))
    const lid=hot?Math.round((Math.max(0,Math.sin(t*8))**6)*k*.76):0
    rows.forEach((s,j)=>[...s].forEach((v,i)=>{
      if(colors[v])ctx.fillStyle=colors[v]
      if(colors[v])ctx.fillRect(Math.round(x+(i-width/2)*k),Math.round(y+(j-rows.length/2)*k)-(j<6?lid:0),k,k)
    }))
    if(hot)for(let n=0;n<3;n++){
      const f=(t*.74+n*.31)%1
      ctx.save();ctx.globalAlpha*=Math.sin(f*Math.PI)*.88
      for(let m=0;m<6;m++){
        const xx=x+(n-1)*k*3+Math.round(Math.sin(5*f+m*.85))*Math.ceil(k*.42)
        rect(xx,y-k*(6+f*5+m*.35),Math.ceil(k*.56),Math.ceil(k*.45),k>6?cream:leaf)
      }
      ctx.restore()
    }
  }
  function sparkle(x,y,s,c){
    for(const [w,h] of [[1,7],[3,3],[7,1]])rect(x-w*s/2,y-h*s/2,w*s,h*s,c)
  }
  // Cache the woven cloth and paper grain so they don't flicker from frame to frame.
  function backing(dark){
    const b=document.createElement('canvas');b.width=W;b.height=H
    const g=b.getContext('2d')
    g.fillStyle=dark?green:'#f6ebd5';g.fillRect(0,0,W,H)
    const grid=portrait?52:54
    g.fillStyle=dark?'#99bd920b':'#a16c3709'
    for(let i=-grid;i<W;i+=grid*2)g.fillRect(i,0,grid,H)
    for(let i=-grid;i<H;i+=grid*2)g.fillRect(0,i,W,grid)
    const d=g.getImageData(0,0,W,H)
    let seed=129
    for(let i=0;i<d.data.length;i+=4){
      seed=(Math.imul(1664525,seed)+1013904223)>>>0
      const v=(seed/4294967296-.5)*8
      for(let j=0;j<3;j++)d.data[i+j]+=v
    }
    g.putImageData(d,0,0);return b
  }
  const cloth=backing(true),paper=backing(false)
  function title(end){
    ctx.drawImage(cloth,0,0)
    const base=cy-(portrait?200:136)
    const k=portrait?12:10
    const rise=end?ease((t-19.85)/.55):ease(t/.6)
    icon('pot',cx,base+18*(1-rise),k,true)
    for(let i=0;i<4;i++){
      const d=(i%2?1:-1),r=i<2?142:194
      sparkle(cx+d*r,base+(i<2?28:-64)+d*11,2.8+Math.sin(t*3+i*2)*1.1,i<2?sage:peach)
    }
    if(end){
      display('Kitchen',cx,base+(portrait?215:169),portrait?140:136,cream)
      text('Run open-source apps on your device.',cx,base+(portrait?351:281),portrait?36:40,cream,undefined,'center')
    }else{
      display('Paste a link.',cx,base+(portrait?221:159),portrait?98:111,cream)
      display('Get a working app.',cx,base+(portrait?334:275),portrait?85:109,peach,true)
    }
  }
  function pointer(x,y,at,show,leave){
    ctx.save();ctx.globalAlpha*=ease((t-show)/.26)*(1-ease((t-leave)/.27))
    ctx.translate(x,y)
    const k=1-.18*Math.exp(-(((t-at)/.09)**2));ctx.scale(k,k)
    const path=new Path2D('M0 0 L4 45 L15 34 L24 52 L35 46 L25 28 L42 26 Z')
    ctx.fillStyle='#fffdf5';ctx.strokeStyle=ink;ctx.lineJoin='round';ctx.lineWidth=4
    ctx.fill(path);ctx.stroke(path)
    const f=clamp((t-at)/.42)
    ctx.globalAlpha*=1-f;ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,4+f*42,0,Math.PI*2);ctx.stroke()
    ctx.restore()
  }
  function button(label,click){
    const dy=Math.round(4*Math.exp(-(((t-click)/.1)**2)))
    rect(52,310+dy,716,80,green,14)
    bold(label,410,350+dy,portrait?37:32,cream,'center')
  }
  function paste(){
    display('GitHub project',52,140,49,ink,false,'left')
    rect(52,192,716,86,t>4.22?leaf:line,13)
    rect(55,195,710,80,'#fffef9',11)
    if(t<4.87)mono('Paste a project link',78,235,29,'#887c6c')
    else mono('github.com/twentyhq/twenty',78,235,32,ink)
    if(t>4.22&&t<6.7&&Math.floor(t*3.5)%2)rect(t<4.87?74:581,214,3,42,leaf)
    button('Run',7.7)
    const f=(t-5.86)/1.12
    pointer(mix(284,556,f),mix(253,352,f)-24*Math.sin(Math.PI*clamp(f)),7.7,3.73,7.86)
  }
  function setup(){
    const tasks=['Install Twenty','Create the database','Connect and open']
    tasks.forEach((s,i)=>{
      const y=152+i*91,done=t>9+i*1.34,active=t>7.66+i*1.34
      rect(55,y-22,44,44,done?leaf:'#ede6d6',22)
      if(done){
        ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=5;ctx.strokeStyle=cream
        ctx.beginPath();ctx.moveTo(66,y);ctx.lineTo(74,y+8);ctx.lineTo(88,y-8);ctx.stroke()
      }else if(active){
        ctx.strokeStyle=red;ctx.lineWidth=5;ctx.beginPath();ctx.arc(77,y,19,t*6,t*6+4);ctx.stroke()
      }
      text(s,122,y,portrait?37:33,active?ink:'#827969')
    })
    icon('pot',661,245,8,true)
    rect(0,421,820*ease((t-8)/4.05),10,leaf)
  }
  function deal(){
    const sent=t>=15.53,won=t>=18.42
    display('Maple Café',52,150,54,ink,false,'left')
    rect(561,121,208,57,won?sage:'#f4dfbf',29)
    bold(won?'Won':sent?'Quote sent':'Enquiry',665,150,26,won?green:'#773f22','center')
    text('12 bags of House Blend',52,244,31,ink)
    bold('$216',766,244,36,ink,'right')
    if(won){
      rect(52,310,716,80,'#e0e9ca',14)
      bold('Order confirmed',410,350,32,green,'center')
      for(let i=0;i<8;i++){
        const f=clamp((t-18.42)/1.2),angle=i*Math.PI/4
        sparkle(665+Math.cos(angle)*(88+f*106),150+Math.sin(angle)*(40+f*94),4*(1-f),i%2?red:leaf)
      }
    }else button(sent?'Mark as won':'Send quote',sent?18.42:15.53)
    pointer(mix(677,552,(t-14.15)/.9),mix(410,354,(t-14.15)/.9),15.53,14.14,15.65)
    pointer(mix(575,546,(t-17.4)/.68),mix(390,354,(t-17.4)/.68),18.42,17.4,18.55)
  }
  function work(){
    ctx.drawImage(paper,0,0)
    const slide= t<8?0:t<12.47?1:t<15.8?2:3
    const headings=['Paste the GitHub link.','Kitchen sets it up.','Twenty is ready.','The café says yes.']
    const notes=['Let’s set up Twenty, a sales app.','The app runs on your device.','Send Maple Café a quote for 12 bags.','Mark the deal as won.']
    const at=[3.1,8,12.47,15.8][slide],f=ease((t-at)/.35)
    const y=portrait?cy-306:142
    ctx.save();ctx.globalAlpha=.3+f*.7
    display(headings[slide],cx,y+14*(1-f),portrait?68:76,ink)
    text(notes[slide],cx,y+(portrait?100:81),portrait?39:35,green,undefined,'center')
    ctx.restore()
    ctx.save()
    ctx.translate(cx,portrait?cy+82:511)
    const scale=portrait?.985:1.025
    ctx.scale(scale,scale);ctx.translate(-410,-215)
    rect(0,10,820,430,'#5e45222c',26);rect(-2,-2,824,434,'#635849',27);rect(0,0,820,430,'#fffbef',25)
    ctx.beginPath();ctx.roundRect(0,0,820,430,25);ctx.clip()
    rect(0,0,820,80,'#eee4d1');rect(0,78,820,2,line)
    icon(t<12.47?'pot':'mug',66,40,3)
    bold(t<12.47?'Kitchen':'Twenty',109,41,31,ink)
    mono(t<12.47?'DEMO':'SAMPLE DATA',767,41,21,green,'right')
    ctx.save()
    const change=t<8?3.1:t<12.47?8:12.47
    ctx.globalAlpha=.18+.82*ease((t-change)/.34)
    ctx.translate(0,14*(1-ease((t-change)/.34)))
    if(t<8)paste();else if(t<12.47)setup();else deal()
    ctx.restore();ctx.restore()
  }
  return (time)=>{
    t=time
    ctx.save()
    if(t<2.84||t>=20.4)title(t>10)
    else if(t>=3.38&&t<19.78)work()
    else{
      const end=t>10
      if(end)work();else title(false)
      const r=Math.hypot(cx,cy)*ease((t-(end?19.78:2.84))/(end?.62:.54))
      ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.clip()
      if(end)title(true);else work()
    }
    ctx.restore()
    return canvas.toDataURL('image/jpeg',.97).split(',')[1]
  }
}
