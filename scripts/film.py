# Run from the project root with Pillow and ffmpeg. Generates original motion graphics.
from PIL import Image, ImageDraw, ImageFont
from functools import lru_cache
import subprocess,math
@lru_cache(None)
def font(size,style):
    name=['dm-sans-latin-wght-normal','fraunces-latin-full-italic','ibm-plex-mono-latin-400-normal'][style]
    f=ImageFont.truetype('public/'+name+'.woff2',size)
    if style<2:f.set_variation_by_axes([590] if style==0 else [92,450,0,1])
    return f
ink='#141513';cream='#faf1de';sage='#b9c69a';clay='#efa27d';muted='#bcb7ad'
def txt(x,y,s,size,color=cream,style=0):
    d.text((x,y),s,font=font(size,style),anchor='lm',fill=color)
def rect(x,y,w,h,c,r=0):
    d.rounded_rectangle((x,y,x+w,y+h),r,c)
def pot(x,y,k):
    for j,line in enumerate(['      rr','     rpp r','  rrrrrrrrrrr',' rwwwwrrrrrrrd','ddddddddddddddd',' rrrrrrrrrrrrd','rrprrrrrrrrrrdd','drprrrrrrrrrrdd',' rprrrrrrrrrrd',' rrrrrrrrrrrrd','  ddddddddddd']):
        for i,v in enumerate(line):
            if v!=' ':rect(x+k*i,y+k*j,k,k,{'d':'#a84530','r':'#df6544','w':'#ffe6b5','p':'#ffac72'}[v])
def ease(t):return 1-(1-min(max(t,0),1))**3
def check(x,y):
    d.line([(x,y),(x+12,y+13),(x+36,y-15)],fill='#47744b',width=7)
def pointer(x,y):
    d.polygon([(x,y),(x+12,y+71),(x+31,y+48),(x+53,y+79),(x+66,y+70),(x+43,y+40),(x+72,y+36)],fill=cream,outline=ink,width=4)
scenes=[
('Paste a link.','Get a working app.','Run open-source software','on your own computer.'),
('Start with','a GitHub link.','Need a private CRM?','Paste the link for Twenty.'),
('Click Run.','Kitchen cooks.','Kitchen sets up the database','and connects the services.'),
('Your CRM','is ready.','Track a lead from the first','call to a signed deal.'),
('One setup.','More possibilities.','Try a wiki for your team or','a dashboard for your data.')]
proc=subprocess.Popen('ffmpeg -loglevel error -y -f rawvideo -pix_fmt rgb24 -s 1920x1080 -r 24 -i - -c:v libx264 -threads 5 -crf 15 -preset veryfast -pix_fmt yuv420p -movflags +faststart public/kitchen.mp4'.split(),stdin=subprocess.PIPE)
for frame in range(600):
    t=frame/24;n=int(t/5);u=t%5
    img=Image.new('RGB',(1920,1080),ink);d=ImageDraw.Draw(img)
    pot(109,88,5);txt(208,112,'Kitchen',52)
    txt(1525,112,['INTRODUCTION','01 / PROJECT','02 / SETUP','03 / WORKSPACE','MORE TO TRY'][n],29,sage,2)
    y=int(48*(1-ease(u*1.8))) if n else 0
    a,b,c,e=scenes[n];txt(105,402+y,a,105);txt(101,524+y,b,100,clay,1)
    txt(110,682+y,c,49,cream);txt(110,749+y,e,49,cream)
    for j in range(5):
        rect(110+342*j,975,326,5,'#45453f')
        if j<=n:rect(110+342*j,975,326 if j<n else 326*u/5,5,clay)
    if n==0:
        pot(1204,483,32)
        for i in range(3):
            for j in range(8):
                s=(j*26+u*95+i*28)%222
                txt(1320+i*105+17*math.sin(i+s/26),435-s,str((i+j)%2),27,tuple(int(q*(1-s/265)) for q in [230,213,186]),2)
    else:
        x=1020;y=277+int(55*(1-ease(u*2)))
        rect(x,y,790,532,cream,30)
        for j,col in enumerate([clay,'#dec188',sage]):rect(x+36+j*34,y+36,19,19,col,10)
        txt(x+168,y+46,['','Kitchen','Kitchen','Twenty   /   Sample pipeline','Kitchen'][n],31,ink)
        rect(x,y+90,790,1,'#d5ccbb')
        if n==1:
            txt(x+45,y+171,'GitHub project',43,ink)
            rect(x+42,y+225,706,92,'#e8dfcf',14)
            txt(x+69,y+270,'github.com/twentyhq/twenty'[:max(0,int((u-.5)*14))]+'|',36,ink,2)
            rect(x+42,y+378,706,97,sage if u<3.65 else clay,17)
            txt(x+342,y+426,'Run',44,ink)
            pointer(x+471+225*(1-ease(u-2.5)),y+435+120*(1-ease(u-2.5)))
        elif n==2:
            for j,line in enumerate(['Create local database','Connect services','Start Twenty']):
                v=y+171+105*j
                if u>j*1.25+.9:check(x+57,v)
                else:rect(x+62,v-11,22,22,'#d4caba',11)
                txt(x+130,v,line,40,ink)
            rect(x+55,y+465,675,10,'#dfd7ca');rect(x+55,y+465,min(675,160*u),10,'#718257')
        elif n==3:
            txt(x+48,y+175,'Acorn Studio',54,ink)
            i=min(2,int(u/1.55));txt(x+53,y+256,['New lead','Proposal sent','Won'][i],40,'#46614a')
            for j in range(3):rect(x+53+j*230,y+330,214,12,'#768c59' if j<=i else '#d9cfbb',6)
            rect(x+49,y+390,692,91,sage,15);txt(x+225,y+436,['Send proposal','Mark as won','Deal closed'][i],42,ink)
            if i<2:pointer(x+527,y+446+10*math.cos(4*u))
            else:check(x+500,y+437)
        else:
            for j,(app,label) in enumerate([('Twenty','CRM'),('Outline','Team wiki'),('Metabase','Dashboards')]):
                yy=y+170+j*132
                if j==int(u/1.67):rect(x+29,yy-50,730,100,sage,12)
                txt(x+57,yy,app,43,ink);txt(x+450,yy,label,37,ink)
    if frame==8:img.save('public/kitchen-poster.jpg',quality=96)
    proc.stdin.write(img.tobytes())
proc.stdin.close()
assert proc.wait()==0
