((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,L,M,G,N,I,O,P,H,K,C={
a4p(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u){return new C.BI(l,n,f,m,u,d,s,g,q,t,p,h,i,e,j,r,k,o)},
a0Z(d){return A.Fr(B.q.a1(d,2),A.aV("(\\d)(?=(\\d\\d)+\\d\\.)",!0,!1,!1),new C.bOD(),null)},
cfT(d){var w=d.split("-")
if(w.length!==3)return d
return w[2]+"-"+w[1]+"-"+w[0]},
cgP(d){return d===B.q.cU(d)?B.u.j(B.q.aw(d)):B.q.j(d)},
c5G(d){var w,v,u=A.a([],x.s)
if(d>=100){u.push(D.wo[B.u.bj(d,100)]+" Hundred")
d=B.u.aF(d,100)}if(d>=20){w=D.aZq[B.u.bj(d,10)]
v=B.u.aF(d,10)
u.push(w+(v>0?"-"+D.wo[v]:""))}else if(d>0)u.push(D.wo[d])
return B.e.al(u," ")},
chm(d){var w,v,u,t,s,r,q,p=B.q.h9(d),o=B.q.af((d-p)*100)
if(p===0&&o===0)return"Rupees Zero Only"
w=A.a([],x.s)
for(v=[D.b97,D.b98,D.b99],u=v.length,t=0;t<u;++t){s=v[t]
r=s.a
if(p>=r){w.push(C.c5G(B.u.ky(p,r))+" "+s.b)
p=B.u.aF(p,r)}}if(p>0)w.push(C.c5G(p))
q=B.e.al(w," ")
v=q.length===0?"Zero":q
u=o>0?" and "+C.c5G(o)+" Paise":""
return"Rupees "+v+u+" Only"},
cgh(d){var w=B.f.jR(B.f.C(d),A.aV("\\s+",!0,!1,!1)),v=A.al(w).i("ak<1>"),u=A.U(new A.ak(w,new C.bO2(),v),v.i("D.E"))
w=u.length
if(w===0)return"IR"
w=w===1?B.f.a2(B.e.gM(u),0,B.u.aJ(B.e.gM(u).length,0,2)):u[0][0]+u[1][0]
return w.toUpperCase()},
chw(d){var w=B.f.C(d.at.a)
if(w.length===0)w="the company"
if(d.a)return A.a(["Goods received into "+w+" stock against the supplier, production or transfer reference shown above.","Quantity and condition were checked on receipt. Any shortage or damage must be noted on this note.","The received quantity is added to stock of the receiving location."],x.s)
if(d.b)return A.a(["Goods delivered against the standing order. The tax invoice is raised later for all challans of the billing period.","Count the packets and crates on delivery and sign below. Shortage, leakage or damage must be noted on this challan.","Returnable crates remain the property of "+w+" and are to be handed back on the next delivery."],x.s)
return A.a(["Goods are sent on stock transfer between "+w+" locations. This is not a sale.","Check the quantity and condition of the goods on receipt and report any shortage or damage within 24 hours.","The goods remain the property of "+w+" while in transit.","This challan must travel with the goods, along with the e-way bill where one is required."],x.s)},
a1o(d,e){var w=null,v=e.a?"Goods receipt note":"Delivery challan"
A.bo(d,new C.a4q(e,w),A.a([A.L(w,!1,w,w,w,w,w,"Close",new C.bY7(d),B.G,B.ak),A.L(w,!1,w,w,w,R.fV,w,"Download PDF",new C.bY8(e),B.G,B.a9)],x.p),v+" "+e.f,B.bF,x.z)},
oA(d){var w=A.aI(d,"\xb7","-")
w=A.aI(w,"\u2014","-")
w=A.aI(w,"\u2013","-")
return A.aI(w,"\u20b9","Rs ")},
c5F(d){var w,v,u,t,s,r=C.oA(d.a),q=A.a([],x.s)
for(w=d.b,v=w.length,u=0;u<w.length;w.length===v||(0,A.y)(w),++u){t=w[u]
s=A.aI(t,"\xb7","-")
s=A.aI(s,"\u2014","-")
s=A.aI(s,"\u2013","-")
q.push(A.aI(s,"\u20b9","Rs "))}return new C.k6(r,q,C.oA(d.c),C.oA(d.d))},
bSN(d){var w=0,v=A.t(x.E),u,t,s,r
var $async$bSN=A.o(function(e,f){if(e===1)return A.p(f,v)
for(;;)switch(w){case 0:if(d.length===1){t=B.e.gM(d).a?"Goods receipt note":"Delivery challan"
t=t+" "+C.oA(B.e.gM(d).f)}else t="Delivery challans"
s=E.GM(t)
for(t=d.length,r=0;r<d.length;d.length===t||(0,A.y)(d),++r)C.czI(s,d[r])
u=s.hT(0)
w=1
break
case 1:return A.q(u,v)}})
return A.r($async$bSN,v)},
czI(a2,a3){var w,v,u,t,s,r,q,p,o=null,n="-",m="Rs ",l=C.oA(a3.f),k=C.oA(a3.r),j=C.oA(a3.x),i=C.oA(a3.y),h=C.oA(a3.z),g=C.oA(a3.Q),f=C.oA(a3.as),e=C.c5F(a3.at),d=C.c5F(a3.ax),a0=C.c5F(a3.ay),a1=A.a([],x.f)
for(w=a3.ch,v=w.length,u=0;u<w.length;w.length===v||(0,A.y)(w),++u){t=w[u]
s=A.aI(t.a,"\xb7",n)
s=A.aI(s,"\u2014",n)
s=A.aI(s,"\u2013",n)
s=A.aI(s,"\u20b9",m)
r=A.aI(t.b,"\xb7",n)
r=A.aI(r,"\u2014",n)
r=A.aI(r,"\u2013",n)
r=A.aI(r,"\u20b9",m)
q=A.aI(t.c,"\xb7",n)
q=A.aI(q,"\u2014",n)
q=A.aI(q,"\u2013",n)
q=A.aI(q,"\u20b9",m)
p=A.aI(t.e,"\xb7",n)
p=A.aI(p,"\u2014",n)
p=A.aI(p,"\u2013",n)
a1.push(new C.oM(s,r,q,t.d,A.aI(p,"\u20b9",m),t.f))}w=C.oA(a3.d)
v=C.oA(a3.e)
s=new C.bMK()
r=new E.rx(D.OG,1,F.je)
a2.uD(L.Qi(new C.bMG(C.a4p(l,e,C.oA(a3.c),a3.w,g,f,d,a1,a3.a,w,a3.b,a3.CW,h,j,a0,k,i,v),s,E.auC(new E.FW(r,r,r,r),o,o),new C.bMH(s),new C.bMI(s)),o,o,Q.BF,F.kl))},
k6:function k6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
oM:function oM(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
BI:function BI(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u){var _=this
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
_.CW=u},
axH:function axH(){},
axI:function axI(){},
bOD:function bOD(){},
bO2:function bO2(){},
a4q:function a4q(d,e){this.c=d
this.a=e},
axL:function axL(){},
axM:function axM(){},
axN:function axN(){},
axJ:function axJ(){},
axK:function axK(){},
bY7:function bY7(d){this.a=d},
bY8:function bY8(d){this.a=d},
bMK:function bMK(){},
bMH:function bMH(d){this.a=d},
bMI:function bMI(d){this.a=d},
bMJ:function bMJ(){},
bMG:function bMG(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bMF:function bMF(){},
a9g:function a9g(d,e){this.a=d
this.b=e},
aux:function aux(){},
auw:function auw(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D,Q,R
J=c[1]
A=c[0]
B=c[2]
E=c[124]
F=c[242]
L=c[122]
M=c[258]
G=c[121]
N=c[115]
I=c[306]
O=c[117]
P=c[168]
H=c[259]
K=c[260]
C=a.updateHolder(c[97],C)
D=c[311]
Q=c[305]
R=c[296]
C.k6.prototype={}
C.oM.prototype={}
C.BI.prototype={
gal3(){return B.e.bc(this.ch,0,new C.axH())},
gOs(){return B.e.bc(this.ch,0,new C.axI())}}
C.a4q.prototype={
H(d){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.c,k=new C.axL(),j=new C.axM(),i=new C.axJ(),h=new A.Z(m,m,A.aS(D.le,B.J,1),m,m,m,B.H),g=x.p,f=A.a([],g)
if(!l.CW)f.push(A.S(m,A.e(y.d,m,m,m,m,m,A.b4(m,m,D.a3p,m,m,m,m,m,m,m,m,12,m,m,B.n,m,1.35,!0,m,m,m,m,m,m,m,m),m,m),B.y,D.a3n,m,m,m,m,m,P.eH,B.fC,m,m,1/0))
w=A.as(8)
v=l.at
u=v.a
w=A.S(B.an,A.e(C.cgh(u),m,m,m,m,m,A.b4(m,m,B.K,m,m,m,m,m,m,m,m,20,m,m,B.a5,m,1.35,!0,m,m,m,m,m,m,m,m),m,m),B.y,m,m,new A.Z(D.AI,m,m,w,m,m,B.H),m,56,m,m,m,m,m,56)
u=A.a([A.e(u,m,m,m,m,m,A.b4(m,m,B.t,m,m,m,m,m,m,m,m,18,m,m,B.a5,m,1.35,!0,m,m,m,m,m,m,m,m),m,m)],g)
for(t=v.b,s=B.e.gU(t),t=new A.ed(s,new C.axK(),A.al(t).i("ed<1>"));t.m();){r=s.gv(0)
u.push(A.e(r,m,m,m,m,m,new A.z(!0,B.P,m,m,m,m,12,B.n,m,m,m,m,1.35,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m))}v=v.c
if(v.length!==0)u.push(A.e("GSTIN "+v,m,m,m,m,m,A.b4(m,m,B.P,m,m,m,m,m,m,m,m,12,m,m,B.n,m,1.35,!0,m,m,m,m,m,m,m,m),m,m))
v=A.aB(A.H(u,B.B,m,B.o,B.v),1)
u=l.a
t=u?"GOODS RECEIPT NOTE":"DELIVERY CHALLAN"
t=A.e(t,m,m,m,m,m,A.b4(m,m,B.t,m,m,m,m,m,m,m,m,20,m,m,B.a5,m,1.35,!0,m,m,m,m,m,m,m,m),m,m)
if(u)s="Stock in \xb7 Receiving copy"
else s=l.b?"Sale to reseller \xb7 Original for recipient":"Stock transfer \xb7 Original for recipient"
f.push(A.Y(A.a([w,B.hM,v,A.H(A.a([t,A.e(s,m,m,m,m,m,A.b4(m,m,B.P,m,m,m,m,m,m,m,m,12,m,m,B.n,m,1.35,!0,m,m,m,m,m,m,m,m),m,m)],g),B.cK,m,B.o,B.v)],g),B.B,B.o,B.v))
f.push(B.ax)
f.push(A.S(m,m,B.y,B.t,m,m,m,2,m,m,m,m,m,m))
w=u?"GRN No.":"Challan No."
w=k.$2(w,l.f)
v=u?"GRN Date":"Challan Date"
f.push(A.S(m,new A.t1(A.Y(A.a([A.aB(new A.X(B.ca,A.H(A.a([w,k.$2(v,C.cfT(l.w)),k.$2("Time",l.x),k.$2(l.d,l.r)],g),B.B,m,B.o,B.v),m),1),A.S(m,m,B.y,D.le,m,m,m,m,m,m,m,m,m,1),A.aB(new A.X(B.ca,A.H(A.a([k.$2(l.e,l.y),k.$2("Delivery person",l.Q),k.$2("Contact",l.as),k.$2("Status",l.z)],g),B.B,m,B.o,B.v),m),1)],g),B.ae,B.o,B.v),m),B.y,m,m,h,m,m,m,m,m,m,m,m))
f.push(A.S(m,new A.t1(A.Y(A.a([j.$2("DISPATCH FROM",l.ax),A.S(m,m,B.y,D.le,m,m,m,m,m,m,m,m,m,1),j.$2("SHIP TO",l.ay)],g),B.ae,B.o,B.v),m),B.y,m,m,D.Z3,m,m,m,m,m,m,m,m))
f.push(B.ax)
v=A.a([A.S(m,A.Y(A.a([i.$2$head("#",!0),i.$3$flex$head("ITEM",5,!0),i.$3$flex$head("HSN",2,!0),i.$4$flex$head$right("QTY",2,!0,!0),i.$4$flex$head$right("RATE",2,!0,!0),i.$4$flex$head$right("VALUE",2,!0,!0)],g),B.E,B.o,B.v),B.y,D.a0q,m,m,m,m,m,m,m,m,m,m)],g)
for(w=l.ch,q=0;q<w.length;q=p){p=q+1
u=i.$1(""+p)
t=w[q]
s=A.e(t.a,m,m,m,m,m,new A.z(!0,B.t,m,m,m,m,12,B.n,m,m,m,m,1.35,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m)
t=A.H(A.a([s,A.e(t.b,m,m,m,m,m,new A.z(!0,B.P,m,m,m,m,11,B.n,m,m,m,m,1.35,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m)],g),B.B,m,B.o,B.v)
s=w[q].c
s=i.$2$flex(s.length===0?"\u2014":s,2)
r=w[q].d
r=r===B.q.cU(r)?B.u.j(B.q.aw(r)):B.q.j(r)
r=i.$3$flex$right(B.f.C(r+" "+w[q].e),2,!0)
o=i.$3$flex$right(C.a0Z(w[q].f),2,!0)
n=w[q]
v.push(A.S(m,A.Y(A.a([u,new A.cY(5,B.b1,new A.X(D.BN,t,m),m),s,r,o,i.$3$flex$right(C.a0Z(n.d*n.f),2,!0)],g),B.B,B.o,B.v),B.y,m,m,D.zv,m,m,m,m,m,m,m,m))}v.push(A.S(m,new A.t1(A.Y(A.a([A.aB(new A.X(B.ca,A.H(A.a([A.e("VALUE IN WORDS",m,m,m,m,m,A.b4(m,m,B.P,m,m,m,m,m,m,m,m,11,m,m,B.F,m,1.35,!0,m,m,m,m,m,m,m,m),m,m),B.bK,A.e(C.chm(l.gOs()),m,m,m,m,m,A.b4(m,m,B.t,m,m,m,m,m,m,m,m,13,m,m,B.F,m,1.35,!0,m,m,m,m,m,m,m,m),m,m)],g),B.B,m,B.o,B.v),m),3),A.S(m,m,B.y,D.le,m,m,m,m,m,m,m,m,m,1),A.aB(new A.X(B.ca,A.H(A.a([A.Y(A.a([A.aB(A.e("Total quantity",m,m,m,m,m,A.b4(m,m,B.t,m,m,m,m,m,m,m,m,12,m,m,B.n,m,1.35,!0,m,m,m,m,m,m,m,m),m,m),1),A.e(C.cgP(l.gal3()),m,m,m,m,m,A.b4(m,m,B.t,m,m,m,m,m,m,m,m,12,m,m,B.n,m,1.35,!0,m,m,m,m,m,m,m,m),m,m)],g),B.E,B.o,B.v),B.aL,A.S(m,m,B.y,B.t,m,m,m,1,m,m,m,m,m,m),B.aL,A.Y(A.a([A.aB(A.e("Total value",m,m,m,m,m,A.b4(m,m,B.t,m,m,m,m,m,m,m,m,14,m,m,B.a5,m,1.35,!0,m,m,m,m,m,m,m,m),m,m),1),A.e("Rs. "+C.a0Z(l.gOs()),m,m,m,m,m,A.b4(m,m,B.t,m,m,m,m,m,m,m,m,14,m,m,B.a5,m,1.35,!0,m,m,m,m,m,m,m,m),m,m)],g),B.E,B.o,B.v)],g),B.E,m,B.o,B.v),m),2)],g),B.ae,B.o,B.v),m),B.y,m,m,D.zv,m,m,m,m,m,m,m,m))
f.push(A.S(m,A.H(v,B.E,m,B.o,B.v),B.y,m,m,h,m,m,m,m,m,m,m,m))
f.push(B.aP)
f.push(A.e("TERMS",m,m,m,m,m,A.b4(m,m,D.AI,m,m,m,m,m,m,m,m,11,m,m,B.F,m,1.35,!0,m,m,m,m,m,m,m,m),m,m))
w=l.c
if(w.length!==0)B.e.u(f,A.a([B.aU,A.e(w,m,m,m,m,m,A.b4(m,m,B.t,m,m,m,m,m,m,m,m,13,m,m,B.a5,m,1.35,!0,m,m,m,m,m,m,m,m),m,m)],g))
for(g=A.c3A(C.chw(l),0,x.N),w=J.W(g.a),v=g.b,g=new A.t0(w,v,A.A(g).i("t0<1>"));g.m();){u=g.c
u=u>=0?new A.aF(v+u,w.gv(w)):A.a6(A.dM())
f.push(A.e(""+(u.a+1)+". "+u.b,m,m,m,m,m,new A.z(!0,B.P,m,m,m,m,12,B.n,m,m,m,m,1.35,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m))}return A.S(m,A.H(f,B.B,m,B.o,B.v),B.y,B.K,m,m,m,m,m,m,B.jL,m,m,m)}}
C.a9g.prototype={}
C.aux.prototype={
j(d){var w,v,u,t=this,s="BorderRadius.only(",r=t.a,q=t.b
if(r===q){w=t.c
w=q===w&&w===t.d}else w=!1
if(w)if(r!==D.ml){q=r.a
v=q===r.b?"BorderRadius.circular("+B.u.a1(q,1)+")":"BorderRadius.all("+r.j(0)+")"}else v=null
else{u=r!==D.ml
r=u?s+("topLeft: "+r.j(0)):s
if(q!==D.ml){if(u)r+=", "
q=r+("topRight: "+q.j(0))
r=q
u=!0}q=t.c
if(q!==D.ml){if(u)r+=", "
q=r+("bottomLeft: "+q.j(0))
r=q
u=!0}q=t.d
if(q!==D.ml){if(u)r+=", "
q=r+("bottomRight: "+q.j(0))
r=q}r+=")"
v=r.charCodeAt(0)==0?r:r}if(v!=null)return v
return"BorderRadius.zero"}}
C.auw.prototype={
aQ(d,e){var w,v,u,t,s=this,r=d.b,q=e.a,p=e.b,o=s.c,n=o.b,m=p+n
r.kW(0,q,m)
o=o.a
r.rz(q,p-0.551784*n+n,q-0.551784*o+o,p,q+o,p)
o=e.c
n=q+o
w=s.d
v=w.a
r.jE(0,n-v,p)
w=w.b
r.rz(q+0.551784*v+o-v,p,n,p-0.551784*w+w,n,p+w)
w=e.d
v=p+w
u=s.b
t=u.b
r.jE(0,n,v-t)
u=u.a
r.rz(n,p+0.551784*t+w-t,q+0.551784*u+o-u,v,n-u,v)
u=s.a
n=u.a
r.jE(0,q+n,v)
u=u.b
r.rz(q-0.551784*n+n,v,q,p+0.551784*u+w-u,q,v-u)
r.jE(0,q,m)},
ai(d){return this}}
var z=a.updateTypes(["aQ(aQ,oM)","f(b,k6)","kW(a5{bold:x,c:iL})","cN(b,b)","cN(b,k6)","i<cN>(ig)"])
C.axH.prototype={
$2(d,e){return d+e.d},
$S:z+0}
C.axI.prototype={
$2(d,e){return d+e.d*e.f},
$S:z+0}
C.bOD.prototype={
$1(d){return A.j(d.h(0,1))+","},
$S:65}
C.bO2.prototype={
$1(d){return d.length!==0},
$S:6}
C.axL.prototype={
$2(d,e){var w=null,v=A.aL(A.e(d,w,w,w,w,w,A.b4(w,w,B.P,w,w,w,w,w,w,w,w,12,w,w,B.n,w,1.35,!0,w,w,w,w,w,w,w,w),w,w),w,120),u=e.length===0?"\u2014":e
return new A.X(D.a5f,A.Y(A.a([v,A.aB(A.e(u,w,w,w,w,w,A.b4(w,w,B.t,w,w,w,w,w,w,w,w,12,w,w,B.F,w,1.35,!0,w,w,w,w,w,w,w,w),w,w),1)],x.p),B.B,B.o,B.v),w)},
$S:1055}
C.axM.prototype={
$2(d,e){var w,v,u,t=null,s=A.a([A.e(d,t,t,t,t,t,A.b4(t,t,B.P,t,t,t,t,t,t,t,t,11,t,t,B.F,t,1.35,!0,t,t,t,t,t,t,t,t),t,t),B.bK,A.e(e.a,t,t,t,t,t,A.b4(t,t,B.t,t,t,t,t,t,t,t,t,14,t,t,B.a5,t,1.35,!0,t,t,t,t,t,t,t,t),t,t)],x.p)
for(w=e.b,v=B.e.gU(w),w=new A.ed(v,new C.axN(),A.al(w).i("ed<1>"));w.m();){u=v.gv(0)
s.push(A.e(u,t,t,t,t,t,new A.z(!0,B.t,t,t,t,t,12,B.n,t,t,t,t,1.35,t,t,t,t,t,t,t,t,t,t,t,t,t),t,t))}w=e.c
if(w.length!==0)s.push(A.e("GSTIN "+w,t,t,t,t,t,A.b4(t,t,B.t,t,t,t,t,t,t,t,t,12,t,t,B.n,t,1.35,!0,t,t,t,t,t,t,t,t),t,t))
w=e.d
if(w.length!==0)s.push(A.e("Phone "+w,t,t,t,t,t,A.b4(t,t,B.t,t,t,t,t,t,t,t,t,12,t,t,B.n,t,1.35,!0,t,t,t,t,t,t,t,t),t,t))
return A.aB(new A.X(B.ca,A.H(s,B.B,t,B.o,B.v),t),1)},
$S:z+1}
C.axN.prototype={
$1(d){return B.f.C(d).length!==0},
$S:6}
C.axJ.prototype={
$4$flex$head$right(d,e,f,g){var w=null,v=g?B.by:B.c0
return A.aB(new A.X(D.BN,A.e(d,w,w,w,w,w,f?A.b4(w,w,B.P,w,w,w,w,w,w,w,w,11,w,w,B.F,w,1.35,!0,w,w,w,w,w,w,w,w):A.b4(w,w,B.t,w,w,w,w,w,w,w,w,12,w,w,B.n,w,1.35,!0,w,w,w,w,w,w,w,w),v,w),w),e)},
$1(d){return this.$4$flex$head$right(d,1,!1,!1)},
$2$head(d,e){return this.$4$flex$head$right(d,1,e,!1)},
$3$flex$head(d,e,f){return this.$4$flex$head$right(d,e,f,!1)},
$2$flex(d,e){return this.$4$flex$head$right(d,e,!1,!1)},
$3$flex$right(d,e,f){return this.$4$flex$head$right(d,e,!1,f)},
$2$right(d,e){return this.$4$flex$head$right(d,1,!1,e)},
$S:1056}
C.axK.prototype={
$1(d){return B.f.C(d).length!==0},
$S:6}
C.bY7.prototype={
$0(){return A.ap(this.a,!0).S()},
$S:0}
C.bY8.prototype={
$0(){var w=0,v=A.t(x.n),u=this,t,s,r,q
var $async$$0=A.o(function(d,e){if(d===1)return A.p(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.h(C.bSN(A.a([t],x.b)),$async$$0)
case 2:s=e
r=t.a?"Goods_Receipt_Note":"Delivery_Challan"
q=A.aV("[^A-Za-z0-9-]",!0,!1,!1)
E.rg(r+"_"+A.aI(t.f,q,"-")+".pdf",s,"application/pdf")
return A.q(null,v)}})
return A.r($async$$0,v)},
$S:2}
C.bMK.prototype={
$3$bold$c(d,e,f){var w=null
return E.f8(w,f,w,w,w,w,w,w,w,F.bn,w,w,d,w,e?F.bH:F.vk,w,!0,w,w,w,w)},
$1(d){return this.$3$bold$c(d,!1,D.qB)},
$2$c(d,e){return this.$3$bold$c(d,!1,e)},
$2$bold(d,e){return this.$3$bold$c(d,e,D.qB)},
$S:z+2}
C.bMH.prototype={
$2(d,e){var w=null,v=this.a,u=E.bU(d,v.$2$c(9,D.fM),w,w),t=e.length===0?"-":e
return new E.kd(D.a5e,E.jU(A.a([new E.cR(90,w,u),new G.h9(1,F.cw,E.bU(t,v.$2$bold(9,!0),w,w))],x.H),F.cj,F.dX))},
$S:z+3}
C.bMI.prototype={
$2(d,e){var w,v,u=null,t=this.a,s=A.a([E.bU(d,t.$3$bold$c(8,!0,D.fM),u,u),new E.cR(u,2,u),E.bU(e.a,t.$2$bold(11,!0),u,u)],x.H)
for(w=e.b,v=B.e.gU(w),w=new A.ed(v,new C.bMJ(),A.al(w).i("ed<1>"));w.m();)s.push(E.bU(v.gv(0),t.$1(9),u,u))
w=e.c
if(w.length!==0)s.push(E.bU("GSTIN "+w,t.$1(9),u,u))
w=e.d
if(w.length!==0)s.push(E.bU("Phone "+w,t.$1(9),u,u))
return new G.h9(1,F.cw,new E.kd(D.lv,G.iV(s,F.cj)))},
$S:z+4}
C.bMJ.prototype={
$1(d){return B.f.C(d).length!==0},
$S:6}
C.bMG.prototype={
$1(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=x.H,a0=A.a([],d),a1=f.a
if(!a1.CW)a0.push(E.rK(e,E.bU(y.d,f.b.$2$c(9,D.b7K),e,e),D.b7L,e,e,e,D.a5g,D.a6N,1/0))
w=new C.a9g(6,6)
w=E.auC(e,new C.auw(w,w,w,w),D.OE)
v=a1.at
u=v.a
t=f.b
w=E.rK(F.n2,E.bU(C.cgh(u),t.$3$bold$c(16,!0,M.kk),e,e),e,e,w,44,e,e,44)
u=A.a([E.bU(u,t.$2$bold(14,!0),e,e)],d)
for(s=v.b,r=B.e.gU(s),s=new A.ed(r,new C.bMF(),A.al(s).i("ed<1>"));s.m();)u.push(E.bU(r.gv(0),t.$2$c(9,D.fM),e,e))
v=v.c
if(v.length!==0)u.push(E.bU("GSTIN "+v,t.$2$c(9,D.fM),e,e))
v=G.iV(u,F.cj)
u=a1.a
s=u?"GOODS RECEIPT NOTE":"DELIVERY CHALLAN"
s=E.bU(s,t.$2$bold(16,!0),e,e)
if(u)r="Stock in - Receiving copy"
else r=a1.b?"Sale to reseller - Original for recipient":"Stock transfer - Original for recipient"
a0.push(E.jU(A.a([w,new E.cR(10,e,e),new G.h9(1,F.cw,v),G.iV(A.a([s,E.bU(r,t.$2$c(9,D.fM),e,e)],d),F.AY)],d),F.cj,F.dX))
a0.push(new E.cR(e,10,e))
a0.push(E.rK(e,e,D.qB,e,e,1.5,e,e,e))
r=f.c
s=f.d
w=u?"GRN No.":"Challan No."
w=s.$2(w,a1.f)
v=u?"GRN Date":"Challan Date"
a0.push(E.rK(e,E.jU(A.a([new G.h9(1,F.cw,new E.kd(D.lv,G.iV(A.a([w,s.$2(v,C.cfT(a1.w)),s.$2("Time",a1.x),s.$2(a1.d,a1.r)],d),F.eq))),new G.h9(1,F.cw,new E.kd(D.lv,G.iV(A.a([s.$2(a1.e,a1.y),s.$2("Delivery person",a1.Q),s.$2("Contact",a1.as),s.$2("Status",a1.z)],d),F.eq)))],d),F.cj,F.dX),e,e,r,e,e,e,e))
s=f.e
a0.push(E.rK(e,E.jU(A.a([s.$2("DISPATCH FROM",a1.ax),s.$2("SHIP TO",a1.ay)],d),F.cj,F.dX),e,e,r,e,e,e,e))
a0.push(new E.cR(e,10,e))
s=N.aUK(D.OG,1)
v=t.$3$bold$c(8,!0,D.fM)
w=t.$1(9)
u=x.S
q=A.av([0,D.abx,1,D.abC,2,I.iq,3,I.iq,4,I.iq,5,I.iq],u,x.w)
p=x.D
o=A.av([3,H.fU,4,H.fU,5,H.fU],u,p)
p=A.av([0,K.kT,1,K.kT,2,K.kT,3,H.fU,4,H.fU,5,H.fU],u,p)
u=A.a([],x.t)
for(n=a1.ch,m=0;m<n.length;m=l){l=m+1
k=n[m]
j=k.c
if(j.length===0)j="-"
i=k.d
i=i===B.q.cU(i)?B.u.j(B.q.aw(i)):B.q.j(i)
h=n[m]
i=B.f.C(i+" "+h.e)
h=C.a0Z(h.f)
g=n[m]
u.push([""+l,k.a+" ("+k.b+")",j,i,h,C.a0Z(g.d*g.f)])}a0.push(L.TP(s,o,e,M.BJ,w,q,u,p,1,D.Zd,v,["#","ITEM","HSN","QTY","RATE","VALUE"]))
a0.push(E.rK(e,E.jU(A.a([new G.h9(3,F.cw,new E.kd(D.lv,G.iV(A.a([E.bU("VALUE IN WORDS",t.$3$bold$c(8,!0,D.fM),e,e),new E.cR(e,2,e),E.bU(C.chm(a1.gOs()),t.$2$bold(10,!0),e,e)],d),F.cj))),new G.h9(2,F.cw,new E.kd(D.lv,G.iV(A.a([E.jU(A.a([new G.h9(1,F.cw,E.bU("Total quantity",t.$1(9),e,e)),E.bU(C.cgP(a1.gal3()),t.$1(9),e,e)],d),F.eq,F.dX),new E.cR(e,4,e),E.rK(e,e,D.qB,e,e,1,e,e,e),new E.cR(e,4,e),E.jU(A.a([new G.h9(1,F.cw,E.bU("Total value",t.$2$bold(11,!0),e,e)),E.bU("Rs. "+C.a0Z(a1.gOs()),t.$2$bold(11,!0),e,e)],d),F.eq,F.dX)],d),F.eq)))],d),F.cj,F.dX),e,e,r,e,e,e,e))
w=a1.c
if(w.length!==0)B.e.u(a0,A.a([new E.cR(e,8,e),E.bU(w,t.$2$bold(10,!0),e,e)],d))
a0.push(new E.cR(e,12,e))
a0.push(E.bU("TERMS",t.$3$bold$c(8,!0,D.OE),e,e))
for(w=A.c3A(C.chw(a1),0,x.N),v=J.W(w.a),u=w.b,w=new A.t0(v,u,A.A(w).i("t0<1>"));w.m();){s=w.c
s=s>=0?new A.aF(u+s,v.gv(v)):A.a6(A.dM())
a0.push(E.bU(""+(s.a+1)+". "+s.b,t.$2$c(9,D.fM),e,e))}if(a1.b)B.e.u(a0,A.a([new E.cR(e,28,e),E.jU(A.a([new G.h9(1,F.cw,E.bU("Delivered by (signature)",t.$2$c(9,D.fM),e,e)),new G.h9(1,F.cw,E.bU("Received by reseller (signature & stamp)",t.$2$c(9,D.fM),F.y6,e))],d),F.eq,F.dX)],d))
return a0},
$S:z+5}
C.bMF.prototype={
$1(d){return B.f.C(d).length!==0},
$S:6};(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.O,[C.k6,C.oM,C.BI,C.a9g,C.aux])
w(A.cB,[C.axH,C.axI,C.axL,C.axM,C.bMH,C.bMI])
w(A.bC,[C.bOD,C.bO2,C.axN,C.axJ,C.axK,C.bMK,C.bMJ,C.bMG,C.bMF])
v(C.a4q,A.aq)
w(A.cm,[C.bY7,C.bY8])
v(C.auw,C.aux)})()
A.bA(b.typeUniverse,JSON.parse('{"a4q":{"aq":[],"f":[]}}'))
var y={d:"Preview only: this transfer was not saved, so the challan has no number yet."}
var x=(function rtii(){var w=A.C
return{D:w("AZ"),f:w("l<oM>"),b:w("l<BI>"),t:w("l<i<@>>"),s:w("l<b>"),p:w("l<f>"),H:w("l<cN>"),N:w("b"),w:w("om"),E:w("fi"),z:w("@"),S:w("v"),n:w("~")}})();(function constants(){var w=a.makeConstList
D.le=new A.a_(1,0.8352941176470589,0.8549019607843137,0.8980392156862745,B.O)
D.nc=new A.aK(D.le,1,B.J,-1)
D.Yz=new A.bH(B.N,D.nc,D.nc,D.nc)
D.Z3=new A.Z(null,null,D.Yz,null,null,null,B.H)
D.Yx=new A.bH(D.nc,B.N,B.N,B.N)
D.zv=new A.Z(null,null,D.Yx,null,null,null,B.H)
D.b7H=new E.iL(0.9490196078431372,0.9607843137254902,0.984313725490196)
D.Zd=new E.rz(D.b7H,null,null)
D.a0q=new A.a_(1,0.9490196078431372,0.9607843137254902,0.984313725490196,B.O)
D.a3n=new A.a_(1,1,0.9568627450980393,0.8784313725490196,B.O)
D.a3p=new A.a_(1,0.6039215686274509,0.3568627450980392,0,B.O)
D.AI=new A.a_(1,0.1843137254901961,0.3568627450980392,0.9176470588235294,B.O)
D.a5e=new E.j_(0,0,0,2)
D.a5f=new A.ac(0,0,0,3)
D.a5g=new E.j_(0,0,0,8)
D.a6N=new E.j_(6,6,6,6)
D.BN=new A.ac(8,7,8,7)
D.lv=new E.j_(8,8,8,8)
D.abx=new N.rU(22)
D.abC=new O.BY(5)
D.wo=w(["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"],x.s)
D.aZq=w(["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"],x.s)
D.OE=new E.iL(0.1843137254901961,0.3568627450980392,0.9176470588235294)
D.fM=new E.iL(0.3568627450980392,0.39215686274509803,0.47058823529411764)
D.b7K=new E.iL(0.6039215686274509,0.3568627450980392,0)
D.b7L=new E.iL(1,0.9568627450980393,0.8784313725490196)
D.OG=new E.iL(0.8352941176470589,0.8549019607843137,0.8980392156862745)
D.qB=new E.iL(0.10980392156862745,0.1411764705882353,0.20392156862745098)
D.ml=new C.a9g(0,0)
D.b97=new A.aF(1e7,"Crore")
D.b98=new A.aF(1e5,"Lakh")
D.b99=new A.aF(1000,"Thousand")})()};
(a=>{a["uw3MKVJKEwrpdrqANx/nDxepwqQ="]=a.current})($__dart_deferred_initializers__);