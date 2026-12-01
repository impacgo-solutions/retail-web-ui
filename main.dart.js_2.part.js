((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
c4l(d){var x=J.V(d)
return new B.vF(A.N(x.h(d,"id")),A.N(x.h(d,"invoice")),A.N(x.h(d,"store")),A.w(x.h(d,"cust")),A.N(x.h(d,"time")),A.N(x.h(d,"item")),A.b8(x.h(d,"qty")),A.b8(x.h(d,"amount")),A.N(x.h(d,"reason")),A.N(x.h(d,"refund_mode")),A.N(x.h(d,"status")),A.N(x.h(d,"by")))},
vF:function vF(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
aPi:function aPi(){},
aPk:function aPk(){},
aPj:function aPj(){},
Ke:function Ke(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
cCL(d){var x,w,v,u=d.e,t=A.iY(u)
u=t==null?u:A.M8(t.iv())+" "+A.M3(t.iv())
x=C.q.af(d.r)
w=d.z
v=D.b3V.h(0,w)
w=v==null?w:v
return new B.Ke(d.a,d.b,d.c,d.d,u,d.f,x,d.w,d.x,d.y,w,d.Q)},
po:function po(d,e){this.r=!1
this.a=d
this.f=e},
bWY:function bWY(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[110],B)
D=c[313]
B.vF.prototype={}
B.aPi.prototype={
E7(d,e){return this.b2j(d,e)},
b2j(d,e){var x=0,w=A.t(y.x),v,u
var $async$E7=A.o(function(f,g){if(f===1)return A.p(g,w)
for(;;)switch(x){case 0:u=J
x=3
return A.h(C.S.cM("/pos/returns?"+(d.length===0?"":"store_id="+d+"&")+"limit=500&offset=0",e),$async$E7)
case 3:v=u.bg(g,new B.aPk(),y.o).aI(0)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$E7,w)},
E8(d,e,f,g,h,i,j){return this.b2m(d,e,f,g,h,i,j)},
b2l(d,e,f,g,h,i){return this.E8(d,e,0,f,g,h,i)},
b2k(d,e,f,g,h,i){return this.E8(d,e,f,null,g,h,i)},
b2m(d,e,f,g,h,i,j){var x=0,w=A.t(y.x),v,u,t,s,r,q,p,o
var $async$E8=A.o(function(k,l){if(k===1)return A.p(l,w)
for(;;)switch(x){case 0:r=i.length===0?"":"store_id="+i+"&"
q=C.f.C(h)
p=q.length===0?"":"&search="+A.ej(1,q,C.aC,!0)
q=A.a([],y.s)
for(u=new A.d_(d,A.A(d).i("d_<1,2>")).gU(0);u.m();){t=u.d
s=t.b
if(s.length!==0)q.push("&"+t.a+"="+A.ej(1,s,C.aC,!0))}o=J
x=3
return A.h(C.S.hQ("/pos/returns?"+r+"limit="+e+"&offset="+f+p+C.e.ir(q),g,j),$async$E8)
case 3:v=o.bg(l,new B.aPj(),y.o).aI(0)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$E8,w)},
KF(d,e,f,g,h,i,j){return this.aXk(d,e,f,g,h,i,j)},
aXk(d,e,f,g,h,i,j){var x=0,w=A.t(y.o),v,u,t,s,r,q
var $async$KF=A.o(function(k,l){if(k===1)return A.p(l,w)
for(;;)switch(x){case 0:r=A.B(y.N,y.z)
r.k(0,"original_sale_id",e)
r.k(0,"reason",g)
if(h!=null)r.k(0,"refund_payment_method_id",h)
r.k(0,"processed_by",f)
r.k(0,"status",i)
u=A.a([],y.t)
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.y)(d),++s)u.push(d[s].cu())
r.k(0,"items",u)
q=B
x=3
return A.h(C.S.bu("/pos/returns",r,j),$async$KF)
case 3:v=q.c4l(l)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$KF,w)}}
B.Ke.prototype={
j(d){var x=this
return"SaleReturn(id: "+x.a+", invoice: "+x.b+", store: "+x.c+", cust: "+A.j(x.d)+", time: "+x.e+", item: "+x.f+", qty: "+x.r+", amount: "+A.j(x.w)+", reason: "+x.x+", refundMode: "+x.y+", status: "+x.z+", by: "+x.Q+")"},
l(d,e){var x,w,v=this
if(e==null)return!1
if(v!==e){x=!1
if(J.aC(e)===A.P(v))if(e instanceof B.Ke){w=e.a===v.a
if(w||w){w=e.b===v.b
if(w||w){w=e.c===v.c
if(w||w){w=e.d==v.d
if(w||w){w=e.e===v.e
if(w||w){w=e.f===v.f
if(w||w){w=e.r===v.r
if(w||w){w=e.w===v.w
if(w||w){w=e.x===v.x
if(w||w){w=e.y===v.y
if(w||w){w=e.z===v.z
if(w||w){x=e.Q===v.Q
x=x||x}}}}}}}}}}}}}else x=!0
return x},
gG(d){var x=this
return A.ae(A.P(x),x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,x.y,x.z,x.Q,C.b,C.b,C.b,C.b,C.b,C.b,C.b)},
cu(){var x=this
return A.av(["id",x.a,"invoice",x.b,"store",x.c,"cust",x.d,"time",x.e,"item",x.f,"qty",x.r,"amount",x.w,"reason",x.x,"refundMode",x.y,"status",x.z,"by",x.Q],y.N,y.z)},
$idv:1}
B.po.prototype={
ez(d,e){return this.b3c(d,e)},
b3c(d,e){var x=0,w=A.t(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k
var $async$ez=A.o(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(d.length===0||e.length===0||r.r){x=1
break}r.r=!0
u=3
q=A.a([],y.P)
m=e.length
x=m>1?6:8
break
case 6:x=9
return A.h(D.l_.E7("",d),$async$ez)
case 9:p=g
J.hy(q,J.bg(p,B.bX1(),y.E))
x=7
break
case 8:l=y.E,k=0
case 10:if(!(k<e.length)){x=12
break}o=e[k]
x=13
return A.h(D.l_.E7(o,d),$async$ez)
case 13:n=g
J.hy(q,J.bg(n,B.bX1(),l))
case 11:e.length===m||(0,A.y)(e),++k
x=10
break
case 12:case 7:r.saE(0,q)
s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
r.r=!1
x=s.pop()
break
case 5:case 1:return A.q(v,w)
case 2:return A.p(t.at(-1),w)}})
return A.r($async$ez,w)}}
var z=a.updateTypes(["vF(@)","po(cb<po,i<dv>>)","dv(vF)"])
B.aPk.prototype={
$1(d){return B.c4l(y.a.a(d))},
$S:z+0}
B.aPj.prototype={
$1(d){return B.c4l(y.a.a(d))},
$S:z+0}
B.bWY.prototype={
$1(d){return new B.po(new A.bP(y.I),D.IF)},
$S:z+1};(function installTearOffs(){var x=a._static_1
x(B,"bX1","cCL",2)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.O,[B.vF,B.aPi,B.Ke])
x(A.bC,[B.aPk,B.aPj,B.bWY])
w(B.po,A.bq)})()
A.bA(b.typeUniverse,JSON.parse('{"Ke":{"dv":[]},"po":{"bq":["i<dv>"],"bq.T":"i<dv>"}}'))
var y=(function rtii(){var x=A.C
return{t:x("l<aA<b,@>>"),P:x("l<dv>"),s:x("l<b>"),I:x("bP<dX<i<dv>>>"),x:x("i<vF>"),a:x("aA<b,@>"),o:x("vF"),E:x("dv"),N:x("b"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.l_=new B.aPi()
D.IF=x([],y.P)
D.b6i={refunded:0,exchanged:1,completed:2}
D.b3V=new A.bl(D.b6i,["Refunded","Exchanged","Completed"],A.C("bl<b,b>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cQm","Mq",()=>A.ez(new B.bWY(),A.C("po"),A.C("i<dv>")))})()};
(a=>{a["s31jOqUZxiM2m8HGFdqOB89T9AE="]=a.current})($__dart_deferred_initializers__);