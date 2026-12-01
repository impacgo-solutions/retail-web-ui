((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
cAp(d){var x
A.aD(d)
x=d==null?null:d
return x==null?0:x},
wR(d){var x
A.aD(d)
x=d==null?null:C.q.aw(d)
return x==null?0:x},
aw1(c0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6="returned",b7=J.V(c0),b8=A.N(b7.h(c0,"id")),b9=A.w(b7.h(c0,"challan_no"))
if(b9==null)b9=""
x=A.w(b7.h(c0,"so_no"))
if(x==null)x=""
w=A.w(b7.h(c0,"business_date"))
if(w==null)w=""
A.N(b7.h(c0,"reseller_id"))
v=A.w(b7.h(c0,"reseller_code"))
if(v==null)v=""
u=A.w(b7.h(c0,"reseller_name"))
if(u==null)u=""
t=A.w(b7.h(c0,"reseller_mobile"))
if(t==null)t=""
s=A.w(b7.h(c0,"address"))
if(s==null)s=""
r=A.w(b7.h(c0,"gstin"))
if(r==null)r=""
q=A.w(b7.h(c0,"route"))
if(q==null)q=""
p=A.aD(b7.h(c0,"stop_order"))
p=p==null?b5:C.q.aw(p)
o=A.w(b7.h(c0,"slot"))
if(o==null)o=""
n=A.w(b7.h(c0,"warehouse_name"))
if(n==null)n=""
m=A.w(b7.h(c0,"delivery_person"))
if(m==null)m=""
l=A.w(b7.h(c0,"delivery_person_mobile"))
if(l==null)l=""
k=A.w(b7.h(c0,"vehicle"))
if(k==null)k=""
j=A.w(b7.h(c0,"status"))
if(j==null)j=""
i=A.fb(b7.h(c0,"uses_crates"))
h=B.wR(b7.h(c0,"crates_sent"))
g=B.wR(b7.h(c0,"crates_returned"))
f=B.wR(b7.h(c0,"crates_damaged"))
e=B.wR(b7.h(c0,"crate_balance"))
d=B.wR(b7.h(c0,"packets"))
a0=B.wR(b7.h(c0,b6))
a1=B.cAp(b7.h(c0,"amount"))
a2=A.a([],y.s)
a3=y.g
a4=a3.a(b7.h(c0,"invoice_nos"))
a4=J.W(a4==null?C.ab:a4)
while(a4.m())a2.push(A.N(a4.gv(a4)))
a4=A.a([],y._)
b7=a3.a(b7.h(c0,"lines"))
b7=J.W(b7==null?C.ab:b7)
a3=y.P
while(b7.m()){a5=a3.a(b7.gv(b7))
a6=J.V(a5)
a7=A.N(a6.h(a5,"item_id"))
a8=A.w(a6.h(a5,"name"))
if(a8==null)a8=""
a9=A.w(a6.h(a5,"code"))
if(a9==null)a9=""
b0=A.w(a6.h(a5,"hsn"))
if(b0==null)b0=""
b1=A.aD(a6.h(a5,"sent"))
b1=b1==null?b5:C.q.aw(b1)
if(b1==null)b1=0
b2=A.aD(a6.h(a5,b6))
b2=b2==null?b5:C.q.aw(b2)
if(b2==null)b2=0
b3=A.aD(a6.h(a5,"rate"))
if(b3==null)b3=b5
if(b3==null)b3=0
b4=A.aD(a6.h(a5,"amount"))
if(b4==null)b4=b5
if(b4==null)b4=0
a5=A.aD(a6.h(a5,"packets_per_crate"))
if(a5!=null)C.q.aw(a5)
a4.push(new B.G6(a7,a8,a9,b0,b1,b2,b3,b4))}return new B.rE(b8,b9,x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i===!0,h,g,f,e,d,a0,a1,a2,a4)},
coH(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=J.V(d),l=A.w(m.h(d,"date"))
if(l==null)l=""
A.fb(m.h(d,"locked"))
B.wR(m.h(d,"to_call"))
B.wR(m.h(d,"confirmed"))
B.wR(m.h(d,"changed"))
B.wR(m.h(d,"skipped"))
x=A.a([],y.S)
w=y.g
v=w.a(m.h(d,"packing"))
v=J.W(v==null?C.ab:v)
u=y.P
while(v.m()){t=u.a(v.gv(v))
s=J.V(t)
r=A.N(s.h(t,"item_id"))
q=A.w(s.h(t,"name"))
if(q==null)q=""
p=A.aD(s.h(t,"packets"))
p=p==null?n:C.q.aw(p)
if(p==null)p=0
o=A.aD(s.h(t,"packets_per_crate"))
o=o==null?n:C.q.aw(o)
t=A.aD(s.h(t,"crates"))
x.push(new B.a8a(r,q,p,o,t==null?n:C.q.aw(t)))}v=A.a([],y.G)
t=w.a(m.h(d,"routes"))
t=J.W(t==null?C.ab:t)
while(t.m()){s=u.a(t.gv(t))
r=J.V(s)
q=A.w(r.h(s,"route"))
if(q==null)q=""
p=A.aD(r.h(s,"resellers"))
p=p==null?n:C.q.aw(p)
if(p==null)p=0
o=A.aD(r.h(s,"packets"))
o=o==null?n:C.q.aw(o)
if(o==null)o=0
s=A.aD(r.h(s,"crates"))
s=s==null?n:C.q.aw(s)
v.push(new B.a8b(q,p,o,s==null?0:s))}t=A.a([],y.E)
m=w.a(m.h(d,"challans"))
m=J.W(m==null?C.ab:m)
while(m.m())t.push(B.aw1(u.a(m.gv(m))))
return new B.a3c(l,x,v,t)},
c9n(d){var x=J.V(d),w=A.N(x.h(d,"item_id")),v=A.w(x.h(d,"name"))
if(v==null)v=""
x=A.aD(x.h(d,"packets_per_crate"))
return new B.NX(w,v,x==null?null:C.q.aw(x))},
G6:function G6(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
rE:function rE(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.f=h
_.r=i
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
_.dy=a0
_.fr=a1
_.fx=a2
_.fy=a3
_.go=a4
_.id=a5},
a8a:function a8a(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a8b:function a8b(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a3c:function a3c(d,e,f,g){var _=this
_.a=d
_.r=e
_.w=f
_.x=g},
NX:function NX(d,e,f){this.a=d
this.b=e
this.c=f},
Bz:function Bz(d,e,f,g,h,i,j,k,l){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k
_.z=l},
aOW:function aOW(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[71],B)
D=c[262]
B.G6.prototype={}
B.rE.prototype={}
B.a8a.prototype={}
B.a8b.prototype={}
B.a3c.prototype={}
B.NX.prototype={}
B.Bz.prototype={}
B.aOW.prototype={
KW(d,e){return this.aXG(d,e)},
aXG(d,e){var x=0,w=A.t(y.A),v,u
var $async$KW=A.o(function(f,g){if(f===1)return A.p(g,w)
for(;;)switch(x){case 0:u=B
x=3
return A.h(C.S.bA(0,"/resellers/challans?date="+d,e),$async$KW)
case 3:v=u.coH(g)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$KW,w)},
Kd(d,e,f){return this.aV2(d,e,f)},
aV2(d,e,f){var x=0,w=A.t(y.o),v,u
var $async$Kd=A.o(function(g,h){if(g===1)return A.p(h,w)
for(;;)switch(x){case 0:u=B
x=3
return A.h(C.S.bu("/resellers/"+d+"/sale-orders/"+e+"/confirm",C.df,f),$async$Kd)
case 3:v=u.aw1(h)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$Kd,w)},
W2(d,e,f){return this.aUj(0,e,f)},
aUj(d,e,f){var x=0,w=A.t(y.H),v
var $async$W2=A.o(function(g,h){if(g===1)return A.p(h,w)
for(;;)switch(x){case 0:v=C.S.bu("/resellers/challans/"+e+"/cancel",C.df,f)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$W2,w)},
Lw(d,e,f,g,h,i,j){return this.aZh(d,e,f,g,h,i,j)},
aZh(d,e,f,g,h,i,j){var x=0,w=A.t(y.o),v,u,t,s,r,q,p,o
var $async$Lw=A.o(function(k,l){if(k===1)return A.p(l,w)
for(;;)switch(x){case 0:r=y.N
q=A.B(r,y.z)
p=A.a([],y.J)
for(u=new A.d_(i,A.A(i).i("d_<1,2>")).gU(0),t=y.C;u.m();){s=u.d
p.push(A.av(["item_id",s.a,"returned",s.b],r,t))}q.k(0,"lines",p)
q.k(0,"crates_returned",g)
q.k(0,"crates_damaged",f)
if(e)q.k(0,"confirm_no_returns",!0)
if(h!=null)q.k(0,"note",h)
o=B
x=3
return A.h(C.S.h0(0,"/resellers/challans/"+d+"/returns",q,j),$async$Lw)
case 3:v=o.aw1(l)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$Lw,w)},
Ls(d,e,f,g,h,i){return this.aYW(d,e,f,g,h,i)},
aYW(d,e,f,g,h,i){var x=0,w=A.t(y.o),v,u,t
var $async$Ls=A.o(function(j,k){if(j===1)return A.p(k,w)
for(;;)switch(x){case 0:u=A.B(y.N,y.z)
u.k(0,"delivery_person",f)
u.k(0,"delivery_person_mobile",g)
u.k(0,"vehicle",i)
u.k(0,"crates_sent",e)
t=B
x=3
return A.h(C.S.hv("/resellers/challans/"+d,u,h),$async$Ls)
case 3:v=t.aw1(k)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$Ls,w)},
Kn(d){return this.aWU(d)},
aWU(d){var x=0,w=A.t(y.p),v,u,t,s,r
var $async$Kn=A.o(function(e,f){if(e===1)return A.p(f,w)
for(;;)switch(x){case 0:x=3
return A.h(C.S.cM("/resellers/crate-sizes",d),$async$Kn)
case 3:s=f
r=A.a([],y.D)
for(u=J.W(s),t=y.P;u.m();)r.push(B.c9n(t.a(u.gv(u))))
v=r
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$Kn,w)},
FE(d,e){return this.anR(d,e)},
anR(d,e){var x=0,w=A.t(y.p),v,u,t,s,r,q,p
var $async$FE=A.o(function(f,g){if(f===1)return A.p(g,w)
for(;;)switch(x){case 0:p=[]
for(u=J.W(d),t=y.N,s=y.X;u.m();){r=u.gv(u)
p.push(A.av(["item_id",r.a,"packets_per_crate",r.c],t,s))}x=3
return A.h(C.S.NK("/resellers/crate-sizes",p,e),$async$FE)
case 3:q=g
p=A.a([],y.D)
for(u=J.W(q),t=y.P;u.m();)p.push(B.c9n(t.a(u.gv(u))))
v=p
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$FE,w)},
Ko(d){return this.aWV(d)},
aWV(d){var x=0,w=A.t(y.K),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$Ko=A.o(function(e,f){if(e===1)return A.p(f,w)
for(;;)switch(x){case 0:x=3
return A.h(C.S.cM("/resellers/crates",d),$async$Ko)
case 3:i=f
h=A.a([],y.v)
for(u=J.W(i),t=y.P;u.m();){s=t.a(u.gv(u))
r=J.V(s)
A.N(r.h(s,"reseller_id"))
q=A.w(r.h(s,"code"))
if(q==null)q=""
p=A.w(r.h(s,"name"))
if(p==null)p=""
o=A.w(r.h(s,"route"))
if(o==null)o=""
n=A.aD(r.h(s,"opening"))
n=n==null?null:C.q.aw(n)
if(n==null)n=0
m=A.aD(r.h(s,"sent"))
m=m==null?null:C.q.aw(m)
if(m==null)m=0
l=A.aD(r.h(s,"returned"))
l=l==null?null:C.q.aw(l)
if(l==null)l=0
k=A.aD(r.h(s,"written_off"))
k=k==null?null:C.q.aw(k)
if(k==null)k=0
j=A.aD(r.h(s,"balance"))
j=j==null?null:C.q.aw(j)
if(j==null)j=0
A.aD(r.h(s,"deposit"))
h.push(new B.Bz(q,p,o,n,m,l,k,j,A.w(r.h(s,"last_movement"))))}v=h
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$Ko,w)}}
var z=a.updateTypes([]);(function inheritance(){var x=a.inheritMany
x(A.O,[B.G6,B.rE,B.a8a,B.a8b,B.a3c,B.NX,B.Bz,B.aOW])})()
var y=(function rtii(){var x=A.C
return{o:x("rE"),A:x("a3c"),E:x("l<rE>"),_:x("l<G6>"),v:x("l<Bz>"),D:x("l<NX>"),J:x("l<aA<b,O>>"),S:x("l<a8a>"),G:x("l<a8b>"),s:x("l<b>"),K:x("i<Bz>"),p:x("i<NX>"),P:x("aA<b,@>"),C:x("O"),N:x("b"),z:x("@"),g:x("i<@>?"),X:x("O?"),H:x("~")}})();(function constants(){D.hv=new B.aOW()})()};
(a=>{a["mdESe8RPpgoCcOhro9MVxNQIBvU="]=a.current})($__dart_deferred_initializers__);