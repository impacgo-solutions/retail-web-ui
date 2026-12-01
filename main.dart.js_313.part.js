((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,H,E,L,M,F,N,G,I,O,P,D,A={B4:function B4(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cvj(d){return new A.zo(d,null)},
cCd(d,e,f){var w=null,v=B.a([new G.bc(!1,"Date",I.h8,new A.bQj(),A.ciK(),w,w,w,x.U)],x.O),u=x.T,t=x.p
B.bo(d,B.H(B.a([D.ea(!1,B.a([new D.M("Shift",new A.bQk(),!1,w,w,0,w,u),new D.M("Cashier",new A.bQl(),!1,w,w,0,w,u),new D.M("Date",new A.bQo(),!1,w,w,0,w,u),new D.M("Start",new A.bQp(),!1,w,w,0,w,u),new D.M("End",new A.bQq(),!1,w,w,0,w,u),new D.M("Total Hours",new A.bQr(),!1,w,w,0,w,u),new D.M("Bills",new A.bQs(),!0,w,w,0,w,u),new D.M("Total Sales",new A.bQt(),!0,w,w,0,w,u),new D.M("Status",new A.bQu(),!1,w,w,0,w,u)],x.R),w,y.a,"all-shifts-dialog",v,!1,w,w,w,new A.bQv(d,f),w,w,8,w,e,new A.bQm(),C.b9,!1,!1,!0,!0,w,x.b)],t),C.B,w,C.o,C.M),B.a([B.L(w,!1,w,w,w,w,w,"Close",new A.bQn(d),C.G,C.aa)],t),"All Cashier Shifts & History",C.bF,x.z)},
bOB(d,e,f){var w,v,u,t,s,r=B.iY(d.f)
if(r==null)return!0
if(e==="Select date range"&&f!=null){w=f.a
v=B.cu(B.b5(w),B.b2(w),B.cy(w),0,0,0,0)
w=f.b
u=B.cu(B.b5(w),B.b2(w),B.cy(w),23,59,59,0)
return r.oo(v.ec(-1e6))&&r.mm(u)}t=B.ld(B.f4())
s=C.u.bj(t.dD(r).a,864e8)
switch(e){case"This week":w=s>=0&&s<=7
break
case"This month":w=B.b2(r)===B.b2(t)&&B.b5(r)===B.b5(t)
break
default:w=!0
break}return w},
c5I(d){var w,v,u,t,s,r=d.r
if(r.length===0||r==="\u2014")return"\u2014"
w=new A.bMX()
v=w.$1(r)
if(v==null)return"\u2014"
r=d.w
if(r==="\u2014"||r.length===0)u=B.cu(2026,1,1,18,0,0,0)
else{t=w.$1(r)
if(t==null)return"\u2014"
u=t}s=C.u.bj(u.dD(v).a,6e7)
return C.q.a1((s<0?s+1440:s)/60,1)+"h"},
cgH(d,e,f){var w,v,u,t=null,s=x.p,r=B.a([new B.e0(B.a([new B.a0("Cashier",e.b,!1),new B.a0("Register",e.e+" \xb7 "+e.d,!1),new B.a0("Date",E.d4(e.f),!1),new B.a0("Window",e.r+" \u2192 "+e.w,!1),new B.a0("Total Hours",A.c5I(e),!1),new B.a0("Bills",""+e.ax,!1)],x.H),2,t),new B.X(R.jE,B.e("Tender-wise takings",t,t,t,t,t,B.k(t,t,t,t,16,C.F),t,t),t),new A.B4(C.aO,"Cash",B.G(e.z),t),new A.B4(C.a8,"Card",B.G(e.Q),t),new A.B4(C.h1,"UPI",B.G(e.as),t),new A.B4(C.e9,"Wallet",B.G(e.at),t),A.che("Total sales",B.G(e.y),t,!0)],s),q=e.ay
if(q==="Closed"){w=e.ch
v=w===0
if(v)w="Tallied \u2713"
else w=B.G(w==null?0:w)
r.push(A.che("Closing variance",w,v?C.aO:C.aA,!1))}u=B.H(r,C.B,t,C.o,C.M)
s=B.a([],s)
if(q==="Open")s.push(B.L(t,!1,t,t,t,P.tc,t,"Close this shift",new A.bRo(d,f),C.G,C.c2))
else s.push(B.L(t,!1,t,t,t,B.bz("printer",$.d?C.w:C.t,14),t,"Print Z-report",new A.bRp(d),C.G,C.aa))
N.lF(d,u,s,"Cashier shift \xb7 "+e.c,e.a,x.z)},
che(d,e,f,g){var w,v,u,t,s=null,r=g?8:3
if(g)w=new B.Z(s,s,new B.bH(new B.aK($.d?C.W:C.X,1,C.J,-1),C.N,C.N,C.N),s,s,s,C.H)
else w=s
v=g?8:0
if(g)u=B.k($.d?C.w:C.t,s,s,s,17,C.bI)
else u=B.k($.d?C.U:C.P,F.ck,s,s,13,C.n)
u=B.e(d,s,s,s,s,s,u,s,s)
if(g)t=B.k($.d?C.w:C.t,s,s,s,17,C.bI)
else t=B.k($.d?C.U:C.P,F.ck,s,s,13,C.n)
return new B.X(new B.ac(0,r,0,3),B.S(s,B.Y(B.a([u,B.e(e,s,s,s,s,s,t.k8(f,f!=null?C.a5:s),s,s)],x.p),C.E,C.c_,C.v),C.y,s,s,w,s,s,s,s,new B.ac(0,v,0,0),s,s,s),s)},
bSh:function bSh(){},
zo:function zo(d,e){this.d=d
this.a=e},
an0:function an0(){this.d=$
this.c=this.a=null},
bDW:function bDW(d){this.a=d},
bDA:function bDA(){},
bDB:function bDB(d){this.a=d},
bDC:function bDC(){},
bDD:function bDD(d){this.a=d},
bDO:function bDO(d){this.a=d},
bDP:function bDP(d){this.a=d},
bDQ:function bDQ(d){this.a=d},
bDR:function bDR(d,e,f){this.a=d
this.b=e
this.c=f},
bDN:function bDN(){},
bDS:function bDS(){},
bDT:function bDT(){},
bDU:function bDU(){},
bDM:function bDM(d,e){this.a=d
this.b=e},
bDV:function bDV(){},
bDE:function bDE(){},
bDF:function bDF(){},
bDG:function bDG(){},
bDH:function bDH(){},
bDI:function bDI(){},
bDJ:function bDJ(){},
bDK:function bDK(){},
bDL:function bDL(){},
bQm:function bQm(){},
bQj:function bQj(){},
bQv:function bQv(d,e){this.a=d
this.b=e},
bQk:function bQk(){},
bQl:function bQl(){},
bQo:function bQo(){},
bQp:function bQp(){},
bQq:function bQq(){},
bQr:function bQr(){},
bQs:function bQs(){},
bQt:function bQt(){},
bQu:function bQu(){},
bQn:function bQn(d){this.a=d},
bMX:function bMX(){},
bRo:function bRo(d,e){this.a=d
this.b=e},
bRp:function bRp(d){this.a=d}},Q,R,K,S
J=c[1]
B=c[0]
C=c[2]
H=c[74]
E=c[139]
L=c[99]
M=c[107]
F=c[196]
N=c[132]
G=c[134]
I=c[222]
O=c[100]
P=c[279]
D=c[137]
A=a.updateHolder(c[22],A)
Q=c[151]
R=c[276]
K=c[136]
S=c[144]
A.B4.prototype={
H(d){var w=null
return new B.X(C.dT,B.Y(B.a([B.S(w,w,C.y,w,w,new B.Z(this.c,w,w,B.as(3),w,w,C.H),w,9,w,Q.Bi,w,w,w,9),B.aB(B.e(this.d,w,w,w,w,w,B.k(w,w,w,w,12.5,C.n),w,w),1),B.e(this.e,w,w,w,w,w,B.k(w,w,w,w,12.5,C.n).aWj(F.ck,C.a5),w,w)],x.p),C.E,C.o,C.v),w)},
gdR(d){return this.d}}
A.zo.prototype={
V(){return new A.an0()}}
A.an0.prototype={
ag(){this.au()
$.aw.rx$.push(new A.bDW(this))},
ut(){var w=0,v=B.t(x.n),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$ut=B.o(function(d,a0){if(d===1){s.push(a0)
w=t}for(;;)switch(w){case 0:j=r.gN()
i=j.n(0,$.ad(),x.S)
h=i
g=h==null?null:h.as
f=g==null?"":g
if(J.T(f)===0){w=1
break}t=4
h=$.cw()
w=7
return B.h(j.n(0,h.gK(),x.V).bh(f),$async$ut)
case 7:if(r.c==null){w=1
break}q=j.n(0,h,x.B)
h=x.N
m=j.n(0,$.ef(),h)
l=i.r
p=M.a1m(J.bg(q,new A.bDA(),h).aI(0),m,l)
l=$.k3()
w=8
return B.h(j.n(0,l.gK(),x.Z).ez(f,p),$async$ut)
case 8:if(r.c==null){w=1
break}o=j.n(0,l,x.D)
w=9
return B.h(j.n(0,$.iU().gK(),x.h).hs(f,p,o),$async$ut)
case 9:t=2
w=6
break
case 4:t=3
e=s.pop()
j=B.Q(e)
if(j instanceof B.at){n=j
j=r.c
if(j==null){w=1
break}B.K(j,n.a,null)}else throw e
w=6
break
case 3:w=2
break
case 6:case 1:return B.q(u,v)
case 2:return B.p(s.at(-1),v)}})
return B.r($async$ut,v)},
H(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i={},h=k.gN()
h.eX($.ef(),new A.bDB(k))
w=h.T($.ad(),x.S)
v=w==null
u=v?j:w.b
t=(v?j:w.b)===C.bN
s=u===C.cy||t
r=h.T($.iU(),x.P)
v=x.N
q=J.bg(h.T($.cw(),x.B),new A.bDC(),v).aI(0)
p=h.T($.c7P(),v)
if(s)o=r
else{h=J.b6(r,new A.bDD(w))
o=B.U(h,h.$ti.i("D.E"))}i.a=o
if(s&&p!=="All Stores"){h=J.b6(o,new A.bDO(p))
o=B.U(h,h.$ti.i("D.E"))
i.a=o}h=x.p
u=B.a([],h)
if(s){n=B.a(["All Stores"],x.s)
C.e.u(n,q)
u.push(B.hM(!0,!0,!1,!1,n,j,new A.bDP(k),j,new A.bDQ(k),C.bv,j,j,p,v))}u.push(B.L(j,!1,j,C.a8,j,B.bz("bars",$.d?C.w:C.t,13),j,"View all",new A.bDR(i,k,d),C.G,C.aa))
n=J.ud(i.a,6).aI(0)
m=x.U
l=B.a([new G.bc(!1,"Date",I.h8,new A.bDS(),A.ciK(),j,j,j,m)],x.O)
if(s){i=J.bg(i.a,new A.bDT(),v).ek(0)
i=B.U(i,B.A(i).c)
C.e.h5(i)
l.push(new G.bc(!1,"Employee",i,new A.bDU(),j,j,j,j,m))}i=x.T
return B.H(B.a([new S.dn("Cashier Shifts","Login-to-logout sessions per register with tender-wise takings",u,j),D.ea(!1,B.a([new D.M("Shift",new A.bDV(),!1,j,j,0,j,i),new D.M("Cashier",new A.bDE(),!1,j,j,0,j,i),new D.M("Date",new A.bDF(),!1,j,j,0,j,i),new D.M("Start",new A.bDG(),!1,j,j,0,j,i),new D.M("End",new A.bDH(),!1,j,j,0,j,i),new D.M("Total Hours",new A.bDI(),!1,j,j,0,j,i),new D.M("Bills",new A.bDJ(),!0,j,j,0,j,i),new D.M("Total Sales",new A.bDK(),!0,j,j,0,j,i),new D.M("Status",new A.bDL(),!1,j,j,0,j,i)],x.R),j,y.a,"shifts",l,!1,j,j,j,new A.bDM(k,d),j,j,8,j,n,new A.bDN(),C.b9,!1,!1,!1,!0,j,x.b)],h),C.B,j,C.o,C.v)}}
var z=a.updateTypes(["xo(dI)","bk(dI)","x(dI,b[h7<bw>?])"])
A.bSh.prototype={
$1(d){return"All Stores"},
$S:274}
A.bDW.prototype={
$1(d){return this.a.ut()},
$S:4}
A.bDA.prototype={
$1(d){return d.gaq(d)},
$S:16}
A.bDB.prototype={
$2(d,e){return this.a.ut()},
$S:30}
A.bDC.prototype={
$1(d){return d.gaq(d)},
$S:16}
A.bDD.prototype={
$1(d){return L.a1e(d,this.a)},
$S:35}
A.bDO.prototype={
$1(d){return d.c===this.a},
$S:35}
A.bDP.prototype={
$1(d){return d==="All Stores"?"Store: All":"Store: "+O.Fq(d,this.a.gN().T($.cw(),x.B))},
$S:5}
A.bDQ.prototype={
$1(d){this.a.gN().n(0,$.c7P().gK(),x.u).jd(0,d)
return d},
$S:1}
A.bDR.prototype={
$0(){return A.cCd(this.c,this.a.a,this.b.a.d)},
$S:0}
A.bDN.prototype={
$1(d){return B.a([d.a,d.b,d.d,d.e,d.ay,d.f],x.s)},
$S:327}
A.bDS.prototype={
$2(d,e){return A.bOB(d,e,null)},
$S:205}
A.bDT.prototype={
$1(d){return d.b},
$S:932}
A.bDU.prototype={
$2(d,e){return C.f.q(d.b.toLowerCase(),e.toLowerCase())},
$S:205}
A.bDM.prototype={
$1(d){return A.cgH(this.b,d,this.a.a.d)},
$S:329}
A.bDV.prototype={
$1(d){var w=null
return B.e(d.a,w,w,w,w,w,B.k(w,w,w,w,11.8,C.F),w,w)},
$S:43}
A.bDE.prototype={
$1(d){return H.a3a(d.b,d.d+" \xb7 "+d.e)},
$S:z+0}
A.bDF.prototype={
$1(d){var w=null,v=E.d4(d.f)
return B.e(v,w,w,w,w,w,B.k($.d?C.w:C.t,w,w,w,13.5,C.n),w,w)},
$S:43}
A.bDG.prototype={
$1(d){var w=null
return B.e(d.r,w,w,w,w,w,B.k($.d?C.w:C.t,w,w,w,13.5,C.n),w,w)},
$S:43}
A.bDH.prototype={
$1(d){var w=null
return B.e(d.w,w,w,w,w,w,B.k($.d?C.w:C.t,w,w,w,13.5,C.n),w,w)},
$S:43}
A.bDI.prototype={
$1(d){var w=null,v=A.c5I(d)
return B.e(v,w,w,w,w,w,B.k($.d?C.w:C.t,w,w,w,13.5,C.n),w,w)},
$S:43}
A.bDJ.prototype={
$1(d){var w=null
return B.e(""+d.ax,w,w,w,w,w,B.k($.d?C.w:C.t,w,w,w,13.5,C.n),w,w)},
$S:43}
A.bDK.prototype={
$1(d){var w=null
return B.e(B.G(d.y),w,w,w,w,w,B.k(w,w,w,w,11.8,C.F),w,w)},
$S:43}
A.bDL.prototype={
$1(d){return K.dw(d.ay)},
$S:z+1}
A.bQm.prototype={
$1(d){return B.a([d.a,d.b,d.d,d.e,d.ay,d.f],x.s)},
$S:327}
A.bQj.prototype={
$2(d,e){return A.bOB(d,e,null)},
$S:205}
A.bQv.prototype={
$1(d){var w=this.a
B.ap(w,!0).S()
A.cgH(w,d,this.b)},
$S:329}
A.bQk.prototype={
$1(d){var w=null
return B.e(d.a,w,w,w,w,w,B.k(w,w,w,w,11.8,C.F),w,w)},
$S:43}
A.bQl.prototype={
$1(d){return H.a3a(d.b,d.d+" \xb7 "+d.e)},
$S:z+0}
A.bQo.prototype={
$1(d){var w=null,v=E.d4(d.f)
return B.e(v,w,w,w,w,w,B.k($.d?C.w:C.t,w,w,w,13.5,C.n),w,w)},
$S:43}
A.bQp.prototype={
$1(d){var w=null
return B.e(d.r,w,w,w,w,w,B.k($.d?C.w:C.t,w,w,w,13.5,C.n),w,w)},
$S:43}
A.bQq.prototype={
$1(d){var w=null
return B.e(d.w,w,w,w,w,w,B.k($.d?C.w:C.t,w,w,w,13.5,C.n),w,w)},
$S:43}
A.bQr.prototype={
$1(d){var w=null,v=A.c5I(d)
return B.e(v,w,w,w,w,w,B.k($.d?C.w:C.t,w,w,w,13.5,C.n),w,w)},
$S:43}
A.bQs.prototype={
$1(d){var w=null
return B.e(""+d.ax,w,w,w,w,w,B.k($.d?C.w:C.t,w,w,w,13.5,C.n),w,w)},
$S:43}
A.bQt.prototype={
$1(d){var w=null
return B.e(B.G(d.y),w,w,w,w,w,B.k(w,w,w,w,11.8,C.F),w,w)},
$S:43}
A.bQu.prototype={
$1(d){return K.dw(d.ay)},
$S:z+1}
A.bQn.prototype={
$0(){return B.ap(this.a,!0).S()},
$S:0}
A.bMX.prototype={
$1(d){var w,v,u,t,s,r,q,p=null
try{r=x.s
w=B.a(C.f.C(d).split(" "),r)
if(J.T(w)<2)return p
v=B.a(J.ah(w,0).split(":"),r)
u=B.cK(J.ah(v,0),p)
t=B.cK(J.ah(v,1),p)
s=J.ah(w,1).toUpperCase()==="PM"
if(s&&u<12)u+=12
if(!s&&J.m(u,12))u=0
r=B.cu(2026,1,1,u,t,0,0)
return r}catch(q){return p}},
$S:935}
A.bRo.prototype={
$0(){B.ap(this.a,!0).S()
this.b.$1("shiftclose")},
$S:0}
A.bRp.prototype={
$0(){return B.K(this.a,"Shift report printed",null)},
$S:0};(function installTearOffs(){var w=a.installStaticTearOff
w(A,"ciK",2,function(){return[null]},["$3","$2"],["bOB",function(d,e){return A.bOB(d,e,null)}],2,0)})();(function inheritance(){var w=a.inherit,v=a.inheritMany
w(A.B4,B.aq)
v(B.bC,[A.bSh,A.bDW,A.bDA,A.bDC,A.bDD,A.bDO,A.bDP,A.bDQ,A.bDN,A.bDT,A.bDM,A.bDV,A.bDE,A.bDF,A.bDG,A.bDH,A.bDI,A.bDJ,A.bDK,A.bDL,A.bQm,A.bQv,A.bQk,A.bQl,A.bQo,A.bQp,A.bQq,A.bQr,A.bQs,A.bQt,A.bQu,A.bMX])
w(A.zo,B.dq)
w(A.an0,B.dj)
v(B.cB,[A.bDB,A.bDS,A.bDU,A.bQj])
v(B.cm,[A.bDR,A.bQn,A.bRo,A.bRp])})()
B.bA(b.typeUniverse,JSON.parse('{"B4":{"aq":[],"f":[]},"zo":{"R":[],"f":[]},"an0":{"af":["zo"]}}'))
var y={a:"Nothing matches these filters. Clear the search or add a new record."}
var x=(function rtii(){var w=B.C
return{T:w("M<dI>"),U:w("bc<dI>"),Z:w("kD"),R:w("l<M<dI>>"),O:w("l<bc<dI>>"),H:w("l<a0>"),s:w("l<b>"),p:w("l<f>"),D:w("i<dy>"),P:w("i<dI>"),B:w("i<bM>"),b:w("dI"),h:w("ni"),u:w("kk<b>"),V:w("fK"),N:w("b"),z:w("@"),S:w("bS?"),n:w("~")}})();(function lazyInitializers(){var w=a.lazyFinal
w($,"cOi","c7P",()=>B.J9(new A.bSh(),x.N))})()};
(a=>{a["UnpKaa5VJda+AbGkgvrSM3iqtdY="]=a.current})($__dart_deferred_initializers__);