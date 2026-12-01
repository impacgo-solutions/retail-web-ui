((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,B={
cAP(d){var x
A:{if("delivered"===d){x=F.c_
break A}if("out_for_delivery"===d){x=F.ee
break A}if("picked"===d){x=F.kJ
break A}if("assigned"===d){x=F.yB
break A}if("not_delivered"===d){x=F.eC
break A}x=F.cn
break A}return x},
F5(d){var x,w,v=A.jE(d==null?"":d),u=v==null?null:v.jH()
if(u==null)return""
x=C.r.aF(A.eH(u),12)===0?12:C.r.aF(A.eH(u),12)
v=C.h.b1(C.r.j(A.jN(u)),2,"0")
w=A.eH(u)<12?"AM":"PM"
return""+x+":"+v+" "+w},
c3f(d){var x,w,v,u,t,s=A.a([],y.s),r=y.N
r=A.U(A.fc(D.vM,1,null,r),r)
r.push(C.e.gM(D.vM))
x=r.length
w=0
for(;w<r.length;r.length===x||(0,A.y)(r),++w){v=r[w]
u=d.h(0,v)
if((u==null?0:u)>0){u=d.h(0,v)
t=D.Ne.h(0,v)
if(t==null)t=v
s.push(A.j(u)+" "+t.toLowerCase())}}return s.length===0?"No orders":C.e.ar(s,", ")},
OO:function OO(d,e){this.c=d
this.a=e},
GU:function GU(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
a57:function a57(d){this.a=d},
ccn(d){var x
A.aG(d)
x=d==null?null:d
return x==null?0:x},
a0h(d){var x
A.aG(d)
x=d==null?null:C.q.aL(d)
return x==null?0:x},
ww(d){var x,w,v=A.a([],y.t)
y.M.a(d)
x=J.a0(d==null?C.ah:d)
w=y.P
while(x.n())v.push(w.a(x.gB(x)))
return v},
c2j(d){var x,w,v,u=A.A(y.N,y.q)
y.V.a(d)
x=J.wI(d==null?C.jV:d)
x=x.gW(x)
while(x.n()){w=x.gB(x)
v=A.M(w.a)
w=A.aG(w.b)
w=w==null?null:C.q.aL(w)
u.l(0,v,w==null?0:w)}return u},
c6W(d){var x,w,v,u,t,s,r,q,p,o,n=J.X(d),m=A.M(n.h(d,"id")),l=A.z(n.h(d,"name"))
if(l==null)l=""
x=A.z(n.h(d,"phone"))
if(x==null)x=""
w=A.a([],y.Q)
for(v=B.ww(n.h(d,"addresses")),u=v.length,t=0;t<v.length;v.length===u||(0,A.y)(v),++t){s=v[t]
r=J.X(s)
q=A.M(r.h(s,"id"))
p=A.z(r.h(s,"label"))
if(p==null)p=""
o=A.z(r.h(s,"text"))
if(o==null)o=""
A.iK(r.h(s,"is_default"))
w.push(new B.xx(q,p,o))}n=A.iK(n.h(d,"has_plan"))
return new B.xy(m,l,x,w,n===!0)},
GS(b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=null,a9="delivery_boy",b0=J.X(b2),b1=A.M(b0.h(b2,"id"))
A.M(b0.h(b2,"customer_id"))
x=A.z(b0.h(b2,"customer"))
if(x==null)x=""
w=A.z(b0.h(b2,"phone"))
if(w==null)w=""
v=A.M(b0.h(b2,"address_id"))
u=A.z(b0.h(b2,"address"))
if(u==null)u=""
t=A.z(b0.h(b2,"slot"))
if(t==null)t=""
s=A.z(b0.h(b2,"start_date"))
if(s==null)s=""
r=A.z(b0.h(b2,"status"))
if(r==null)r=""
q=A.z(b0.h(b2,"warehouse_id"))
p=A.z(b0.h(b2,"created_via"))
if(p==null)p=""
o=A.z(b0.h(b2,"notes"))
if(o==null)o=""
n=A.a([],y.u)
for(m=B.ww(b0.h(b2,"lines")),l=m.length,k=0;k<m.length;m.length===l||(0,A.y)(m),++k){j=m[k]
i=J.X(j)
h=A.M(i.h(j,"item_id"))
g=A.z(i.h(j,"name"))
if(g==null)g=""
f=A.aG(i.h(j,"qty_per_day"))
f=f==null?a8:C.q.aL(f)
if(f==null)f=0
i=A.aG(i.h(j,"rate"))
if(i==null)i=a8
n.push(new B.BV(h,g,f,i==null?0:i))}m=B.ccn(b0.h(b2,"per_day"))
l=B.a0h(b0.h(b2,"delivered_days"))
i=B.ccn(b0.h(b2,"bill_so_far"))
h=A.a([],y.S)
for(g=B.ww(b0.h(b2,"days")),f=g.length,k=0;k<g.length;g.length===f||(0,A.y)(g),++k){e=g[k]
d=J.X(e)
a0=A.z(d.h(e,"day"))
if(a0==null)a0=""
a1=A.z(d.h(e,"state"))
if(a1==null)a1=""
a2=A.aG(d.h(e,"qty"))
a2=a2==null?a8:C.q.aL(a2)
if(a2==null)a2=0
a3=A.aG(d.h(e,"amount"))
if(a3==null)a3=a8
if(a3==null)a3=0
a4=A.z(d.h(e,"order_no"))
if(a4==null)a4=""
a5=A.z(d.h(e,"note"))
if(a5==null)a5=""
a6=A.z(d.h(e,"stage"))
if(a6==null)a6=""
a7=A.z(d.h(e,"boy"))
if(a7==null)a7=""
h.push(new B.GR(a0,a1,a2,a3,a4,a5,a6,a7,A.z(d.h(e,"picked_at")),A.z(d.h(e,"out_at")),A.z(d.h(e,"delivered_at")),A.z(d.h(e,"not_delivered_at"))))}g=B.c2j(b0.h(b2,"day_summary"))
f=A.z(b0.h(b2,"end_date"))
d=A.iK(b0.h(b2,"ended"))
if(b0.h(b2,a9)==null)b0=a8
else{b0=y.P.a(b0.h(b2,a9))
a0=J.X(b0)
a1=A.M(a0.h(b0,"id"))
a2=A.z(a0.h(b0,"name"))
if(a2==null)a2=""
b0=A.z(a0.h(b0,"mobile"))
b0=new B.aBk(a1,a2,b0==null?"":b0)}return new B.nD(b1,x,w,v,u,t,s,r,q,p,o,n,m,l,i,h,g,f,d===!0,b0)},
cnq(a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3="packets",a4="plans",a5=J.X(a8),a6=y.h.a(a5.h(a8,"slots")),a7=new B.aBj(a6==null?C.dx:a6)
A.z(a5.h(a8,"date"))
x=A.a([],y.U)
for(w=B.ww(a5.h(a8,"totals")),v=w.length,u=0;u<w.length;w.length===v||(0,A.y)(w),++u){t=w[u]
s=J.X(t)
r=A.z(s.h(t,"item_id"))
if(r==null)r=""
q=A.z(s.h(t,"item"))
if(q==null)q=""
s=A.aG(s.h(t,"qty"))
s=s==null?null:C.q.aL(s)
x.push(new B.a54(r,q,s==null?0:s))}w=B.a0h(J.ae(a7.$1("AM"),a3))
v=B.a0h(J.ae(a7.$1("AM"),a4))
s=B.a0h(J.ae(a7.$1("PM"),a3))
r=B.a0h(J.ae(a7.$1("PM"),a4))
q=B.c2j(a5.h(a8,"summary"))
p=A.a([],y.T)
for(a5=B.ww(a5.h(a8,a4)),o=a5.length,n=y.e,u=0;u<a5.length;a5.length===o||(0,A.y)(a5),++u){m=a5[u]
l=J.X(m)
A.z(l.h(m,"plan_id"))
k=A.z(l.h(m,"customer"))
if(k==null)k=""
j=A.z(l.h(m,"phone"))
if(j==null)j=""
i=A.z(l.h(m,"address"))
if(i==null)i=""
h=A.z(l.h(m,"slot"))
if(h==null)h=""
A.z(l.h(m,"delivery_boy"))
g=A.a([],n)
for(f=B.ww(l.h(m,"lines")),e=f.length,d=0;d<f.length;f.length===e||(0,A.y)(f),++d){a0=f[d]
a1=J.X(a0)
a2=A.z(a1.h(a0,"item"))
if(a2==null)a2=""
a1=A.aG(a1.h(a0,"qty"))
a1=a1==null?null:C.q.aL(a1)
g.push(new A.ak9(a2,a1==null?0:a1))}f=A.aG(l.h(m,a3))
f=f==null?null:C.q.aL(f)
if(f==null)f=0
e=A.z(l.h(m,"stage"))
if((e==null?"":e).length===0)e="not_assigned"
else{e=A.z(l.h(m,"stage"))
if(e==null)e=""}a1=A.z(l.h(m,"boy"))
if(a1==null)a1=""
p.push(new B.a53(k,j,i,h,g,f,e,a1,A.z(l.h(m,"picked_at")),A.z(l.h(m,"out_at")),A.z(l.h(m,"delivered_at")),A.z(l.h(m,"not_delivered_at"))))}return new B.a55(x,w,v,s,r,p,q)},
c6X(b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=null,a8=J.X(b1),a9=A.M(a8.h(b1,"id")),b0=A.z(a8.h(b1,"date"))
if(b0==null)b0=""
x=A.z(a8.h(b1,"slot"))
if(x==null)x=""
w=A.z(a8.h(b1,"slot_label"))
if(w==null)w=""
v=A.z(a8.h(b1,"status"))
if(v==null)v=""
u=A.z(a8.h(b1,"warehouse_id"))
t=B.a0h(a8.h(b1,"plan_orders_made"))
s=A.a([],y.Y)
for(r=B.ww(a8.h(b1,"packing")),q=r.length,p=0;p<r.length;r.length===q||(0,A.y)(r),++p){o=r[p]
n=J.X(o)
m=A.M(n.h(o,"item_id"))
l=A.z(n.h(o,"name"))
if(l==null)l=""
n=A.aG(n.h(o,"packets"))
n=n==null?a7:C.q.aL(n)
s.push(new A.akh(m,l,n==null?0:n))}r=A.a([],y._)
for(q=B.ww(a8.h(b1,"orders")),n=q.length,p=0;p<q.length;q.length===n||(0,A.y)(q),++p){k=q[p]
m=J.X(k)
l=A.M(m.h(k,"id"))
j=A.z(m.h(k,"order_no"))
if(j==null)j=""
i=A.z(m.h(k,"source"))
if(i==null)i=""
h=A.z(m.h(k,"customer"))
if(h==null)h=""
g=A.z(m.h(k,"phone"))
if(g==null)g=""
f=A.z(m.h(k,"address"))
if(f==null)f=""
e=A.z(m.h(k,"items"))
if(e==null)e=""
d=A.aG(m.h(k,"packets"))
if(d!=null)C.q.aL(d)
A.aG(m.h(k,"total"))
d=A.z(m.h(k,"payment"))
if(d==null)d=""
a0=A.z(m.h(k,"status"))
if(a0==null)a0=""
A.z(m.h(k,"boy_id"))
a1=A.z(m.h(k,"boy"))
if(a1==null)a1=""
a2=A.z(m.h(k,"ice_box"))
if(a2==null)a2=""
a3=A.z(m.h(k,"reason"))
if(a3==null)a3=""
a4=A.z(m.h(k,"collected"))
if(a4==null)a4=""
a5=A.z(m.h(k,"stage"))
if((a5==null?"":a5).length===0)a5="not_assigned"
else{a5=A.z(m.h(k,"stage"))
if(a5==null)a5=""}r.push(new B.BW(l,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,A.z(m.h(k,"picked_at")),A.z(m.h(k,"out_at")),A.z(m.h(k,"delivered_at")),A.z(m.h(k,"not_delivered_at"))))}q=A.a([],y.l)
for(n=B.ww(a8.h(b1,"boys")),m=n.length,p=0;p<n.length;n.length===m||(0,A.y)(n),++p){a6=n[p]
l=J.X(a6)
j=A.M(l.h(a6,"boy_id"))
i=A.z(l.h(a6,"name"))
if(i==null)i=""
h=A.aG(l.h(a6,"drops"))
h=h==null?a7:C.q.aL(h)
if(h==null)h=0
g=A.aG(l.h(a6,"delivered"))
g=g==null?a7:C.q.aL(g)
if(g==null)g=0
f=A.aG(l.h(a6,"not_delivered"))
f=f==null?a7:C.q.aL(f)
if(f==null)f=0
e=A.aG(l.h(a6,"pending"))
e=e==null?a7:C.q.aL(e)
if(e==null)e=0
d=A.aG(l.h(a6,"cash"))
if(d==null)d=a7
if(d==null)d=0
a0=A.aG(l.h(a6,"upi"))
if(a0==null)a0=a7
if(a0==null)a0=0
a1=A.aG(l.h(a6,"ice_boxes_out"))
a1=a1==null?a7:C.q.aL(a1)
if(a1==null)a1=0
l=A.aG(l.h(a6,"ice_boxes_back"))
q.push(new B.a56(j,i,h,g,f,e,d,a0,a1,l==null?a7:C.q.aL(l)))}return new B.GT(a9,b0,x,w,v,u,t,s,r,q,B.c2j(a8.h(b1,"summary")))},
c6V(d){var x,w,v=J.X(d),u=A.M(v.h(d,"id")),t=A.z(v.h(d,"name"))
if(t==null)t=""
x=A.z(v.h(d,"mobile"))
if(x==null)x=""
w=A.iK(v.h(d,"is_active"))
v=A.iK(v.h(d,"has_pin"))
return new B.nC(u,t,x,w!==!1,v===!0)},
xx:function xx(d,e,f){this.a=d
this.b=e
this.c=f},
xy:function xy(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
oK:function oK(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
BV:function BV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
GR:function GR(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
_.Q=o},
aBk:function aBk(d,e,f){this.a=d
this.b=e
this.c=f},
nD:function nD(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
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
_.db=w},
a54:function a54(d,e,f){this.a=d
this.b=e
this.c=f},
a53:function a53(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.Q=m
_.as=n
_.at=o},
a55:function a55(d,e,f,g,h,i,j){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j},
aBj:function aBj(d){this.a=d},
BW:function BW(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.y=k
_.z=l
_.as=m
_.at=n
_.ax=o
_.ay=p
_.ch=q
_.CW=r
_.cx=s
_.cy=t
_.db=u},
a56:function a56(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m},
GT:function GT(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
_.z=n},
nC:function nC(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
rC:function rC(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m},
aBQ:function aBQ(){}},D,E,H,I,F
J=c[1]
A=c[0]
C=c[2]
G=c[148]
B=a.updateHolder(c[53],B)
D=c[170]
E=c[70]
H=c[171]
I=c[127]
F=c[137]
B.OO.prototype={
H(d){var x=this.c,w=D.Ne.h(0,x)
if(w==null)w=x
return new I.bB(w,B.cAP(x),null)}}
B.GU.prototype={
H(d){var x,w=this,v=null,u=A.a([],y.s),t=w.e
if(B.F5(t).length!==0)u.push("Picked "+B.F5(t))
t=w.f
if(B.F5(t).length!==0)u.push("Out "+B.F5(t))
t=w.r
if(B.F5(t).length!==0)u.push("Delivered "+B.F5(t))
t=w.w
if(B.F5(t).length!==0)u.push("Not delivered "+B.F5(t))
t=A.a([new B.OO(w.c,v)],y.p)
x=w.d
if(x.length!==0)t.push(new A.a2(H.AI,A.e(x,v,v,v,v,v,A.k(v,v,v,v,11.8,C.H),v,v),v))
if(u.length!==0){u=C.e.ar(u," \xb7 ")
t.push(new A.a2(G.jn,A.e(u,v,v,v,v,v,A.k($.d?C.E:C.D,v,v,v,11.5,C.n),v,v),v))}u=w.x
if(u.length!==0)t.push(new A.a2(G.jn,A.e(u,v,v,v,v,v,A.k($.d?C.E:C.D,v,v,v,11.5,C.n),v,v),v))
return A.I(t,C.A,v,C.o,C.L)}}
B.a57.prototype={
H(d){var x,w,v,u,t=null,s=y.p,r=A.a([],s)
for(x=0;x<6;++x){w=D.vM[x]
v=D.b2w.h(0,w)
v.toString
u=$.d?C.E:C.D
r.push(A.V(A.a([new B.OO(w,t),C.cB,A.e(v,t,t,t,t,t,new A.B(!0,u,t,"Inter",t,t,11,C.n,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t),t,t)],s),C.B,C.o,C.L))}return A.cf(C.aF,r,C.cS,8,16)}}
B.xx.prototype={}
B.xy.prototype={}
B.oK.prototype={}
B.BV.prototype={}
B.GR.prototype={}
B.aBk.prototype={}
B.nD.prototype={}
B.a54.prototype={}
B.a53.prototype={}
B.a55.prototype={}
B.BW.prototype={}
B.a56.prototype={}
B.GT.prototype={}
B.nC.prototype={}
B.rC.prototype={}
B.aBQ.prototype={
K9(d,e){return this.aUw(d,e)},
aUw(d,e){var x=0,w=A.t(y.Z),v,u,t,s,r
var $async$K9=A.o(function(f,g){if(f===1)return A.p(g,w)
for(;;)switch(x){case 0:s=A.a([],y.L)
r=J
x=3
return A.h(C.S.cP("/home-delivery/customers?q="+A.eT(1,d,C.aL,!0),e),$async$K9)
case 3:u=r.a0(g),t=y.P
case 4:if(!u.n()){x=5
break}s.push(B.c6W(t.a(u.gB(u))))
x=4
break
case 5:v=s
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$K9,w)},
IK(d,e,f,g){return this.aPH(d,e,f,g)},
aPH(d,e,f,g){var x=0,w=A.t(y.E),v,u
var $async$IK=A.o(function(h,i){if(h===1)return A.p(i,w)
for(;;)switch(x){case 0:u=B
x=3
return A.h(C.S.bs("/home-delivery/customers",A.aw(["phone",f,"name",e,"address",d],y.N,y.z),g),$async$IK)
case 3:v=u.c6W(i)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$IK,w)},
N0(d,e){return this.b38(d,e)},
b38(d,e){var x=0,w=A.t(y.W),v,u,t,s,r,q,p,o,n,m,l
var $async$N0=A.o(function(f,g){if(f===1)return A.p(g,w)
for(;;)switch(x){case 0:m=A.a([],y.j)
l=J
x=3
return A.h(C.S.cP("/home-delivery/products?q="+A.eT(1,d,C.aL,!0),e),$async$N0)
case 3:u=l.a0(g),t=y.P
case 4:if(!u.n()){x=5
break}s=t.a(u.gB(u))
r=J.X(s)
q=A.M(r.h(s,"id"))
p=A.z(r.h(s,"code"))
if(p==null)p=""
o=A.z(r.h(s,"name"))
if(o==null)o=""
n=A.aG(r.h(s,"price"))
if(n==null)n=null
if(n==null)n=0
s=A.aG(r.h(s,"mrp"))
if(s==null)s=null
m.push(new B.oK(q,p,o,n,s==null?0:s))
x=4
break
case 5:v=m
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$N0,w)},
MQ(d,e,f){return this.b2L(d,e,f)},
b2L(d,e,f){var x=0,w=A.t(y.b),v,u,t,s,r,q
var $async$MQ=A.o(function(g,h){if(g===1)return A.p(h,w)
for(;;)switch(x){case 0:r=A.a([],y.s)
if(e.length!==0)r.push("status="+e)
if(d.length!==0)r.push("slot="+d)
u=C.e.ar(r,"&")
r=A.a([],y.I)
q=J
x=3
return A.h(C.S.cP("/home-delivery/plans"+(u.length===0?"":"?"+u),f),$async$MQ)
case 3:t=q.a0(h)
s=y.P
while(t.n())r.push(B.GS(s.a(t.gB(t))))
v=r
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$MQ,w)},
DZ(d,e,f){return this.b2l(d,e,f)},
b2k(d,e){return this.DZ(d,"",e)},
b2l(d,e,f){var x=0,w=A.t(y.o),v,u,t
var $async$DZ=A.o(function(g,h){if(g===1)return A.p(h,w)
for(;;)switch(x){case 0:u=e.length===0?"":"&slot="+e
t=B
x=3
return A.h(C.S.bJ(0,"/home-delivery/packing?date="+d+u,f),$async$DZ)
case 3:v=t.cnq(h)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$DZ,w)},
MP(d,e){return this.b2K(d,e)},
b2K(d,e){var x=0,w=A.t(y.d),v,u
var $async$MP=A.o(function(f,g){if(f===1)return A.p(g,w)
for(;;)switch(x){case 0:u=B
x=3
return A.h(C.S.bJ(0,"/home-delivery/plans/"+d,e),$async$MP)
case 3:v=u.GS(g)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$MP,w)},
JV(d,e){return this.aUb(d,e)},
aUb(d,e){var x=0,w=A.t(y.d),v,u
var $async$JV=A.o(function(f,g){if(f===1)return A.p(g,w)
for(;;)switch(x){case 0:u=B
x=3
return A.h(C.S.bs("/home-delivery/plans",d,e),$async$JV)
case 3:v=u.GS(g)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$JV,w)},
O7(d,e,f){return this.b5j(d,e,f)},
b5j(d,e,f){var x=0,w=A.t(y.d),v,u
var $async$O7=A.o(function(g,h){if(g===1)return A.p(h,w)
for(;;)switch(x){case 0:u=B
x=3
return A.h(C.S.fZ(0,"/home-delivery/plans/"+d,e,f),$async$O7)
case 3:v=u.GS(h)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$O7,w)},
MI(d,e,f,g,h,i){return this.b2C(0,e,f,g,h,i)},
b2C(d,e,f,g,h,i){var x=0,w=A.t(y.d),v,u
var $async$MI=A.o(function(j,k){if(j===1)return A.p(k,w)
for(;;)switch(x){case 0:u=B
x=3
return A.h(C.S.bs("/home-delivery/plans/"+e+"/pause",A.aw(["date_from",f,"date_to",h,"pause",g],y.N,y.z),i),$async$MI)
case 3:v=u.GS(k)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$MI,w)},
Kc(d,e,f,g,h){return this.aUB(d,e,f,g,h)},
aUB(d,e,f,g,h){var x=0,w=A.t(y.d),v,u
var $async$Kc=A.o(function(i,j){if(i===1)return A.p(j,w)
for(;;)switch(x){case 0:u=B
x=3
return A.h(C.S.bs("/home-delivery/plans/"+d+"/day-change",A.aw(["day",e,"item_id",f,"qty",g],y.N,y.z),h),$async$Kc)
case 3:v=u.GS(j)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$Kc,w)},
w_(d,e,f){return this.amv(d,e,f)},
amv(d,e,f){var x=0,w=A.t(y.d),v,u
var $async$w_=A.o(function(g,h){if(g===1)return A.p(h,w)
for(;;)switch(x){case 0:u=B
x=3
return A.h(C.S.bs("/home-delivery/plans/"+d+"/status",A.aw(["status",e],y.N,y.z),f),$async$w_)
case 3:v=u.GS(h)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$w_,w)},
Nu(d,e,f){return this.b4l(d,e,f)},
b4l(d,e,f){var x=0,w=A.t(y.C),v,u
var $async$Nu=A.o(function(g,h){if(g===1)return A.p(h,w)
for(;;)switch(x){case 0:u=B
x=3
return A.h(C.S.bJ(0,"/home-delivery/runs?date="+d+"&slot="+e,f),$async$Nu)
case 3:v=u.c6X(h)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$Nu,w)},
UQ(d,e,f,g,h){return this.aQm(0,e,f,g,h)},
aQm(d,e,f,g,h){var x=0,w=A.t(y.P),v,u
var $async$UQ=A.o(function(i,j){if(i===1)return A.p(j,w)
for(;;)switch(x){case 0:u=A.A(y.N,y.z)
u.l(0,"order_ids",e)
u.l(0,"boy_id",f)
if(g!=null)u.l(0,"ice_box",g)
v=C.S.bs("/home-delivery/runs/assign",u,h)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$UQ,w)},
Jt(d,e,f,g){return this.aRL(0,e,f,g)},
aRL(d,e,f,g){var x=0,w=A.t(y.C),v,u
var $async$Jt=A.o(function(h,i){if(h===1)return A.p(i,w)
for(;;)switch(x){case 0:u=B
x=3
return A.h(C.S.bs("/home-delivery/runs/"+e+"/close",A.aw(["boys",f],y.N,y.z),g),$async$Jt)
case 3:v=u.c6X(i)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$Jt,w)},
C9(d){return this.aQR(d)},
aQR(d){var x=0,w=A.t(y.g),v,u,t,s,r
var $async$C9=A.o(function(e,f){if(e===1)return A.p(f,w)
for(;;)switch(x){case 0:s=A.a([],y.a)
r=J
x=3
return A.h(C.S.cP("/home-delivery/boys",d),$async$C9)
case 3:u=r.a0(f),t=y.P
case 4:if(!u.n()){x=5
break}s.push(B.c6V(t.a(u.gB(u))))
x=4
break
case 5:v=s
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$C9,w)},
zx(d,e,f,g,h){return this.alC(d,e,f,g,h)},
alC(d,e,f,g,h){var x=0,w=A.t(y.g),v,u,t,s,r,q
var $async$zx=A.o(function(i,j){if(i===1)return A.p(j,w)
for(;;)switch(x){case 0:s=A.aw(["name",f,"mobile",e,"pin",g,"is_active",!0],y.N,y.X)
x=d==null?3:5
break
case 3:x=6
return A.h(C.S.MU("/home-delivery/boys",s,h),$async$zx)
case 6:x=4
break
case 5:x=7
return A.h(C.S.N1("/home-delivery/boys/"+d,s,h),$async$zx)
case 7:case 4:r=j
q=A.a([],y.a)
for(u=J.a0(r),t=y.P;u.n();)q.push(B.c6V(t.a(u.gB(u))))
v=q
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$zx,w)},
LE(d,e){return this.aYW(d,e)},
aYW(d,e){var x=0,w=A.t(y.R),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$LE=A.o(function(f,a0){if(f===1)return A.p(a0,w)
for(;;)switch(x){case 0:j=A.a([],y.i)
g=J
x=3
return A.h(C.S.cP("/home-delivery/invoices"+("?month="+d),e),$async$LE)
case 3:i=g.a0(a0)
h=y.P
while(i.n()){u=h.a(i.gB(i))
t=J.X(u)
s=A.M(t.h(u,"id"))
r=A.z(t.h(u,"invoice_no"))
if(r==null)r=""
q=A.z(t.h(u,"customer"))
if(q==null)q=""
p=A.z(t.h(u,"phone"))
if(p==null)p=""
o=A.z(t.h(u,"kind"))
if(o==null)o=""
n=A.z(t.h(u,"period_from"))
if(n==null)n=""
m=A.z(t.h(u,"period_to"))
if(m==null)m=""
l=A.aG(t.h(u,"total"))
if(l==null)l=null
if(l==null)l=0
k=A.z(t.h(u,"status"))
if(k==null)k=""
j.push(new B.rC(s,r,q,p,o,n,m,l,k,B.ww(t.h(u,"lines"))))}v=j
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$LE,w)},
XZ(d,e){return this.b0S(d,e)},
b0S(d,e){var x=0,w=A.t(y.P),v
var $async$XZ=A.o(function(f,g){if(f===1)return A.p(g,w)
for(;;)switch(x){case 0:v=C.S.bs("/home-delivery/invoices/monthly",A.aw(["month",d],y.N,y.z),e)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$XZ,w)},
Xk(d,e,f,g){return this.aYV(d,e,f,g)},
aYV(d,e,f,g){var x=0,w=A.t(y.H),v
var $async$Xk=A.o(function(h,i){if(h===1)return A.p(i,w)
for(;;)switch(x){case 0:v=C.S.bs("/home-delivery/invoices/"+d+"/paid",A.aw(["mode",e,"reference",f],y.N,y.z),g)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$Xk,w)}}
var z=a.updateTypes([])
B.aBj.prototype={
$1(d){var x=y.h.a(J.ae(this.a,d))
return x==null?C.dx:x},
$S:1026};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.aq,[B.OO,B.GU,B.a57])
x(A.P,[B.xx,B.xy,B.oK,B.BV,B.GR,B.aBk,B.nD,B.a54,B.a53,B.a55,B.BW,B.a56,B.GT,B.nC,B.rC,B.aBQ])
w(B.aBj,A.bN)})()
A.bJ(b.typeUniverse,JSON.parse('{"OO":{"aq":[],"f":[]},"GU":{"aq":[],"f":[]},"a57":{"aq":[],"f":[]}}'))
var y=(function rtii(){var x=A.H
return{w:x("bo<c,c>"),E:x("xy"),o:x("a55"),d:x("nD"),C:x("GT"),Q:x("l<xx>"),a:x("l<nC>"),L:x("l<xy>"),i:x("l<rC>"),T:x("l<a53>"),U:x("l<a54>"),I:x("l<nD>"),S:x("l<GR>"),u:x("l<BV>"),j:x("l<oK>"),l:x("l<a56>"),_:x("l<BW>"),t:x("l<aA<c,@>>"),e:x("l<+item,qty(c,v)>"),Y:x("l<+itemId,name,packets(c,c,v)>"),s:x("l<c>"),p:x("l<f>"),g:x("i<nC>"),Z:x("i<xy>"),R:x("i<rC>"),b:x("i<nD>"),W:x("i<oK>"),P:x("aA<c,@>"),N:x("c"),z:x("@"),q:x("v"),M:x("i<@>?"),h:x("aA<c,@>?"),V:x("aA<@,@>?"),X:x("P?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.cF=new B.aBQ()
D.BI=new B.a57(null)
D.Tf=new E.cG("Packets",2,!0)
D.Ta=new E.cG("Delivered",2,!0)
D.vM=x(["not_assigned","assigned","picked","out_for_delivery","delivered","not_delivered"],y.s)
D.qV=new E.cG("Customer",4,!1)
D.Td=new E.cG("Items",5,!1)
D.Tk=new E.cG("Status",5,!1)
D.Te=new E.cG("Order",3,!1)
D.Ny={not_assigned:0,assigned:1,picked:2,out_for_delivery:3,delivered:4,not_delivered:5}
D.b2w=new A.bo(D.Ny,["no delivery boy yet: assign one","boy set, not picked up yet","collected from the DC (stock is out)","on the way to the customer","handed over","failed, with a reason; stock is back"],y.w)
D.Ne=new A.bo(D.Ny,["Not assigned","Assigned","Picked","Out for delivery","Delivered","Not delivered"],y.w)
D.b2L=new A.bo(C.dh,[],A.H("bo<c,v>"))
D.a4W=new A.ad(16,4,16,12)
D.NM=new A.a2(D.a4W,D.BI,null)})()};
(a=>{a["PUcpz8izlWY3OI39xbWz4cjdPM8="]=a.current})($__dart_deferred_initializers__);