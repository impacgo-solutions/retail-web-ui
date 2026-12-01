((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={
arV(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n=null
for(x=J.W(e.n(0,$.es(),y.l)),w=n;x.m();){v=x.gv(x)
if(v.a===f.gff())w=v}x=A.B(y.w,y.f)
for(u=J.W(e.n(0,$.fA(),y.q));u.m();){t=u.gv(u)
x.k(0,t.a,t)}s=new C.bVP(x)
x=B.f.q(f.gfW(f).toLowerCase(),"online")||B.f.ba(f.gaq(f),"ORD-")?"Online Order":"Store Bill"
u=f.giC(f)
t=f.grv()
r=f.gk6()
q=w==null?n:w.b
if(q==null)q="Walk-in"
p=y.u
q=A.a([new A.e0(A.a([new A.a0("Order Type",x,!1),new A.a0("Store / counter",u+" \xb7 "+t,!1),new A.a0("Cashier",r,!1),new A.a0("Customer",q,!1),new A.a0("Paid by",f.gfW(f),!1),new A.a0("Billed",E.d4(f.ge8(f)),!1),new A.a0("Status",I.dw(f.gaM(f)),!1)],y.n),2,n),K.cc,A.e("Items ("+f.giX(f)+")",n,n,n,n,n,A.k(n,n,n,n,16,B.F).az(15),n,n),B.bK],p)
for(x=J.W(f.ghH(f));x.m();)q.push(s.$1(x.gv(x)))
q.push(B.b_)
q.push(C.c6h("Discounts","\u2212"+A.G(f.gLi()),B.aO,!1))
q.push(C.c6h("GST included",A.G(f.gOf()),n,!1))
q.push(C.c6h("Net paid",A.G(f.gfY()),n,!0))
o=A.H(q,B.B,n,B.o,B.M)
x=f.gfI()
u=E.d4(f.ge8(f))
t=$.d
r=A.L(n,!1,n,n,n,A.bz("printer",t?B.w:B.t,14),n,"Print",new C.bVM(d,f),B.G,B.aa)
H.lF(d,o,A.a([r,A.L(n,!1,n,n,n,A.bz("refund",t?B.w:B.t,14),n,"Return items",new C.bVN(d,e,f),B.G,B.aa),A.L(n,!1,n,n,n,D.WO,n,"Exchange",new C.bVO(d,e,f),B.G,B.a9)],p),"Tax invoice \xb7 "+u,x,y.b)},
c6h(d,e,f,g){var x,w,v,u,t=null,s=g?8:3
if(g)x=new A.Z(t,t,new A.bH(new A.aK($.d?B.W:B.X,1,B.J,-1),B.N,B.N,B.N),t,t,t,B.H)
else x=t
w=g?8:0
if(g)v=A.k($.d?B.w:B.t,t,t,t,17,B.bI)
else v=A.k($.d?B.U:B.P,F.ck,t,t,13,B.n)
v=A.e(d,t,t,B.a_,t,t,v,t,t)
if(g)u=A.k($.d?B.w:B.t,t,t,t,17,B.bI)
else u=A.k($.d?B.U:B.P,F.ck,t,t,13,B.n)
return new A.X(new A.ac(0,s,0,3),A.S(t,A.Y(A.a([new A.ha(1,B.cL,v,t),A.e(e,t,t,t,t,t,u.a4(f),t,t)],y.u),B.E,B.c_,B.v),B.y,t,t,x,t,t,t,t,new A.ac(0,w,0,0),t,t,t),t)},
bVP:function bVP(d){this.a=d},
bVM:function bVM(d,e){this.a=d
this.b=e},
bVN:function bVN(d,e,f){this.a=d
this.b=e
this.c=f},
bVO:function bVO(d,e,f){this.a=d
this.b=e
this.c=f}},D,E,F,H,G,I,K
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[86],C)
D=c[308]
E=c[139]
F=c[196]
H=c[132]
G=c[101]
I=c[136]
K=c[195]
var z=a.updateTypes([])
C.bVP.prototype={
$1(d){var x,w,v,u,t=null,s=this.a.h(0,d.gd_()),r=s==null,q=r?t:s.c
if(q==null)q=d.gd_()
x=r?t:s.f
if(x==null)x=0
r=A.e(q,t,t,t,t,t,A.k(t,t,t,t,11.8,B.F),t,t)
w=d.ge_()
v=A.G(x)
u=y.u
return new A.X(B.lu,A.Y(A.a([A.aB(A.H(A.a([r,A.e(""+w+" \xd7 "+v,t,t,t,t,t,A.k($.d?B.D:B.C,t,t,t,13,B.n),t,t)],u),B.B,t,B.o,B.v),1),A.e(A.G(d.ge_()*x),t,t,t,t,t,A.k(t,t,t,t,11.8,B.F),t,t)],u),B.E,B.o,B.v),t)},
$S:1093}
C.bVM.prototype={
$0(){return A.K(this.a,"Printing "+this.b.gfI()+"\u2026",null)},
$S:0}
C.bVN.prototype={
$0(){var x,w=this.a
A.ap(w,!0).S()
x=this.c
G.a1q(w,this.b,x.gaq(x),!1)},
$S:0}
C.bVO.prototype={
$0(){var x,w=this.a
A.ap(w,!0).S()
x=this.c
G.a1q(w,this.b,x.gaq(x),!0)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.bVP,A.bC)
w(A.cm,[C.bVM,C.bVN,C.bVO])})()
var y={n:A.C("l<a0>"),u:A.C("l<f>"),l:A.C("i<d5>"),q:A.C("i<d6>"),f:A.C("d6"),w:A.C("b"),b:A.C("@")};(function constants(){D.WO=new A.cP("swap",14,B.K,null)})()};
(a=>{a["Jf1UbFhB+wV1BEfOczl7Cj0Be9w="]=a.current})($__dart_deferred_initializers__);