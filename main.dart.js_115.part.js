((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
csR(d){var x,w,v,u,t,s,r,q,p,o=null,n=A.a([],y.B),m=J.V(d),l=y.d.a(m.h(d,"stores"))
l=J.W(l==null?C.ab:l)
x=y.y
while(l.m()){w=x.a(l.gv(l))
v=J.V(w)
u=A.w(v.h(w,"store_id"))
if(u==null)u=""
t=A.w(v.h(w,"code"))
if(t==null)t=""
s=A.w(v.h(w,"name"))
if(s==null)s=""
r=A.aD(v.h(w,"sales_total"))
if(r==null)r=0
q=A.aD(v.h(w,"bills_count"))
q=q==null?o:C.q.aw(q)
if(q==null)q=0
p=A.aD(v.h(w,"pending_requests"))
p=p==null?o:C.q.aw(p)
if(p==null)p=0
w=A.aD(v.h(w,"low_stock_items"))
w=w==null?o:C.q.aw(w)
n.push(new B.a7Q(u,t,s,r,q,p,w==null?0:w))}m=A.aD(m.h(d,"central_warehouse_low_stock"))
m=m==null?o:C.q.aw(m)
return new B.a7R(n,m==null?0:m)},
S8(d){return C.f.b1(C.u.j(A.b5(d)),4,"0")+"-"+C.f.b1(C.u.j(A.b2(d)),2,"0")+"-"+C.f.b1(C.u.j(A.cy(d)),2,"0")},
vl:function vl(d,e){this.a=d
this.d=e},
ach:function ach(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.r=h
_.x=i},
a7Q:function a7Q(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
a7R:function a7R(d,e){this.a=d
this.b=e},
aOU:function aOU(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[88],B)
D=c[227]
B.vl.prototype={}
B.ach.prototype={}
B.a7Q.prototype={}
B.a7R.prototype={}
B.aOU.prototype={
Nr(d,e,f,g){return this.b5S(d,e,f,g)},
b5S(d,e,f,g){var x=0,w=A.t(y.A),v,u,t,s,r,q,p,o,n
var $async$Nr=A.o(function(h,i){if(h===1)return A.p(i,w)
for(;;)switch(x){case 0:n=y.w
n=A.B(n,n)
n.k(0,"from_date",B.S8(d))
n.k(0,"to_date",B.S8(f))
if(e.length!==0)n.k(0,"store_id",e)
if(n.a===0)n=""
else{n=A.eH(null,null,null,null,n,null).f
n="?"+(n==null?"":n)}x=3
return A.h(C.S.cM("/reports/payment-mix"+n,g),$async$Nr)
case 3:u=i
n=A.a([],y.x)
for(t=J.W(u),s=y.y;t.m();){r=s.a(t.gv(t))
q=J.V(r)
p=A.w(q.h(r,"name"))
if(p==null)p=""
A.w(q.h(r,"method_type"))
o=A.aD(q.h(r,"txn_count"))
if(o!=null)C.q.aw(o)
r=A.aD(q.h(r,"total_amount"))
n.push(new B.vl(p,r==null?0:r))}v=n
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$Nr,w)},
EU(d,e,f,g,h){return this.b7L(d,e,f,g,h)},
b7L(d,e,f,g,h){var x=0,w=A.t(y.v),v,u,t,s,r,q,p,o,n
var $async$EU=A.o(function(i,j){if(i===1)return A.p(j,w)
for(;;)switch(x){case 0:n=y.w
n=A.B(n,n)
n.k(0,"from_date",B.S8(e))
n.k(0,"to_date",B.S8(g))
if(f.length!==0)n.k(0,"store_id",f)
if(d.length!==0)n.k(0,"cashier_employee_id",d)
n=A.eH(null,null,null,null,n,null).f
x=3
return A.h(C.S.bA(0,"/reports/tender-summary?"+(n==null?"":n),h),$async$EU)
case 3:u=j
n=J.V(u)
t=A.aD(n.h(u,"bill_count"))
if(t!=null)C.q.aw(t)
t=A.aD(n.h(u,"total_sales"))
if(t==null)t=0
s=A.aD(n.h(u,"cash_sales"))
if(s==null)s=0
r=A.aD(n.h(u,"cash_refunds"))
if(r==null)r=0
q=A.aD(n.h(u,"card_sales"))
if(q==null)q=0
A.aD(n.h(u,"card_refunds"))
p=A.aD(n.h(u,"upi_sales"))
if(p==null)p=0
A.aD(n.h(u,"upi_refunds"))
o=A.aD(n.h(u,"wallet_sales"))
if(o==null)o=0
A.aD(n.h(u,"wallet_refunds"))
v=new B.ach(t,s,r,q,p,o)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$EU,w)},
N_(d,e,f,g){return this.b4a(d,e,f,g)},
b4a(d,e,f,g){var x=0,w=A.t(y.E),v,u,t
var $async$N_=A.o(function(h,i){if(h===1)return A.p(i,w)
for(;;)switch(x){case 0:u=y.w
u=A.B(u,u)
u.k(0,"from_date",B.S8(d))
u.k(0,"to_date",B.S8(f))
if(e.length!==0)u.k(0,"store_id",e)
u=A.eH(null,null,null,null,u,null).f
t=B
x=3
return A.h(C.S.bA(0,"/reports/network-summary?"+(u==null?"":u),g),$async$N_)
case 3:v=t.csR(i)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$N_,w)}}
var z=a.updateTypes([]);(function inheritance(){var x=a.inheritMany
x(A.O,[B.vl,B.ach,B.a7Q,B.a7R,B.aOU])})()
var y={B:A.C("l<a7Q>"),x:A.C("l<vl>"),A:A.C("i<vl>"),y:A.C("aA<b,@>"),E:A.C("a7R"),w:A.C("b"),v:A.C("ach"),d:A.C("i<@>?")};(function constants(){D.nj=new B.aOU()})()};
(a=>{a["Ihcz/9f7ZDBjwiOPDT+NbEdg8jA="]=a.current})($__dart_deferred_initializers__);