((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={De:function De(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},aNG:function aNG(d){this.a=d},
aqm(d){var x
A.aG(d)
x=d==null?null:d
return x==null?0:x},
Lw(d){var x
A.aG(d)
x=d==null?null:C.q.aL(d)
return x==null?0:x},
cqd(d){var x,w,v=J.X(d),u=A.M(v.h(d,"id")),t=A.z(v.h(d,"code"))
if(t==null)t=""
x=A.z(v.h(d,"name"))
if(x==null)x=""
w=B.aqm(v.h(d,"mrp"))
v=A.aG(v.h(d,"stock"))
return new B.jl(u,t,x,w,v==null?null:v)},
RJ(b9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3="delivery_slot",b4="price_list",b5="returned",b6=J.X(b9),b7=A.M(b6.h(b9,"id")),b8=A.z(b6.h(b9,"code"))
if(b8==null)b8=""
x=A.z(b6.h(b9,"name"))
if(x==null)x=""
w=A.z(b6.h(b9,"reseller_type"))
if(w==null)w=""
v=A.z(b6.h(b9,"status"))
if(v==null)v=""
u=A.z(b6.h(b9,"pause_note"))
if(u==null)u=""
t=A.z(b6.h(b9,"area"))
if(t==null)t=""
s=A.z(b6.h(b9,"city"))
if(s==null)s=""
r=A.z(b6.h(b9,"contact_person"))
if(r==null)r=""
q=A.z(b6.h(b9,"mobile"))
if(q==null)q=""
p=A.z(b6.h(b9,"route"))
if(p==null)p=""
o=A.z(b6.h(b9,"deliver_by"))
if(o==null)o=""
n=A.z(b6.h(b9,"delivery_days"))
if(n==null)n=""
m=A.z(b6.h(b9,"delivery_person"))
if(m==null)m=""
l=A.z(b6.h(b9,"delivery_person_mobile"))
if(l==null)l=""
k=A.z(b6.h(b9,b3))
if((k==null?"":k).length===0)k="Morning"
else{k=A.z(b6.h(b9,b3))
if(k==null)k=""}j=A.z(b6.h(b9,b4))
if((j==null?"":j).length!==0)A.z(b6.h(b9,b4))
j=A.z(b6.h(b9,"warehouse_id"))
A.z(b6.h(b9,"warehouse_name"))
A.z(b6.h(b9,"billing_frequency"))
i=B.aqm(b6.h(b9,"credit_limit"))
h=B.aqm(b6.h(b9,"outstanding"))
B.Lw(b6.h(b9,"crates_held"))
g=A.iK(b6.h(b9,"supplied_today"))
f=A.z(b6.h(b9,"not_supplied_reason"))
if(f==null)f=""
e=A.a([],y.A)
d=y.g.a(b6.h(b9,"lines"))
d=J.a0(d==null?C.ah:d)
a0=y.P
while(d.n()){a1=a0.a(d.gB(d))
a2=J.X(a1)
a3=A.M(a2.h(a1,"item_id"))
a4=A.z(a2.h(a1,"name"))
if(a4==null)a4=""
a5=A.aG(a2.h(a1,"mrp"))
if(a5==null)a5=b2
if(a5==null)a5=0
a6=A.aG(a2.h(a1,"ordered"))
a6=a6==null?b2:C.q.aL(a6)
if(a6==null)a6=0
a7=A.aG(a2.h(a1,"sent"))
a7=a7==null?b2:C.q.aL(a7)
if(a7==null)a7=0
a8=A.aG(a2.h(a1,b5))
a8=a8==null?b2:C.q.aL(a8)
if(a8==null)a8=0
a9=A.aG(a2.h(a1,"rate"))
if(a9==null)a9=b2
if(a9==null)a9=0
b0=A.aG(a2.h(a1,"amount"))
if(b0==null)b0=b2
if(b0==null)b0=0
b1=A.z(a2.h(a1,"rule_kind"))
if(b1==null)b1=""
A.z(a2.h(a1,"price_note"))
A.aG(a2.h(a1,"bundle_discount"))
e.push(new B.Ib(a3,a4,a5,a6,a7,a8,a9,b0,b1))}d=B.Lw(b6.h(b9,"packets"))
a0=B.Lw(b6.h(b9,b5))
a1=B.Lw(b6.h(b9,"ordered"))
a2=B.aqm(b6.h(b9,"amount"))
b6=b6.an(b9,"start_date")?B.cqb(b9):b2
return new B.ee(b7,b8,x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g===!0,f,e,d,a0,a1,a2,b6)},
cqb(b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=null,a8=J.X(b0),a9=A.z(a8.h(b0,"start_date"))
if(a9==null)a9=""
x=A.z(a8.h(b0,"alt_mobile"))
if(x==null)x=""
w=A.z(a8.h(b0,"email"))
if(w==null)w=""
v=A.z(a8.h(b0,"address"))
if(v==null)v=""
u=A.z(a8.h(b0,"state"))
if(u==null)u=""
t=A.z(a8.h(b0,"pincode"))
if(t==null)t=""
s=A.z(a8.h(b0,"landmark"))
if(s==null)s=""
A.z(a8.h(b0,"map_link"))
r=A.aG(a8.h(b0,"stop_order"))
if(r!=null)C.q.aL(r)
r=A.z(a8.h(b0,"payment_terms"))
if(r==null)r=""
q=A.z(a8.h(b0,"payment_due_date"))
if(q==null)q=""
p=B.aqm(a8.h(b0,"opening_balance"))
o=A.z(a8.h(b0,"billing_frequency"))
if(o==null)o=""
n=A.iK(a8.h(b0,"gst_registered"))
m=A.z(a8.h(b0,"gstin"))
if(m==null)m=""
l=A.z(a8.h(b0,"legal_name"))
if(l==null)l=""
k=A.z(a8.h(b0,"fssai_no"))
if(k==null)k=""
j=A.z(a8.h(b0,"pan"))
if(j==null)j=""
i=A.iK(a8.h(b0,"uses_crates"))
h=B.Lw(a8.h(b0,"crates_issued"))
g=A.aG(a8.h(b0,"crate_deposit"))
if(g==null)g=a7
B.Lw(a8.h(b0,"crate_balance"))
A.z(a8.h(b0,"gst_type"))
A.z(a8.h(b0,"shipping_address"))
A.z(a8.h(b0,"billing_cycle"))
f=A.aG(a8.h(b0,"invoice_day"))
if(f!=null)C.q.aL(f)
f=A.aG(a8.h(b0,"credit_days"))
if(f!=null)C.q.aL(f)
B.Lw(a8.h(b0,"opening_crates"))
A.z(a8.h(b0,"customer_id"))
A.z(a8.h(b0,"customer_code"))
f=A.z(a8.h(b0,"customer_name"))
if(f==null)f=""
e=A.a([],y.X)
a8=y.g.a(a8.h(b0,"rates"))
a8=J.a0(a8==null?C.ah:a8)
d=y.P
while(a8.n()){a0=d.a(a8.gB(a8))
a1=J.X(a0)
a2=A.M(a1.h(a0,"item_id"))
a3=A.z(a1.h(a0,"name"))
if(a3==null)a3=""
a4=A.aG(a1.h(a0,"mrp"))
if(a4==null)a4=a7
if(a4==null)a4=0
a5=A.aG(a1.h(a0,"qty_per_day"))
a5=a5==null?a7:C.q.aL(a5)
if(a5==null)a5=0
a6=A.aG(a1.h(a0,"rate"))
if(a6==null)a6=a7
if(a6==null)a6=0
a0=A.z(a1.h(a0,"effective_from"))
e.push(new B.Ic(a2,a3,a4,a5,a6,a0==null?"":a0))}return new B.aNt(f,a9,x,w,v,u,t,s,r,q,p,o,n===!0,m,l,k,j,i===!0,h,g,e)},
cqc(d){var x,w,v,u,t,s,r,q,p=null,o=A.a([],y.R),n=J.X(d),m=y.g,l=m.a(n.h(d,"days"))
l=J.a0(l==null?C.ah:l)
x=y.f
while(l.n()){w=x.a(l.gB(l))
v=J.X(w)
u=A.z(v.h(w,"date"))
if(u==null)u=""
t=A.aG(v.h(w,"packets"))
t=t==null?p:C.q.aL(t)
if(t==null)t=0
s=A.aG(v.h(w,"returned"))
s=s==null?p:C.q.aL(s)
if(s==null)s=0
r=A.aG(v.h(w,"amount"))
if(r==null)r=p
if(r==null)r=0
w=A.aG(v.h(w,"paid"))
if(w==null)w=p
o.push(new B.a9f(u,t,s,r,w==null?0:w))}l=A.a([],y.a)
w=m.a(n.h(d,"log"))
w=J.a0(w==null?C.ah:w)
while(w.n()){v=x.a(w.gB(w))
u=J.X(v)
t=A.z(u.h(v,"at"))
if(t==null)t=""
s=A.z(u.h(v,"by"))
if(s==null)s=""
r=A.z(u.h(v,"what"))
if(r==null)r=""
v=A.z(u.h(v,"reason"))
l.push(new B.a9g(t,s,r,v==null?"":v))}w=A.a([],y.H)
n=m.a(n.h(d,"payments"))
n=J.a0(n==null?C.ah:n)
while(n.n()){m=x.a(n.gB(n))
v=J.X(m)
u=A.z(v.h(m,"paid_on"))
if(u==null)u=""
t=A.aG(v.h(m,"amount"))
if(t==null)t=p
if(t==null)t=0
s=A.z(v.h(m,"mode"))
if(s==null)s=""
r=A.z(v.h(m,"reference"))
if(r==null)r=""
q=A.z(v.h(m,"proof_url"))
if(q==null)q=""
m=A.z(v.h(m,"proof_name"))
w.push(new B.a9h(u,t,s,r,q,m==null?"":m))}return new B.a9e(o,l,w)},
jl:function jl(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
Ib:function Ib(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
Ic:function Ic(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ee:function ee(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5){var _=this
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
_.Q=o
_.as=p
_.at=q
_.ax=r
_.ay=s
_.CW=t
_.db=u
_.dx=v
_.fr=w
_.fx=x
_.fy=a0
_.go=a1
_.id=a2
_.k1=a3
_.k2=a4
_.k3=a5},
aNt:function aNt(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x){var _=this
_.y=d
_.z=e
_.Q=f
_.as=g
_.at=h
_.ax=i
_.ay=j
_.ch=k
_.cy=l
_.db=m
_.dx=n
_.dy=o
_.fr=p
_.fx=q
_.fy=r
_.go=s
_.id=t
_.k1=u
_.k2=v
_.k3=w
_.k4=x},
a9f:function a9f(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a9g:function a9g(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a9h:function a9h(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
a7t:function a7t(d,e){this.a=d
this.b=e},
a9e:function a9e(d,e,f){this.a=d
this.b=e
this.c=f},
aNw:function aNw(){}},D
J=c[1]
A=c[0]
C=c[2]
E=c[70]
B=a.updateHolder(c[54],B)
D=c[174]
B.De.prototype={
H(d){return A.hZ(new B.aNG(this))}}
B.jl.prototype={}
B.Ib.prototype={}
B.Ic.prototype={}
B.ee.prototype={
gMA(){var x=this.db
return x>0&&this.dx>x}}
B.aNt.prototype={}
B.a9f.prototype={}
B.a9g.prototype={}
B.a9h.prototype={}
B.a7t.prototype={}
B.a9e.prototype={}
B.aNw.prototype={
LM(d,e){return this.aZB(0,e)},
aZB(d,e){var x=0,w=A.t(y.L),v,u,t,s,r
var $async$LM=A.o(function(f,g){if(f===1)return A.p(g,w)
for(;;)switch(x){case 0:x=3
return A.h(C.S.cQ("/resellers",e),$async$LM)
case 3:s=g
r=A.a([],y.Q)
for(u=J.a0(s),t=y.P;u.n();)r.push(B.RJ(t.a(u.gB(u))))
v=r
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$LM,w)},
bK(d,e,f){return this.akK(0,e,f)},
akK(d,e,f){var x=0,w=A.t(y.B),v,u
var $async$bK=A.o(function(g,h){if(g===1)return A.p(h,w)
for(;;)switch(x){case 0:u=B
x=3
return A.h(C.S.bK(0,"/resellers/"+e,f),$async$bK)
case 3:v=u.RJ(h)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$bK,w)},
v7(d,e,f,g){return this.aZo(d,e,f,g)},
agD(d){return this.v7(null,"",d,null)},
aZn(d,e,f){return this.v7(d,e,f,null)},
aZm(d,e){return this.v7(d,"",e,null)},
aZo(d,e,f,g){var x=0,w=A.t(y.b),v,u,t,s,r,q,p
var $async$v7=A.o(function(h,i){if(h===1)return A.p(i,w)
for(;;)switch(x){case 0:p=A.a(["limit=20"],y.s)
if(g!=null)p.push("warehouse_id="+g)
if(e.length!==0)p.push("search="+A.eT(1,e,C.aL,!0))
if(d!=null)p.push("after="+A.eT(1,d,C.aL,!0))
x=3
return A.h(C.S.vN("/resellers/items?"+C.e.av(p,"&"),f),$async$v7)
case 3:u=i
t=u.a
s=J.ae(u.b,"x-next-cursor")
p=A.a([],y.W)
for(r=J.a0(t),q=y.P;r.n();)p.push(B.cqd(q.a(r.gB(r))))
v=new A.aF(p,s==null||s.length===0?null:s)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$v7,w)},
ot(d){return this.b5W(d)},
b5W(d){var x=0,w=A.t(y.x),v,u,t,s,r,q,p,o,n
var $async$ot=A.o(function(e,f){if(e===1)return A.p(f,w)
for(;;)switch(x){case 0:x=3
return A.h(C.S.cQ("/warehouses",d),$async$ot)
case 3:o=f
n=A.a([],y.t)
for(u=J.ff(o,y.P),t=A.w(u),u=new A.bh(u,u.gA(u),t.i("bh<Z.E>")),t=t.i("Z.E");u.n();){s=u.d
if(s==null)s=t.a(s)
r=J.X(s)
q=A.M(r.h(s,"id"))
p=A.z(r.h(s,"name"))
if(p==null)p=""
s=A.z(r.h(s,"warehouse_type"))
n.push(new A.akg(q,p,s==null?"":s))}v=n
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$ot,w)},
JD(d,e,f){return this.aTN(0,e,f)},
aTN(d,e,f){var x=0,w=A.t(y.B),v,u
var $async$JD=A.o(function(g,h){if(g===1)return A.p(h,w)
for(;;)switch(x){case 0:u=B
x=3
return A.h(C.S.bt("/resellers",e,f),$async$JD)
case 3:v=u.RJ(h)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$JD,w)},
zC(d,e,f,g){return this.ams(d,e,f,g)},
amq(d,e,f){return this.zC(d,null,e,f)},
ams(d,e,f,g){var x=0,w=A.t(y.B),v,u
var $async$zC=A.o(function(h,i){if(h===1)return A.p(i,w)
for(;;)switch(x){case 0:u=B
x=3
return A.h(C.S.hJ("/resellers/"+d+"/status",A.av(["status",f,"note",e],y.N,y.z),g),$async$zC)
case 3:v=u.RJ(i)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$zC,w)},
KG(d,e,f,g,h,i,j){return this.aVH(d,e,f,g,h,i,j)},
aVH(d,e,f,g,h,i,j){var x=0,w=A.t(y.B),v,u
var $async$KG=A.o(function(k,l){if(k===1)return A.p(l,w)
for(;;)switch(x){case 0:u=B
x=3
return A.h(C.S.fW(0,"/resellers/"+d+"/dispatch/"+e+"/"+f,A.av(["sent",i,"returned",h,"reason",g],y.N,y.z),j),$async$KG)
case 3:v=u.RJ(l)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$KG,w)},
Od(d,e,f,g){return this.b5C(d,e,f,g)},
b5C(d,e,f,g){var x=0,w=A.t(y.C),v,u,t,s
var $async$Od=A.o(function(h,i){if(h===1)return A.p(i,w)
for(;;)switch(x){case 0:x=3
return A.h(C.S.vp("/resellers/"+d+"/payments/proof",e,"file",f,g),$async$Od)
case 3:u=i
t=J.X(u)
s=A.z(t.h(u,"proof_url"))
if(s==null)s=""
t=A.z(t.h(u,"proof_name"))
v=new B.a7t(s,t==null?"":t)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$Od,w)},
N6(d,e,f,g,h,i,j){return this.b3v(d,e,f,g,h,i,j)},
b3v(d,e,f,g,h,i,j){var x=0,w=A.t(y.B),v,u,t,s
var $async$N6=A.o(function(k,l){if(k===1)return A.p(l,w)
for(;;)switch(x){case 0:t=A.A(y.N,y.z)
t.l(0,"amount",e)
t.l(0,"mode",f)
t.l(0,"reference",i)
u=h!=null
if(u)t.l(0,"proof_url",h.a)
if(u)t.l(0,"proof_name",h.b)
t.l(0,"paid_on",g)
s=B
x=3
return A.h(C.S.bt("/resellers/"+d+"/payments",t,j),$async$N6)
case 3:v=s.RJ(l)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$N6,w)},
Lv(d,e,f){return this.aYl(0,e,f)},
aYl(d,e,f){var x=0,w=A.t(y.n),v,u
var $async$Lv=A.o(function(g,h){if(g===1)return A.p(h,w)
for(;;)switch(x){case 0:u=B
x=3
return A.h(C.S.bK(0,"/resellers/"+e+"/history?days=14",f),$async$Lv)
case 3:v=u.cqc(h)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$Lv,w)}}
var z=a.updateTypes([])
B.aNG.prototype={
$2(d,e){var x,w,v=e.b,u=this.a,t=u.e,s=C.r.aK(C.q.h5((v+t)/(u.d+t)),1,u.f),r=(v-t*(s-1))/s
v=A.a([],y.p)
for(u=u.c,x=u.length,w=0;w<u.length;u.length===x||(0,A.y)(u),++w)v.push(new A.bZ(r,null,u[w],null))
return A.cf(C.aF,v,C.b2,t,t)},
$S:153};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.De,A.aq)
x(B.aNG,A.cU)
w(A.P,[B.jl,B.Ib,B.Ic,B.ee,B.aNt,B.a9f,B.a9g,B.a9h,B.a7t,B.a9e,B.aNw])})()
A.bJ(b.typeUniverse,JSON.parse('{"De":{"aq":[],"f":[]}}'))
var y=(function rtii(){var x=A.H
return{t:x("l<+id,name,type(c,c,c)>"),Q:x("l<ee>"),R:x("l<a9f>"),W:x("l<jl>"),A:x("l<Ib>"),a:x("l<a9g>"),H:x("l<a9h>"),X:x("l<Ic>"),s:x("l<c>"),p:x("l<f>"),x:x("i<+id,name,type(c,c,c)>"),L:x("i<ee>"),P:x("aA<c,@>"),f:x("aA<@,@>"),C:x("a7t"),b:x("+(i<jl>,c?)"),B:x("ee"),n:x("a9e"),N:x("c"),z:x("@"),g:x("i<@>?")}})();(function constants(){D.dm=new B.aNw()
D.AR=new A.ad(20,0,20,0)
D.Ti=new E.cG("Qty",2,!0)
D.kj=new E.cG("Amount",2,!0)
D.xq=new E.cG("Status",2,!1)
D.Tg=new E.cG("Period",3,!1)})()};
(a=>{a["7YWSUCsx1hMr22VuDTYTF8BQvtg="]=a.current})($__dart_deferred_initializers__);