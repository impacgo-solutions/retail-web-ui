((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
re(d){var x
A.aD(d)
x=d==null?null:d
return x==null?0:x},
pR(d){var x
A.aD(d)
x=d==null?null:C.q.aw(d)
return x==null?0:x},
ccv(d){var x,w,v,u,t=J.V(d),s=A.N(t.h(d,"id")),r=A.w(t.h(d,"code"))
if(r==null)r=""
x=A.w(t.h(d,"name"))
if(x==null)x=""
w=B.re(t.h(d,"mrp"))
v=A.aD(t.h(d,"stock"))
if(v==null)v=null
u=A.w(t.h(d,"hsn"))
if(u==null)u=""
t=A.aD(t.h(d,"gst_rate"))
return new B.im(s,r,x,w,u,t==null?null:t,v)},
ccw(d){var x,w,v,u,t,s,r,q=J.V(d),p=A.N(q.h(d,"item_id")),o=A.w(q.h(d,"name"))
if(o==null)o=""
x=B.re(q.h(d,"mrp"))
w=B.pR(q.h(d,"ordered"))
v=B.pR(q.h(d,"sent"))
u=B.pR(q.h(d,"returned"))
t=B.re(q.h(d,"rate"))
s=B.re(q.h(d,"amount"))
r=A.w(q.h(d,"rule_kind"))
if(r==null)r=""
A.w(q.h(d,"price_note"))
B.re(q.h(d,"bundle_discount"))
return new B.ID(p,o,x,w,v,u,t,s,r)},
Sb(a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3="delivery_slot",a4="price_list",a5=J.V(a8),a6=A.N(a5.h(a8,"id")),a7=A.w(a5.h(a8,"code"))
if(a7==null)a7=""
x=A.w(a5.h(a8,"name"))
if(x==null)x=""
w=A.w(a5.h(a8,"reseller_type"))
if(w==null)w=""
v=A.w(a5.h(a8,"status"))
if(v==null)v=""
u=A.w(a5.h(a8,"pause_note"))
if(u==null)u=""
t=A.w(a5.h(a8,"area"))
if(t==null)t=""
s=A.w(a5.h(a8,"city"))
if(s==null)s=""
r=A.w(a5.h(a8,"contact_person"))
if(r==null)r=""
q=A.w(a5.h(a8,"mobile"))
if(q==null)q=""
p=A.w(a5.h(a8,"route"))
if(p==null)p=""
o=A.w(a5.h(a8,"deliver_by"))
if(o==null)o=""
n=A.w(a5.h(a8,"delivery_days"))
if(n==null)n=""
m=A.w(a5.h(a8,"delivery_person"))
if(m==null)m=""
l=A.w(a5.h(a8,"delivery_person_mobile"))
if(l==null)l=""
k=A.w(a5.h(a8,a3))
if((k==null?"":k).length===0)k="Morning"
else{k=A.w(a5.h(a8,a3))
if(k==null)k=""}j=A.w(a5.h(a8,a4))
if((j==null?"":j).length!==0)A.w(a5.h(a8,a4))
j=A.w(a5.h(a8,"warehouse_id"))
A.w(a5.h(a8,"warehouse_name"))
A.w(a5.h(a8,"billing_frequency"))
i=B.re(a5.h(a8,"credit_limit"))
h=B.re(a5.h(a8,"outstanding"))
B.pR(a5.h(a8,"crates_held"))
g=A.fb(a5.h(a8,"supplied_today"))
f=A.w(a5.h(a8,"not_supplied_reason"))
if(f==null)f=""
e=A.a([],y.A)
d=y.g.a(a5.h(a8,"lines"))
d=J.W(d==null?C.ab:d)
a0=y.P
while(d.m())e.push(B.ccw(a0.a(d.gv(d))))
d=B.pR(a5.h(a8,"packets"))
a0=B.pR(a5.h(a8,"returned"))
a1=B.pR(a5.h(a8,"ordered"))
a2=B.re(a5.h(a8,"amount"))
a5=a5.an(a8,"start_date")?B.cur(a8):null
return new B.e8(a6,a7,x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g===!0,f,e,d,a0,a1,a2,a5)},
cur(b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=null,a8=J.V(b0),a9=A.w(a8.h(b0,"start_date"))
if(a9==null)a9=""
x=A.w(a8.h(b0,"alt_mobile"))
if(x==null)x=""
w=A.w(a8.h(b0,"email"))
if(w==null)w=""
v=A.w(a8.h(b0,"address"))
if(v==null)v=""
u=A.w(a8.h(b0,"state"))
if(u==null)u=""
t=A.w(a8.h(b0,"pincode"))
if(t==null)t=""
s=A.w(a8.h(b0,"landmark"))
if(s==null)s=""
A.w(a8.h(b0,"map_link"))
r=A.aD(a8.h(b0,"stop_order"))
if(r!=null)C.q.aw(r)
r=A.w(a8.h(b0,"payment_terms"))
if(r==null)r=""
q=A.w(a8.h(b0,"payment_due_date"))
if(q==null)q=""
p=B.re(a8.h(b0,"opening_balance"))
o=A.w(a8.h(b0,"billing_frequency"))
if(o==null)o=""
n=A.fb(a8.h(b0,"gst_registered"))
m=A.w(a8.h(b0,"gstin"))
if(m==null)m=""
l=A.w(a8.h(b0,"legal_name"))
if(l==null)l=""
k=A.w(a8.h(b0,"fssai_no"))
if(k==null)k=""
j=A.w(a8.h(b0,"pan"))
if(j==null)j=""
i=A.fb(a8.h(b0,"uses_crates"))
h=B.pR(a8.h(b0,"crates_issued"))
g=A.aD(a8.h(b0,"crate_deposit"))
if(g==null)g=a7
B.pR(a8.h(b0,"crate_balance"))
A.w(a8.h(b0,"gst_type"))
A.w(a8.h(b0,"shipping_address"))
A.w(a8.h(b0,"billing_cycle"))
f=A.aD(a8.h(b0,"invoice_day"))
if(f!=null)C.q.aw(f)
f=A.aD(a8.h(b0,"credit_days"))
if(f!=null)C.q.aw(f)
B.pR(a8.h(b0,"opening_crates"))
A.w(a8.h(b0,"customer_id"))
A.w(a8.h(b0,"customer_code"))
f=A.w(a8.h(b0,"customer_name"))
if(f==null)f=""
e=A.a([],y.X)
a8=y.g.a(a8.h(b0,"rates"))
a8=J.W(a8==null?C.ab:a8)
d=y.P
while(a8.m()){a0=d.a(a8.gv(a8))
a1=J.V(a0)
a2=A.N(a1.h(a0,"item_id"))
a3=A.w(a1.h(a0,"name"))
if(a3==null)a3=""
a4=A.aD(a1.h(a0,"mrp"))
if(a4==null)a4=a7
if(a4==null)a4=0
a5=A.aD(a1.h(a0,"qty_per_day"))
a5=a5==null?a7:C.q.aw(a5)
if(a5==null)a5=0
a6=A.aD(a1.h(a0,"rate"))
if(a6==null)a6=a7
if(a6==null)a6=0
a0=A.w(a1.h(a0,"effective_from"))
e.push(new B.IE(a2,a3,a4,a5,a6,a0==null?"":a0))}return new B.aOX(f,a9,x,w,v,u,t,s,r,q,p,o,n===!0,m,l,k,j,i===!0,h,g,e)},
cpQ(d){var x,w,v,u,t,s,r,q,p,o,n="call_status",m=J.V(d),l=A.N(m.h(d,"reseller_id")),k=A.w(m.h(d,"name"))
if(k==null)k=""
A.w(m.h(d,"area"))
A.w(m.h(d,"route"))
A.w(m.h(d,"deliver_by"))
x=A.w(m.h(d,"status"))
if(x==null)x=""
w=A.fb(m.h(d,"supplied"))
A.w(m.h(d,"not_supplied_reason"))
v=A.a([],y.A)
u=y.g.a(m.h(d,"lines"))
u=J.W(u==null?C.ab:u)
t=y.P
while(u.m())v.push(B.ccw(t.a(u.gv(u))))
B.pR(m.h(d,"packets"))
B.pR(m.h(d,"returned"))
B.pR(m.h(d,"ordered"))
u=B.re(m.h(d,"amount"))
t=A.w(m.h(d,"mobile"))
if(t==null)t=""
s=A.w(m.h(d,"slot"))
if((s==null?"":s).length!==0)A.w(m.h(d,"slot"))
s=A.w(m.h(d,n))
if((s==null?"":s).length!==0)A.w(m.h(d,n))
A.w(m.h(d,"called_by"))
A.w(m.h(d,"called_at"))
B.re(m.h(d,"outstanding"))
B.re(m.h(d,"credit_limit"))
A.fb(m.h(d,"over_limit_after_today"))
A.w(m.h(d,"challan_no"))
s=A.w(m.h(d,"so_no"))
if(s==null)s=""
r=A.w(m.h(d,"challan_id"))
q=A.fb(m.h(d,"challan_delivered"))
p=A.w(m.h(d,"billing_address"))
if(p==null)p=""
o=A.w(m.h(d,"shipping_address"))
if(o==null)o=""
m=A.w(m.h(d,"gstin"))
if(m==null)m=""
return new B.BL(l,k,t,p,o,m,s,r,q===!0,x,w===!0,v,u)},
cpR(d){var x,w,v,u,t=J.V(d),s=A.w(t.h(d,"date"))
if(s==null)s=""
A.w(t.h(d,"today"))
A.fb(t.h(d,"locked"))
A.fb(t.h(d,"editable"))
x=A.a([],y.W)
w=y.g
v=w.a(t.h(d,"items"))
v=J.W(v==null?C.ab:v)
u=y.P
while(v.m())x.push(B.ccv(u.a(v.gv(v))))
v=A.a([],y.i)
t=w.a(t.h(d,"rows"))
t=J.W(t==null?C.ab:t)
while(t.m())v.push(B.cpQ(u.a(t.gv(t))))
return new B.a4z(s,x,v)},
cus(d){var x,w,v,u,t,s,r,q,p=null,o=A.a([],y.R),n=J.V(d),m=y.g,l=m.a(n.h(d,"days"))
l=J.W(l==null?C.ab:l)
x=y.f
while(l.m()){w=x.a(l.gv(l))
v=J.V(w)
u=A.w(v.h(w,"date"))
if(u==null)u=""
t=A.aD(v.h(w,"packets"))
t=t==null?p:C.q.aw(t)
if(t==null)t=0
s=A.aD(v.h(w,"returned"))
s=s==null?p:C.q.aw(s)
if(s==null)s=0
r=A.aD(v.h(w,"amount"))
if(r==null)r=p
if(r==null)r=0
w=A.aD(v.h(w,"paid"))
if(w==null)w=p
o.push(new B.aab(u,t,s,r,w==null?0:w))}l=A.a([],y.a)
w=m.a(n.h(d,"log"))
w=J.W(w==null?C.ab:w)
while(w.m()){v=x.a(w.gv(w))
u=J.V(v)
t=A.w(u.h(v,"at"))
if(t==null)t=""
s=A.w(u.h(v,"by"))
if(s==null)s=""
r=A.w(u.h(v,"what"))
if(r==null)r=""
v=A.w(u.h(v,"reason"))
l.push(new B.aac(t,s,r,v==null?"":v))}w=A.a([],y.H)
n=m.a(n.h(d,"payments"))
n=J.W(n==null?C.ab:n)
while(n.m()){m=x.a(n.gv(n))
v=J.V(m)
u=A.w(v.h(m,"paid_on"))
if(u==null)u=""
t=A.aD(v.h(m,"amount"))
if(t==null)t=p
if(t==null)t=0
s=A.w(v.h(m,"mode"))
if(s==null)s=""
r=A.w(v.h(m,"reference"))
if(r==null)r=""
q=A.w(v.h(m,"proof_url"))
if(q==null)q=""
m=A.w(v.h(m,"proof_name"))
w.push(new B.aad(u,t,s,r,q,m==null?"":m))}return new B.aaa(o,l,w)},
im:function im(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
ID:function ID(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
IE:function IE(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
e8:function e8(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5){var _=this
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
aOX:function aOX(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x){var _=this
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
BL:function BL(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
_.a=d
_.b=e
_.f=f
_.ax=g
_.ay=h
_.ch=i
_.CW=j
_.cx=k
_.cy=l
_.db=m
_.dx=n
_.fr=o
_.id=p},
a4z:function a4z(d,e,f){this.a=d
this.e=e
this.f=f},
aab:function aab(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aac:function aac(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aad:function aad(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
a8p:function a8p(d,e){this.a=d
this.b=e},
aaa:function aaa(d,e,f){this.a=d
this.b=e
this.c=f},
aP0:function aP0(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[92],B)
D=c[194]
B.im.prototype={}
B.ID.prototype={}
B.IE.prototype={}
B.e8.prototype={
gZm(){var x=this.db
return x>0&&this.dx>x}}
B.aOX.prototype={}
B.BL.prototype={}
B.a4z.prototype={}
B.aab.prototype={}
B.aac.prototype={}
B.aad.prototype={}
B.a8p.prototype={}
B.aaa.prototype={}
B.aP0.prototype={
vz(d,e){return this.b1R(0,e)},
b1R(d,e){var x=0,w=A.t(y.L),v,u,t,s,r
var $async$vz=A.o(function(f,g){if(f===1)return A.p(g,w)
for(;;)switch(x){case 0:x=3
return A.h(C.S.cM("/resellers",e),$async$vz)
case 3:s=g
r=A.a([],y.Q)
for(u=J.W(s),t=y.P;u.m();)r.push(B.Sb(t.a(u.gv(u))))
v=r
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$vz,w)},
bA(d,e,f){return this.an0(0,e,f)},
an0(d,e,f){var x=0,w=A.t(y.B),v,u
var $async$bA=A.o(function(g,h){if(g===1)return A.p(h,w)
for(;;)switch(x){case 0:u=B
x=3
return A.h(C.S.bA(0,"/resellers/"+e,f),$async$bA)
case 3:v=u.Sb(h)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$bA,w)},
yP(d,e,f){return this.b1C(d,e,f)},
aiJ(d){return this.yP(null,"",d)},
b1B(d,e){return this.yP(d,"",e)},
b1C(d,e,f){var x=0,w=A.t(y.b),v,u,t,s,r,q,p
var $async$yP=A.o(function(g,h){if(g===1)return A.p(h,w)
for(;;)switch(x){case 0:p=A.a(["limit=20"],y.s)
if(e.length!==0)p.push("search="+A.ej(1,e,C.aC,!0))
if(d!=null)p.push("after="+A.ej(1,d,C.aC,!0))
x=3
return A.h(C.S.wg("/resellers/items?"+C.e.al(p,"&"),f),$async$yP)
case 3:u=h
t=u.a
s=J.ah(u.b,"x-next-cursor")
p=A.a([],y.W)
for(r=J.W(t),q=y.P;r.m();)p.push(B.ccv(q.a(r.gv(r))))
v=new A.aF(p,s==null||s.length===0?null:s)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$yP,w)},
Fg(d){return this.b9p(d)},
b9p(d){var x=0,w=A.t(y.x),v,u,t,s,r,q,p,o,n
var $async$Fg=A.o(function(e,f){if(e===1)return A.p(f,w)
for(;;)switch(x){case 0:x=3
return A.h(C.S.cM("/warehouses",d),$async$Fg)
case 3:o=f
n=A.a([],y.t)
for(u=J.fQ(o,y.P),t=A.A(u),u=new A.bm(u,u.gB(u),t.i("bm<a1.E>")),t=t.i("a1.E");u.m();){s=u.d
if(s==null)s=t.a(s)
r=J.V(s)
q=A.N(r.h(s,"id"))
p=A.w(r.h(s,"name"))
if(p==null)p=""
s=A.w(r.h(s,"warehouse_type"))
n.push(new A.alh(q,p,s==null?"":s))}v=n
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$Fg,w)},
Kq(d,e,f){return this.aWX(0,e,f)},
aWX(d,e,f){var x=0,w=A.t(y.B),v,u
var $async$Kq=A.o(function(g,h){if(g===1)return A.p(h,w)
for(;;)switch(x){case 0:u=B
x=3
return A.h(C.S.bu("/resellers",e,f),$async$Kq)
case 3:v=u.Sb(h)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$Kq,w)},
A1(d,e,f,g){return this.aoL(d,e,f,g)},
aoJ(d,e,f){return this.A1(d,null,e,f)},
aoL(d,e,f,g){var x=0,w=A.t(y.B),v,u
var $async$A1=A.o(function(h,i){if(h===1)return A.p(i,w)
for(;;)switch(x){case 0:u=B
x=3
return A.h(C.S.hv("/resellers/"+d+"/status",A.av(["status",f,"note",e],y.N,y.z),g),$async$A1)
case 3:v=u.Sb(i)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$A1,w)},
Dg(d,e,f,g,h,i,j){return this.aYX(d,e,f,g,h,i,j)},
aYX(d,e,f,g,h,i,j){var x=0,w=A.t(y.B),v,u
var $async$Dg=A.o(function(k,l){if(k===1)return A.p(l,w)
for(;;)switch(x){case 0:u=B
x=3
return A.h(C.S.h0(0,"/resellers/"+d+"/dispatch/"+e+"/"+f,A.av(["sent",i,"returned",h,"reason",g],y.N,y.z),j),$async$Dg)
case 3:v=u.Sb(l)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$Dg,w)},
OZ(d,e,f,g){return this.b96(d,e,f,g)},
b96(d,e,f,g){var x=0,w=A.t(y.C),v,u,t,s
var $async$OZ=A.o(function(h,i){if(h===1)return A.p(i,w)
for(;;)switch(x){case 0:x=3
return A.h(C.S.vR("/resellers/"+d+"/payments/proof",e,"file",f,g),$async$OZ)
case 3:u=i
t=J.V(u)
s=A.w(t.h(u,"proof_url"))
if(s==null)s=""
t=A.w(t.h(u,"proof_name"))
v=new B.a8p(s,t==null?"":t)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$OZ,w)},
NW(d,e,f,g,h,i,j){return this.b6T(d,e,f,g,h,i,j)},
b6T(d,e,f,g,h,i,j){var x=0,w=A.t(y.B),v,u,t,s
var $async$NW=A.o(function(k,l){if(k===1)return A.p(l,w)
for(;;)switch(x){case 0:t=A.B(y.N,y.z)
t.k(0,"amount",e)
t.k(0,"mode",f)
t.k(0,"reference",i)
u=h!=null
if(u)t.k(0,"proof_url",h.a)
if(u)t.k(0,"proof_name",h.b)
t.k(0,"paid_on",g)
s=B
x=3
return A.h(C.S.bu("/resellers/"+d+"/payments",t,j),$async$NW)
case 3:v=s.Sb(l)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$NW,w)},
Mf(d,e,f){return this.b0z(0,e,f)},
b0z(d,e,f){var x=0,w=A.t(y.n),v,u
var $async$Mf=A.o(function(g,h){if(g===1)return A.p(h,w)
for(;;)switch(x){case 0:u=B
x=3
return A.h(C.S.bA(0,"/resellers/"+e+"/history?days=14",f),$async$Mf)
case 3:v=u.cus(h)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$Mf,w)},
FZ(d,e,f){return this.aoR(0,e,f)},
aoR(d,e,f){var x=0,w=A.t(y.V),v,u
var $async$FZ=A.o(function(g,h){if(g===1)return A.p(h,w)
for(;;)switch(x){case 0:u=B
x=3
return A.h(C.S.bA(0,"/resellers/dispatch"+("?date="+e),f),$async$FZ)
case 3:v=u.cpR(h)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$FZ,w)}}
var z=a.updateTypes([]);(function inheritance(){var x=a.inheritMany
x(A.O,[B.im,B.ID,B.IE,B.e8,B.aOX,B.BL,B.a4z,B.aab,B.aac,B.aad,B.a8p,B.aaa,B.aP0])})()
var y=(function rtii(){var x=A.C
return{V:x("a4z"),i:x("l<BL>"),t:x("l<+id,name,type(b,b,b)>"),Q:x("l<e8>"),R:x("l<aab>"),W:x("l<im>"),A:x("l<ID>"),a:x("l<aac>"),H:x("l<aad>"),X:x("l<IE>"),s:x("l<b>"),x:x("i<+id,name,type(b,b,b)>"),L:x("i<e8>"),P:x("aA<b,@>"),f:x("aA<@,@>"),C:x("a8p"),b:x("+(i<im>,b?)"),B:x("e8"),n:x("aaa"),N:x("b"),z:x("@"),g:x("i<@>?")}})();(function constants(){D.dc=new B.aP0()})()};
(a=>{a["frjuneATuvRet4rIQiGWQ0sUb8I="]=a.current})($__dart_deferred_initializers__);