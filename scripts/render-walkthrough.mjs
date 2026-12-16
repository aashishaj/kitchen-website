// Run from Kitchen with Playwright (Chromium) and FFmpeg available. No dev server needed.
import {createRequire} from 'node:module'
import {readFileSync,writeFileSync,mkdtempSync,rmSync,copyFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {spawn,execFileSync} from 'node:child_process'
import {once} from 'node:events'
import scene from './film-scene.mjs'
import score from './film-score.mjs'
const {chromium}=createRequire(import.meta.url)('playwright')
const ff=process.env.FFMPEG||'ffmpeg'
const preview=process.argv.includes('--preview')
const root=mkdtempSync(join(tmpdir(),'kitchen-film-'))
const fonts=[['News','fraunces-latin-full-normal'],['News','fraunces-latin-full-italic'],['DM','dm-sans-latin-wght-normal'],['Mono','ibm-plex-mono-latin-400-normal']].map(([family,file])=>[family,readFileSync('public/'+file+'.woff2').toString('base64'),file.endsWith('italic')?'italic':'normal',family==='Mono'?'400':'100 900'])
const source=readFileSync('app/sprites.tsx','utf8')
const art=Object.fromEntries(['pot','mug'].map(name=>[name,source.match(new RegExp(name+":'([^']+)'"))[1]]))
const browser=await chromium.launch()
console.log(root)
try{
 if(!preview)writeFileSync(join(root,'music.pcm'),score())
 await Promise.all([false,true].map(async portrait=>{
  const page=await browser.newPage()
  await page.addScriptTag({content:'window.createScene='+scene.toString()})
  await page.evaluate(async opts=>{window.render=await window.createScene(opts)},{fonts,art,portrait})
  const name=portrait?'kitchen-portrait':'kitchen-walkthrough'
  const frame=async time=>Buffer.from(await page.evaluate(v=>window.render(v),time),'base64')
  if(preview){
   for(const t of [1.5,5.5,10,14,17,19,22])writeFileSync(join(root,name+t+'.jpg'),await frame(t))
   return
  }
  const output=join(root,name+'.mp4')
  const encoder=spawn(ff,['-loglevel','error','-f','image2pipe','-framerate','30','-vcodec','mjpeg','-i','pipe:0','-f','s16le','-ar','44100','-ac','1','-i',join(root,'music.pcm'),'-c:v','libx264','-pix_fmt','yuv420p','-crf','16','-preset','fast','-threads','4','-c:a','aac','-b:a','112k','-movflags','+faststart',output],{stdio:['pipe','inherit','inherit']})
  const done=once(encoder,'close')
  for(let i=0;i<720;i++){
   if(!encoder.stdin.write(await frame(i/30)))await once(encoder.stdin,'drain')
  }
  encoder.stdin.end()
  if((await done)[0]!==0)throw Error('FFmpeg failed')
  if(!portrait)execFileSync(ff,['-loglevel','error','-i',output,'-t','2.7','-vf','crop=326:222:636:184,scale=224:-2,fps=15','-an','-movflags','+faststart',join(root,'kitchen-tv.mp4')])
  const poster=portrait?'walkthrough-portrait.jpg':'walkthrough.jpg'
  execFileSync(ff,['-loglevel','error','-ss','1','-i',output,'-frames:v','1','-q:v','2',join(root,poster)])
  console.log(name,'encoded')
 }))
 if(!preview){
  for(const file of ['kitchen-portrait.mp4','kitchen-walkthrough.mp4','kitchen-tv.mp4','walkthrough.jpg','walkthrough-portrait.jpg'])copyFileSync(join(root,file),'public/'+file)
  rmSync(root,{recursive:true})
 }
}finally{await browser.close()}
