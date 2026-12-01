((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,I,C={
crQ(d){if(d.z||d.x==="Rejected")return F.e6
if(d.x==="Quarantine")return F.i0
if(d.y)return F.c3
return F.bG},
crP(d){var x,w=d.w
if(w==null)return"No expiry"
if(w<0){x=w===-1?"day":"days"
return""+-w+" "+x+" ago"}if(w===0)return"Today"
x=w===1?"day":"days"
return B.j(w)+" "+x},
ciN(d,e,f,g){var x=null
B.bo(d,B.aBI(new C.bZh(),new C.bZi(g,e).$0(),y.i),B.a([B.L(x,!1,x,x,x,x,x,"Close",new C.bZj(d),A.G,A.ak)],y.u),"Batches \xb7 "+f,A.bF,y.b)},
a6Q:function a6Q(d,e){this.c=d
this.a=e},
aE4:function aE4(){},
aE5:function aE5(){},
aE6:function aE6(){},
aE3:function aE3(){},
bZi:function bZi(d,e){this.a=d
this.b=e},
bZh:function bZh(){},
bZj:function bZj(d){this.a=d},
uk:function uk(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g}},E,D,K,H,L,G,F
J=c[1]
B=c[0]
A=c[2]
I=c[178]
C=a.updateHolder(c[62],C)
E=c[302]
D=c[112]
K=c[94]
H=c[220]
L=c[159]
G=c[143]
F=c[152]
C.a6Q.prototype={
H(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=B.k(n,n,1.45,n,14,A.n),l=m.k9($.d?A.U:A.P,12.5,1.45),k=B.B(y.v,y.c)
for(m=this.c,x=m.x,w=x.length,v=0;v<x.length;x.length===w||(0,B.y)(x),++v){u=x[v]
J.cr(k.bv(0,u.b,new C.aE4()),u)}t=m.y
if(t.length===0)t=B.a([],y.w)
w=B.al(x).i("ak<1>")
s=new B.ak(x,new C.aE5(),w).gB(0)
r=new B.ak(x,new C.aE6(),w).gB(0)
w=y.u
x=B.a([B.e("On hand "+D.fz(m.e),n,n,n,n,n,B.k(n,n,1.45,n,14,A.n).dC(A.a5),n,n),B.e("In batches "+D.fz(m.f),n,n,n,n,n,B.k(n,n,1.45,n,14,A.n),n,n)],w)
q=m.r
if(q>0)x.push(B.e("No batch "+D.fz(q),n,n,n,n,n,B.k(n,n,1.45,n,14,A.n),n,n))
q=m.w
if(q.length!==0)x.push(B.e("Nearest expiry "+D.l4(q),n,n,n,n,n,B.k(n,n,1.45,n,14,A.n),n,n))
q=m.d
if(q!=null)x.push(B.e("Shelf life "+B.j(q)+" days",n,n,n,n,n,l,n,n))
x=B.a([B.bW(A.ay,x,A.b0,6,18)],w)
q=s>0
if(q||r>0){p=B.a([],w)
if(q)p.push(new G.bk(""+s+" expired",F.e6,n))
if(r>0)p.push(new G.bk(""+r+" expiring within 7 days",F.c3,n))
A.e.u(x,B.a([A.aU,B.bW(A.ay,p,A.b0,0,8)],w))}x.push(A.ax)
q=t.length
if(q===0)x.push(B.e("This item has no stock in any warehouse you can see.",n,n,n,n,n,l,n,n))
else for(v=0;v<t.length;t.length===q||(0,B.y)(t),++v){o=t[v]
p=k.h(0,o.a)
x.push(this.aSb(o,p==null?H.b_I:p))}m=m.z
if(m.length!==0)A.e.u(x,B.a([A.aL,new K.vX(m,n)],w))
return B.H(x,A.ae,n,A.o,A.v)},
aSb(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=B.k($.d?A.U:A.P,k,k,0.3,12,A.F).az(11.5),i=B.k(k,k,1.45,k,14,A.n).az(13),h=new C.aE3(),g=y.u,f=B.a([new B.X(A.dT,B.e(d.b+"  \xb7  on hand "+D.fz(d.c),k,k,k,k,k,B.k(k,k,1.45,k,14,A.n).dC(A.a5),k,k),k)],g),e=d.f
if(e>0)f.push(new B.X(A.dT,B.e("The batches add up to "+D.fz(e)+" more than the warehouse holds: some stock left through a screen that does not use batches.",k,k,k,k,k,B.k(k,k,1.45,k,14,A.n).dV(A.bw,12.5,A.F),k,k),k))
e=$.d
x=B.aS(e?A.W:A.X,A.J,1)
w=B.as(10)
e=e?A.as:A.aw
e=B.a([B.S(k,B.Y(B.a([h.$3$flex("BATCH NO.",j,3),h.$3$right("QTY",j,!0),h.$3$flex("MFG",j,3),h.$3$flex("EXPIRY",j,3),h.$3$flex("DAYS LEFT",j,2),h.$3$flex("STATUS",j,3)],g),A.E,A.o,A.v),A.y,e,k,k,k,k,k,k,E.uz,k,k,k)],g)
for(v=J.c6(a0),u=v.gU(a0),t=y.q;u.m();){s=u.gv(u)
r=s.d
if(s.z)q=$.d?A.dq:A.dA
else if(s.y)q=$.d?A.c9:A.ci
else q=k
p=$.d?A.W:A.X
o=h.$3$flex(r,i.dC(A.F),3)
n=h.$3$right(D.fz(s.e),i,!0)
m=s.f
m=h.$3$flex(m.length===0?"\u2014":D.l4(m),i,3)
l=s.r
e.push(B.S(k,B.Y(B.a([o,n,m,h.$3$flex(l.length===0?"\u2014":D.l4(l),i,3),h.$3$flex(C.crP(s),i,2),new B.cY(3,A.b1,new B.cT(A.c1,k,k,new G.bk(s.x,C.crQ(s),k),k),k)],g),A.E,A.o,A.v),A.y,k,k,new B.Z(q,k,new B.bH(new B.aK(p,1,A.J,-1),A.N,A.N,A.N),k,k,k,A.H),k,k,new B.aJ("batch-row-"+r,t),k,E.uz,k,k,k))}u=d.e
if(u>0){t=$.d?A.W:A.X
e.push(B.S(k,B.Y(B.a([h.$3$flex("No batch",i.aVo(A.Ck),3),h.$3$right(D.fz(u),i,!0),h.$3$flex("\u2014",i,3),h.$3$flex("\u2014",i,3),h.$3$flex("\u2014",i,2),h.$3$flex("",i,3)],g),A.E,A.o,A.v),A.y,k,k,new B.Z(k,k,new B.bH(new B.aK(t,1,A.J,-1),A.N,A.N,A.N),k,k,k,A.H),k,k,E.bmc,k,E.uz,k,k,k))}if(v.ga3(a0)&&u<=0){g=B.k(k,k,1.45,k,14,A.n)
e.push(new B.X(L.h5,B.e("No stock.",k,k,k,k,k,g.bs($.d?A.U:A.P,13),k,k),k))}f.push(B.S(k,B.H(e,A.E,k,A.o,A.v),A.bO,k,k,new B.Z(k,k,x,w,k,k,A.H),k,k,k,k,k,k,k,k))
return new B.X(I.ij,B.H(f,A.ae,k,A.o,A.v),k)}}
C.uk.prototype={
H(d){var x,w=null
if(!this.c)return B.e("\u2014",w,w,w,w,w,B.k($.d?A.w:A.t,w,w,w,13.5,A.n),w,w)
x=this.d
x=x.length===0?"No dated batch":D.l4(x)
return B.Y(B.a([B.e(x,w,w,w,w,w,B.k($.d?A.w:A.t,w,w,w,13.5,A.n),w,w),A.aY,B.L(w,!1,w,w,w,w,w,"Batches",this.e,A.am,A.aa)],y.u),A.E,A.o,A.M)}}
var z=a.updateTypes(["x(k5)","i<k5>()","ab<m1>()","aq(a8,k4<m1>)"])
C.aE4.prototype={
$0(){return B.a([],y.F)},
$S:z+1}
C.aE5.prototype={
$1(d){return d.z},
$S:z+0}
C.aE6.prototype={
$1(d){return d.y},
$S:z+0}
C.aE3.prototype={
$4$flex$right(d,e,f,g){var x=null
return B.aB(B.e(d,x,x,x,x,x,e,g?A.by:A.c0,x),f)},
$2(d,e){return this.$4$flex$right(d,e,2,!1)},
$3$flex(d,e,f){return this.$4$flex$right(d,e,f,!1)},
$3$right(d,e,f){return this.$4$flex$right(d,e,2,f)},
$S:222}
C.bZi.prototype={
$0(){return H.tt.b1x(this.b,this.a)},
$S:z+2}
C.bZh.prototype={
$2(d,e){var x=null,w=e.c
if(w!=null){w=w instanceof B.at?w.a:"The batches could not be loaded."
return B.e(w,x,x,x,x,x,B.k(x,x,1.45,x,14,A.n).a4(A.aA),x,x)}w=e.b
if(w==null){w=B.k(x,x,1.45,x,14,A.n)
return B.e("Loading batches\u2026",x,x,x,x,x,w.a4($.d?A.U:A.P),x,x)}return new C.a6Q(w,x)},
$S:z+3}
C.bZj.prototype={
$0(){return B.ap(this.a,!0).S()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.aq,[C.a6Q,C.uk])
x(B.cm,[C.aE4,C.bZi,C.bZj])
x(B.bC,[C.aE5,C.aE6,C.aE3])
w(C.bZh,B.cB)})()
B.bA(b.typeUniverse,JSON.parse('{"uk":{"aq":[],"f":[]},"a6Q":{"aq":[],"f":[]}}'))
var y={i:B.C("m1"),F:B.C("l<k5>"),w:B.C("l<UM>"),u:B.C("l<f>"),c:B.C("i<k5>"),v:B.C("b"),q:B.C("aJ<b>"),b:B.C("@")};(function constants(){E.uz=new B.ac(14,10,14,10)
E.bmc=new B.aJ("batch-row-no-batch",y.q)})()};
(a=>{a["hNoqXm0vTWW4YHhepmS1E+IMfxA="]=a.current})($__dart_deferred_initializers__);