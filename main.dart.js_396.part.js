((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
cqq(d){var x=J.X(d),w=A.M(x.h(d,"role_id")),v=A.M(x.h(d,"role")),u=J.ba(y.j.a(x.h(d,"vals")),new B.aO0(),y.N).aE(0),t=J.m(x.h(d,"locked"),!0),s=x.h(d,"blurb")
return new B.o_(w,v,u,t,A.M(s==null?"":s),J.m(x.h(d,"custom"),!0))},
aNY(d){var x,w,v,u,t=J.X(d),s=y.j,r=y.N,q=J.ba(s.a(t.h(d,"columns")),new B.aNZ(),r).aE(0)
s=J.ba(s.a(t.h(d,"rows")),new B.aO_(),y.v).aE(0)
x=A.A(r,r)
w=t.h(d,"legend")
if(w==null)w=C.jV
v=y.f
w=J.wI(v.a(w))
w=w.gW(w)
while(w.n()){u=w.gB(w)
x.l(0,A.j(u.a),A.j(u.b))}r=A.A(r,r)
x=t.h(d,"max_levels")
x=J.wI(v.a(x==null?C.jV:x))
x=x.gW(x)
while(x.n()){w=x.gB(x)
r.l(0,A.j(w.a),A.j(w.b))}J.m(t.h(d,"actor_super_admin"),!0)
return new B.RT(q,s,r)},
c_5(d){var x,w,v,u,t,s,r,q,p,o=J.X(d),n=A.M(o.h(d,"id")),m=o.h(d,"name")
m=A.M(m==null?"":m)
x=o.h(d,"email")
x=A.M(x==null?"":x)
w=o.h(d,"role")
w=A.M(w==null?"":w)
v=A.z(o.h(d,"store"))
u=J.m(o.h(d,"active"),!1)
t=A.z(o.h(d,"role_id"))
s=J.m(o.h(d,"retail_role"),!1)
r=A.z(o.h(d,"store_id"))
q=A.z(o.h(d,"phone"))
p=A.a([],y.s)
o=y.g.a(o.h(d,"warehouse_ids"))
o=J.a0(o==null?C.ah:o)
while(o.n())p.push(A.j(o.gB(o)))
return new B.no(n,m,x,w,v,!u,t,!s,r,q,p)},
o_:function o_(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aO0:function aO0(){},
RT:function RT(d,e,f){this.b=d
this.c=e
this.e=f},
aNZ:function aNZ(){},
aO_:function aO_(){},
no:function no(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
arG:function arG(){},
arH:function arH(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[46],B)
D=c[129]
B.o_.prototype={}
B.RT.prototype={}
B.no.prototype={}
B.arG.prototype={
yZ(d){return this.b4h(d)},
b4h(d){var x=0,w=A.t(y.y),v,u
var $async$yZ=A.o(function(e,f){if(e===1)return A.p(f,w)
for(;;)switch(x){case 0:u=B
x=3
return A.h(C.S.bJ(0,"/admin/role-matrix",d),$async$yZ)
case 3:v=u.aNY(f)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$yZ,w)},
F4(d,e,f){return this.alD(d,e,f)},
alD(d,e,f){var x=0,w=A.t(y.y),v,u
var $async$F4=A.o(function(g,h){if(g===1)return A.p(h,w)
for(;;)switch(x){case 0:u=B
x=3
return A.h(C.S.fZ(0,"/admin/role-matrix/"+e,A.aw(["levels",f],y.N,y.z),d),$async$F4)
case 3:v=u.aNY(h)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$F4,w)},
JX(d,e,f,g){return this.aUg(d,e,f,g)},
aUg(d,e,f,g){var x=0,w=A.t(y.y),v,u,t
var $async$JX=A.o(function(h,i){if(h===1)return A.p(i,w)
for(;;)switch(x){case 0:u=A.A(y.N,y.z)
u.l(0,"name",e)
if(g.length!==0)u.l(0,"description",g)
if(f!=null)u.l(0,"copy_from_role_id",f)
t=B
x=3
return A.h(C.S.bs("/admin/roles",u,d),$async$JX)
case 3:v=t.aNY(i)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$JX,w)},
Oa(d,e,f,g){return this.b5r(d,e,f,g)},
b5r(d,e,f,g){var x=0,w=A.t(y.y),v,u,t
var $async$Oa=A.o(function(h,i){if(h===1)return A.p(i,w)
for(;;)switch(x){case 0:u=A.A(y.N,y.z)
if(g!=null)u.l(0,"name",g)
if(f!=null)u.l(0,"description",f)
t=B
x=3
return A.h(C.S.hM("/admin/roles/"+e,u,d),$async$Oa)
case 3:v=t.aNY(i)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$Oa,w)},
Oi(d){return this.b5J(d)},
b5J(d){var x=0,w=A.t(y.m),v,u
var $async$Oi=A.o(function(e,f){if(e===1)return A.p(f,w)
for(;;)switch(x){case 0:u=J
x=3
return A.h(C.S.cP("/admin/users",d),$async$Oi)
case 3:v=u.ba(f,new B.arH(),y.i).aE(0)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$Oi,w)},
K5(d,e,f,g,h,i,j,k){return this.aUo(d,e,f,g,h,i,j,k)},
aUo(d,e,f,g,h,i,j,k){var x=0,w=A.t(y.i),v,u,t,s
var $async$K5=A.o(function(l,m){if(l===1)return A.p(m,w)
for(;;)switch(x){case 0:t=A.A(y.N,y.z)
t.l(0,"full_name",f)
if(e!=null&&e.length!==0)t.l(0,"email",e)
t.l(0,"password",g)
t.l(0,"role_id",i)
if(h.length!==0)t.l(0,"phone",h)
if(j!=null)t.l(0,"store_id",j)
u=k.length
if(u!==0)t.l(0,"warehouse_ids",k)
s=B
x=3
return A.h(C.S.bs("/admin/users",t,d),$async$K5)
case 3:v=s.c_5(m)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$K5,w)},
EE(d,e,f,g,h,i,j,k,l){return this.b5C(d,e,f,g,h,i,j,k,l)},
b5B(d,e,f,g,h,i,j,k){return this.EE(d,e,null,f,g,h,i,j,k)},
b5A(d,e,f){var x=null
return this.EE(d,e,f,!1,x,x,x,x,x)},
b5C(d,e,f,g,h,i,j,k,l){var x=0,w=A.t(y.i),v,u,t
var $async$EE=A.o(function(m,n){if(m===1)return A.p(n,w)
for(;;)switch(x){case 0:u=A.A(y.N,y.z)
if(h!=null)u.l(0,"full_name",h)
if(i!=null)u.l(0,"phone",i)
if(g)u.l(0,"store_id",null)
else if(k!=null)u.l(0,"store_id",k)
if(j!=null)u.l(0,"role_id",j)
if(f!=null)u.l(0,"active",f)
if(l!=null)u.l(0,"warehouse_ids",l)
t=B
x=3
return A.h(C.S.hM("/admin/users/"+e,u,d),$async$EE)
case 3:v=t.c_5(n)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$EE,w)}}
var z=a.updateTypes(["o_(@)","no(@)"])
B.aO0.prototype={
$1(d){return A.j(d)},
$S:109}
B.aNZ.prototype={
$1(d){return A.j(d)},
$S:109}
B.aO_.prototype={
$1(d){return B.cqq(y.P.a(d))},
$S:z+0}
B.arH.prototype={
$1(d){return B.c_5(y.P.a(d))},
$S:z+1};(function inheritance(){var x=a.inheritMany
x(A.P,[B.o_,B.RT,B.no,B.arG])
x(A.bN,[B.aO0,B.aNZ,B.aO_,B.arH])})()
var y=(function rtii(){var x=A.H
return{i:x("no"),s:x("l<c>"),m:x("i<no>"),j:x("i<@>"),P:x("aA<c,@>"),f:x("aA<@,@>"),y:x("RT"),v:x("o_"),N:x("c"),z:x("@"),g:x("i<@>?")}})();(function constants(){D.fi=new B.arG()})()};
(a=>{a["LTPwTRGyNhIqaQQW57sdD7Vp7Cg="]=a.current})($__dart_deferred_initializers__);