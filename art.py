import random as r,math
r.seed(12)
f=open('public/island.svg','w');p=lambda x:print(x,file=f)
p('''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 960"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#191737"/><stop offset=".32" stop-color="#694397"/><stop offset=".53" stop-color="#f27691"/><stop offset=".64" stop-color="#ffaf75"/><stop offset=".83" stop-color="#633e80"/><stop offset="1" stop-color="#19172f"/></linearGradient><radialGradient id="glow"><stop stop-color="#ffcf82"/><stop offset="1" stop-color="#ff896e" stop-opacity="0"/></radialGradient></defs><path fill="url(#sky)" d="M0 0H800V960H0Z"/><circle cx="510" cy="458" r="340" fill="url(#glow)"/><circle cx="510" cy="458" r="128" fill="#fff0c8"/>''')
for i in range(150):
 x,y=r.randrange(800),r.randrange(450);a=r.choice([1,1,1,2,3]);p(f'<path fill="#fff3d7" opacity=".8" d="M{x} {y}l{a} -{a*2} {a} {a*2} {a*2} {a} -{a*2} {a} -{a} {a*2} -{a} -{a*2} -{a*2} -{a}Z"/>')
for i in range(25):
 x,y=r.randrange(-100,800),r.randrange(240,710);p('<g opacity=".32" fill="#ffabb0">');
 for j in range(5):p(f'<rect x="{x+r.randrange(-100,60)}" y="{y+8*j}" width="{r.randrange(40,190)}" height="8"/>')
 p('</g>')
for level,c in enumerate(['bf648c','864d89','563779','312859','221e43']):
 for x in range(0,810,16):
  y=550+level*59+int(48*math.sin(x/75+level)+r.randrange(-16,16));p(f'<path fill="#{c}" d="M{x} {y}h16V960h-16Z"/>')
def block(x,y,w,h,colors):
 a,b,c=colors.split();d=w*.48;p(f'<path fill="#{b}" d="M{x-w} {y}l{w} {d}v{h}l-{w} -{d}Z"/><path fill="#{c}" d="M{x+w} {y}l-{w} {d}v{h}l{w} -{d}Z"/><path fill="#{a}" d="M{x-w} {y}l{w} -{d} {w} {d} -{w} {d}Z"/>')
def island(cx,cy,s,n):
 def box(i,j,z,h,c):block(cx+(i-j)*s,cy+(i+j)*s*.48-z*s,s+.45,s*h,c)
 cells=sorted([(i,j) for i in range(-n,n+1) for j in range(-n,n+1) if i*i+j*j<n*n+2],key=sum)
 for i,j in cells:
  h=int((n-math.hypot(i,j))*.85+r.uniform(1.4,3.8));
  for k in range(h,0,-1):box(i,j,-k*.8,.84,r.choice(['684071 38265b 593172','734275 28224d 482866','8f4d76 50305e 793969','65416b 372657 4c2d68']))
  box(i,j,0,.83,r.choice(['ffa35d a84b60 d75a50','ffb85e b3515b ee7346','ff9157 a34357 de5956','ffce76 bf6058 f47747']) if i!=1 else '77e5fc 318bdc 50c7fb')
  if i==1 and (i,j+1) not in cells:
   for t in range(5):p(f'<rect x="{cx+(i-j-1+t/5)*s}" y="{cy+(i+j+t/5)*s*.48}" width="{s/5+1}" height="{s*r.uniform(4,7)}" fill="{r.choice(["#4fd5ff","#73e8fc","#439bed"])}"/>')
 for i,j in cells:
  if i==1:continue
  if (i,j) in [(-2,0),(-3,2),(2,-2),(3,-1),(-1,-2)] or n==2 and i==j==0:
   a=2.2 if (i,j)==(-2,0) else r.uniform(.65,1.25);x=cx+(i-j)*s;y=cy+(i+j)*s*.48;block(x,y-2*a*s,s*.27,2*a*s,'fc8f53 3f2447 813451')
   for k in range(4):block(x,y-(1.65+k*.86)*a*s,s*a*(1.53-.32*k),a*s*.94,['ff8051 8a295c e6424e','ff9753 b82958 f74646','ffb455 c93550 ff643c','ffd16d df4246 ff7842'][k])
  elif r.random()<.35:block(cx+(i-j)*s,cy+(i+j)*s*.48-s*.4,s*.32,s*.47,'ffe98c c94e54 f98848')
island(72,450,14,2);island(721,493,12,2);island(393,552,35,5)
for x,y in [(171,610),(610,675),(546,740),(265,709),(635,324),(148,526)]:block(x,y,r.randint(9,20),18,'ffb264 5e3476 b54763')
p('</svg>')