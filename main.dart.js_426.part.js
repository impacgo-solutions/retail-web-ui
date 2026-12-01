((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,A,G,D,H,I,C={
oH(d,e){var x=null,w=A.f.C(d).length===0?"\u2014":d
return B.tF(B.e(w,x,1,A.a_,x,!1,e,x,x),w,A.fA)},
ciQ(d){var x,w,v,u
if(d==null)return""
x=A.u.aF(B.eq(d),12)===0?12:A.u.aF(B.eq(d),12)
w=A.eI[B.b2(d)-1]
v=A.f.b1(A.u.j(B.jp(d)),2,"0")
u=B.eq(d)<12?"AM":"PM"
return""+B.cy(d)+" "+w+" "+B.b5(d)+", "+x+":"+v+" "+u},
as4(d,e){return new B.ak(B.a([A.f.C(d),A.f.C(e)],y.h),new C.c1k(),y.l).al(0," \xb7 ")},
as3(d){var x,w,v,u
if(d.length===0)return""
x=B.a([],y.h)
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.y)(d),++v){u=d[v].c
if(!A.e.q(x,u))x.push(u)}return x.length===1?A.e.gM(x):A.e.gM(x)+" +"+(x.length-1)+" more"},
ciP(d){var x,w=d.y
if(w.length===0)return d.x?"No batch":""
w=B.a(["Batch "+w],y.h)
x=d.Q
if(x.length!==0)w.push("exp "+D.l4(x))
return A.e.al(w," \xb7 ")},
c1k:function c1k(){},
Jg:function Jg(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aTT:function aTT(){},
aTU:function aTU(){},
aTV:function aTV(){},
aTW:function aTW(){},
aTX:function aTX(){}},E,F
B=c[0]
A=c[2]
G=c[167]
D=c[112]
H=c[276]
I=c[78]
C=a.updateHolder(c[60],C)
E=c[214]
F=c[161]
C.Jg.prototype={
H(a1){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=B.k($.d?A.U:A.P,l,l,0.3,12,A.F).az(11.5),j=new C.aTT(),i=m.c,h=A.e.bc(i,0,new C.aTU()),g=A.e.bc(i,0,new C.aTV()),f=B.k(l,l,1.45,l,14,A.n).az(13),e=$.d,d=B.aS(e?A.W:A.X,A.J,1),a0=B.as(10)
e=e?A.as:A.aw
x=y.e
w=B.a([j.$4$flex$right("ITEM",k,5,!1),j.$2("QTY",k)],x)
v=m.d
if(v)w.push(j.$3$flex("MRP INCL. GST",k,3))
u=m.e
if(u){t=m.f
A.e.u(w,B.a([j.$3$flex(t==="Cost price"?"COST EXCL. GST":t.toUpperCase(),k,3),j.$3$flex("VALUE",k,3)],x))}e=B.a([B.S(l,B.Y(w,A.E,A.o,A.v),A.y,e,l,l,l,l,l,l,F.fg,l,l,l)],x)
for(w=i.length,s=0;s<i.length;i.length===w||(0,B.y)(i),++s){r=i[s]
t=$.d?A.W:A.X
q=B.a([B.e(r.c,l,l,l,l,l,f.dC(A.F),l,l)],x)
p=r.b
if(p.length!==0){o=$.d?A.w:A.t
n=$.d?A.D:A.C
q.push(new B.X(G.hA,B.e(p,l,l,l,l,l,new B.z(!0,o,l,"Inter",l,l,14,A.n,l,l,l,l,1.45,l,l,l,l,l,l,l,l,l,l,l,l,l).bs(n,11.5),l,l),l))}if(C.ciP(r).length!==0){p=C.ciP(r)
o=$.d?A.w:A.t
q.push(new B.X(G.hA,B.e(p,l,l,l,l,l,new B.z(!0,o,l,"Inter",l,l,14,A.n,l,l,l,l,1.45,l,l,l,l,l,l,l,l,l,l,l,l,l).bs(A.a8,11.5),l,l),l))}q=B.H(q,A.B,l,A.o,A.v)
p=D.fz(r.e)
o=r.d
q=B.a([new B.cY(5,A.b1,q,l),j.$2(p+(o.length===0?"":" "+o),f)],x)
if(v)q.push(j.$3$flex(B.G(r.f),f,3))
if(u)A.e.u(q,B.a([j.$3$flex(B.G(r.r),f,3),j.$3$flex(B.G(r.w),f.dC(A.F),3)],x))
e.push(B.S(l,B.Y(q,A.E,A.o,A.v),A.y,l,l,new B.Z(l,l,new B.bH(new B.aK(t,1,A.J,-1),A.N,A.N,A.N),l,l,l,A.H),l,l,l,l,F.fg,l,l,l))}w=$.d
t=w?A.as:A.aw
w=w?A.W:A.X
q=B.al(i).i("ay<1,b>")
p=new B.ay(i,new C.aTW(),q).ek(0).a
i=new B.ay(i,new C.aTX(),q).ek(0).a===1?"item":"items"
i=B.a([j.$4$flex$right("Total \xb7 "+p+" "+i,f.dC(A.a5),5,!1),j.$2(D.fz(h),f.dC(A.a5))],x)
if(v)i.push(j.$3$flex("",f,3))
if(u)A.e.u(i,B.a([j.$3$flex("",f,3),j.$3$flex(B.G(g),f.dC(A.a5),3)],x))
e.push(B.S(l,B.Y(i,A.E,A.o,A.v),A.y,l,l,new B.Z(t,l,new B.bH(new B.aK(w,1,A.J,-1),A.N,A.N,A.N),l,l,l,A.H),l,l,l,l,F.fg,l,l,l))
return B.S(l,B.H(e,A.ae,l,A.o,A.v),A.bO,l,l,new B.Z(l,l,d,a0,l,l,A.H),l,l,l,l,l,l,l,l)}}
var z=a.updateTypes([])
C.c1k.prototype={
$1(d){return d.length!==0},
$S:6}
C.aTT.prototype={
$4$flex$right(d,e,f,g){var x=null
return B.aB(B.e(d,x,x,x,x,x,e,g?A.by:A.c0,x),f)},
$2(d,e){return this.$4$flex$right(d,e,2,!0)},
$3$flex(d,e,f){return this.$4$flex$right(d,e,f,!0)},
$3$right(d,e,f){return this.$4$flex$right(d,e,2,f)},
$S:222}
C.aTU.prototype={
$2(d,e){return d+e.e},
$S:221}
C.aTV.prototype={
$2(d,e){return d+e.w},
$S:221}
C.aTW.prototype={
$1(d){return d.a},
$S:105}
C.aTX.prototype={
$1(d){return d.a},
$S:105};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bC,[C.c1k,C.aTT,C.aTW,C.aTX])
w(C.Jg,B.aq)
x(B.cB,[C.aTU,C.aTV])})()
B.bA(b.typeUniverse,JSON.parse('{"Jg":{"aq":[],"f":[]}}'))
var y={h:B.C("l<b>"),e:B.C("l<f>"),l:B.C("ak<b>")};(function constants(){var x=a.makeConstList
E.IE=x([],B.C("l<fX>"))
E.TS=new I.qR("Note",H.jE,null)
E.TT=new I.qR("Items",H.jE,null)})()};
(a=>{a["Arvs2nz6rDvvw0jSMVBU+Fk2DLQ="]=a.current})($__dart_deferred_initializers__);