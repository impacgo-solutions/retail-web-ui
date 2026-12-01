((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
c0S(d){var x=J.X(d)
return new B.vs(A.M(x.h(d,"id")),A.M(x.h(d,"invoice")),A.M(x.h(d,"store")),A.z(x.h(d,"cust")),A.M(x.h(d,"time")),A.M(x.h(d,"item")),A.b9(x.h(d,"qty")),A.b9(x.h(d,"amount")),A.M(x.h(d,"reason")),A.M(x.h(d,"refund_mode")),A.M(x.h(d,"status")),A.M(x.h(d,"by")))},
vs:function vs(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
aNQ:function aNQ(){},
aNS:function aNS(){},
aNR:function aNR(){},
JO:function JO(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
cyr(d){var x,w,v,u=d.e,t=A.jE(u)
u=t==null?u:A.LK(t.jH())+" "+A.LF(t.jH())
x=C.q.aj(d.r)
w=d.z
v=D.b2m.h(0,w)
w=v==null?w:v
return new B.JO(d.a,d.b,d.c,d.d,u,d.f,x,d.w,d.x,d.y,w,d.Q)},
p0:function p0(d,e){this.r=!1
this.a=d
this.f=e},
bTG:function bTG(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[94],B)
D=c[269]
B.vs.prototype={}
B.aNQ.prototype={
Dz(d,e){return this.b_7(d,e)},
b_7(d,e){var x=0,w=A.t(y.x),v,u
var $async$Dz=A.o(function(f,g){if(f===1)return A.p(g,w)
for(;;)switch(x){case 0:u=J
x=3
return A.h(C.S.cP("/pos/returns?"+(d.length===0?"":"store_id="+d+"&")+"limit=500&offset=0",e),$async$Dz)
case 3:v=u.ba(g,new B.aNS(),y.o).aE(0)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$Dz,w)},
DA(d,e,f,g,h,i,j){return this.b_a(d,e,f,g,h,i,j)},
b_9(d,e,f,g,h,i){return this.DA(d,e,0,f,g,h,i)},
b_8(d,e,f,g,h,i){return this.DA(d,e,f,null,g,h,i)},
b_a(d,e,f,g,h,i,j){var x=0,w=A.t(y.x),v,u,t,s,r,q,p,o
var $async$DA=A.o(function(k,l){if(k===1)return A.p(l,w)
for(;;)switch(x){case 0:r=i.length===0?"":"store_id="+i+"&"
q=C.h.F(h)
p=q.length===0?"":"&search="+A.eT(1,q,C.aL,!0)
q=A.a([],y.s)
for(u=new A.dc(d,A.w(d).i("dc<1,2>")).gW(0);u.n();){t=u.d
s=t.b
if(s.length!==0)q.push("&"+t.a+"="+A.eT(1,s,C.aL,!0))}o=J
x=3
return A.h(C.S.hR("/pos/returns?"+r+"limit="+e+"&offset="+f+p+C.e.ip(q),g,j),$async$DA)
case 3:v=o.ba(l,new B.aNR(),y.o).aE(0)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$DA,w)},
JW(d,e,f,g,h,i,j){return this.aUf(d,e,f,g,h,i,j)},
aUf(d,e,f,g,h,i,j){var x=0,w=A.t(y.o),v,u,t,s,r,q
var $async$JW=A.o(function(k,l){if(k===1)return A.p(l,w)
for(;;)switch(x){case 0:r=A.A(y.N,y.z)
r.l(0,"original_sale_id",e)
r.l(0,"reason",g)
if(h!=null)r.l(0,"refund_payment_method_id",h)
r.l(0,"processed_by",f)
r.l(0,"status",i)
u=A.a([],y.t)
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.y)(d),++s)u.push(d[s].cD())
r.l(0,"items",u)
q=B
x=3
return A.h(C.S.bs("/pos/returns",r,j),$async$JW)
case 3:v=q.c0S(l)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$JW,w)}}
B.JO.prototype={
j(d){var x=this
return"SaleReturn(id: "+x.a+", invoice: "+x.b+", store: "+x.c+", cust: "+A.j(x.d)+", time: "+x.e+", item: "+x.f+", qty: "+x.r+", amount: "+A.j(x.w)+", reason: "+x.x+", refundMode: "+x.y+", status: "+x.z+", by: "+x.Q+")"},
k(d,e){var x,w,v=this
if(e==null)return!1
if(v!==e){x=!1
if(J.az(e)===A.N(v))if(e instanceof B.JO){w=e.a===v.a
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
gD(d){var x=this
return A.ab(A.N(x),x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,x.y,x.z,x.Q,C.b,C.b,C.b,C.b,C.b,C.b,C.b)},
cD(){var x=this
return A.aw(["id",x.a,"invoice",x.b,"store",x.c,"cust",x.d,"time",x.e,"item",x.f,"qty",x.r,"amount",x.w,"reason",x.x,"refundMode",x.y,"status",x.z,"by",x.Q],y.N,y.z)},
$idr:1}
B.p0.prototype={
en(d,e){return this.b02(d,e)},
b02(d,e){var x=0,w=A.t(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k
var $async$en=A.o(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(d.length===0||e.length===0||r.r){x=1
break}r.r=!0
u=3
q=A.a([],y.P)
m=e.length
x=m>1?6:8
break
case 6:x=9
return A.h(D.kO.Dz("",d),$async$en)
case 9:p=g
J.hq(q,J.ba(p,B.bTK(),y.E))
x=7
break
case 8:l=y.E,k=0
case 10:if(!(k<e.length)){x=12
break}o=e[k]
x=13
return A.h(D.kO.Dz(o,d),$async$en)
case 13:n=g
J.hq(q,J.ba(n,B.bTK(),l))
case 11:e.length===m||(0,A.y)(e),++k
x=10
break
case 12:case 7:r.saD(0,q)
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
return A.r($async$en,w)}}
var z=a.updateTypes(["vs(@)","p0(c6<p0,i<dr>>)","dr(vs)"])
B.aNS.prototype={
$1(d){return B.c0S(y.a.a(d))},
$S:z+0}
B.aNR.prototype={
$1(d){return B.c0S(y.a.a(d))},
$S:z+0}
B.bTG.prototype={
$1(d){return new B.p0(new A.bO(y.I),D.HU)},
$S:z+1};(function installTearOffs(){var x=a._static_1
x(B,"bTK","cyr",2)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.P,[B.vs,B.aNQ,B.JO])
x(A.bN,[B.aNS,B.aNR,B.bTG])
w(B.p0,A.bp)})()
A.bJ(b.typeUniverse,JSON.parse('{"JO":{"dr":[]},"p0":{"bp":["i<dr>"],"bp.T":"i<dr>"}}'))
var y=(function rtii(){var x=A.H
return{t:x("l<aA<c,@>>"),P:x("l<dr>"),s:x("l<c>"),I:x("bO<dR<i<dr>>>"),x:x("i<vs>"),a:x("aA<c,@>"),o:x("vs"),E:x("dr"),N:x("c"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.kO=new B.aNQ()
D.HU=x([],y.P)
D.b4A={refunded:0,exchanged:1,completed:2}
D.b2m=new A.bo(D.b4A,["Refunded","Exchanged","Completed"],A.H("bo<c,c>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cLG","M1",()=>A.ex(new B.bTG(),A.H("p0"),A.H("i<dr>")))})()};
(a=>{a["iq2Mekpi4nGkZtx9s77UFL48SyY="]=a.current})($__dart_deferred_initializers__);