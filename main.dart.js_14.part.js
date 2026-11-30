((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={
aqN(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n=null
for(x=J.a0(e.m(0,$.er(),y.l)),w=n;x.n();){v=x.gB(x)
if(v.a===f.gf9())w=v}x=A.A(y.w,y.f)
for(u=J.a0(e.m(0,$.ft(),y.q));u.n();){t=u.gB(u)
x.l(0,t.a,t)}s=new C.bSD(x)
x=B.h.q(f.gfU(f).toLowerCase(),"online")||B.h.b7(f.gac(f),"ORD-")?"Online Order":"Store Bill"
u=f.giB(f)
t=f.grb()
r=f.gk_()
q=w==null?n:w.b
if(q==null)q="Walk-in"
p=y.u
q=A.a([new A.dZ(A.a([new A.Y("Order Type",x,!1),new A.Y("Store / counter",u+" \xb7 "+t,!1),new A.Y("Cashier",r,!1),new A.Y("Customer",q,!1),new A.Y("Paid by",f.gfU(f),!1),new A.Y("Billed",E.d0(f.ge_(f)),!1),new A.Y("Status",I.dk(f.gaM(f)),!1)],y.n),2,n),K.cl,A.e("Items ("+f.giZ(f)+")",n,n,n,n,n,A.k(n,n,n,n,16,B.H).aA(15),n,n),B.bE],p)
for(x=J.a0(f.ghK(f));x.n();)q.push(s.$1(x.gB(x)))
q.push(B.b1)
q.push(C.c2P("Discounts","\u2212"+A.D(f.gKA()),B.aN,!1))
q.push(C.c2P("GST included",A.D(f.gNw()),n,!1))
q.push(C.c2P("Net paid",A.D(f.gfW()),n,!0))
o=A.I(q,B.A,n,B.o,B.L)
x=f.gfD()
u=E.d0(f.ge_(f))
t=$.d
r=A.O(n,!1,n,n,n,A.bz("printer",t?B.v:B.t,14),n,"Print",new C.bSA(d,f),B.C,B.aa)
H.lt(d,o,A.a([r,A.O(n,!1,n,n,n,A.bz("refund",t?B.v:B.t,14),n,"Return items",new C.bSB(d,e,f),B.C,B.aa),A.O(n,!1,n,n,n,D.VM,n,"Exchange",new C.bSC(d,e,f),B.C,B.a8)],p),"Tax invoice \xb7 "+u,x,y.b)},
c2P(d,e,f,g){var x,w,v,u,t=null,s=g?8:3
if(g)x=new A.a_(t,t,new A.bK(new A.aK($.d?B.U:B.Y,1,B.K,-1),B.N,B.N,B.N),t,t,t,B.F)
else x=t
w=g?8:0
if(g)v=A.k($.d?B.v:B.t,t,t,t,17,B.bC)
else v=A.k($.d?B.V:B.T,F.c9,t,t,13,B.n)
v=A.e(d,t,t,B.a2,t,t,v,t,t)
if(g)u=A.k($.d?B.v:B.t,t,t,t,17,B.bC)
else u=A.k($.d?B.V:B.T,F.c9,t,t,13,B.n)
return new A.a2(new A.ad(0,s,0,3),A.T(t,A.V(A.a([new A.hf(1,B.cQ,v,t),A.e(e,t,t,t,t,t,u.ak(f),t,t)],y.u),B.B,B.bX,B.u),B.y,t,t,x,t,t,t,t,new A.ad(0,w,0,0),t,t,t),t)},
bSD:function bSD(d){this.a=d},
bSA:function bSA(d,e){this.a=d
this.b=e},
bSB:function bSB(d,e,f){this.a=d
this.b=e
this.c=f},
bSC:function bSC(d,e,f){this.a=d
this.b=e
this.c=f}},D,E,F,H,G,I,K
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[77],C)
D=c[266]
E=c[124]
F=c[175]
H=c[116]
G=c[87]
I=c[120]
K=c[174]
var z=a.updateTypes([])
C.bSD.prototype={
$1(d){var x,w,v,u,t=null,s=this.a.h(0,d.gcX()),r=s==null,q=r?t:s.c
if(q==null)q=d.gcX()
x=r?t:s.f
if(x==null)x=0
r=A.e(q,t,t,t,t,t,A.k(t,t,t,t,11.8,B.H),t,t)
w=d.gdR()
v=A.D(x)
u=y.u
return new A.a2(B.lj,A.V(A.a([A.aC(A.I(A.a([r,A.e(""+w+" \xd7 "+v,t,t,t,t,t,A.k($.d?B.E:B.D,t,t,t,13,B.n),t,t)],u),B.A,t,B.o,B.u),1),A.e(A.D(d.gdR()*x),t,t,t,t,t,A.k(t,t,t,t,11.8,B.H),t,t)],u),B.B,B.o,B.u),t)},
$S:1077}
C.bSA.prototype={
$0(){return A.K(this.a,"Printing "+this.b.gfD()+"\u2026",null)},
$S:0}
C.bSB.prototype={
$0(){var x,w=this.a
A.ao(w,!0).S()
x=this.c
G.a0L(w,this.b,x.gac(x),!1)},
$S:0}
C.bSC.prototype={
$0(){var x,w=this.a
A.ao(w,!0).S()
x=this.c
G.a0L(w,this.b,x.gac(x),!0)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.bSD,A.bN)
w(A.cA,[C.bSA,C.bSB,C.bSC])})()
var y={n:A.H("l<Y>"),u:A.H("l<f>"),l:A.H("i<d2>"),q:A.H("i<d3>"),f:A.H("d3"),w:A.H("c"),b:A.H("@")};(function constants(){D.VM=new A.cO("swap",14,B.J,null)})()};
(a=>{a["T76uI4fCyrTHkIjTQwzHcK6QDHk="]=a.current})($__dart_deferred_initializers__);