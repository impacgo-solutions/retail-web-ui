((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
bOE(d){var x
if(typeof d=="number")x=d
else{x=E.ee(A.j(d))
if(x==null)x=0}return x},
crR(b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2="shelf_life_days",a3="in_batches",a4="no_batch",a5="warehouse_id",a6="warehouse",a7="days_left",a8=J.V(b0),a9=a8.h(b0,"item_id")
a9=a9==null?"":A.j(a9)
x=a8.h(b0,"name")
x=x==null?"":A.j(x)
J.m(a8.h(b0,"has_batch"),!0)
w=a8.h(b0,a2)==null?a1:C.q.aw(B.bOE(a8.h(b0,a2)))
v=B.bOE(a8.h(b0,"on_hand"))
u=B.bOE(a8.h(b0,a3))
t=B.bOE(a8.h(b0,a4))
s=a8.h(b0,"nearest_expiry")
s=s==null?"":A.j(s)
r=A.a([],y.p)
q=y.d
p=q.a(a8.h(b0,"batches"))
p=J.W(p==null?C.ab:p)
o=y.a
while(p.m()){n=o.a(p.gv(p))
m=J.V(n)
l=m.h(n,"id")
l=l==null?"":A.j(l)
k=m.h(n,a5)
k=k==null?"":A.j(k)
j=m.h(n,a6)
j=j==null?"":A.j(j)
i=m.h(n,"batch_no")
i=i==null?"":A.j(i)
h=m.h(n,"qty")
if(!(typeof h=="number")){g=C.f.C(A.j(h))
h=A.bG(g,a1)
if(h==null)h=A.cJ(g)
if(h==null)h=0}f=m.h(n,"mfg_date")
f=f==null?"":A.j(f)
e=m.h(n,"expiry_date")
e=e==null?"":A.j(e)
if(m.h(n,a7)==null)d=a1
else{d=m.h(n,a7)
if(!(typeof d=="number")){g=C.f.C(A.j(d))
d=A.bG(g,a1)
if(d==null)d=A.cJ(g)
if(d==null)d=0}d=C.q.aw(d)}a0=m.h(n,"status")
if((a0==null?"":A.j(a0)).length===0)a0="Released"
else{a0=m.h(n,"status")
a0=a0==null?"":A.j(a0)}r.push(new B.k5(l,k,j,i,h,f,e,d,a0,J.m(m.h(n,"expiring_soon"),!0),J.m(m.h(n,"expired"),!0),!J.m(m.h(n,"sendable"),!1)))}p=A.a([],y.g)
q=q.a(a8.h(b0,"warehouses"))
q=J.W(q==null?C.ab:q)
while(q.m()){n=o.a(q.gv(q))
m=J.V(n)
l=m.h(n,a5)
l=l==null?"":A.j(l)
k=m.h(n,a6)
k=k==null?"":A.j(k)
j=m.h(n,"on_hand")
if(!(typeof j=="number")){g=C.f.C(A.j(j))
j=A.bG(g,a1)
if(j==null)j=A.cJ(g)
if(j==null)j=0}i=m.h(n,a3)
if(typeof i!="number"){g=C.f.C(A.j(i))
if(A.bG(g,a1)==null)A.cJ(g)}i=m.h(n,a4)
if(!(typeof i=="number")){g=C.f.C(A.j(i))
i=A.bG(g,a1)
if(i==null)i=A.cJ(g)
if(i==null)i=0}n=m.h(n,"over_batched")
if(!(typeof n=="number")){g=C.f.C(A.j(n))
n=A.bG(g,a1)
if(n==null)n=A.cJ(g)
if(n==null)n=0}p.push(new B.UM(l,k,j,i,n))}a8=a8.h(b0,"note")
return new B.m1(a9,x,w,v,u,t,s,r,p,a8==null?"":A.j(a8))},
k5:function k5(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
UM:function UM(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.e=g
_.f=h},
m1:function m1(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.b=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k
_.y=l
_.z=m},
auc:function auc(){}},D,E
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[95],B)
D=c[220]
E=c[141]
B.k5.prototype={}
B.UM.prototype={}
B.m1.prototype={}
B.auc.prototype={
yN(d,e,f){return this.b1y(d,e,f)},
b1x(d,e){return this.yN(d,e,"")},
b1y(d,e,f){var x=0,w=A.t(y.i),v,u,t
var $async$yN=A.o(function(g,h){if(g===1)return A.p(h,w)
for(;;)switch(x){case 0:u=f.length===0?"":"?warehouse_id="+f
t=B
x=3
return A.h(C.S.bA(0,"/products/"+d+"/batches"+u,e),$async$yN)
case 3:v=t.crR(h)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$yN,w)}}
var z=a.updateTypes([]);(function inheritance(){var x=a.inheritMany
x(A.O,[B.k5,B.UM,B.m1,B.auc])})()
var y={i:A.C("m1"),p:A.C("l<k5>"),g:A.C("l<UM>"),a:A.C("aA<b,@>"),d:A.C("i<@>?")};(function constants(){var x=a.makeConstList
D.tt=new B.auc()
D.b_I=x([],y.p)})()};
(a=>{a["Ve3P0cPGGLT2G3z+yYaPO9hCjic="]=a.current})($__dart_deferred_initializers__);