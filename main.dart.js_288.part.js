((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,L,M,F,N,G,H,O,P,A={AN:function AN(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cra(d){return new A.z5(d,null)},
cxR(d,e,f){var w=null,v=B.a([new G.bl(!1,"Date",H.fU,new A.bMB(),A.cfc(),w,w,w,x.U)],x.O),u=x.T,t=x.p
B.bx(d,B.I(B.a([D.eb(!1,B.a([new D.L("Shift",new A.bMC(),!1,w,w,0,w,u),new D.L("Cashier",new A.bMD(),!1,w,w,0,w,u),new D.L("Date",new A.bMG(),!1,w,w,0,w,u),new D.L("Start",new A.bMH(),!1,w,w,0,w,u),new D.L("End",new A.bMI(),!1,w,w,0,w,u),new D.L("Total Hours",new A.bMJ(),!1,w,w,0,w,u),new D.L("Bills",new A.bMK(),!0,w,w,0,w,u),new D.L("Total Sales",new A.bML(),!0,w,w,0,w,u),new D.L("Status",new A.bMM(),!1,w,w,0,w,u)],x.R),w,y.a,"all-shifts-dialog",v,!1,w,w,w,new A.bMN(d,f),w,w,8,w,e,new A.bME(),C.bf,!1,!1,!0,!0,w,x.b)],t),C.A,w,C.o,C.L),B.a([B.O(w,!1,w,w,w,w,w,"Close",new A.bMF(d),C.C,C.aa)],t),"All Cashier Shifts & History",C.bG,x.z)},
bKU(d,e,f){var w,v,u,t,s,r=B.jE(d.f)
if(r==null)return!0
if(e==="Select date range"&&f!=null){w=f.a
v=B.ct(B.b7(w),B.b4(w),B.cC(w),0,0,0,0)
w=f.b
u=B.ct(B.b7(w),B.b4(w),B.cC(w),23,59,59,0)
return r.oa(v.er(-1e6))&&r.mh(u)}t=B.l4(B.fk())
s=C.r.bl(t.dI(r).a,864e8)
A:{if("This week"===e){w=s>=0&&s<=7
break A}if("This month"===e){w=B.b4(r)===B.b4(t)&&B.b7(r)===B.b7(t)
break A}w=!0
break A}return w},
c2f(d){var w,v,u,t,s,r=d.r
if(r.length===0||r==="\u2014")return"\u2014"
w=new A.bJl()
v=w.$1(r)
if(v==null)return"\u2014"
r=d.w
if(r==="\u2014"||r.length===0)u=B.ct(2026,1,1,18,0,0,0)
else{t=w.$1(r)
if(t==null)return"\u2014"
u=t}s=C.r.bl(u.dI(v).a,6e7)
return C.q.a3((s<0?s+1440:s)/60,1)+"h"},
cda(d,e,f){var w,v,u,t=null,s=x.p,r=B.a([new B.dZ(B.a([new B.Y("Cashier",e.b,!1),new B.Y("Register",e.e+" \xb7 "+e.d,!1),new B.Y("Date",E.d0(e.f),!1),new B.Y("Window",e.r+" \u2192 "+e.w,!1),new B.Y("Total Hours",A.c2f(e),!1),new B.Y("Bills",""+e.ax,!1)],x.H),2,t),new B.a2(R.jm,B.e("Tender-wise takings",t,t,t,t,t,B.k(t,t,t,t,16,C.H),t,t),t),new A.AN(C.aN,"Cash",B.D(e.z),t),new A.AN(C.a7,"Card",B.D(e.Q),t),new A.AN(C.fN,"UPI",B.D(e.as),t),new A.AN(C.ei,"Wallet",B.D(e.at),t),A.cdK("Total sales",B.D(e.y),t,!0)],s),q=e.ay
if(q==="Closed"){w=e.ch
v=w===0
if(v)w="Tallied \u2713"
else w=B.D(w==null?0:w)
r.push(A.cdK("Closing variance",w,v?C.aN:C.aH,!1))}u=B.I(r,C.A,t,C.o,C.L)
s=B.a([],s)
if(q==="Open")s.push(B.O(t,!1,t,t,t,P.rS,t,"Close this shift",new A.bO8(d,f),C.C,C.bZ))
else s.push(B.O(t,!1,t,t,t,B.bz("printer",$.d?C.v:C.t,14),t,"Print Z-report",new A.bO9(d),C.C,C.aa))
N.lt(d,u,s,"Cashier shift \xb7 "+e.c,e.a,x.z)},
cdK(d,e,f,g){var w,v,u,t,s=null,r=g?8:3
if(g)w=new B.a_(s,s,new B.bK(new B.aK($.d?C.U:C.Y,1,C.K,-1),C.N,C.N,C.N),s,s,s,C.F)
else w=s
v=g?8:0
if(g)u=B.k($.d?C.v:C.t,s,s,s,17,C.bC)
else u=B.k($.d?C.V:C.T,F.c9,s,s,13,C.n)
u=B.e(d,s,s,s,s,s,u,s,s)
if(g)t=B.k($.d?C.v:C.t,s,s,s,17,C.bC)
else t=B.k($.d?C.V:C.T,F.c9,s,s,13,C.n)
return new B.a2(new B.ad(0,r,0,3),B.T(s,B.V(B.a([u,B.e(e,s,s,s,s,s,t.mT(f,f!=null?C.a4:s),s,s)],x.p),C.B,C.bX,C.u),C.y,s,s,w,s,s,s,s,new B.ad(0,v,0,0),s,s,s),s)},
bP9:function bP9(){},
z5:function z5(d,e){this.d=d
this.a=e},
alZ:function alZ(){this.d=$
this.c=this.a=null},
bAD:function bAD(d){this.a=d},
bAh:function bAh(){},
bAi:function bAi(d){this.a=d},
bAj:function bAj(){},
bAk:function bAk(d){this.a=d},
bAv:function bAv(d){this.a=d},
bAw:function bAw(d){this.a=d},
bAx:function bAx(d){this.a=d},
bAy:function bAy(d,e,f){this.a=d
this.b=e
this.c=f},
bAu:function bAu(){},
bAz:function bAz(){},
bAA:function bAA(){},
bAB:function bAB(){},
bAt:function bAt(d,e){this.a=d
this.b=e},
bAC:function bAC(){},
bAl:function bAl(){},
bAm:function bAm(){},
bAn:function bAn(){},
bAo:function bAo(){},
bAp:function bAp(){},
bAq:function bAq(){},
bAr:function bAr(){},
bAs:function bAs(){},
bME:function bME(){},
bMB:function bMB(){},
bMN:function bMN(d,e){this.a=d
this.b=e},
bMC:function bMC(){},
bMD:function bMD(){},
bMG:function bMG(){},
bMH:function bMH(){},
bMI:function bMI(){},
bMJ:function bMJ(){},
bMK:function bMK(){},
bML:function bML(){},
bMM:function bMM(){},
bMF:function bMF(d){this.a=d},
bJl:function bJl(){},
bO8:function bO8(d,e){this.a=d
this.b=e},
bO9:function bO9(d){this.a=d}},Q,R,D,I,S,K
J=c[1]
B=c[0]
C=c[2]
E=c[124]
L=c[85]
M=c[91]
F=c[175]
N=c[116]
G=c[118]
H=c[196]
O=c[86]
P=c[245]
A=a.updateHolder(c[22],A)
Q=c[136]
R=c[194]
D=c[121]
I=c[120]
S=c[128]
K=c[68]
A.AN.prototype={
H(d){var w=null
return new B.a2(C.eL,B.V(B.a([B.T(w,w,C.y,w,w,new B.a_(this.c,w,w,B.at(3),w,w,C.F),w,9,w,Q.AF,w,w,w,9),B.aC(B.e(this.d,w,w,w,w,w,B.k(w,w,w,w,12.5,C.n),w,w),1),B.e(this.e,w,w,w,w,w,B.k(w,w,w,w,12.5,C.n).aTf(F.c9,C.a4),w,w)],x.p),C.B,C.o,C.u),w)},
ge5(d){return this.d}}
A.z5.prototype={
V(){return new A.alZ()}}
A.alZ.prototype={
ai(){this.av()
$.aB.rx$.push(new A.bAD(this))},
u1(){var w=0,v=B.t(x.n),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$u1=B.o(function(d,a0){if(d===1){s.push(a0)
w=t}for(;;)switch(w){case 0:j=r.gO()
i=j.m(0,$.af(),x.S)
h=i
g=h==null?null:h.as
f=g==null?"":g
if(J.S(f)===0){w=1
break}t=4
h=$.cv()
w=7
return B.h(j.m(0,h.gK(),x.V).bf(f),$async$u1)
case 7:if(r.c==null){w=1
break}q=j.m(0,h,x.B)
h=x.N
m=j.m(0,$.ea(),h)
l=i.r
p=M.a0I(J.ba(q,new A.bAh(),h).aE(0),m,l)
l=$.k5()
w=8
return B.h(j.m(0,l.gK(),x.Z).en(f,p),$async$u1)
case 8:if(r.c==null){w=1
break}o=j.m(0,l,x.D)
w=9
return B.h(j.m(0,$.iP().gK(),x.h).hu(f,p,o),$async$u1)
case 9:t=2
w=6
break
case 4:t=3
e=s.pop()
j=B.Q(e)
if(j instanceof B.av){n=j
j=r.c
if(j==null){w=1
break}B.K(j,n.a,null)}else throw e
w=6
break
case 3:w=2
break
case 6:case 1:return B.q(u,v)
case 2:return B.p(s.at(-1),v)}})
return B.r($async$u1,v)},
H(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i={},h=k.gO()
h.eP($.ea(),new A.bAi(k))
w=h.T($.af(),x.S)
v=w==null
u=v?j:w.b
t=(v?j:w.b)===C.bF
s=u===C.cs||t
r=h.T($.iP(),x.P)
v=x.N
q=J.ba(h.T($.cv(),x.B),new A.bAj(),v).aE(0)
p=h.T($.c4m(),v)
if(s)o=r
else{h=J.b6(r,new A.bAk(w))
o=B.U(h,h.$ti.i("F.E"))}i.a=o
if(s&&p!=="All Stores"){h=J.b6(o,new A.bAv(p))
o=B.U(h,h.$ti.i("F.E"))
i.a=o}h=x.p
u=B.a([],h)
if(s){n=B.a(["All Stores"],x.s)
C.e.u(n,q)
u.push(B.hV(!0,!0,!1,!1,n,j,new A.bAw(k),j,new A.bAx(k),C.bp,j,j,p,v))}u.push(B.O(j,!1,j,C.a7,j,B.bz("bars",$.d?C.v:C.t,13),j,"View all",new A.bAy(i,k,d),C.C,C.aa))
n=J.r7(i.a,6).aE(0)
m=x.U
l=B.a([new G.bl(!1,"Date",H.fU,new A.bAz(),A.cfc(),j,j,j,m)],x.O)
if(s){i=J.ba(i.a,new A.bAA(),v).eE(0)
i=B.U(i,B.w(i).c)
C.e.fG(i)
l.push(new G.bl(!1,"Employee",i,new A.bAB(),j,j,j,j,m))}i=x.T
return B.I(B.a([new S.dE("Cashier Shifts","Login-to-logout sessions per register with tender-wise takings",u,j),D.eb(!1,B.a([new D.L("Shift",new A.bAC(),!1,j,j,0,j,i),new D.L("Cashier",new A.bAl(),!1,j,j,0,j,i),new D.L("Date",new A.bAm(),!1,j,j,0,j,i),new D.L("Start",new A.bAn(),!1,j,j,0,j,i),new D.L("End",new A.bAo(),!1,j,j,0,j,i),new D.L("Total Hours",new A.bAp(),!1,j,j,0,j,i),new D.L("Bills",new A.bAq(),!0,j,j,0,j,i),new D.L("Total Sales",new A.bAr(),!0,j,j,0,j,i),new D.L("Status",new A.bAs(),!1,j,j,0,j,i)],x.R),j,y.a,"shifts",l,!1,j,j,j,new A.bAt(k,d),j,j,8,j,n,new A.bAu(),C.bf,!1,!1,!1,!0,j,x.b)],h),C.A,j,C.o,C.u)}}
var z=a.updateTypes(["x_(dH)","bB(dH)","x(dH,c[h_<bn>?])"])
A.bP9.prototype={
$1(d){return"All Stores"},
$S:309}
A.bAD.prototype={
$1(d){return this.a.u1()},
$S:4}
A.bAh.prototype={
$1(d){return d.gac(d)},
$S:15}
A.bAi.prototype={
$2(d,e){return this.a.u1()},
$S:29}
A.bAj.prototype={
$1(d){return d.gac(d)},
$S:15}
A.bAk.prototype={
$1(d){return L.a0B(d,this.a)},
$S:34}
A.bAv.prototype={
$1(d){return d.c===this.a},
$S:34}
A.bAw.prototype={
$1(d){return d==="All Stores"?"Store: All":"Store: "+O.tR(d,this.a.gO().T($.cv(),x.B))},
$S:6}
A.bAx.prototype={
$1(d){this.a.gO().m(0,$.c4m().gK(),x.u).jd(0,d)
return d},
$S:1}
A.bAy.prototype={
$0(){return A.cxR(this.c,this.a.a,this.b.a.d)},
$S:0}
A.bAu.prototype={
$1(d){return B.a([d.a,d.b,d.d,d.e,d.ay,d.f],x.s)},
$S:254}
A.bAz.prototype={
$2(d,e){return A.bKU(d,e,null)},
$S:236}
A.bAA.prototype={
$1(d){return d.b},
$S:928}
A.bAB.prototype={
$2(d,e){return C.h.q(d.b.toLowerCase(),e.toLowerCase())},
$S:236}
A.bAt.prototype={
$1(d){return A.cda(this.b,d,this.a.a.d)},
$S:252}
A.bAC.prototype={
$1(d){var w=null
return B.e(d.a,w,w,w,w,w,B.k(w,w,w,w,11.8,C.H),w,w)},
$S:45}
A.bAl.prototype={
$1(d){return K.a2o(d.b,d.d+" \xb7 "+d.e)},
$S:z+0}
A.bAm.prototype={
$1(d){var w=null,v=E.d0(d.f)
return B.e(v,w,w,w,w,w,B.k($.d?C.v:C.t,w,w,w,13.5,C.n),w,w)},
$S:45}
A.bAn.prototype={
$1(d){var w=null
return B.e(d.r,w,w,w,w,w,B.k($.d?C.v:C.t,w,w,w,13.5,C.n),w,w)},
$S:45}
A.bAo.prototype={
$1(d){var w=null
return B.e(d.w,w,w,w,w,w,B.k($.d?C.v:C.t,w,w,w,13.5,C.n),w,w)},
$S:45}
A.bAp.prototype={
$1(d){var w=null,v=A.c2f(d)
return B.e(v,w,w,w,w,w,B.k($.d?C.v:C.t,w,w,w,13.5,C.n),w,w)},
$S:45}
A.bAq.prototype={
$1(d){var w=null
return B.e(""+d.ax,w,w,w,w,w,B.k($.d?C.v:C.t,w,w,w,13.5,C.n),w,w)},
$S:45}
A.bAr.prototype={
$1(d){var w=null
return B.e(B.D(d.y),w,w,w,w,w,B.k(w,w,w,w,11.8,C.H),w,w)},
$S:45}
A.bAs.prototype={
$1(d){return I.dk(d.ay)},
$S:z+1}
A.bME.prototype={
$1(d){return B.a([d.a,d.b,d.d,d.e,d.ay,d.f],x.s)},
$S:254}
A.bMB.prototype={
$2(d,e){return A.bKU(d,e,null)},
$S:236}
A.bMN.prototype={
$1(d){var w=this.a
B.ao(w,!0).S()
A.cda(w,d,this.b)},
$S:252}
A.bMC.prototype={
$1(d){var w=null
return B.e(d.a,w,w,w,w,w,B.k(w,w,w,w,11.8,C.H),w,w)},
$S:45}
A.bMD.prototype={
$1(d){return K.a2o(d.b,d.d+" \xb7 "+d.e)},
$S:z+0}
A.bMG.prototype={
$1(d){var w=null,v=E.d0(d.f)
return B.e(v,w,w,w,w,w,B.k($.d?C.v:C.t,w,w,w,13.5,C.n),w,w)},
$S:45}
A.bMH.prototype={
$1(d){var w=null
return B.e(d.r,w,w,w,w,w,B.k($.d?C.v:C.t,w,w,w,13.5,C.n),w,w)},
$S:45}
A.bMI.prototype={
$1(d){var w=null
return B.e(d.w,w,w,w,w,w,B.k($.d?C.v:C.t,w,w,w,13.5,C.n),w,w)},
$S:45}
A.bMJ.prototype={
$1(d){var w=null,v=A.c2f(d)
return B.e(v,w,w,w,w,w,B.k($.d?C.v:C.t,w,w,w,13.5,C.n),w,w)},
$S:45}
A.bMK.prototype={
$1(d){var w=null
return B.e(""+d.ax,w,w,w,w,w,B.k($.d?C.v:C.t,w,w,w,13.5,C.n),w,w)},
$S:45}
A.bML.prototype={
$1(d){var w=null
return B.e(B.D(d.y),w,w,w,w,w,B.k(w,w,w,w,11.8,C.H),w,w)},
$S:45}
A.bMM.prototype={
$1(d){return I.dk(d.ay)},
$S:z+1}
A.bMF.prototype={
$0(){return B.ao(this.a,!0).S()},
$S:0}
A.bJl.prototype={
$1(d){var w,v,u,t,s,r,q,p=null
try{r=x.s
w=B.a(C.h.F(d).split(" "),r)
if(J.S(w)<2)return p
v=B.a(J.ae(w,0).split(":"),r)
u=B.cZ(J.ae(v,0),p)
t=B.cZ(J.ae(v,1),p)
s=J.ae(w,1).toUpperCase()==="PM"
if(s&&u<12)u+=12
if(!s&&J.m(u,12))u=0
r=B.ct(2026,1,1,u,t,0,0)
return r}catch(q){return p}},
$S:931}
A.bO8.prototype={
$0(){B.ao(this.a,!0).S()
this.b.$1("shiftclose")},
$S:0}
A.bO9.prototype={
$0(){return B.K(this.a,"Shift report printed",null)},
$S:0};(function installTearOffs(){var w=a.installStaticTearOff
w(A,"cfc",2,function(){return[null]},["$3","$2"],["bKU",function(d,e){return A.bKU(d,e,null)}],2,0)})();(function inheritance(){var w=a.inherit,v=a.inheritMany
w(A.AN,B.aq)
v(B.bN,[A.bP9,A.bAD,A.bAh,A.bAj,A.bAk,A.bAv,A.bAw,A.bAx,A.bAu,A.bAA,A.bAt,A.bAC,A.bAl,A.bAm,A.bAn,A.bAo,A.bAp,A.bAq,A.bAr,A.bAs,A.bME,A.bMN,A.bMC,A.bMD,A.bMG,A.bMH,A.bMI,A.bMJ,A.bMK,A.bML,A.bMM,A.bJl])
w(A.z5,B.dG)
w(A.alZ,B.dD)
v(B.cU,[A.bAi,A.bAz,A.bAB,A.bMB])
v(B.cA,[A.bAy,A.bMF,A.bO8,A.bO9])})()
B.bJ(b.typeUniverse,JSON.parse('{"AN":{"aq":[],"f":[]},"z5":{"R":[],"f":[]},"alZ":{"ah":["z5"]}}'))
var y={a:"Nothing matches these filters. Clear the search or add a new record."}
var x=(function rtii(){var w=B.H
return{T:w("L<dH>"),U:w("bl<dH>"),Z:w("kB"),R:w("l<L<dH>>"),O:w("l<bl<dH>>"),H:w("l<Y>"),s:w("l<c>"),p:w("l<f>"),D:w("i<du>"),P:w("i<dH>"),B:w("i<bI>"),b:w("dH"),h:w("n0"),u:w("kl<c>"),V:w("fB"),N:w("c"),z:w("@"),S:w("bW?"),n:w("~")}})();(function lazyInitializers(){var w=a.lazyFinal
w($,"cJC","c4m",()=>B.IK(new A.bP9(),x.N))})()};
(a=>{a["Dh3RBgEzXORvIpXX3fYX4uJTtEY="]=a.current})($__dart_deferred_initializers__);