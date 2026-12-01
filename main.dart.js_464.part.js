((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,L,M,K,N,O,P,G,H,E,Q,A={
cut(d){return new A.z_(null)},
z_:function z_(d){this.a=d},
Z1:function Z1(d,e){var _=this
_.w=d
_.x=e
_.y=null
_.z=!0
_.Q=null
_.d=$
_.c=_.a=null},
bun:function bun(d){this.a=d},
buc:function buc(d){this.a=d},
bud:function bud(d,e,f){this.a=d
this.b=e
this.c=f},
bue:function bue(d,e){this.a=d
this.b=e},
buf:function buf(d){this.a=d},
bui:function bui(d){this.a=d},
buj:function buj(){},
buk:function buk(d){this.a=d},
buh:function buh(d){this.a=d},
bul:function bul(d){this.a=d},
bug:function bug(d,e){this.a=d
this.b=e},
bum:function bum(d,e){this.a=d
this.b=e}},D,R,S
J=c[1]
B=c[0]
C=c[2]
F=c[111]
I=c[103]
L=c[194]
M=c[199]
K=c[200]
N=c[201]
O=c[195]
P=c[143]
G=c[152]
H=c[73]
E=c[267]
Q=c[266]
A=a.updateHolder(c[44],A)
D=c[268]
R=c[144]
S=c[135]
A.z_.prototype={
V(){return new A.Z1(E.IC,D.b_x)}}
A.Z1.prototype={
gui(){var x=this.gN().n(0,$.ad(),y.l)
x=x==null?null:x.as
return x==null?"":x},
ag(){this.au()
$.aw.rx$.push(new A.bun(this))},
uh(){var x=0,w=B.t(y.v),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l
var $async$uh=B.o(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.gui().length===0){r.t(new A.buc(r))
x=1
break}u=4
x=7
return B.h(L.dc.vz(0,r.gui()),$async$uh)
case 7:q=e
x=8
return B.h(E.fY.vz(0,r.gui()),$async$uh)
case 8:p=e
if(r.c!=null)r.t(new A.bud(r,q,p))
s.push(6)
x=5
break
case 4:u=3
l=t.pop()
m=B.Q(l)
if(m instanceof B.at){o=m
if(r.c!=null)r.t(new A.bue(r,o))}else throw l
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.t(new A.buf(r))
x=s.pop()
break
case 6:case 1:return B.q(v,w)
case 2:return B.p(t.at(-1),w)}})
return B.r($async$uh,w)},
ayR(d){var x=this,w=x.c
w.toString
B.K(w,"Invoice "+d.b+" created: "+B.G(d.x)+" for "+d.as.length+" challan(s).",C.cd)
w=x.c
w.toString
H.bZg(w,d,x.gUh(),x.gui())
x.uh()},
Jh(d){return this.aS3(d)},
aS3(d){var x=0,w=B.t(y.v),v=1,u=[],t=this,s,r,q,p,o
var $async$Jh=B.o(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.h(E.fY.bA(0,d.a,t.gui()),$async$Jh)
case 6:s=f
q=t.c
if(q!=null)H.bZg(q,s,t.gUh(),t.gui())
v=1
x=5
break
case 3:v=2
o=u.pop()
q=B.Q(o)
if(q instanceof B.at){r=q
q=t.c
if(q!=null)B.K(q,r.a,C.bc)}else throw o
x=5
break
case 2:x=1
break
case 5:return B.q(null,w)
case 1:return B.p(u.at(-1),w)}})
return B.r($async$Jh,w)},
H(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j="Inter",i=l.y,h=l.x
if(!(i==null)){i=J.b6(h,new A.bui(l))
h=B.U(i,i.$ti.i("D.E"))}i=y.u
x=B.a([D.X3],i)
if(l.z)x.push(C.dY)
else{w=l.Q
if(w!=null)x.push(B.mF(B.L(k,!1,k,k,k,k,k,"Try again",l.gUh(),C.G,C.aa),!1,k,w,"Could not load invoices"))
else{w=l.y
if(w==null)w=""
v=B.a([""],y.A)
u=y.w
C.e.u(v,J.bg(l.w,new A.buj(),u))
u=F.kT(B.H(B.a([B.aL(S.cW(!0,new A.buk(l),v,"Reseller",new A.bul(l),w,u),k,320),C.ax,H.c91(l.gayQ(),l.y,l.gui())],i),C.ae,k,C.o,C.v),!0,k,"Create invoice from challans")
w=l.y==null?"All invoices":"Invoices of this reseller"
v=B.a([],y.x)
for(t=J.W(h);t.m();){s=t.gv(t)
r=s.b
q=$.d?C.w:C.t
q=new B.z(!0,q,k,j,k,k,11.8,C.F,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k)
q=B.e(r,k,2,C.a_,k,k,q.a4(k),k,k)
r=s.d
p=$.d?C.w:C.t
p=new B.z(!0,p,k,j,k,k,13.5,C.n,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k)
p=B.e(r,k,2,C.a_,k,k,p.a4(k),k,k)
r=I.eV(s.e)
o=I.eV(s.f)
n=$.d?C.w:C.t
n=new B.z(!0,n,k,j,k,k,13.5,C.n,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k)
n=B.e(r+" \u2013 "+o,k,2,C.a_,k,k,n.a4(k),k,k)
o=B.G(s.x)
r=$.d?C.w:C.t
r=new B.z(!0,r,k,j,k,k,13.5,C.n,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k)
r=B.e(o,k,2,C.a_,k,k,r.a4(k),k,k)
o=s.Q
if(o==="Paid")m=G.bG
else m=o==="Cancelled"?G.cU:G.c3
v.push(B.a([q,p,n,r,new P.bk(o,m,k),new B.fB("View",k,new A.bum(l,s),C.aa,C.am,!1,k,k,k,k,k)],i))}C.e.u(x,B.a([u,O.cc,F.kT(new F.hG(D.aYz,v,760,!1,"No invoices yet.",k),!1,k,w)],i))}}return B.H(x,C.B,k,C.o,C.v)}}
var z=a.updateTypes(["ab<~>()","~(v7)","x(t2)","b(e8)","x(e8)"])
A.bun.prototype={
$1(d){return this.a.uh()},
$S:4}
A.buc.prototype={
$0(){var x=this.a
x.z=!1
x.Q="Sign in with a backend account to make invoices."},
$S:0}
A.bud.prototype={
$0(){var x=this.a
x.w=this.b
x.x=this.c
x.Q=null},
$S:0}
A.bue.prototype={
$0(){return this.a.Q=this.b.a},
$S:0}
A.buf.prototype={
$0(){return this.a.z=!1},
$S:0}
A.bui.prototype={
$1(d){return d.c===this.a.y},
$S:z+2}
A.buj.prototype={
$1(d){return d.a},
$S:z+3}
A.buk.prototype={
$1(d){return d.length===0?"All resellers":J.AR(this.a.w,new A.buh(d)).c},
$S:5}
A.buh.prototype={
$1(d){return d.a===this.a},
$S:z+4}
A.bul.prototype={
$1(d){var x=this.a
return x.t(new A.bug(x,d))},
$S:7}
A.bug.prototype={
$0(){var x=this.b
if((x==null?"":x).length===0)x=null
return this.a.y=x},
$S:0}
A.bum.prototype={
$0(){return this.a.Jh(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_0u,w=a._instance_1u
var v
x(v=A.Z1.prototype,"gUh","uh",0)
w(v,"gayQ","ayR",1)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.z_,B.dq)
x(A.Z1,B.dj)
w(B.bC,[A.bun,A.bui,A.buj,A.buk,A.buh,A.bul])
w(B.cm,[A.buc,A.bud,A.bue,A.buf,A.bug,A.bum])})()
B.bA(b.typeUniverse,JSON.parse('{"z_":{"R":[],"f":[]},"Z1":{"af":["z_"]}}'))
var y={x:B.C("l<i<f>>"),A:B.C("l<b>"),u:B.C("l<f>"),w:B.C("b"),l:B.C("bS?"),v:B.C("~")};(function constants(){var x=a.makeConstList
D.X3=new R.dn("Reseller Invoices","Select the delivery challans to invoice once their returns are confirmed. Challans of one reseller become one invoice.",C.aV,null)
D.aYz=x([E.y1,Q.rb,M.y2,K.hO,K.mG,N.y3],B.C("l<bL>"))
D.b_x=x([],B.C("l<t2>"))})()};
(a=>{a["mK9P+5mLLG69U5IL8fyR98OWoGw="]=a.current})($__dart_deferred_initializers__);