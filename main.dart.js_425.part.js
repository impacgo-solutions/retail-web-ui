((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,G,B={
chv(d){var x,w,v=d.c
v=C.f.C(v).length!==0?v:d.b
x=y.s
w=y.U
return new E.k6(v,A.a([new A.ak(A.a([d.e,d.f],x),new B.bT_(),w).al(0,", "),new A.ak(A.a([new A.ak(A.a([d.r,d.w],x),new B.bT0(),w).al(0,", "),d.x],x),new B.bT1(),w).al(0," - ")],x),d.d,"")},
c6j(d,e,f){var x=A.cx(J.b6(f,new B.bSA(d)))
if(x==null)return new E.k6(e,C.cl,"","")
return new E.k6(x.c+" \xb7 "+x.d,A.a([x.gxN(),x.gmo(0)],y.s),x.w,"")},
cgq(d){var x,w,v,u,t,s,r=A.a([],y.f)
for(x=d.length,w=0;w<d.length;d.length===x||(0,A.y)(d),++w){v=d[w]
u=v.y
t=v.c
if(u.length===0)u=t
else{s=v.Q
s=s.length===0?"":", exp "+F.l4(s)
s=t+" (Batch "+u+s+")"
u=s}r.push(new E.oM(u,v.b,"",v.e,v.d,v.r))}return r},
bT_:function bT_(){},
bT0:function bT0(){},
bT1:function bT1(){},
bSA:function bSA(d){this.a=d},
qR:function qR(d,e,f){this.c=d
this.d=e
this.a=f},
Jd:function Jd(d,e,f){this.c=d
this.d=e
this.a=f},
aTS:function aTS(d){this.a=d},
je(d){var x
if(typeof d=="number")x=d
else{x=H.ee(A.j(d))
if(x==null)x=0}return x},
cd7(d){var x,w,v,u,t,s,r,q,p,o,n=J.V(d),m=n.h(d,"item_id")
m=m==null?"":A.j(m)
x=n.h(d,"code")
x=x==null?"":A.j(x)
w=n.h(d,"name")
w=w==null?"":A.j(w)
v=n.h(d,"uom")
v=v==null?"":A.j(v)
u=B.je(n.h(d,"qty"))
t=B.je(n.h(d,"mrp"))
s=B.je(n.h(d,"cost"))
r=B.je(n.h(d,"value"))
q=J.m(n.h(d,"has_batch"),!0)
p=n.h(d,"batch_no")
p=p==null?"":A.j(p)
o=n.h(d,"mfg_date")
o=o==null?"":A.j(o)
n=n.h(d,"expiry_date")
return new A.mi(m,x,w,v,u,t,s,r,q,p,o,n==null?"":A.j(n))},
aTM(a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=J.V(a3),a2=a1.h(a3,"id")
a2=a2==null?"":A.j(a2)
x=a1.h(a3,"entry_no")
x=x==null?"":A.j(x)
w=a1.h(a3,"warehouse_id")
w=w==null?"":A.j(w)
v=a1.h(a3,"warehouse")
v=v==null?"":A.j(v)
u=a1.h(a3,"entry_date")
u=u==null?"":A.j(u)
t=a1.h(a3,"source")
t=t==null?"":A.j(t)
A.w(a1.h(a3,"transfer_id"))
s=a1.h(a3,"transfer_no")
s=s==null?"":A.j(s)
r=a1.h(a3,"delivered_by")
r=r==null?"":A.j(r)
q=a1.h(a3,"delivered_phone")
q=q==null?"":A.j(q)
p=a1.h(a3,"vehicle_no")
p=p==null?"":A.j(p)
o=a1.h(a3,"reference_no")
o=o==null?"":A.j(o)
n=a1.h(a3,"received_by")
n=n==null?"":A.j(n)
m=a1.h(a3,"received_phone")
m=m==null?"":A.j(m)
l=a1.h(a3,"note")
l=l==null?"":A.j(l)
k=a1.h(a3,"status")
k=k==null?"":A.j(k)
j=a1.h(a3,"created_by")
j=j==null?"":A.j(j)
i=a1.h(a3,"created_at")
i=A.iY(i==null?"":A.j(i))
i=i==null?null:i.iv()
h=C.q.aw(B.je(a1.h(a3,"items")))
g=B.je(a1.h(a3,"qty"))
f=B.je(a1.h(a3,"value"))
e=C.q.aw(B.je(a1.h(a3,"batches")))
d=A.a([],y.w)
a1=y.g.a(a1.h(a3,"lines"))
a1=J.W(a1==null?C.ab:a1)
a0=y.P
while(a1.m())d.push(B.cd7(a0.a(a1.gv(a1))))
return new B.hW(a2,x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d)},
aTY(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=J.V(a1),a0=d.h(a1,"id")
a0=a0==null?"":A.j(a0)
x=d.h(a1,"no")
x=x==null?"":A.j(x)
w=d.h(a1,"date")
w=w==null?"":A.j(w)
v=d.h(a1,"from_warehouse_id")
v=v==null?"":A.j(v)
u=d.h(a1,"from_name")
u=u==null?"":A.j(u)
t=d.h(a1,"to_warehouse_id")
t=t==null?"":A.j(t)
s=d.h(a1,"to_name")
s=s==null?"":A.j(s)
r=d.h(a1,"status")
r=r==null?"":A.j(r)
q=d.h(a1,"delivered_by")
q=q==null?"":A.j(q)
p=d.h(a1,"delivered_phone")
p=p==null?"":A.j(p)
o=d.h(a1,"vehicle_no")
o=o==null?"":A.j(o)
n=d.h(a1,"note")
n=n==null?"":A.j(n)
m=d.h(a1,"received_by")
m=m==null?"":A.j(m)
l=d.h(a1,"received_phone")
l=l==null?"":A.j(l)
k=d.h(a1,"received_at")
k=A.iY(k==null?"":A.j(k))
k=k==null?null:k.iv()
j=d.h(a1,"created_by")
j=j==null?"":A.j(j)
i=C.q.aw(B.je(d.h(a1,"items")))
h=B.je(d.h(a1,"qty"))
g=B.je(d.h(a1,"value"))
C.q.aw(B.je(d.h(a1,"batches")))
f=A.a([],y.w)
d=y.g.a(d.h(a1,"lines"))
d=J.W(d==null?C.ab:d)
e=y.P
while(d.m())f.push(B.cd7(e.a(d.gv(d))))
return new B.fX(a0,x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f)},
hW:function hW(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.w=j
_.x=k
_.y=l
_.z=m
_.Q=n
_.as=o
_.at=p
_.ax=q
_.ay=r
_.ch=s
_.CW=t
_.cx=u
_.cy=v
_.db=w
_.dx=x
_.dy=a0},
fX:function fX(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o
_.as=p
_.at=q
_.ax=r
_.ay=s
_.ch=t
_.CW=u
_.cx=v
_.db=w},
Je:function Je(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Jh:function Jh(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aTL:function aTL(){}},D,E,H
J=c[1]
A=c[0]
C=c[2]
F=c[112]
G=c[164]
B=a.updateHolder(c[78],B)
D=c[215]
E=c[97]
H=c[141]
B.qR.prototype={
H(d){var x=null
return new A.X(this.d,A.e(this.c,x,x,x,x,x,A.k(x,x,x,x,16,C.F).c2(14.5,C.a5),x,x),x)}}
B.Jd.prototype={
H(d){return new A.lk(new B.aTS(this),null,this.c,null)}}
B.hW.prototype={
gG3(){switch(this.f){case"transfer":var x=this.w
x=x.length===0?"Transfer":"Transfer "+x
break
case"production":x="Production"
break
default:x="Other"
break}return x}}
B.fX.prototype={}
B.Je.prototype={}
B.Jh.prototype={}
B.aTL.prototype={
MH(d,e){return this.b26(d,e)},
b26(d,e){var x=0,w=A.t(y.G),v,u,t,s,r
var $async$MH=A.o(function(f,g){if(f===1)return A.p(g,w)
for(;;)switch(x){case 0:x=3
return A.h(C.S.cM("/stock-in"+(e.length===0?"":"?warehouse_id="+e),d),$async$MH)
case 3:s=g
r=A.a([],y.x)
for(u=J.W(s),t=y.P;u.m();)r.push(B.aTM(t.a(u.gv(u))))
v=r
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$MH,w)},
Lx(d,e){return this.aZj(d,e)},
aZj(d,e){var x=0,w=A.t(y.L),v,u,t
var $async$Lx=A.o(function(f,g){if(f===1)return A.p(g,w)
for(;;)switch(x){case 0:x=3
return A.h(C.S.bA(0,"/stock-in/stats"+(e.length===0?"":"?warehouse_id="+e),d),$async$Lx)
case 3:u=g
t=J.V(u)
v=new B.Je(C.q.aw(B.je(t.h(u,"entries"))),B.je(t.h(u,"units")),C.q.aw(B.je(t.h(u,"items"))),C.q.aw(B.je(t.h(u,"pending_transfers"))))
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$Lx,w)},
Nt(d,e){return this.b5U(d,e)},
b5U(d,e){var x=0,w=A.t(y.r),v,u,t,s,r
var $async$Nt=A.o(function(f,g){if(f===1)return A.p(g,w)
for(;;)switch(x){case 0:x=3
return A.h(C.S.cM("/stock-in/pending-transfers"+(e.length===0?"":"?warehouse_id="+e),d),$async$Nt)
case 3:s=g
r=A.a([],y.F)
for(u=J.W(s),t=y.P;u.m();)r.push(B.aTY(t.a(u.gv(u))))
v=r
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$Nt,w)},
a5n(d,e,f,g,h,i,j,k,l,m,n){return A.av(["warehouse_id",n,"entry_date",d,"source",l,"delivered_by",e,"delivered_phone",f,"vehicle_no",m,"reference_no",k,"received_by",i,"received_phone",j,"note",h,"lines",g],y.N,y.z)},
Kz(d,e,f,g,h,i,j,k,l,m,n,o){return this.aX9(d,e,f,g,h,i,j,k,l,m,n,o)},
aX9(d,e,f,g,h,i,j,k,l,m,n,o){var x=0,w=A.t(y.e),v,u=this,t
var $async$Kz=A.o(function(p,q){if(p===1)return A.p(q,w)
for(;;)switch(x){case 0:t=B
x=3
return A.h(C.S.bu("/stock-in",u.a5n(d,e,f,g,h,i,j,k,l,n,o),m),$async$Kz)
case 3:v=t.aTM(q)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$Kz,w)},
OM(d,e,f,g,h,i,j,k,l,m,n,o,p){return this.b8x(d,e,f,g,h,i,j,k,l,m,n,o,p)},
b8x(d,e,f,g,h,i,j,k,l,m,n,o,p){var x=0,w=A.t(y.e),v,u=this,t
var $async$OM=A.o(function(q,r){if(q===1)return A.p(r,w)
for(;;)switch(x){case 0:t=B
x=3
return A.h(C.S.h0(0,"/stock-in/"+g,u.a5n(d,e,f,h,i,j,k,l,m,o,p),n),$async$OM)
case 3:v=t.aTM(r)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$OM,w)},
NU(d,e,f,g,h){return this.b6P(d,e,f,g,h)},
b6P(d,e,f,g,h){var x=0,w=A.t(y.e),v,u
var $async$NU=A.o(function(i,j){if(i===1)return A.p(j,w)
for(;;)switch(x){case 0:u=B
x=3
return A.h(C.S.bu("/stock-in/receive-transfer/"+h,A.av(["received_by",e,"received_phone",f,"note",d],y.N,y.z),g),$async$NU)
case 3:v=u.aTM(j)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$NU,w)},
Ea(d,e){return this.b2x(d,e)},
b2w(d){return this.Ea(d,"")},
b2x(d,e){var x=0,w=A.t(y.r),v,u,t,s,r
var $async$Ea=A.o(function(f,g){if(f===1)return A.p(g,w)
for(;;)switch(x){case 0:x=3
return A.h(C.S.cM("/stock-out"+(e.length===0?"":"?warehouse_id="+e),d),$async$Ea)
case 3:s=g
r=A.a([],y.F)
for(u=J.W(s),t=y.P;u.m();)r.push(B.aTY(t.a(u.gv(u))))
v=r
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$Ea,w)},
G7(d,e){return this.aps(d,e)},
aps(d,e){var x=0,w=A.t(y.A),v,u,t
var $async$G7=A.o(function(f,g){if(f===1)return A.p(g,w)
for(;;)switch(x){case 0:x=3
return A.h(C.S.bA(0,"/stock-out/stats"+(e.length===0?"":"?warehouse_id="+e),d),$async$G7)
case 3:u=g
t=J.V(u)
v=new B.Jh(C.q.aw(B.je(t.h(u,"transfers"))),B.je(t.h(u,"units_sent")),B.je(t.h(u,"in_transit")),B.je(t.h(u,"received")),C.q.aw(B.je(t.h(u,"in_transit_transfers"))),C.q.aw(B.je(t.h(u,"received_transfers"))))
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$G7,w)},
KJ(d,e,f,g,h,i,j,k,l){return this.aXn(d,e,f,g,h,i,j,k,l)},
aXn(d,e,f,g,h,i,j,k,l){var x=0,w=A.t(y.l),v,u
var $async$KJ=A.o(function(m,n){if(m===1)return A.p(n,w)
for(;;)switch(x){case 0:u=B
x=3
return A.h(C.S.bu("/stock-out",A.av(["from_warehouse_id",g,"to_warehouse_id",j,"transfer_date",d,"delivered_by",e,"delivered_phone",f,"vehicle_no",l,"note",i,"lines",h],y.N,y.z),k),$async$KJ)
case 3:v=u.aTY(n)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$KJ,w)},
OK(d,e,f,g,h,i){return this.b8u(d,e,f,g,h,i)},
b8u(d,e,f,g,h,i){var x=0,w=A.t(y.l),v,u
var $async$OK=A.o(function(j,k){if(j===1)return A.p(k,w)
for(;;)switch(x){case 0:u=B
x=3
return A.h(C.S.h0(0,"/stock-out/"+f,A.av(["delivered_by",d,"delivered_phone",e,"vehicle_no",i,"note",g],y.N,y.z),h),$async$OK)
case 3:v=u.aTY(k)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$OK,w)}}
var z=a.updateTypes([])
B.bT_.prototype={
$1(d){return C.f.C(d).length!==0},
$S:6}
B.bT0.prototype={
$1(d){return C.f.C(d).length!==0},
$S:6}
B.bT1.prototype={
$1(d){return C.f.C(d).length!==0},
$S:6}
B.bSA.prototype={
$1(d){return d.a===this.a},
$S:85}
B.aTS.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=this.a,p=q.c,o=p.gb1A()
q=q.d
x=p.b86(q)
w=q===G.cQ
v=w?p.ga0B():r
u=o===1?"item":"items"
u=A.a([""+o+" "+u,F.fz(p.gb85())+" units"],y.s)
if(w)u.push("Total "+A.G(v.c))
else if(x>0&&q!==G.dk)u.push(A.G(x))
q=A.a([A.e(C.e.al(u,"  \xb7  "),D.bn3,r,r,r,r,A.k(r,r,1.45,r,14,C.n).c2(13.5,C.a5),r,r)],y.p)
if(w&&v.c>0){u=A.G(v.b)
t=A.G(v.a)
p=p.b?" (included in the rates)":""
s=A.k(r,r,1.45,r,14,C.n)
q.push(A.e(u+" before GST + GST "+t+p,D.bm4,r,r,r,r,s.bs($.d?C.U:C.P,12.5),r,r))}return new A.X(D.a5A,A.H(q,C.cK,r,C.o,C.M),r)},
$S:324};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bC,[B.bT_,B.bT0,B.bT1,B.bSA])
x(A.aq,[B.qR,B.Jd])
w(B.aTS,A.cB)
x(A.O,[B.hW,B.fX,B.Je,B.Jh,B.aTL])})()
A.bA(b.typeUniverse,JSON.parse('{"qR":{"aq":[],"f":[]},"Jd":{"aq":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{f:x("l<oM>"),x:x("l<hW>"),w:x("l<mi>"),F:x("l<fX>"),s:x("l<b>"),p:x("l<f>"),G:x("i<hW>"),r:x("i<fX>"),P:x("aA<b,@>"),e:x("hW"),L:x("Je"),A:x("Jh"),l:x("fX"),N:x("b"),O:x("aJ<b>"),U:x("ak<b>"),z:x("@"),g:x("i<@>?")}})();(function constants(){D.f9=new B.aTL()
D.a5A=new A.ac(0,8,12,0)
D.o1=new A.ac(0,12,0,12)
D.r8=new B.qR("Items",D.o1,null)
D.bm4=new A.aJ("grid-sale-split",y.O)
D.bn3=new A.aJ("grid-summary",y.O)})()};
(a=>{a["WW1jTtSfOEMIM3RktPRUIgcFUic="]=a.current})($__dart_deferred_initializers__);