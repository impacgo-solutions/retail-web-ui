((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
coL(d){var x,w,v,u,t,s,r,q,p,o=null,n=A.a([],y.B),m=J.X(d),l=y.d.a(m.h(d,"stores"))
l=J.a0(l==null?C.ah:l)
x=y.y
while(l.n()){w=x.a(l.gB(l))
v=J.X(w)
u=A.z(v.h(w,"store_id"))
if(u==null)u=""
t=A.z(v.h(w,"code"))
if(t==null)t=""
s=A.z(v.h(w,"name"))
if(s==null)s=""
r=A.aG(v.h(w,"sales_total"))
if(r==null)r=0
q=A.aG(v.h(w,"bills_count"))
q=q==null?o:C.q.aL(q)
if(q==null)q=0
p=A.aG(v.h(w,"pending_requests"))
p=p==null?o:C.q.aL(p)
if(p==null)p=0
w=A.aG(v.h(w,"low_stock_items"))
w=w==null?o:C.q.aL(w)
n.push(new B.a6X(u,t,s,r,q,p,w==null?0:w))}m=A.aG(m.h(d,"central_warehouse_low_stock"))
m=m==null?o:C.q.aL(m)
return new B.a6Y(n,m==null?0:m)},
RH(d){return C.h.b1(C.r.j(A.b7(d)),4,"0")+"-"+C.h.b1(C.r.j(A.b4(d)),2,"0")+"-"+C.h.b1(C.r.j(A.cC(d)),2,"0")},
v7:function v7(d,e){this.a=d
this.d=e},
abl:function abl(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.r=h
_.x=i},
a6X:function a6X(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
a6Y:function a6Y(d,e){this.a=d
this.b=e},
aNt:function aNt(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[79],B)
D=c[201]
B.v7.prototype={}
B.abl.prototype={}
B.a6X.prototype={}
B.a6Y.prototype={}
B.aNt.prototype={
MK(d,e,f,g){return this.b2D(d,e,f,g)},
b2D(d,e,f,g){var x=0,w=A.t(y.A),v,u,t,s,r,q,p,o,n
var $async$MK=A.o(function(h,i){if(h===1)return A.p(i,w)
for(;;)switch(x){case 0:n=y.w
n=A.A(n,n)
n.l(0,"from_date",B.RH(d))
n.l(0,"to_date",B.RH(f))
if(e.length!==0)n.l(0,"store_id",e)
if(n.a===0)n=""
else{n=A.eO(null,null,null,null,n,null).f
n="?"+(n==null?"":n)}x=3
return A.h(C.S.cP("/reports/payment-mix"+n,g),$async$MK)
case 3:u=i
n=A.a([],y.x)
for(t=J.a0(u),s=y.y;t.n();){r=s.a(t.gB(t))
q=J.X(r)
p=A.z(q.h(r,"name"))
if(p==null)p=""
A.z(q.h(r,"method_type"))
o=A.aG(q.h(r,"txn_count"))
if(o!=null)C.q.aL(o)
r=A.aG(q.h(r,"total_amount"))
n.push(new B.v7(p,r==null?0:r))}v=n
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$MK,w)},
En(d,e,f,g,h){return this.b4q(d,e,f,g,h)},
b4q(d,e,f,g,h){var x=0,w=A.t(y.v),v,u,t,s,r,q,p,o,n
var $async$En=A.o(function(i,j){if(i===1)return A.p(j,w)
for(;;)switch(x){case 0:n=y.w
n=A.A(n,n)
n.l(0,"from_date",B.RH(e))
n.l(0,"to_date",B.RH(g))
if(f.length!==0)n.l(0,"store_id",f)
if(d.length!==0)n.l(0,"cashier_employee_id",d)
n=A.eO(null,null,null,null,n,null).f
x=3
return A.h(C.S.bJ(0,"/reports/tender-summary?"+(n==null?"":n),h),$async$En)
case 3:u=j
n=J.X(u)
t=A.aG(n.h(u,"bill_count"))
if(t!=null)C.q.aL(t)
t=A.aG(n.h(u,"total_sales"))
if(t==null)t=0
s=A.aG(n.h(u,"cash_sales"))
if(s==null)s=0
r=A.aG(n.h(u,"cash_refunds"))
if(r==null)r=0
q=A.aG(n.h(u,"card_sales"))
if(q==null)q=0
A.aG(n.h(u,"card_refunds"))
p=A.aG(n.h(u,"upi_sales"))
if(p==null)p=0
A.aG(n.h(u,"upi_refunds"))
o=A.aG(n.h(u,"wallet_sales"))
if(o==null)o=0
A.aG(n.h(u,"wallet_refunds"))
v=new B.abl(t,s,r,q,p,o)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$En,w)},
Mh(d,e,f,g){return this.b11(d,e,f,g)},
b11(d,e,f,g){var x=0,w=A.t(y.E),v,u,t
var $async$Mh=A.o(function(h,i){if(h===1)return A.p(i,w)
for(;;)switch(x){case 0:u=y.w
u=A.A(u,u)
u.l(0,"from_date",B.RH(d))
u.l(0,"to_date",B.RH(f))
if(e.length!==0)u.l(0,"store_id",e)
u=A.eO(null,null,null,null,u,null).f
t=B
x=3
return A.h(C.S.bJ(0,"/reports/network-summary?"+(u==null?"":u),g),$async$Mh)
case 3:v=t.coL(i)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$Mh,w)}}
var z=a.updateTypes([]);(function inheritance(){var x=a.inheritMany
x(A.P,[B.v7,B.abl,B.a6X,B.a6Y,B.aNt])})()
var y={B:A.H("l<a6X>"),x:A.H("l<v7>"),A:A.H("i<v7>"),y:A.H("aA<c,@>"),E:A.H("a6Y"),w:A.H("c"),v:A.H("abl"),d:A.H("i<@>?")};(function constants(){D.n2=new B.aNt()})()};
(a=>{a["ZiAvFcsqukacsm/utSvQLNNX/pQ="]=a.current})($__dart_deferred_initializers__);