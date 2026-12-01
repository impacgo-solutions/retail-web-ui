((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
cuy(d){var x=J.V(d),w=A.N(x.h(d,"role_id")),v=A.N(x.h(d,"role")),u=J.bg(y.j.a(x.h(d,"vals")),new B.aPt(),y.N).aI(0),t=J.m(x.h(d,"locked"),!0),s=x.h(d,"blurb")
return new B.og(w,v,u,t,A.N(s==null?"":s),J.m(x.h(d,"custom"),!0))},
aPq(d){var x,w,v,u,t=J.V(d),s=y.j,r=y.N,q=J.bg(s.a(t.h(d,"columns")),new B.aPr(),r).aI(0)
s=J.bg(s.a(t.h(d,"rows")),new B.aPs(),y.v).aI(0)
x=A.B(r,r)
w=t.h(d,"legend")
if(w==null)w=C.kd
v=y.f
w=J.ro(v.a(w))
w=w.gU(w)
while(w.m()){u=w.gv(w)
x.k(0,A.j(u.a),A.j(u.b))}r=A.B(r,r)
x=t.h(d,"max_levels")
x=J.ro(v.a(x==null?C.kd:x))
x=x.gU(x)
while(x.m()){w=x.gv(x)
r.k(0,A.j(w.a),A.j(w.b))}J.m(t.h(d,"actor_super_admin"),!0)
return new B.Sk(q,s,r)},
c2r(d){var x,w,v,u,t,s,r,q,p,o=J.V(d),n=A.N(o.h(d,"id")),m=o.h(d,"name")
m=A.N(m==null?"":m)
x=o.h(d,"email")
x=A.N(x==null?"":x)
w=o.h(d,"role")
w=A.N(w==null?"":w)
v=A.w(o.h(d,"store"))
u=J.m(o.h(d,"active"),!1)
t=A.w(o.h(d,"role_id"))
s=J.m(o.h(d,"retail_role"),!1)
r=A.w(o.h(d,"store_id"))
q=A.w(o.h(d,"phone"))
p=A.a([],y.s)
o=y.g.a(o.h(d,"warehouse_ids"))
o=J.W(o==null?C.ab:o)
while(o.m())p.push(A.j(o.gv(o)))
return new B.nH(n,m,x,w,v,!u,t,!s,r,q,p)},
og:function og(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aPt:function aPt(){},
Sk:function Sk(d,e,f){this.b=d
this.c=e
this.e=f},
aPr:function aPr(){},
aPs:function aPs(){},
nH:function nH(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
_.z=n},
asH:function asH(){},
asI:function asI(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[50],B)
D=c[145]
B.og.prototype={}
B.Sk.prototype={}
B.nH.prototype={}
B.asH.prototype={
zn(d){return this.b7D(d)},
b7D(d){var x=0,w=A.t(y.y),v,u
var $async$zn=A.o(function(e,f){if(e===1)return A.p(f,w)
for(;;)switch(x){case 0:u=B
x=3
return A.h(C.S.bA(0,"/admin/role-matrix",d),$async$zn)
case 3:v=u.aPq(f)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$zn,w)},
FF(d,e,f){return this.anT(d,e,f)},
anT(d,e,f){var x=0,w=A.t(y.y),v,u
var $async$FF=A.o(function(g,h){if(g===1)return A.p(h,w)
for(;;)switch(x){case 0:u=B
x=3
return A.h(C.S.h0(0,"/admin/role-matrix/"+e,A.av(["levels",f],y.N,y.z),d),$async$FF)
case 3:v=u.aPq(h)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$FF,w)},
KG(d,e,f,g){return this.aXl(d,e,f,g)},
aXl(d,e,f,g){var x=0,w=A.t(y.y),v,u,t
var $async$KG=A.o(function(h,i){if(h===1)return A.p(i,w)
for(;;)switch(x){case 0:u=A.B(y.N,y.z)
u.k(0,"name",e)
if(g.length!==0)u.k(0,"description",g)
if(f!=null)u.k(0,"copy_from_role_id",f)
t=B
x=3
return A.h(C.S.bu("/admin/roles",u,d),$async$KG)
case 3:v=t.aPq(i)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$KG,w)},
OU(d,e,f,g){return this.b8Q(d,e,f,g)},
b8Q(d,e,f,g){var x=0,w=A.t(y.y),v,u,t
var $async$OU=A.o(function(h,i){if(h===1)return A.p(i,w)
for(;;)switch(x){case 0:u=A.B(y.N,y.z)
if(g!=null)u.k(0,"name",g)
if(f!=null)u.k(0,"description",f)
t=B
x=3
return A.h(C.S.hv("/admin/roles/"+e,u,d),$async$OU)
case 3:v=t.aPq(i)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$OU,w)},
P0(d){return this.b98(d)},
b98(d){var x=0,w=A.t(y.m),v,u
var $async$P0=A.o(function(e,f){if(e===1)return A.p(f,w)
for(;;)switch(x){case 0:u=J
x=3
return A.h(C.S.cM("/admin/users",d),$async$P0)
case 3:v=u.bg(f,new B.asI(),y.i).aI(0)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$P0,w)},
KP(d,e,f,g,h,i,j,k){return this.aXt(d,e,f,g,h,i,j,k)},
aXt(d,e,f,g,h,i,j,k){var x=0,w=A.t(y.i),v,u,t,s
var $async$KP=A.o(function(l,m){if(l===1)return A.p(m,w)
for(;;)switch(x){case 0:t=A.B(y.N,y.z)
t.k(0,"full_name",f)
if(e!=null&&e.length!==0)t.k(0,"email",e)
t.k(0,"password",g)
t.k(0,"role_id",i)
if(h.length!==0)t.k(0,"phone",h)
if(j!=null)t.k(0,"store_id",j)
u=k.length
if(u!==0)t.k(0,"warehouse_ids",k)
s=B
x=3
return A.h(C.S.bu("/admin/users",t,d),$async$KP)
case 3:v=s.c2r(m)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$KP,w)},
Fb(d,e,f,g,h,i,j,k,l){return this.b91(d,e,f,g,h,i,j,k,l)},
b90(d,e,f,g,h,i,j,k){return this.Fb(d,e,null,f,g,h,i,j,k)},
b9_(d,e,f){var x=null
return this.Fb(d,e,f,!1,x,x,x,x,x)},
b91(d,e,f,g,h,i,j,k,l){var x=0,w=A.t(y.i),v,u,t
var $async$Fb=A.o(function(m,n){if(m===1)return A.p(n,w)
for(;;)switch(x){case 0:u=A.B(y.N,y.z)
if(h!=null)u.k(0,"full_name",h)
if(i!=null)u.k(0,"phone",i)
if(g)u.k(0,"store_id",null)
else if(k!=null)u.k(0,"store_id",k)
if(j!=null)u.k(0,"role_id",j)
if(f!=null)u.k(0,"active",f)
if(l!=null)u.k(0,"warehouse_ids",l)
t=B
x=3
return A.h(C.S.hv("/admin/users/"+e,u,d),$async$Fb)
case 3:v=t.c2r(n)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$Fb,w)}}
var z=a.updateTypes(["og(@)","nH(@)"])
B.aPt.prototype={
$1(d){return A.j(d)},
$S:112}
B.aPr.prototype={
$1(d){return A.j(d)},
$S:112}
B.aPs.prototype={
$1(d){return B.cuy(y.P.a(d))},
$S:z+0}
B.asI.prototype={
$1(d){return B.c2r(y.P.a(d))},
$S:z+1};(function inheritance(){var x=a.inheritMany
x(A.O,[B.og,B.Sk,B.nH,B.asH])
x(A.bC,[B.aPt,B.aPr,B.aPs,B.asI])})()
var y=(function rtii(){var x=A.C
return{i:x("nH"),s:x("l<b>"),m:x("i<nH>"),j:x("i<@>"),P:x("aA<b,@>"),f:x("aA<@,@>"),y:x("Sk"),v:x("og"),N:x("b"),z:x("@"),g:x("i<@>?")}})();(function constants(){D.ft=new B.asH()})()};
(a=>{a["Mv5w5Mvq0gjVfYpDI9i8lkLN0s4="]=a.current})($__dart_deferred_initializers__);