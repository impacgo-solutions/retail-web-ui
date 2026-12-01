((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={
c8E(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=J.V(d),i=j.h(d,"id")
i=i==null?"":A.j(i)
x=j.h(d,"entity_type")
x=x==null?"":A.j(x)
w=j.h(d,"entity_id")
if(w!=null)A.j(w)
w=j.h(d,"entity_ref")
w=w==null?"":A.j(w)
v=j.h(d,"entity_name")
v=v==null?"":A.j(v)
u=j.h(d,"action")
u=u==null?"":A.j(u)
t=j.h(d,"user_name")
t=t==null?"":A.j(t)
s=j.h(d,"user_email")
s=s==null?"":A.j(s)
r=j.h(d,"summary")
r=r==null?"":A.j(r)
q=A.a([],y.A)
p=y.d.a(j.h(d,"changes"))
p=J.W(p==null?B.ab:p)
o=y.y
while(p.m()){n=o.a(p.gv(p))
m=J.V(n)
l=m.h(n,"field")
l=l==null?"":A.j(l)
k=m.h(n,"from")
k=k==null?"":A.j(k)
n=m.h(n,"to")
q.push(new C.a2u(l,k,n==null?"":A.j(n)))}j=j.h(d,"created_at")
j=A.iY(j==null?"":A.j(j))
return new C.jF(i,x,w,v,u,t,s,r,q,j==null?null:j.iv())},
a2u:function a2u(d,e,f){this.a=d
this.b=e
this.c=f},
jF:function jF(d,e,f,g,h,i,j,k,l,m){var _=this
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
a2v:function a2v(d,e){this.a=d
this.c=e},
atG:function atG(){},
atH:function atH(){},
c6n(d){var x,w,v,u
if(d==null)return""
x=B.u.aF(A.eq(d),12)===0?12:B.u.aF(A.eq(d),12)
w=B.eI[A.b2(d)-1]
v=B.f.b1(B.u.j(A.jp(d)),2,"0")
u=A.eq(d)<12?"AM":"PM"
return""+A.cy(d)+" "+w+" "+A.b5(d)+", "+x+":"+v+" "+u},
c6m(d){var x
switch(d){case"created":x=E.bG
break
case"edited":x=E.e7
break
case"deleted":x=E.e6
break
case"received":x=E.tg
break
default:x=E.cU
break}return x},
cho(d){var x,w,v,u,t,s,r,q,p,o,n=null,m="Inter"
if(d.length===0)return A.e("No field-level details were recorded for this action.",n,n,n,n,n,A.k($.d?B.D:B.C,n,n,n,11,B.n),n,n)
x=y.u
w=A.a([],x)
for(v=d.length,u=0;u<d.length;d.length===v||(0,A.y)(d),++u){t=d[u]
s=$.d?B.w:B.t
s=A.e(t.a,n,n,n,n,n,new A.z(!0,s,n,m,n,n,11.8,B.F,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n)
r=t.b
if(r.length===0)r="(empty)"
q=$.d?B.w:B.t
r=A.e(r,n,n,n,n,n,new A.z(!0,q,n,m,n,n,14,B.n,n,n,n,n,1.45,n,n,n,n,n,n,n,n,n,n,n,n,n).aWd(B.aA,B.rd),n,n)
q=$.d?B.w:B.t
q=A.e("\u2192",n,n,n,n,n,new A.z(!0,q,n,m,n,n,14,B.n,n,n,n,n,1.45,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n)
p=t.c
if(p.length===0)p="(empty)"
o=$.d?B.w:B.t
w.push(new A.X(B.dT,new A.lw(B.ay,8,0,B.cm,A.a([s,r,q,A.e(p,n,n,n,n,n,new A.z(!0,o,n,m,n,n,14,B.n,n,n,n,n,1.45,n,n,n,n,n,n,n,n,n,n,n,n,n).k8(B.aO,B.F),n,n)],x),n),n))}return A.H(w,B.B,n,B.o,B.v)}},D,E
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[61],C)
D=c[156]
E=c[152]
C.a2u.prototype={}
C.jF.prototype={
ga_o(){var x=this.b,w=D.wG.h(0,x)
return w==null?x:w},
gJq(){var x=this.f,w=D.ql.h(0,x)
return w==null?x:w}}
C.a2v.prototype={}
C.atG.prototype={
My(d,e,f,g,h,i,j,k,l,m){return this.b1O(0,e,f,g,h,i,j,k,l,m)},
b1N(d,e,f,g,h,i,j,k,l){return this.My(0,e,f,g,h,i,j,k,l,"")},
b1O(d,e,f,g,h,i,j,k,l,m){var x=0,w=A.t(y.r),v,u,t,s,r,q
var $async$My=A.o(function(n,o){if(n===1)return A.p(o,w)
for(;;)switch(x){case 0:r=y.w
q=A.B(r,r)
if(h.length!==0)q.k(0,"entity_type",h)
if(e.length!==0)q.k(0,"action",e)
u=B.f.C(m)
if(u.length!==0)q.k(0,"user",u)
u=B.f.C(k)
if(u.length!==0)q.k(0,"q",u)
if(f.length!==0)q.k(0,"date_from",f)
if(g.length!==0)q.k(0,"date_to",g)
q.k(0,"page",""+j)
q.k(0,"limit",""+i)
u=q.$ti.i("d_<1,2>")
x=3
return A.h(B.S.bA(0,"/audit-log?"+A.m5(new A.d_(q,u),new C.atH(),u.i("D.E"),r).al(0,"&"),l),$async$My)
case 3:t=o
r=J.V(t)
u=A.aD(r.h(t,"total"))
q=u==null?null:B.q.aw(u)
if(q==null)q=0
u=A.aD(r.h(t,"page"))
if(u!=null)B.q.aw(u)
u=A.a([],y.t)
r=y.d.a(r.h(t,"items"))
r=J.W(r==null?B.ab:r)
s=y.y
while(r.m())u.push(C.c8E(s.a(r.gv(r))))
v=new C.a2v(q,u)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$My,w)},
Mg(d,e,f,g){return this.b0y(0,e,f,g)},
b0y(d,e,f,g){var x=0,w=A.t(y.g),v,u,t,s,r
var $async$Mg=A.o(function(h,i){if(h===1)return A.p(i,w)
for(;;)switch(x){case 0:x=3
return A.h(B.S.cM("/audit-log/"+f+"/"+e,g),$async$Mg)
case 3:s=i
r=A.a([],y.t)
for(u=J.W(s),t=y.y;u.m();)r.push(C.c8E(t.a(u.gv(u))))
v=r
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$Mg,w)}}
var z=a.updateTypes([])
C.atH.prototype={
$1(d){return d.a+"="+A.ej(1,d.b,B.aC,!0)},
$S:300};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.O,[C.a2u,C.jF,C.a2v,C.atG])
w(C.atH,A.bC)})()
var y={r:A.C("a2v"),p:A.C("bl<b,b>"),A:A.C("l<a2u>"),t:A.C("l<jF>"),u:A.C("l<f>"),g:A.C("i<jF>"),y:A.C("aA<b,@>"),w:A.C("b"),d:A.C("i<@>?")};(function constants(){D.tr=new C.atG()
D.b6d={item:0,stock_in:1,stock_out:2,stock_transfer:3}
D.wG=new A.bl(D.b6d,["Item","Stock In","Stock Out","Stock Transfer"],y.p)
D.b5Q={created:0,edited:1,deleted:2,received:3}
D.ql=new A.bl(D.b5Q,["Created","Edited","Deleted","Received"],y.p)})()};
(a=>{a["Amg/+gLm25v2NgnVpwOXVI2aGvo="]=a.current})($__dart_deferred_initializers__);