((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
c4D(d){var x=J.V(d)
return new B.hu(A.N(x.h(d,"id")),A.N(x.h(d,"name")),A.N(x.h(d,"tax_type")),A.b8(x.h(d,"rate")),A.my(x.h(d,"is_active")))},
c4E(d){var x=J.V(d)
return new B.fh(A.N(x.h(d,"id")),A.N(x.h(d,"name")),A.N(x.h(d,"applies_to")),A.my(x.h(d,"is_active")),A.w(x.h(d,"effective_from")),A.w(x.h(d,"effective_to")),J.bg(y.j.a(x.h(d,"lines")),new B.aV5(),y.w).aI(0))},
c3v(d){var x=J.V(d),w=A.N(x.h(d,"id")),v=A.N(x.h(d,"hsn_code")),u=A.w(x.h(d,"description")),t=A.w(x.h(d,"parent_hsn_id")),s=A.w(x.h(d,"default_tax_template_id")),r=A.my(x.h(d,"is_active"))
x=A.aD(x.h(d,"gst_rate"))
return new B.eE(x==null?null:x,w,v,u,t,s,r)},
c8Y(d){var x=J.V(d),w=A.N(x.h(d,"id")),v=A.N(x.h(d,"name"))
A.w(x.h(d,"parent_id"))
return new B.id(w,v,A.w(x.h(d,"default_tax_template_id")))},
caN(d){var x=J.V(d),w=A.N(x.h(d,"item_id")),v=A.w(x.h(d,"hsn_id")),u=A.w(x.h(d,"sales_tax_template_id")),t=A.w(x.h(d,"hsn_code"))
A.aD(x.h(d,"gst_rate"))
return new B.Hr(t,w,v,u)},
hu:function hu(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
tC:function tC(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=g},
fh:function fh(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
aV5:function aV5(){},
eE:function eE(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
id:function id(d,e,f){this.a=d
this.b=e
this.d=f},
Hr:function Hr(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
aV0:function aV0(){},
aV2:function aV2(){},
aV4:function aV4(){},
aV3:function aV3(){},
aV1:function aV1(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[83],B)
D=c[284]
B.hu.prototype={}
B.tC.prototype={}
B.fh.prototype={}
B.eE.prototype={}
B.id.prototype={}
B.Hr.prototype={}
B.aV0.prototype={
ME(d){return this.b1W(d)},
b1W(d){var x=0,w=A.t(y.R),v,u
var $async$ME=A.o(function(e,f){if(e===1)return A.p(f,w)
for(;;)switch(x){case 0:u=J
x=3
return A.h(C.S.cM("/tax/components",d),$async$ME)
case 3:v=u.bg(f,new B.aV2(),y.C).aI(0)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$ME,w)},
Kv(d,e,f,g){return this.aX2(d,e,f,g)},
aX2(d,e,f,g){var x=0,w=A.t(y.C),v,u
var $async$Kv=A.o(function(h,i){if(h===1)return A.p(i,w)
for(;;)switch(x){case 0:u=B
x=3
return A.h(C.S.bu("/tax/components",A.av(["name",d,"tax_type",f,"rate",e],y.N,y.z),g),$async$Kv)
case 3:v=u.c4D(i)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$Kv,w)},
F3(d,e,f,g,h){return this.b8q(d,e,f,g,h)},
b8p(d,e,f,g){return this.F3(d,null,e,f,g)},
b8o(d,e,f){return this.F3(d,e,null,null,f)},
b8q(d,e,f,g,h){var x=0,w=A.t(y.C),v,u,t
var $async$F3=A.o(function(i,j){if(i===1)return A.p(j,w)
for(;;)switch(x){case 0:u=A.B(y.N,y.z)
if(f!=null)u.k(0,"name",f)
if(g!=null)u.k(0,"rate",g)
if(e!=null)u.k(0,"is_active",e)
t=B
x=3
return A.h(C.S.hv("/tax/components/"+d,u,h),$async$F3)
case 3:v=t.c4D(j)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$F3,w)},
MO(d){return this.b2G(d)},
b2G(d){var x=0,w=A.t(y.Z),v,u
var $async$MO=A.o(function(e,f){if(e===1)return A.p(f,w)
for(;;)switch(x){case 0:u=J
x=3
return A.h(C.S.cM("/tax/templates",d),$async$MO)
case 3:v=u.bg(f,new B.aV4(),y.b).aI(0)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$MO,w)},
KN(d,e,f,g,h,i){return this.aXr(d,e,f,g,h,i)},
aXr(d,e,f,g,h,i){var x=0,w=A.t(y.b),v,u,t
var $async$KN=A.o(function(j,k){if(j===1)return A.p(k,w)
for(;;)switch(x){case 0:u=A.B(y.N,y.z)
u.k(0,"name",g)
u.k(0,"applies_to",d)
u.k(0,"tax_component_ids",h)
if(e!=null)u.k(0,"effective_from",e)
if(f!=null)u.k(0,"effective_to",f)
t=B
x=3
return A.h(C.S.bu("/tax/templates",u,i),$async$KN)
case 3:v=t.c4E(k)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$KN,w)},
Fa(d,e,f,g,h,i,j){return this.b8Z(d,e,f,g,h,i,j)},
b8Y(d,e,f,g,h,i){return this.Fa(d,e,f,null,g,h,i)},
b8X(d,e,f){var x=null
return this.Fa(x,x,d,e,x,x,f)},
b8Z(d,e,f,g,h,i,j){var x=0,w=A.t(y.b),v,u,t
var $async$Fa=A.o(function(k,l){if(k===1)return A.p(l,w)
for(;;)switch(x){case 0:u=A.B(y.N,y.z)
if(h!=null)u.k(0,"name",h)
if(i!=null)u.k(0,"tax_component_ids",i)
if(g!=null)u.k(0,"is_active",g)
if(d!=null)u.k(0,"effective_from",d)
if(e!=null)u.k(0,"effective_to",e)
t=B
x=3
return A.h(C.S.hv("/tax/templates/"+f,u,j),$async$Fa)
case 3:v=t.c4E(l)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$Fa,w)},
E4(d,e,f,g){return this.b2b(d,e,f,g)},
aiR(d,e,f){return this.E4(d,e,null,f)},
b2a(d,e,f){return this.E4(d,0,e,f)},
b2b(d,e,f,g){var x=0,w=A.t(y.V),v,u,t
var $async$E4=A.o(function(h,i){if(h===1)return A.p(i,w)
for(;;)switch(x){case 0:u=f!=null&&f.length!==0?"&search="+A.ej(1,f,C.aC,!0):""
t=J
x=3
return A.h(C.S.cM("/tax/hsn-codes?limit="+d+"&offset="+e+u,g),$async$E4)
case 3:v=t.bg(i,new B.aV3(),y.v).aI(0)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$E4,w)},
KC(d,e,f,g,h){return this.aXc(d,e,f,g,h)},
aXc(d,e,f,g,h){var x=0,w=A.t(y.v),v,u,t
var $async$KC=A.o(function(i,j){if(i===1)return A.p(j,w)
for(;;)switch(x){case 0:u=A.B(y.N,y.z)
u.k(0,"hsn_code",f)
u.k(0,"description",e)
if(g!=null)u.k(0,"parent_hsn_id",g)
if(d!=null)u.k(0,"default_tax_template_id",d)
t=B
x=3
return A.h(C.S.bu("/tax/hsn-codes",u,h),$async$KC)
case 3:v=t.c3v(j)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$KC,w)},
F5(d,e,f,g,h,i,j){return this.b8C(d,e,f,g,h,i,j)},
b8A(d,e,f){var x=null
return this.F5(x,x,x,d,e,x,f)},
b8B(d,e,f,g,h,i){return this.F5(d,e,f,g,null,h,i)},
b8C(d,e,f,g,h,i,j){var x=0,w=A.t(y.v),v,u,t
var $async$F5=A.o(function(k,l){if(k===1)return A.p(l,w)
for(;;)switch(x){case 0:u=A.B(y.N,y.z)
if(f!=null)u.k(0,"hsn_code",f)
if(e!=null)u.k(0,"description",e)
if(i!=null)u.k(0,"parent_hsn_id",i)
if(d!=null)u.k(0,"default_tax_template_id",d)
if(h!=null)u.k(0,"is_active",h)
t=B
x=3
return A.h(C.S.hv("/tax/hsn-codes/"+g,u,j),$async$F5)
case 3:v=t.c3v(l)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$F5,w)},
MC(d){return this.b1U(d)},
b1U(d){var x=0,w=A.t(y.i),v,u
var $async$MC=A.o(function(e,f){if(e===1)return A.p(f,w)
for(;;)switch(x){case 0:u=J
x=3
return A.h(C.S.cM("/tax/categories",d),$async$MC)
case 3:v=u.bg(f,new B.aV1(),y.d).aI(0)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$MC,w)},
FT(d,e,f){return this.aon(d,e,f)},
aon(d,e,f){var x=0,w=A.t(y.d),v,u
var $async$FT=A.o(function(g,h){if(g===1)return A.p(h,w)
for(;;)switch(x){case 0:u=B
x=3
return A.h(C.S.hv("/tax/categories/"+d,A.av(["default_tax_template_id",e],y.N,y.z),f),$async$FT)
case 3:v=u.c8Y(h)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$FT,w)},
Fq(d,e){return this.anf(d,e)},
anf(d,e){var x=0,w=A.t(y.F),v,u
var $async$Fq=A.o(function(f,g){if(f===1)return A.p(g,w)
for(;;)switch(x){case 0:u=B
x=3
return A.h(C.S.bA(0,"/tax/items/"+d,e),$async$Fq)
case 3:v=u.caN(g)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$Fq,w)},
zZ(d,e,f,g){return this.aoA(d,e,f,g)},
aoA(d,e,f,g){var x=0,w=A.t(y.F),v,u
var $async$zZ=A.o(function(h,i){if(h===1)return A.p(i,w)
for(;;)switch(x){case 0:u=B
x=3
return A.h(C.S.hv("/tax/items/"+e,A.av(["hsn_id",d,"sales_tax_template_id",f],y.N,y.z),g),$async$zZ)
case 3:v=u.caN(i)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$zZ,w)}}
var z=a.updateTypes(["tC(@)","hu(@)","fh(@)","eE(@)","id(@)"])
B.aV5.prototype={
$1(d){var x
y.P.a(d)
x=J.V(d)
A.N(x.h(d,"line_id"))
return new B.tC(A.N(x.h(d,"tax_id")),A.N(x.h(d,"name")),A.N(x.h(d,"tax_type")),A.b8(x.h(d,"rate")))},
$S:z+0}
B.aV2.prototype={
$1(d){return B.c4D(y.P.a(d))},
$S:z+1}
B.aV4.prototype={
$1(d){return B.c4E(y.P.a(d))},
$S:z+2}
B.aV3.prototype={
$1(d){return B.c3v(y.P.a(d))},
$S:z+3}
B.aV1.prototype={
$1(d){return B.c8Y(y.P.a(d))},
$S:z+4};(function inheritance(){var x=a.inheritMany
x(A.O,[B.hu,B.tC,B.fh,B.eE,B.id,B.Hr,B.aV0])
x(A.bC,[B.aV5,B.aV2,B.aV4,B.aV3,B.aV1])})()
var y=(function rtii(){var x=A.C
return{d:x("id"),v:x("eE"),F:x("Hr"),i:x("i<id>"),V:x("i<eE>"),R:x("i<hu>"),Z:x("i<fh>"),j:x("i<@>"),P:x("aA<b,@>"),N:x("b"),C:x("hu"),b:x("fh"),w:x("tC"),z:x("@")}})();(function constants(){D.dd=new B.aV0()})()};
(a=>{a["gdTBWps9R5iEFVffuvDev7lWwQ8="]=a.current})($__dart_deferred_initializers__);