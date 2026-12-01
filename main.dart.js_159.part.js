((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={avN:function avN(){},avO:function avO(){},
c1D(d){var x=J.X(d),w=A.M(x.h(d,"code")),v=A.M(x.h(d,"desc")),u=A.M(x.h(d,"type")),t=A.b9(x.h(d,"value")),s=A.aG(x.h(d,"minBill")),r=A.aG(x.h(d,"cap")),q=A.M(x.h(d,"validFrom")),p=A.M(x.h(d,"validTill")),o=C.q.aL(A.b9(x.h(d,"used"))),n=A.aG(x.h(d,"usageLimit"))
n=n==null?null:C.q.aL(n)
return new B.zJ(w,v,u,t,s,r,q,p,o,n,A.M(x.h(d,"limit")),A.M(x.h(d,"status")),A.z(x.h(d,"storeId")))},
zJ:function zJ(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
_.as=p},
pQ:function pQ(d,e,f,g,h,i,j,k){var _=this
_.r=!1
_.n_$=d
_.k7$=e
_.lo$=f
_.il$=g
_.fv$=h
_.iX$=i
_.a=j
_.f=k},
avP:function avP(d){this.a=d},
bQy:function bQy(){},
aeN:function aeN(){}},D,E
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[62],B)
D=c[225]
E=c[105]
B.avN.prototype={
Du(d,e,f,g,h,i){return this.aZS(d,e,f,g,h,i)},
aZR(d){return this.Du(C.bf,null,0,null,"",d)},
aZS(d,e,f,g,h,i){var x=0,w=A.t(y.a),v,u
var $async$Du=A.o(function(j,k){if(j===1)return A.p(k,w)
for(;;)switch(x){case 0:u=J
x=3
return A.h(C.S.hR("/coupons"+A.F8(e,f,h,d),g,i),$async$Du)
case 3:v=u.ba(k,new B.avO(),y.f).aE(0)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$Du,w)},
JO(d,e,f,g,h,i,j){return this.aU_(d,e,f,g,h,i,j)},
aU_(d,e,f,g,h,i,j){var x=0,w=A.t(y.f),v,u,t
var $async$JO=A.o(function(k,l){if(k===1)return A.p(l,w)
for(;;)switch(x){case 0:u=A.A(y.w,y.b)
u.l(0,"code",d)
u.l(0,"desc",e)
u.l(0,"type",h)
u.l(0,"value",j)
u.l(0,"minBill",f)
u.l(0,"validFrom",C.e.gM(new A.bn(Date.now(),0,!1).jG().split("T")))
u.l(0,"validTill",i)
u.l(0,"usageLimitType","unlimited")
t=B
x=3
return A.h(C.S.bs("/coupons",u,g),$async$JO)
case 3:v=t.c1D(l)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$JO,w)},
O_(d,e,f,g,h,i,j,k){return this.b55(d,e,f,g,h,i,j,k)},
b55(d,e,f,g,h,i,j,k){var x=0,w=A.t(y.f),v,u,t
var $async$O_=A.o(function(l,m){if(l===1)return A.p(m,w)
for(;;)switch(x){case 0:u=A.A(y.w,y.b)
u.l(0,"desc",f)
u.l(0,"type",i)
u.l(0,"value",k)
u.l(0,"minBill",g)
if(d!=null)u.l(0,"cap",d)
u.l(0,"validTill",j)
t=B
x=3
return A.h(C.S.fZ(0,"/coupons/"+e,u,h),$async$O_)
case 3:v=t.c1D(m)
x=1
break
case 1:return A.q(v,w)}})
return A.r($async$O_,w)},
Kl(d,e){return this.aUT(d,e)},
aUT(d,e){var x=0,w=A.t(y.v)
var $async$Kl=A.o(function(f,g){if(f===1)return A.p(g,w)
for(;;)switch(x){case 0:x=2
return A.h(C.S.iS(0,"/coupons/"+d,e),$async$Kl)
case 2:return A.q(null,w)}})
return A.r($async$Kl,w)}}
B.zJ.prototype={
j(d){var x=this
return"Coupon(code: "+x.a+", desc: "+x.b+", type: "+x.c+", value: "+A.j(x.d)+", minBill: "+A.j(x.e)+", cap: "+A.j(x.f)+", validFrom: "+x.r+", validTill: "+x.w+", used: "+x.x+", usageLimit: "+A.j(x.y)+", limit: "+x.z+", status: "+x.Q+", storeId: "+A.j(x.as)+")"},
k(d,e){var x,w,v=this
if(e==null)return!1
if(v!==e){x=!1
if(J.az(e)===A.N(v))if(e instanceof B.zJ){w=e.a===v.a
if(w||w){w=e.b===v.b
if(w||w){w=e.c===v.c
if(w||w){w=e.d===v.d
if(w||w){w=e.e==v.e
if(w||w){w=e.f==v.f
if(w||w){w=e.r===v.r
if(w||w){w=e.w===v.w
if(w||w){w=e.x===v.x
if(w||w){w=e.y==v.y
if(w||w){w=e.z===v.z
if(w||w){w=e.Q===v.Q
if(w||w){x=e.as==v.as
x=x||x}}}}}}}}}}}}}}else x=!0
return x},
gD(d){var x=this
return A.ab(A.N(x),x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,x.y,x.z,x.Q,x.as,C.b,C.b,C.b,C.b,C.b,C.b)},
cD(){var x=this
return A.aw(["code",x.a,"desc",x.b,"type",x.c,"value",x.d,"minBill",x.e,"cap",x.f,"validFrom",x.r,"validTill",x.w,"used",x.x,"usageLimit",x.y,"limit",x.z,"status",x.Q,"storeId",x.as],y.w,y.b)},
$ieu:1,
gb6(d){return this.a},
gxQ(){return this.b},
gnm(d){return this.c},
gv(d){return this.d},
gpL(){return this.e},
gJo(){return this.f},
gOk(){return this.w},
gOh(){return this.x},
gZv(){return this.y},
gXE(){return this.z},
gaM(d){return this.Q},
gzQ(){return this.as}}
B.pQ.prototype={
pl(d,e,f,g){return D.kM.Du(this.iX$,e,f,new B.avP(this),g,d)},
bf(d){return this.b_V(d)},
b_V(d){var x=0,w=A.t(y.v),v,u=2,t=[],s=[],r=this
var $async$bf=A.o(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d.length===0||r.r){x=1
break}r.r=!0
u=3
x=6
return A.h(D.kM.aZR(d),$async$bf)
case 6:r.saD(0,f)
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
return A.r($async$bf,w)}}
B.aeN.prototype={}
var z=a.updateTypes(["eu(@)","pQ(c6<pQ,i<eu>>)"])
B.avO.prototype={
$1(d){return B.c1D(y.y.a(d))},
$S:z+0}
B.avP.prototype={
$1(d){return this.a.fv$=d},
$S:12}
B.bQy.prototype={
$1(d){var x=y.w
return new B.pQ(0,!1,"",!1,null,A.A(x,x),new A.bO(y.q),A.jf(D.aX8,!0,y.f))},
$S:z+1};(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.P,[B.avN,B.zJ])
w(A.bN,[B.avO,B.avP,B.bQy])
v(B.aeN,A.bp)
v(B.pQ,B.aeN)
x(B.aeN,E.hh)})()
A.bJ(b.typeUniverse,JSON.parse('{"zJ":{"eu":[]},"pQ":{"hh":["eu"],"bp":["i<eu>"],"bp.T":"i<eu>","hh.T":"eu"}}'))
var y={f:A.H("eu"),q:A.H("bO<dR<i<eu>>>"),a:A.H("i<eu>"),y:A.H("aA<c,@>"),w:A.H("c"),b:A.H("@"),v:A.H("~")};(function constants(){var x=a.makeConstList
D.kM=new B.avN()
D.bkJ=new B.zJ("WELCOME10","Flat 10% off on first bill","Percent",10,500,150,"2026-01-01","2026-12-31",24,null,"1 per customer","Active",null)
D.bkI=new B.zJ("FEST200","Flat \u20b9200 off on bills above \u20b91,500","Flat",200,1500,null,"2026-01-01","2026-11-30",8,null,"Unlimited","Active",null)
D.bkK=new B.zJ("SUMMER50","Flat 50% off on Beverages","Percent",50,200,100,"2026-01-01","2026-04-30",156,null,"Unlimited","Expired",null)
D.aX8=x([D.bkJ,D.bkI,D.bkK],A.H("l<eu>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cKP","nl",()=>A.ex(new B.bQy(),A.H("pQ"),y.a))})()};
(a=>{a["QE0P3GaHmdacjcoFHTAgkFO/EBk="]=a.current})($__dart_deferred_initializers__);