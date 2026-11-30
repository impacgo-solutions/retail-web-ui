((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,L,M,O,G,N,I,P,Q,H,K,C={
awx(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t){return new C.Gk(!1,f,l,t,d,r,g,p,s,o,h,i,e,j,q,k,n)},
a0n(d){return A.Fa(B.q.a3(d,2),A.aZ("(\\d)(?=(\\d\\d)+\\d\\.)",!0,!1,!1),new C.bKW(),null)},
cco(d){var w=d.split("-")
if(w.length!==3)return d
return w[2]+"-"+w[1]+"-"+w[0]},
cdh(d){return d===B.q.e9(d)?B.r.j(B.q.aL(d)):B.q.j(d)},
c2d(d){var w,v,u=A.a([],x.s)
if(d>=100){u.push(D.vO[B.r.bl(d,100)]+" Hundred")
d=B.r.aF(d,100)}if(d>=20){w=D.aY2[B.r.bl(d,10)]
v=B.r.aF(d,10)
u.push(w+(v>0?"-"+D.vO[v]:""))}else if(d>0)u.push(D.vO[d])
return B.e.ar(u," ")},
cdQ(d){var w,v,u,t,s,r,q=B.q.h8(d),p=B.q.aj((d-q)*100)
if(q===0&&p===0)return"Rupees Zero Only"
w=A.a([],x.s)
for(v=[D.b7m,D.b7n,D.b7o],u=0;u<3;++u){t=v[u]
s=t.a
if(q>=s){w.push(C.c2d(B.r.jR(q,s))+" "+t.b)
q=B.r.aF(q,s)}}if(q>0)w.push(C.c2d(q))
r=B.e.ar(w," ")
v=r.length===0?"Zero":r
t=p>0?" and "+C.c2d(p)+" Paise":""
return"Rupees "+v+t+" Only"},
ccL(d){var w=B.h.kt(B.h.F(d),A.aZ("\\s+",!0,!1,!1)),v=A.al(w).i("ar<1>"),u=A.U(new A.ar(w,new C.bKo(),v),v.i("F.E"))
w=u.length
if(w===0)return"IR"
w=w===1?B.h.a0(B.e.gM(u),0,B.r.aK(B.e.gM(u).length,0,2)):u[0][0]+u[1][0]
return w.toUpperCase()},
ce_(d){var w=B.h.F(d.as.a)
if(w.length===0)w="the company"
return A.a(["Goods are sent on stock transfer between "+w+" locations. This is not a sale.","Check the quantity and condition of the goods on receipt and report any shortage or damage within 24 hours.","The goods remain the property of "+w+" while in transit.","This challan must travel with the goods, along with the e-way bill where one is required."],x.s)},
aqU(d,e){var w=null
A.bx(d,new C.a3H(e,w),A.a([A.O(w,!1,w,w,w,w,w,"Close",new C.bUJ(d),B.C,B.al),A.O(w,!1,w,w,w,T.fg,w,"Download PDF",new C.bUK(e),B.C,B.a8)],x.p),"Delivery challan "+e.e,B.bG,x.z)},
ok(d){var w=A.aR(d,"\xb7","-")
w=A.aR(w,"\u2014","-")
w=A.aR(w,"\u2013","-")
return A.aR(w,"\u20b9","Rs ")},
c2c(d){var w,v,u,t,s,r=C.ok(d.a),q=A.a([],x.s)
for(w=d.b,v=w.length,u=0;u<w.length;w.length===v||(0,A.y)(w),++u){t=w[u]
s=A.aR(t,"\xb7","-")
s=A.aR(s,"\u2014","-")
s=A.aR(s,"\u2013","-")
q.push(A.aR(s,"\u20b9","Rs "))}return new C.lB(r,q,C.ok(d.c),C.ok(d.d))},
c2T(d){var w=0,v=A.t(x.E),u,t,s,r
var $async$c2T=A.o(function(e,f){if(e===1)return A.p(f,v)
for(;;)switch(w){case 0:s=C.ok(B.e.gM(d).e)
r=E.Gr("Delivery challan "+s)
for(t=0;t<1;++t)C.cvm(r,d[t])
u=r.hT(0)
w=1
break
case 1:return A.q(u,v)}})
return A.r($async$c2T,v)},
cvm(a2,a3){var w,v,u,t,s,r,q,p,o=null,n="-",m="Rs ",l=C.ok(a3.e),k=C.ok(a3.f),j=C.ok(a3.w),i=C.ok(a3.x),h=C.ok(a3.y),g=C.ok(a3.z),f=C.ok(a3.Q),e=C.c2c(a3.as),d=C.c2c(a3.at),a0=C.c2c(a3.ax),a1=A.a([],x.f)
for(w=a3.ay,v=w.length,u=0;u<w.length;w.length===v||(0,A.y)(w),++u){t=w[u]
s=A.aR(t.a,"\xb7",n)
s=A.aR(s,"\u2014",n)
s=A.aR(s,"\u2013",n)
s=A.aR(s,"\u20b9",m)
r=A.aR(t.b,"\xb7",n)
r=A.aR(r,"\u2014",n)
r=A.aR(r,"\u2013",n)
r=A.aR(r,"\u20b9",m)
q=A.aR(t.c,"\xb7",n)
q=A.aR(q,"\u2014",n)
q=A.aR(q,"\u2013",n)
q=A.aR(q,"\u20b9",m)
p=A.aR(t.e,"\xb7",n)
p=A.aR(p,"\u2014",n)
p=A.aR(p,"\u2013",n)
a1.push(new C.ud(s,r,q,t.d,A.aR(p,"\u20b9",m),t.f))}w=C.ok(a3.c)
v=C.ok(a3.d)
s=new C.bJ8()
r=new E.rg(D.NV,1,F.iY)
a2.ud(L.PR(new C.bJ4(C.awx(l,e,C.ok(a3.b),a3.r,g,f,d,a1,w,!1,a3.ch,h,j,a0,k,i,v),s,E.att(new E.FC(r,r,r,r),o,o),new C.bJ5(s),new C.bJ6(s)),o,o,R.AX,F.k3))},
lB:function lB(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ud:function ud(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
Gk:function Gk(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t){var _=this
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
_.ch=t},
awy:function awy(){},
awz:function awz(){},
bKW:function bKW(){},
bKo:function bKo(){},
a3H:function a3H(d,e){this.c=d
this.a=e},
awC:function awC(){},
awD:function awD(){},
awE:function awE(){},
awA:function awA(){},
awB:function awB(){},
bUJ:function bUJ(d){this.a=d},
bUK:function bUK(d){this.a=d},
bJ8:function bJ8(){},
bJ5:function bJ5(d){this.a=d},
bJ6:function bJ6(d){this.a=d},
bJ7:function bJ7(){},
bJ4:function bJ4(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bJ3:function bJ3(){},
cdZ(d){var w,v,u=d.c
u=B.h.F(u).length!==0?u:d.b
w=x.s
v=x.U
return new C.lB(u,A.a([new A.ar(A.a([d.e,d.f],w),new C.bPO(),v).ar(0,", "),new A.ar(A.a([new A.ar(A.a([d.r,d.w],w),new C.bPP(),v).ar(0,", "),d.x],w),new C.bPQ(),v).ar(0," - ")],w),d.d,"")},
c2R(d,e,f){var w=A.cB(J.b6(f,new C.bPp(d)))
if(w==null)return new C.lB(e,B.ca,"","")
return new C.lB(w.c+" \xb7 "+w.d,A.a([w.gIY(),w.gnb(0)],x.s),w.w,"")},
ccb(d){var w=A.aZ("\\d+$",!0,!1,!1).fd(d),v=w==null?null:w.b[0]
return"DC-"+(v==null?d:v)},
ccU(d){var w,v,u,t=A.a([],x.f)
for(w=d.length,v=0;v<d.length;d.length===w||(0,A.y)(d),++v){u=d[v]
t.push(new C.ud(u.c,u.b,"",u.e,u.d,u.r))}return t},
bPO:function bPO(){},
bPP:function bPP(){},
bPQ:function bPQ(){},
bPp:function bPp(d){this.a=d},
k0(d){var w
if(typeof d=="number")w=d
else{w=S.e9(A.j(d))
if(w==null)w=0}return w},
c9z(d){var w,v,u,t=J.X(d),s=t.h(d,"item_id")
s=s==null?"":A.j(s)
w=t.h(d,"code")
w=w==null?"":A.j(w)
v=t.h(d,"name")
v=v==null?"":A.j(v)
u=t.h(d,"uom")
u=u==null?"":A.j(u)
return new C.tc(s,w,v,u,C.k0(t.h(d,"qty")),C.k0(t.h(d,"mrp")),C.k0(t.h(d,"cost")),C.k0(t.h(d,"value")))},
aSg(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=J.X(a3),a2=a1.h(a3,"id")
a2=a2==null?"":A.j(a2)
w=a1.h(a3,"entry_no")
w=w==null?"":A.j(w)
v=a1.h(a3,"warehouse_id")
v=v==null?"":A.j(v)
u=a1.h(a3,"warehouse")
u=u==null?"":A.j(u)
t=a1.h(a3,"entry_date")
t=t==null?"":A.j(t)
s=a1.h(a3,"source")
s=s==null?"":A.j(s)
A.z(a1.h(a3,"transfer_id"))
r=a1.h(a3,"transfer_no")
r=r==null?"":A.j(r)
q=a1.h(a3,"delivered_by")
q=q==null?"":A.j(q)
p=a1.h(a3,"delivered_phone")
p=p==null?"":A.j(p)
o=a1.h(a3,"vehicle_no")
o=o==null?"":A.j(o)
n=a1.h(a3,"reference_no")
n=n==null?"":A.j(n)
m=a1.h(a3,"received_by")
m=m==null?"":A.j(m)
l=a1.h(a3,"received_phone")
l=l==null?"":A.j(l)
k=a1.h(a3,"note")
k=k==null?"":A.j(k)
j=a1.h(a3,"status")
j=j==null?"":A.j(j)
i=a1.h(a3,"created_by")
i=i==null?"":A.j(i)
h=a1.h(a3,"created_at")
h=A.jE(h==null?"":A.j(h))
h=h==null?null:h.jH()
g=B.q.aL(C.k0(a1.h(a3,"items")))
f=C.k0(a1.h(a3,"qty"))
e=C.k0(a1.h(a3,"value"))
d=A.a([],x.w)
a1=x.g.a(a1.h(a3,"lines"))
a1=J.a0(a1==null?B.ah:a1)
a0=x.P
while(a1.n())d.push(C.c9z(a0.a(a1.gB(a1))))
return new C.hl(a2,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d)},
aSl(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=J.X(a2),a1=a0.h(a2,"id")
a1=a1==null?"":A.j(a1)
w=a0.h(a2,"no")
w=w==null?"":A.j(w)
v=a0.h(a2,"date")
v=v==null?"":A.j(v)
u=a0.h(a2,"from_warehouse_id")
u=u==null?"":A.j(u)
t=a0.h(a2,"from_name")
t=t==null?"":A.j(t)
s=a0.h(a2,"to_warehouse_id")
s=s==null?"":A.j(s)
r=a0.h(a2,"to_name")
r=r==null?"":A.j(r)
q=a0.h(a2,"status")
q=q==null?"":A.j(q)
p=a0.h(a2,"delivered_by")
p=p==null?"":A.j(p)
o=a0.h(a2,"delivered_phone")
o=o==null?"":A.j(o)
n=a0.h(a2,"vehicle_no")
n=n==null?"":A.j(n)
m=a0.h(a2,"note")
m=m==null?"":A.j(m)
l=a0.h(a2,"received_by")
l=l==null?"":A.j(l)
k=a0.h(a2,"received_phone")
k=k==null?"":A.j(k)
j=a0.h(a2,"received_at")
j=A.jE(j==null?"":A.j(j))
j=j==null?null:j.jH()
i=a0.h(a2,"created_by")
i=i==null?"":A.j(i)
h=B.q.aL(C.k0(a0.h(a2,"items")))
g=C.k0(a0.h(a2,"qty"))
f=C.k0(a0.h(a2,"value"))
e=A.a([],x.w)
a0=x.g.a(a0.h(a2,"lines"))
a0=J.a0(a0==null?B.ah:a0)
d=x.P
while(a0.n())e.push(C.c9z(d.a(a0.gB(a0))))
return new C.fL(a1,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e)},
tc:function tc(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
hl:function hl(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0){var _=this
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
_.dx=a0},
fL:function fL(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){var _=this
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
_.cy=w},
IO:function IO(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
IQ:function IQ(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aSf:function aSf(){},
a8k:function a8k(d,e){this.a=d
this.b=e},
ato:function ato(){},
atn:function atn(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D,R,S,T
J=c[1]
A=c[0]
B=c[2]
E=c[106]
F=c[216]
L=c[100]
M=c[232]
O=c[107]
G=c[99]
N=c[95]
I=c[264]
P=c[98]
Q=c[149]
H=c[233]
K=c[234]
C=a.updateHolder(c[71],C)
D=c[190]
R=c[241]
S=c[126]
T=c[254]
C.lB.prototype={}
C.ud.prototype={}
C.Gk.prototype={
gaiY(){return B.e.bd(this.ay,0,new C.awy())},
gNJ(){return B.e.bd(this.ay,0,new C.awz())}}
C.a3H.prototype={
H(d){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.c,k=new C.awC(),j=new C.awD(),i=new C.awA(),h=new A.a_(m,m,A.aW(D.l3,B.K,1),m,m,m,B.F),g=x.p,f=A.a([],g)
if(!l.ch)f.push(A.T(m,A.e(y.d,m,m,m,m,m,A.b5(m,m,D.a2j,m,m,m,m,m,m,m,m,12,m,m,B.n,m,1.35,!0,m,m,m,m,m,m,m,m),m,m),B.y,D.a2h,m,m,m,m,m,Q.e0,B.fr,m,m,1/0))
w=A.at(8)
v=l.as
u=v.a
w=A.T(B.ak,A.e(C.ccL(u),m,m,m,m,m,A.b5(m,m,B.J,m,m,m,m,m,m,m,m,20,m,m,B.a4,m,1.35,!0,m,m,m,m,m,m,m,m),m,m),B.y,m,m,new A.a_(D.A5,m,m,w,m,m,B.F),m,56,m,m,m,m,m,56)
u=A.a([A.e(u,m,m,m,m,m,A.b5(m,m,B.t,m,m,m,m,m,m,m,m,18,m,m,B.a4,m,1.35,!0,m,m,m,m,m,m,m,m),m,m)],g)
for(t=v.b,s=B.e.gW(t),t=new A.f2(s,new C.awB(),A.al(t).i("f2<1>"));t.n();){r=s.gB(0)
u.push(A.e(r,m,m,m,m,m,new A.B(!0,B.T,m,m,m,m,12,B.n,m,m,m,m,1.35,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m))}v=v.c
if(v.length!==0)u.push(A.e("GSTIN "+v,m,m,m,m,m,A.b5(m,m,B.T,m,m,m,m,m,m,m,m,12,m,m,B.n,m,1.35,!0,m,m,m,m,m,m,m,m),m,m))
v=A.aC(A.I(u,B.A,m,B.o,B.u),1)
u=A.e("DELIVERY CHALLAN",m,m,m,m,m,A.b5(m,m,B.t,m,m,m,m,m,m,m,m,20,m,m,B.a4,m,1.35,!0,m,m,m,m,m,m,m,m),m,m)
f.push(A.V(A.a([w,B.iD,v,A.I(A.a([u,A.e("Stock transfer \xb7 Original for recipient",m,m,m,m,m,A.b5(m,m,B.T,m,m,m,m,m,m,m,m,12,m,m,B.n,m,1.35,!0,m,m,m,m,m,m,m,m),m,m)],g),B.co,m,B.o,B.u)],g),B.A,B.o,B.u))
f.push(B.at)
f.push(A.T(m,m,B.y,B.t,m,m,m,2,m,m,m,m,m,m))
f.push(A.T(m,new A.rG(A.V(A.a([A.aC(new A.a2(B.c8,A.I(A.a([k.$2("Challan No.",l.e),k.$2("Challan Date",C.cco(l.r)),k.$2("Time",l.w),k.$2(l.c,l.f)],g),B.A,m,B.o,B.u),m),1),A.T(m,m,B.y,D.l3,m,m,m,m,m,m,m,m,m,1),A.aC(new A.a2(B.c8,A.I(A.a([k.$2(l.d,l.x),k.$2("Delivery person",l.z),k.$2("Contact",l.Q),k.$2("Status",l.y)],g),B.A,m,B.o,B.u),m),1)],g),B.ai,B.o,B.u),m),B.y,m,m,h,m,m,m,m,m,m,m,m))
f.push(A.T(m,new A.rG(A.V(A.a([j.$2("DISPATCH FROM",l.at),A.T(m,m,B.y,D.l3,m,m,m,m,m,m,m,m,m,1),j.$2("SHIP TO",l.ax)],g),B.ai,B.o,B.u),m),B.y,m,m,D.Y_,m,m,m,m,m,m,m,m))
f.push(B.at)
w=A.a([A.T(m,A.V(A.a([i.$2$head("#",!0),i.$3$flex$head("ITEM",5,!0),i.$3$flex$head("HSN",2,!0),i.$4$flex$head$right("QTY",2,!0,!0),i.$4$flex$head$right("RATE",2,!0,!0),i.$4$flex$head$right("VALUE",2,!0,!0)],g),B.B,B.o,B.u),B.y,D.a_k,m,m,m,m,m,m,m,m,m,m)],g)
for(v=l.ay,q=0;q<v.length;q=p){p=q+1
u=i.$1(""+p)
t=v[q]
s=A.e(t.a,m,m,m,m,m,new A.B(!0,B.t,m,m,m,m,12,B.n,m,m,m,m,1.35,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m)
t=A.I(A.a([s,A.e(t.b,m,m,m,m,m,new A.B(!0,B.T,m,m,m,m,11,B.n,m,m,m,m,1.35,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m)],g),B.A,m,B.o,B.u)
s=v[q].c
s=i.$2$flex(s.length===0?"\u2014":s,2)
r=v[q].d
r=r===B.q.e9(r)?B.r.j(B.q.aL(r)):B.q.j(r)
r=i.$3$flex$right(B.h.F(r+" "+v[q].e),2,!0)
o=i.$3$flex$right(C.a0n(v[q].f),2,!0)
n=v[q]
w.push(A.T(m,A.V(A.a([u,new A.d4(5,B.b5,new A.a2(D.B4,t,m),m),s,r,o,i.$3$flex$right(C.a0n(n.d*n.f),2,!0)],g),B.A,B.o,B.u),B.y,m,m,D.yT,m,m,m,m,m,m,m,m))}w.push(A.T(m,new A.rG(A.V(A.a([A.aC(new A.a2(B.c8,A.I(A.a([A.e("VALUE IN WORDS",m,m,m,m,m,A.b5(m,m,B.T,m,m,m,m,m,m,m,m,11,m,m,B.H,m,1.35,!0,m,m,m,m,m,m,m,m),m,m),B.bE,A.e(C.cdQ(l.gNJ()),m,m,m,m,m,A.b5(m,m,B.t,m,m,m,m,m,m,m,m,13,m,m,B.H,m,1.35,!0,m,m,m,m,m,m,m,m),m,m)],g),B.A,m,B.o,B.u),m),3),A.T(m,m,B.y,D.l3,m,m,m,m,m,m,m,m,m,1),A.aC(new A.a2(B.c8,A.I(A.a([A.V(A.a([A.aC(A.e("Total quantity",m,m,m,m,m,A.b5(m,m,B.t,m,m,m,m,m,m,m,m,12,m,m,B.n,m,1.35,!0,m,m,m,m,m,m,m,m),m,m),1),A.e(C.cdh(l.gaiY()),m,m,m,m,m,A.b5(m,m,B.t,m,m,m,m,m,m,m,m,12,m,m,B.n,m,1.35,!0,m,m,m,m,m,m,m,m),m,m)],g),B.B,B.o,B.u),B.aJ,A.T(m,m,B.y,B.t,m,m,m,1,m,m,m,m,m,m),B.aJ,A.V(A.a([A.aC(A.e("Total value",m,m,m,m,m,A.b5(m,m,B.t,m,m,m,m,m,m,m,m,14,m,m,B.a4,m,1.35,!0,m,m,m,m,m,m,m,m),m,m),1),A.e("Rs. "+C.a0n(l.gNJ()),m,m,m,m,m,A.b5(m,m,B.t,m,m,m,m,m,m,m,m,14,m,m,B.a4,m,1.35,!0,m,m,m,m,m,m,m,m),m,m)],g),B.B,B.o,B.u)],g),B.B,m,B.o,B.u),m),2)],g),B.ai,B.o,B.u),m),B.y,m,m,D.yT,m,m,m,m,m,m,m,m))
f.push(A.T(m,A.I(w,B.B,m,B.o,B.u),B.y,m,m,h,m,m,m,m,m,m,m,m))
f.push(B.aU)
f.push(A.e("TERMS",m,m,m,m,m,A.b5(m,m,D.A5,m,m,m,m,m,m,m,m,11,m,m,B.H,m,1.35,!0,m,m,m,m,m,m,m,m),m,m))
w=l.b
if(w.length!==0)B.e.u(f,A.a([B.aT,A.e(w,m,m,m,m,m,A.b5(m,m,B.t,m,m,m,m,m,m,m,m,13,m,m,B.a4,m,1.35,!0,m,m,m,m,m,m,m,m),m,m)],g))
for(g=A.c09(C.ce_(l),0,x.N),w=J.a0(g.a),v=g.b,g=new A.rF(w,v,A.w(g).i("rF<1>"));g.n();){u=g.c
u=u>=0?new A.aF(v+u,w.gB(w)):A.a1(A.dv())
f.push(A.e(""+(u.a+1)+". "+u.b,m,m,m,m,m,new A.B(!0,B.T,m,m,m,m,12,B.n,m,m,m,m,1.35,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m))}return A.T(m,A.I(f,B.A,m,B.o,B.u),B.y,B.J,m,m,m,m,m,m,B.jr,m,m,m)}}
C.tc.prototype={}
C.hl.prototype={
gFs(){var w,v=this.f
A:{if("transfer"===v){w=this.w
w=w.length===0?"Transfer":"Transfer "+w
break A}if("production"===v){w="Production"
break A}w="Other"
break A}return w}}
C.fL.prototype={}
C.IO.prototype={}
C.IQ.prototype={}
C.aSf.prototype={
LZ(d,e){return this.aZW(d,e)},
aZW(d,e){var w=0,v=A.t(x.G),u,t,s,r,q
var $async$LZ=A.o(function(f,g){if(f===1)return A.p(g,v)
for(;;)switch(w){case 0:w=3
return A.h(B.S.cP("/stock-in"+(e.length===0?"":"?warehouse_id="+e),d),$async$LZ)
case 3:r=g
q=A.a([],x.x)
for(t=J.a0(r),s=x.P;t.n();)q.push(C.aSg(s.a(t.gB(t))))
u=q
w=1
break
case 1:return A.q(u,v)}})
return A.r($async$LZ,v)},
KN(d,e){return this.aW7(d,e)},
aW7(d,e){var w=0,v=A.t(x.L),u,t,s
var $async$KN=A.o(function(f,g){if(f===1)return A.p(g,v)
for(;;)switch(w){case 0:w=3
return A.h(B.S.bJ(0,"/stock-in/stats"+(e.length===0?"":"?warehouse_id="+e),d),$async$KN)
case 3:t=g
s=J.X(t)
u=new C.IO(B.q.aL(C.k0(s.h(t,"entries"))),C.k0(s.h(t,"units")),B.q.aL(C.k0(s.h(t,"items"))),B.q.aL(C.k0(s.h(t,"pending_transfers"))))
w=1
break
case 1:return A.q(u,v)}})
return A.r($async$KN,v)},
ML(d,e){return this.b2E(d,e)},
b2E(d,e){var w=0,v=A.t(x.r),u,t,s,r,q
var $async$ML=A.o(function(f,g){if(f===1)return A.p(g,v)
for(;;)switch(w){case 0:w=3
return A.h(B.S.cP("/stock-in/pending-transfers"+(e.length===0?"":"?warehouse_id="+e),d),$async$ML)
case 3:r=g
q=A.a([],x.F)
for(t=J.a0(r),s=x.P;t.n();)q.push(C.aSl(s.a(t.gB(t))))
u=q
w=1
break
case 1:return A.q(u,v)}})
return A.r($async$ML,v)},
a3Z(d,e,f,g,h,i,j,k,l,m,n){return A.aw(["warehouse_id",n,"entry_date",d,"source",l,"delivered_by",e,"delivered_phone",f,"vehicle_no",m,"reference_no",k,"received_by",i,"received_phone",j,"note",h,"lines",g],x.N,x.z)},
JR(d,e,f,g,h,i,j,k,l,m,n,o){return this.aU5(d,e,f,g,h,i,j,k,l,m,n,o)},
aU5(d,e,f,g,h,i,j,k,l,m,n,o){var w=0,v=A.t(x.e),u,t=this,s
var $async$JR=A.o(function(p,q){if(p===1)return A.p(q,v)
for(;;)switch(w){case 0:s=C
w=3
return A.h(B.S.bs("/stock-in",t.a3Z(d,e,f,g,h,i,j,k,l,n,o),m),$async$JR)
case 3:u=s.aSg(q)
w=1
break
case 1:return A.q(u,v)}})
return A.r($async$JR,v)},
O2(d,e,f,g,h,i,j,k,l,m,n,o,p){return this.b5a(d,e,f,g,h,i,j,k,l,m,n,o,p)},
b5a(d,e,f,g,h,i,j,k,l,m,n,o,p){var w=0,v=A.t(x.e),u,t=this,s
var $async$O2=A.o(function(q,r){if(q===1)return A.p(r,v)
for(;;)switch(w){case 0:s=C
w=3
return A.h(B.S.fZ(0,"/stock-in/"+g,t.a3Z(d,e,f,h,i,j,k,l,m,o,p),n),$async$O2)
case 3:u=s.aSg(r)
w=1
break
case 1:return A.q(u,v)}})
return A.r($async$O2,v)},
N7(d,e,f,g,h){return this.b3y(d,e,f,g,h)},
b3y(d,e,f,g,h){var w=0,v=A.t(x.e),u,t
var $async$N7=A.o(function(i,j){if(i===1)return A.p(j,v)
for(;;)switch(w){case 0:t=C
w=3
return A.h(B.S.bs("/stock-in/receive-transfer/"+h,A.aw(["received_by",e,"received_phone",f,"note",d],x.N,x.z),g),$async$N7)
case 3:u=t.aSg(j)
w=1
break
case 1:return A.q(u,v)}})
return A.r($async$N7,v)},
DC(d,e){return this.b_l(d,e)},
b_k(d){return this.DC(d,"")},
b_l(d,e){var w=0,v=A.t(x.r),u,t,s,r,q
var $async$DC=A.o(function(f,g){if(f===1)return A.p(g,v)
for(;;)switch(w){case 0:w=3
return A.h(B.S.cP("/stock-out"+(e.length===0?"":"?warehouse_id="+e),d),$async$DC)
case 3:r=g
q=A.a([],x.F)
for(t=J.a0(r),s=x.P;t.n();)q.push(C.aSl(s.a(t.gB(t))))
u=q
w=1
break
case 1:return A.q(u,v)}})
return A.r($async$DC,v)},
Fw(d,e){return this.anh(d,e)},
anh(d,e){var w=0,v=A.t(x.A),u,t,s
var $async$Fw=A.o(function(f,g){if(f===1)return A.p(g,v)
for(;;)switch(w){case 0:w=3
return A.h(B.S.bJ(0,"/stock-out/stats"+(e.length===0?"":"?warehouse_id="+e),d),$async$Fw)
case 3:t=g
s=J.X(t)
u=new C.IQ(B.q.aL(C.k0(s.h(t,"transfers"))),C.k0(s.h(t,"units_sent")),C.k0(s.h(t,"in_transit")),C.k0(s.h(t,"received")),B.q.aL(C.k0(s.h(t,"in_transit_transfers"))),B.q.aL(C.k0(s.h(t,"received_transfers"))))
w=1
break
case 1:return A.q(u,v)}})
return A.r($async$Fw,v)},
K_(d,e,f,g,h,i,j,k,l){return this.aUi(d,e,f,g,h,i,j,k,l)},
aUi(d,e,f,g,h,i,j,k,l){var w=0,v=A.t(x.l),u,t
var $async$K_=A.o(function(m,n){if(m===1)return A.p(n,v)
for(;;)switch(w){case 0:t=C
w=3
return A.h(B.S.bs("/stock-out",A.aw(["from_warehouse_id",g,"to_warehouse_id",j,"transfer_date",d,"delivered_by",e,"delivered_phone",f,"vehicle_no",l,"note",i,"lines",h],x.N,x.z),k),$async$K_)
case 3:u=t.aSl(n)
w=1
break
case 1:return A.q(u,v)}})
return A.r($async$K_,v)},
O0(d,e,f,g,h,i){return this.b57(d,e,f,g,h,i)},
b57(d,e,f,g,h,i){var w=0,v=A.t(x.l),u,t
var $async$O0=A.o(function(j,k){if(j===1)return A.p(k,v)
for(;;)switch(w){case 0:t=C
w=3
return A.h(B.S.fZ(0,"/stock-out/"+f,A.aw(["delivered_by",d,"delivered_phone",e,"vehicle_no",i,"note",g],x.N,x.z),h),$async$O0)
case 3:u=t.aSl(k)
w=1
break
case 1:return A.q(u,v)}})
return A.r($async$O0,v)}}
C.a8k.prototype={}
C.ato.prototype={
j(d){var w,v,u,t=this,s="BorderRadius.only(",r=t.a,q=t.b
if(r===q){w=t.c
w=q===w&&w===t.d}else w=!1
if(w)if(r!==D.m9){q=r.a
v=q===r.b?"BorderRadius.circular("+B.r.a3(q,1)+")":"BorderRadius.all("+r.j(0)+")"}else v=null
else{u=r!==D.m9
r=u?s+("topLeft: "+r.j(0)):s
if(q!==D.m9){if(u)r+=", "
q=r+("topRight: "+q.j(0))
r=q
u=!0}q=t.c
if(q!==D.m9){if(u)r+=", "
q=r+("bottomLeft: "+q.j(0))
r=q
u=!0}q=t.d
if(q!==D.m9){if(u)r+=", "
q=r+("bottomRight: "+q.j(0))
r=q}r+=")"
v=r.charCodeAt(0)==0?r:r}if(v!=null)return v
return"BorderRadius.zero"}}
C.atn.prototype={
aP(d,e){var w,v,u,t,s=this,r=d.b,q=e.a,p=e.b,o=s.c,n=o.b,m=p+n
r.kQ(0,q,m)
o=o.a
r.re(q,p-0.551784*n+n,q-0.551784*o+o,p,q+o,p)
o=e.c
n=q+o
w=s.d
v=w.a
r.jA(0,n-v,p)
w=w.b
r.re(q+0.551784*v+o-v,p,n,p-0.551784*w+w,n,p+w)
w=e.d
v=p+w
u=s.b
t=u.b
r.jA(0,n,v-t)
u=u.a
r.re(n,p+0.551784*t+w-t,q+0.551784*u+o-u,v,n-u,v)
u=s.a
n=u.a
r.jA(0,q+n,v)
u=u.b
r.re(q-0.551784*n+n,v,q,p+0.551784*u+w-u,q,v-u)
r.jA(0,q,m)},
ah(d){return this}}
var z=a.updateTypes(["aL(aL,ud)","f(c,lB)","kQ(a7{bold:x,c:iF})","cI(c,c)","cI(c,lB)","i<cI>(ia)"])
C.awy.prototype={
$2(d,e){return d+e.d},
$S:z+0}
C.awz.prototype={
$2(d,e){return d+e.d*e.f},
$S:z+0}
C.bKW.prototype={
$1(d){return A.j(d.h(0,1))+","},
$S:81}
C.bKo.prototype={
$1(d){return d.length!==0},
$S:7}
C.awC.prototype={
$2(d,e){var w=null,v=A.aQ(A.e(d,w,w,w,w,w,A.b5(w,w,B.T,w,w,w,w,w,w,w,w,12,w,w,B.n,w,1.35,!0,w,w,w,w,w,w,w,w),w,w),w,120),u=e.length===0?"\u2014":e
return new A.a2(D.a45,A.V(A.a([v,A.aC(A.e(u,w,w,w,w,w,A.b5(w,w,B.t,w,w,w,w,w,w,w,w,12,w,w,B.H,w,1.35,!0,w,w,w,w,w,w,w,w),w,w),1)],x.p),B.A,B.o,B.u),w)},
$S:1044}
C.awD.prototype={
$2(d,e){var w,v,u,t=null,s=A.a([A.e(d,t,t,t,t,t,A.b5(t,t,B.T,t,t,t,t,t,t,t,t,11,t,t,B.H,t,1.35,!0,t,t,t,t,t,t,t,t),t,t),B.bE,A.e(e.a,t,t,t,t,t,A.b5(t,t,B.t,t,t,t,t,t,t,t,t,14,t,t,B.a4,t,1.35,!0,t,t,t,t,t,t,t,t),t,t)],x.p)
for(w=e.b,v=B.e.gW(w),w=new A.f2(v,new C.awE(),A.al(w).i("f2<1>"));w.n();){u=v.gB(0)
s.push(A.e(u,t,t,t,t,t,new A.B(!0,B.t,t,t,t,t,12,B.n,t,t,t,t,1.35,t,t,t,t,t,t,t,t,t,t,t,t,t),t,t))}w=e.c
if(w.length!==0)s.push(A.e("GSTIN "+w,t,t,t,t,t,A.b5(t,t,B.t,t,t,t,t,t,t,t,t,12,t,t,B.n,t,1.35,!0,t,t,t,t,t,t,t,t),t,t))
w=e.d
if(w.length!==0)s.push(A.e("Phone "+w,t,t,t,t,t,A.b5(t,t,B.t,t,t,t,t,t,t,t,t,12,t,t,B.n,t,1.35,!0,t,t,t,t,t,t,t,t),t,t))
return A.aC(new A.a2(B.c8,A.I(s,B.A,t,B.o,B.u),t),1)},
$S:z+1}
C.awE.prototype={
$1(d){return B.h.F(d).length!==0},
$S:7}
C.awA.prototype={
$4$flex$head$right(d,e,f,g){var w=null,v=g?B.bJ:B.ch
return A.aC(new A.a2(D.B4,A.e(d,w,w,w,w,w,f?A.b5(w,w,B.T,w,w,w,w,w,w,w,w,11,w,w,B.H,w,1.35,!0,w,w,w,w,w,w,w,w):A.b5(w,w,B.t,w,w,w,w,w,w,w,w,12,w,w,B.n,w,1.35,!0,w,w,w,w,w,w,w,w),v,w),w),e)},
$1(d){return this.$4$flex$head$right(d,1,!1,!1)},
$2$head(d,e){return this.$4$flex$head$right(d,1,e,!1)},
$3$flex$head(d,e,f){return this.$4$flex$head$right(d,e,f,!1)},
$2$flex(d,e){return this.$4$flex$head$right(d,e,!1,!1)},
$3$flex$right(d,e,f){return this.$4$flex$head$right(d,e,!1,f)},
$2$right(d,e){return this.$4$flex$head$right(d,1,!1,e)},
$S:1045}
C.awB.prototype={
$1(d){return B.h.F(d).length!==0},
$S:7}
C.bUJ.prototype={
$0(){return A.ao(this.a,!0).S()},
$S:0}
C.bUK.prototype={
$0(){var w=0,v=A.t(x.n),u=this,t,s,r
var $async$$0=A.o(function(d,e){if(d===1)return A.p(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.h(C.c2T(A.a([t],x.b)),$async$$0)
case 2:s=e
r=A.aZ("[^A-Za-z0-9-]",!0,!1,!1)
O.qY("Delivery_Challan_"+A.aR(t.e,r,"-")+".pdf",s,"application/pdf")
return A.q(null,v)}})
return A.r($async$$0,v)},
$S:2}
C.bJ8.prototype={
$3$bold$c(d,e,f){var w=null
return E.f1(w,f,w,w,w,w,w,w,w,F.bk,w,w,d,w,e?F.bB:F.uM,w,!0,w,w,w,w)},
$1(d){return this.$3$bold$c(d,!1,D.qi)},
$2$c(d,e){return this.$3$bold$c(d,!1,e)},
$2$bold(d,e){return this.$3$bold$c(d,e,D.qi)},
$S:z+2}
C.bJ5.prototype={
$2(d,e){var w=null,v=this.a,u=E.bV(d,v.$2$c(9,D.hx),w,w),t=e.length===0?"-":e
return new E.kd(D.a44,E.kg(A.a([new E.cR(90,w,u),new G.hr(1,F.cH,E.bV(t,v.$2$bold(9,!0),w,w))],x.H),F.c7,F.e3))},
$S:z+3}
C.bJ6.prototype={
$2(d,e){var w,v,u=null,t=this.a,s=A.a([E.bV(d,t.$3$bold$c(8,!0,D.hx),u,u),new E.cR(u,2,u),E.bV(e.a,t.$2$bold(11,!0),u,u)],x.H)
for(w=e.b,v=B.e.gW(w),w=new A.f2(v,new C.bJ7(),A.al(w).i("f2<1>"));w.n();)s.push(E.bV(v.gB(0),t.$1(9),u,u))
w=e.c
if(w.length!==0)s.push(E.bV("GSTIN "+w,t.$1(9),u,u))
w=e.d
if(w.length!==0)s.push(E.bV("Phone "+w,t.$1(9),u,u))
return new G.hr(1,F.cH,new E.kd(D.lm,G.iR(s,F.c7)))},
$S:z+4}
C.bJ7.prototype={
$1(d){return B.h.F(d).length!==0},
$S:7}
C.bJ4.prototype={
$1(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=x.H,a0=A.a([],d),a1=f.a
if(!a1.ch)a0.push(E.rq(e,E.bV(y.d,f.b.$2$c(9,D.b6_),e,e),D.b60,e,e,e,D.a46,D.a5H,1/0))
w=new C.a8k(6,6)
w=E.att(e,new C.atn(w,w,w,w),D.NT)
v=a1.as
u=v.a
t=f.b
w=E.rq(F.mM,E.bV(C.ccL(u),t.$3$bold$c(16,!0,M.k2),e,e),e,e,w,44,e,e,44)
u=A.a([E.bV(u,t.$2$bold(14,!0),e,e)],d)
for(s=v.b,r=B.e.gW(s),s=new A.f2(r,new C.bJ3(),A.al(s).i("f2<1>"));s.n();)u.push(E.bV(r.gB(0),t.$2$c(9,D.hx),e,e))
v=v.c
if(v.length!==0)u.push(E.bV("GSTIN "+v,t.$2$c(9,D.hx),e,e))
v=G.iR(u,F.c7)
u=E.bV("DELIVERY CHALLAN",t.$2$bold(16,!0),e,e)
a0.push(E.kg(A.a([w,new E.cR(10,e,e),new G.hr(1,F.cH,v),G.iR(A.a([u,E.bV("Stock transfer - Original for recipient",t.$2$c(9,D.hx),e,e)],d),F.Al)],d),F.c7,F.e3))
a0.push(new E.cR(e,10,e))
a0.push(E.rq(e,e,D.qi,e,e,1.5,e,e,e))
w=f.c
v=f.d
a0.push(E.rq(e,E.kg(A.a([new G.hr(1,F.cH,new E.kd(D.lm,G.iR(A.a([v.$2("Challan No.",a1.e),v.$2("Challan Date",C.cco(a1.r)),v.$2("Time",a1.w),v.$2(a1.c,a1.f)],d),F.es))),new G.hr(1,F.cH,new E.kd(D.lm,G.iR(A.a([v.$2(a1.d,a1.x),v.$2("Delivery person",a1.z),v.$2("Contact",a1.Q),v.$2("Status",a1.y)],d),F.es)))],d),F.c7,F.e3),e,e,w,e,e,e,e))
v=f.e
a0.push(E.rq(e,E.kg(A.a([v.$2("DISPATCH FROM",a1.at),v.$2("SHIP TO",a1.ax)],d),F.c7,F.e3),e,e,w,e,e,e,e))
a0.push(new E.cR(e,10,e))
v=N.aT1(D.NV,1)
u=t.$3$bold$c(8,!0,D.hx)
s=t.$1(9)
r=x.S
q=A.aw([0,D.aap,1,D.aau,2,I.ia,3,I.ia,4,I.ia,5,I.ia],r,x.m)
p=x.D
o=A.aw([3,H.fF,4,H.fF,5,H.fF],r,p)
p=A.aw([0,K.kG,1,K.kG,2,K.kG,3,H.fF,4,H.fF,5,H.fF],r,p)
r=A.a([],x.t)
for(n=a1.ay,m=0;m<n.length;m=l){l=m+1
k=n[m]
j=k.c
if(j.length===0)j="-"
i=k.d
i=i===B.q.e9(i)?B.r.j(B.q.aL(i)):B.q.j(i)
h=n[m]
i=B.h.F(i+" "+h.e)
h=C.a0n(h.f)
g=n[m]
r.push([""+l,k.a+" ("+k.b+")",j,i,h,C.a0n(g.d*g.f)])}a0.push(L.Th(v,o,e,M.B_,s,q,r,p,1,D.Y9,u,["#","ITEM","HSN","QTY","RATE","VALUE"]))
a0.push(E.rq(e,E.kg(A.a([new G.hr(3,F.cH,new E.kd(D.lm,G.iR(A.a([E.bV("VALUE IN WORDS",t.$3$bold$c(8,!0,D.hx),e,e),new E.cR(e,2,e),E.bV(C.cdQ(a1.gNJ()),t.$2$bold(10,!0),e,e)],d),F.c7))),new G.hr(2,F.cH,new E.kd(D.lm,G.iR(A.a([E.kg(A.a([new G.hr(1,F.cH,E.bV("Total quantity",t.$1(9),e,e)),E.bV(C.cdh(a1.gaiY()),t.$1(9),e,e)],d),F.es,F.e3),new E.cR(e,4,e),E.rq(e,e,D.qi,e,e,1,e,e,e),new E.cR(e,4,e),E.kg(A.a([new G.hr(1,F.cH,E.bV("Total value",t.$2$bold(11,!0),e,e)),E.bV("Rs. "+C.a0n(a1.gNJ()),t.$2$bold(11,!0),e,e)],d),F.es,F.e3)],d),F.es)))],d),F.c7,F.e3),e,e,w,e,e,e,e))
w=a1.b
if(w.length!==0)B.e.u(a0,A.a([new E.cR(e,8,e),E.bV(w,t.$2$bold(10,!0),e,e)],d))
a0.push(new E.cR(e,12,e))
a0.push(E.bV("TERMS",t.$3$bold$c(8,!0,D.NT),e,e))
for(d=A.c09(C.ce_(a1),0,x.N),a1=J.a0(d.a),w=d.b,d=new A.rF(a1,w,A.w(d).i("rF<1>"));d.n();){v=d.c
v=v>=0?new A.aF(w+v,a1.gB(a1)):A.a1(A.dv())
a0.push(E.bV(""+(v.a+1)+". "+v.b,t.$2$c(9,D.hx),e,e))}return a0},
$S:z+5}
C.bJ3.prototype={
$1(d){return B.h.F(d).length!==0},
$S:7}
C.bPO.prototype={
$1(d){return B.h.F(d).length!==0},
$S:7}
C.bPP.prototype={
$1(d){return B.h.F(d).length!==0},
$S:7}
C.bPQ.prototype={
$1(d){return B.h.F(d).length!==0},
$S:7}
C.bPp.prototype={
$1(d){return d.a===this.a},
$S:93};(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.P,[C.lB,C.ud,C.Gk,C.tc,C.hl,C.fL,C.IO,C.IQ,C.aSf,C.a8k,C.ato])
w(A.cU,[C.awy,C.awz,C.awC,C.awD,C.bJ5,C.bJ6])
w(A.bN,[C.bKW,C.bKo,C.awE,C.awA,C.awB,C.bJ8,C.bJ7,C.bJ4,C.bJ3,C.bPO,C.bPP,C.bPQ,C.bPp])
v(C.a3H,A.aq)
w(A.cA,[C.bUJ,C.bUK])
v(C.atn,C.ato)})()
A.bJ(b.typeUniverse,JSON.parse('{"a3H":{"aq":[],"f":[]}}'))
var y={d:"Preview only: this transfer was not saved, so the challan has no number yet."}
var x=(function rtii(){var w=A.H
return{D:w("AH"),f:w("l<ud>"),b:w("l<Gk>"),t:w("l<i<@>>"),x:w("l<hl>"),w:w("l<tc>"),F:w("l<fL>"),s:w("l<c>"),p:w("l<f>"),H:w("l<cI>"),G:w("i<hl>"),r:w("i<fL>"),P:w("aA<c,@>"),e:w("hl"),L:w("IO"),A:w("IQ"),l:w("fL"),N:w("c"),m:w("o5"),E:w("fX"),U:w("ar<c>"),z:w("@"),S:w("v"),g:w("i<@>?"),n:w("~")}})();(function constants(){var w=a.makeConstList
D.l3=new A.W(1,0.8352941176470589,0.8549019607843137,0.8980392156862745,B.M)
D.mV=new A.aK(D.l3,1,B.K,-1)
D.Xx=new A.bK(B.N,D.mV,D.mV,D.mV)
D.Y_=new A.a_(null,null,D.Xx,null,null,null,B.F)
D.Xv=new A.bK(D.mV,B.N,B.N,B.N)
D.yT=new A.a_(null,null,D.Xv,null,null,null,B.F)
D.b5X=new E.iF(0.9490196078431372,0.9607843137254902,0.984313725490196)
D.Y9=new E.rh(D.b5X,null,null)
D.f_=new C.aSf()
D.a_k=new A.W(1,0.9490196078431372,0.9607843137254902,0.984313725490196,B.M)
D.a2h=new A.W(1,1,0.9568627450980393,0.8784313725490196,B.M)
D.a2j=new A.W(1,0.6039215686274509,0.3568627450980392,0,B.M)
D.A5=new A.W(1,0.1843137254901961,0.3568627450980392,0.9176470588235294,B.M)
D.a44=new E.iV(0,0,0,2)
D.a45=new A.ad(0,0,0,3)
D.a46=new E.iV(0,0,0,8)
D.a5H=new E.iV(6,6,6,6)
D.B4=new A.ad(8,7,8,7)
D.lm=new E.iV(8,8,8,8)
D.aap=new N.rz(22)
D.aau=new P.BE(5)
D.vO=w(["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"],x.s)
D.aY2=w(["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"],x.s)
D.NT=new E.iF(0.1843137254901961,0.3568627450980392,0.9176470588235294)
D.hx=new E.iF(0.3568627450980392,0.39215686274509803,0.47058823529411764)
D.b6_=new E.iF(0.6039215686274509,0.3568627450980392,0)
D.b60=new E.iF(1,0.9568627450980393,0.8784313725490196)
D.NV=new E.iF(0.8352941176470589,0.8549019607843137,0.8980392156862745)
D.qi=new E.iF(0.10980392156862745,0.1411764705882353,0.20392156862745098)
D.m9=new C.a8k(0,0)
D.b7m=new A.aF(1e7,"Crore")
D.b7n=new A.aF(1e5,"Lakh")
D.b7o=new A.aF(1000,"Thousand")})()};
(a=>{a["2KnzRAzUWKa4qJTPB6XZay7AjyM="]=a.current})($__dart_deferred_initializers__);