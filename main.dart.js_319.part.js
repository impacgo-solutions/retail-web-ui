((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,B,K,L,R,S,T,U,V,D,A={
cuJ(d){return new A.DG(d,null)},
Ai:function Ai(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
DG:function DG(d,e){this.e=d
this.a=e},
aPX:function aPX(d){this.a=d},
aPY:function aPY(d){this.a=d},
aPZ:function aPZ(){},
aQ9:function aQ9(){},
aQd:function aQd(){},
aQe:function aQe(){},
aQf:function aQf(){},
aQk:function aQk(d){this.a=d},
aQg:function aQg(d,e){this.a=d
this.b=e},
aQh:function aQh(d){this.a=d},
aQi:function aQi(d,e){this.a=d
this.b=e},
aQ5:function aQ5(){},
aQ4:function aQ4(d,e,f){this.a=d
this.b=e
this.c=f},
aQj:function aQj(){},
aQ_:function aQ_(){},
aQ0:function aQ0(){},
aQ1:function aQ1(){},
aQ2:function aQ2(){},
aQ3:function aQ3(){},
aQc:function aQc(){},
aQ6:function aQ6(){},
aQ7:function aQ7(){},
aQ8:function aQ8(){},
aQa:function aQa(){},
aQb:function aQb(){}},H,M,N,I,O,E,F,G,P,Q
J=c[1]
C=c[0]
B=c[2]
K=c[128]
L=c[182]
R=c[86]
S=c[183]
T=c[139]
U=c[185]
V=c[102]
D=c[137]
A=a.updateHolder(c[24],A)
H=c[287]
M=c[186]
N=c[136]
I=c[153]
O=c[123]
E=c[152]
F=c[55]
G=c[181]
P=c[75]
Q=c[126]
A.Ai.prototype={}
A.DG.prototype={
k5(b7,b8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=null,a9="Nothing matches these filters. Clear the search or add a new record.",b0={},b1=b8.T($.cw(),y.B),b2=b8.T($.eW(),y.j),b3=b8.T($.mD(),y.J),b4=b8.T($.mC(),y.c),b5=b8.T($.es(),y.l),b6=b8.T($.oJ(),y.N)
b0.a=null
if(b6!=="All Stores")for(x=J.W(b1);x.m();){w=x.gv(x)
if(w.gb6(w)+" \u2014 "+w.gee(w)===b6||w.gb6(w)===b6||w.gaq(w)===b6){b0.a=w
break}}if(b0.a==null)v=b3
else{x=J.b6(b3,new A.aPX(b0))
v=C.U(x,x.$ti.i("D.E"))}if(b0.a==null)u=b4
else{x=J.b6(b4,new A.aPY(b0))
u=C.U(x,x.$ti.i("D.E"))}x=J.c6(u)
t=x.cv(u,new A.aPZ()).bc(0,0,new A.aQ9())
s=x.cv(u,new A.aQd()).gB(0)
r=s>0?B.q.af(t/s):0
J.b6(v,new A.aQe()).gB(0)
q=J.b6(b2,new A.aQf()).gB(0)
x=$.c2b()
w=b0.a
w=w==null?a8:w.gaq(w)
p=b8.T(x.$1(w==null?"":w),y.p)
x=C.c8D(p,y.r)
o=x==null?a8:x.a
n=new A.aQk(p.goq())
x=o==null
m=x?a8:o.f
if(m==null)m=q
w=$.d?B.b3:B.b6
l=x?a8:""+o.a
l=n.$2(l,b0.a==null?""+J.T(b1):"1")
k=b0.a
k=k==null?"Active stores in network":"Selected store ("+k.gb6(k)+")"
j=$.d?I.bT:I.bY
i=x?a8:C.G(o.r)
i=n.$2(i,C.G(t))
h=b0.a
h=h==null?"Network sales today":h.gb6(h)+" sales today"
g=$.d?B.b3:B.b6
f=x?a8:""+o.w
f=n.$2(f,""+s)
e=$.d?E.ep:E.eE
if(x)d=a8
else{d=o.w
d=C.G(d>0?B.q.af(o.r/d):0)}d=n.$2(d,C.G(r))
a0=$.d?E.hy:E.ie
a1=x?a8:O.i_(o.b)
a1=n.$2(a1,O.i_(J.T(b5)))
a2=$.d?B.dq:B.dA
x=x?a8:""+o.f
x=n.$2(x,""+q)
a3=m>0?"Action needed":a8
a4=[new C.wF([w,B.a8,"store",k,null,!0,l]),new C.wF([j,B.aO,"cart",h,null,!0,i]),new C.wF([g,B.a8,"file","Bills settled today",null,!0,f]),new C.wF([e,B.e9,"bars","Average basket value",null,!0,d]),new C.wF([a0,B.h1,"users","Total loyalty members",null,!0,a1]),new C.wF([a2,B.aA,"alert","Low-stock alerts",a3,!1,x])]
x=$.d
w=x?B.b3:B.b6
l=x?I.bT:I.bY
k=x?B.c9:B.ci
j=x?E.hy:E.ie
i=x?L.jv:L.lb
x=x?E.ep:E.eE
a5=[new A.Ai("store",w,B.a8,"Stores & Network","sa_stores",G.IQ),new A.Ai("box",l,B.aO,"On Hand Inventory","sa_stock_items",G.IO),new A.Ai("truck",k,B.bw,"Transfers & Requests","sa_transfers",G.HQ),new A.Ai("cart",j,B.h1,"Point of Sale","pos",H.ax6),new A.Ai("tag",i,S.l9,"Promotions & Loyalty","coupons",H.aY5),new A.Ai("file",x,B.e9,"Reports & Analytics","sa_reports",G.HY)]
x=b0.a
if(x==null)x="Network-wide workspace across all stores and central inventory \xb7 "+F.c6E()
else{x=x.gb6(x)
w=b0.a
w="Filtered workspace for "+x+" ("+w.gee(w)+") \xb7 "+F.c6E()
x=w}w=y.D
l=C.a([F.cct(P.chs(),P.cht()),C.L(a8,!1,a8,a8,a8,G.z7,a8,"Create manager",new A.aQg(b7,b8),B.G,B.a9),C.L(a8,!1,a8,a8,a8,U.t9,a8,"Open POS billing",new A.aQh(this),B.G,B.a9)],w)
k=C.a([],w)
for(a6=0;a6<6;++a6){j=a4[a6].a
k.push(new V.FP(new C.cP(j[2],18,j[1],a8),j[0],j[6],j[3],j[4],j[5],!1,a8))}k=Q.mG(6,k,!1)
j=C.a([],w)
for(i=a5.length,a6=0;a6<i;++a6){a7=a5[a6]
j.push(new F.FM(new C.cP(a7.a,18,a7.c,a8),a7.b,a7.d,a7.f,new A.aQi(this,a7),a8))}i=y.b
h=y.V
return C.H(C.a([new F.MS("Super Admin Dashboard",x,l,a8),k,B.du,Q.mG(3,j,!1),B.dj,C.e("Latest network bills",a8,a8,a8,a8,a8,C.k(a8,a8,a8,a8,16,B.F),a8,a8),B.aB,D.ea(!1,C.a([new D.M("BILL NO.",new A.aQj(),!1,a8,a8,0,a8,i),new D.M("STORE",new A.aQ_(),!1,a8,a8,0,a8,i),new D.M("DATE",new A.aQ0(),!1,a8,a8,0,a8,i),new D.M("NET AMOUNT",new A.aQ1(),!0,a8,a8,0,a8,i),new D.M("PAID BY",new A.aQ2(),!1,a8,a8,0,a8,i),new D.M("STATUS",new A.aQ3(),!1,a8,a8,0,a8,i)],y.T),a8,a9,"latest-network-bills",M.f0,!1,a8,a8,a8,new A.aQ4(this,b7,b8),a8,a8,5,a8,u,new A.aQ5(),B.b9,!1,!1,!0,!0,a8,y.u),B.dj,C.e("Recent stock requests",a8,a8,a8,a8,a8,C.k(a8,a8,a8,a8,16,B.F),a8,a8),B.aB,D.ea(!1,C.a([new D.M("STORE",new A.aQ6(),!1,a8,a8,0,a8,h),new D.M("ITEM",new A.aQ7(),!1,a8,a8,0,a8,h),new D.M("QTY",new A.aQ8(),!0,a8,a8,0,a8,h),new D.M("RAISED BY",new A.aQa(),!1,a8,a8,0,a8,h),new D.M("STATUS",new A.aQb(),!1,a8,a8,0,a8,h)],y.h),a8,a9,"recent-requests",M.f0,!1,a8,a8,a8,a8,a8,a8,5,a8,v,new A.aQc(),B.b9,!1,!1,!0,!0,a8,y.Z)],w),B.B,a8,B.o,B.v)}}
var z=a.updateTypes(["eQ(bI)","bk(bI)","eQ(dB)","bk(dB)"])
A.aPX.prototype={
$1(d){var x=d.c,w=this.a,v=w.a,u=!0
if(!B.f.q(x,v.gb6(v))){v=w.a
if(!B.f.q(x,v.gee(v))){w=w.a
w=x===w.gaq(w)
x=w}else x=u}else x=u
return x},
$S:116}
A.aPY.prototype={
$1(d){var x=d.giC(d),w=this.a,v=w.a
if(x!==v.gaq(v)){x=d.giC(d)
w=w.a
w=x===w.gb6(w)
x=w}else x=!0
return x},
$S:40}
A.aPZ.prototype={
$1(d){return B.f.ba(d.ge8(d),C.f4())||B.f.q(d.ge8(d),"now")},
$S:40}
A.aQ9.prototype={
$2(d,e){return d+e.gfY()},
$S:52}
A.aQd.prototype={
$1(d){return B.f.ba(d.ge8(d),C.f4())||B.f.q(d.ge8(d),"now")},
$S:40}
A.aQe.prototype={
$1(d){return d.y==="Pending Approval"},
$S:116}
A.aQf.prototype={
$1(d){return d.gaM(0)!=="In Stock"},
$S:79}
A.aQk.prototype={
$2(d,e){var x
if(d==null)x=this.a?"\u2026":e
else x=d
return x},
$S:1114}
A.aQg.prototype={
$0(){return F.c76(this.a,this.b,null,B.cy)},
$S:0}
A.aQh.prototype={
$0(){return this.a.e.$1("pos")},
$S:0}
A.aQi.prototype={
$0(){return this.a.e.$1(this.b.e)},
$S:0}
A.aQ5.prototype={
$1(d){return C.a([d.gfI(),d.gk6(),d.gfW(d),d.giC(d)],y.s)},
$S:173}
A.aQ4.prototype={
$1(d){return R.arV(this.b,this.c,d,this.a.e)},
$S:168}
A.aQj.prototype={
$1(d){var x=null
return C.e(d.gfI(),x,x,x,x,x,C.k(x,x,x,x,11.8,B.F),x,x)},
$S:37}
A.aQ_.prototype={
$1(d){return K.iB(d.giC(d))},
$S:z+0}
A.aQ0.prototype={
$1(d){var x=null,w=T.d4(d.ge8(d))
return C.e(w,x,x,x,x,x,C.k($.d?B.w:B.t,x,x,x,13.5,B.n),x,x)},
$S:37}
A.aQ1.prototype={
$1(d){var x=null
return C.e(C.G(d.gfY()),x,x,x,x,x,C.k(x,x,x,x,11.8,B.F),x,x)},
$S:37}
A.aQ2.prototype={
$1(d){return K.iB(d.gfW(d))},
$S:z+0}
A.aQ3.prototype={
$1(d){return N.dw(d.gaM(d))},
$S:z+1}
A.aQc.prototype={
$1(d){return C.a([d.a,d.c,d.e,d.x],y.s)},
$S:212}
A.aQ6.prototype={
$1(d){return K.iB(d.c)},
$S:z+2}
A.aQ7.prototype={
$1(d){var x=null
return C.e(d.e,x,x,x,x,x,C.k($.d?B.w:B.t,x,x,x,13.5,B.n),x,x)},
$S:60}
A.aQ8.prototype={
$1(d){var x=null
return C.e(""+d.f,x,x,x,x,x,C.k($.d?B.w:B.t,x,x,x,13.5,B.n),x,x)},
$S:60}
A.aQa.prototype={
$1(d){var x=null
return C.e(d.x,x,x,x,x,x,C.k($.d?B.w:B.t,x,x,x,13.5,B.n),x,x)},
$S:60}
A.aQb.prototype={
$1(d){return N.dw(d.y)},
$S:z+3};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.Ai,C.O)
x(A.DG,C.rJ)
w(C.bC,[A.aPX,A.aPY,A.aPZ,A.aQd,A.aQe,A.aQf,A.aQ5,A.aQ4,A.aQj,A.aQ_,A.aQ0,A.aQ1,A.aQ2,A.aQ3,A.aQc,A.aQ6,A.aQ7,A.aQ8,A.aQa,A.aQb])
w(C.cB,[A.aQ9,A.aQk])
w(C.cm,[A.aQg,A.aQh,A.aQi])})()
C.bA(b.typeUniverse,JSON.parse('{"DG":{"R":[],"f":[]}}'))
var y=(function rtii(){var x=C.C
return{b:x("M<bI>"),V:x("M<dB>"),p:x("f1<mR?>"),T:x("l<M<bI>>"),h:x("l<M<dB>>"),s:x("l<b>"),D:x("l<f>"),l:x("i<d5>"),c:x("i<bI>"),J:x("i<dB>"),B:x("i<bM>"),j:x("i<co>"),u:x("bI"),Z:x("dB"),N:x("b"),r:x("mR?")}})();(function constants(){var x=a.makeConstList
H.ax6=x(["POS billing terminal","Held bills & returns","Counter registers"],y.s)
H.aY5=x(["Coupons & discounts","Loyalty members","Combo & BOGO offers"],y.s)})()};
(a=>{a["mh9O7OQesf8pzV1mheVJfArr37o="]=a.current})($__dart_deferred_initializers__);