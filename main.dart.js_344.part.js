((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,O,I,K,P,F,L,Q,H,R,S,T,D,U,M,A={
cuK(d){return new A.z7(null)},
a1i(d,e,f,g,h){return A.cFV(d,e,f,g,h)},
cFV(b2,b3,b4,b5,b6){var x=0,w=B.t(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$a1i=B.o(function(b7,b8){if(b7===1){t.push(b8)
x=u}for(;;)switch(x){case 0:a4={}
a5=y.N
a6=J.bg(b4,new A.bWl(),a5).aI(0)
a7=b3.n(0,$.ad(),y.S)
a8=a7==null?null:a7.as
a9=a8==null?"":a8
a4.a=null
x=b6==null&&J.T(a9)!==0?3:4
break
case 3:u=6
x=9
return B.h(C.bm.vD(a9),$async$a1i)
case 9:s=b8
if(J.d8(s)){if(b2.e==null){x=1
break}B.K(b2,"No warehouse is set up for this company yet \u2014 add one before creating items.",null)
x=1
break}a4.a=J.eZ(s).a
u=2
x=8
break
case 6:u=5
b0=t.pop()
p=B.Q(b0)
if(p instanceof B.at){r=p
if(b2.e==null){x=1
break}B.K(b2,r.a,null)
x=1
break}else throw b0
x=8
break
case 5:x=2
break
case 8:case 4:m=y.F
a4.b=B.a([],m)
l=b5==null
x=(l?null:b5.ay)!=null&&J.T(a9)!==0?10:11
break
case 10:u=13
k=b5.ay
k.toString
x=16
return B.h(C.c4.zI(k,a9),$async$a1i)
case 16:q=b8
p=B.a([],m)
for(m=J.W(q);m.m();){o=m.gv(m)
J.cr(p,new B.Yu(o.b,o.c))}a4.b=p
u=2
x=15
break
case 13:u=12
b1=t.pop()
if(!(B.Q(b1) instanceof B.at))throw b1
x=15
break
case 12:x=2
break
case 15:case 11:if(b2.e==null){x=1
break}p=l?null:b5.w
if(p==null)p=""
m=$.ar()
j=new B.a3(new B.aE(p,C.a4,C.a1),m)
a4.c=null
i=new B.cS(null,m)
p=!l
k=p?""+b5.y:""
h=new B.a3(new B.aE(k,C.a4,C.a1),m)
k=p?""+b5.z:""
g=new B.a3(new B.aE(k,C.a4,C.a1),m)
k=l?null:b5.CW
if(k==null)k=""
f=new B.a3(new B.aE(k,C.a4,C.a1),m)
k=l?null:b5.c
a4.d=k===!0
k=(l?null:b5.d)!=null?B.j(b5.d):""
e=new B.a3(new B.aE(k,C.a4,C.a1),m)
d=b3.n(0,$.lG(),y.a)
a4.e=d
a0=l?null:b5.x
if(a0==null)a0=J.f_(d)?J.eZ(a4.e):""
a4.f=a0
if(l)a1=null
else{m=b5.ax
l=B.A(m).i("ak<1>")
l=B.e3(new B.ak(m,C.e.gjp(a6),l),l.i("D.E"))
a1=l}if(a1==null)a1=C.p
a2=a1.gbz(a1)&&a1.gB(a1)===a6.length
a4.r=a2
a3=a2?B.aR(a5):B.e3(a1,a5)
a4.w=a4.x=null
a4.y=!1
a5=p?"Edit item \u2014 "+b5.w:"Add item to Product Master"
m=B.L(null,!1,null,null,null,null,null,"Cancel",new A.bWm(b2),C.G,C.ak)
p=p?"Save changes":"Add item"
B.bo(b2,new B.dE(new A.bWn(a4,i,j,b3,a9,b5,b4,a3,h,g,f,e),null),B.a([m,B.L(null,!1,null,null,null,C.bq,null,p,new A.bWo(a4,j,i,b5,a9,b2,h,g,a3,f,a6,b6,e,b3),C.G,C.a9)],y.p),a5,C.aK,y.z)
case 1:return B.q(v,w)
case 2:return B.p(t.at(-1),w)}})
return B.r($async$a1i,w)},
cBg(d,e,f,g){var x,w,v,u=null,t=new A.bO0()
if(f!=null){x=f.a
w=x==null?"This HSN code has no GST rate yet: set one in Settings \u2192 Tax & HSN, or the item cannot be sold.":"GST "+B.j(t.$1(x))+"% will apply to this item (the selling price includes it)."}else if(d!=null){x=d.b
x=x.length===0?"no HSN code":"HSN "+x
v=d.a
v=v==null?"GST not set":"GST "+B.j(t.$1(v))+"%"
w="Now: "+x+" \xb7 "+v+". Pick a code to change it."}else w="The HSN code sets the GST. Without it the item cannot be sold at the till."
x=d==null
v=x?"HSN / SAC code *":"HSN / SAC code"
x=!x&&d.b.length!==0?"Now "+d.b+": search to change\u2026":"Search an HSN code or description\u2026"
v=T.lL(x,new A.bNY(),new A.bNZ(t),v,u,e,u,new A.bO_(g),"Type a code or a word of the description\u2026",f,y.v)
return B.H(B.a([v,C.aL,B.e(w,E.bm_,u,u,u,u,B.k($.d?C.D:C.C,u,u,u,11,C.n),u,u)],y.p),C.B,u,C.o,C.v)},
arB(d,e,f,g){return A.cCP(d,e,f,g)},
cCP(d,e,f,g){var x=0,w=B.t(y.H),v,u=2,t=[],s,r,q,p
var $async$arB=B.o(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:if(g==null||e.length===0){x=1
break}u=4
x=7
return B.h(I.dd.zZ(g.b,f,null,e),$async$arB)
case 7:u=2
x=6
break
case 4:u=3
p=t.pop()
q=B.Q(p)
if(q instanceof B.at){s=q
if(d.e!=null)B.K(d,"Item saved, but its HSN code wasn't set: "+s.a,null)}else throw p
x=6
break
case 3:x=2
break
case 6:case 1:return B.q(v,w)
case 2:return B.p(t.at(-1),w)}})
return B.r($async$arB,w)},
cD3(d,e,f,g,h,i){var x,w,v,u,t=null,s=new A.bSn(),r=B.e("Store",t,t,t,t,t,B.k($.d?C.w:C.t,t,t,t,12,C.F),t,t),q=!d
r=B.a([r,C.aL,s.$3("Central (unassigned)",q&&h.a===0,f),s.$3("All stores (every location)",d,e)],y.p)
for(x=J.W(i);x.m();){w=x.gv(x)
v=H.Fq(w.gaq(w),i)
u=q&&h.q(0,w.gaq(w))
r.push(s.$3(v,u,new A.bSm(g,w)))}return B.H(r,C.B,t,C.o,C.M)},
cCz(d,e,f,g){var x,w=null,v=g==null,u=v&&d.length!==0,t=B.e("Item photo (optional)",w,w,w,w,w,B.k($.d?C.w:C.t,w,w,w,12,C.F),w,w),s=$.d,r=s?C.as:C.aw,q=B.aS(s?C.W:C.X,C.J,1),p=B.as(8)
if(!v)s=V.cay(g,C.f6,w)
else if(u)s=B.Pk($.Mn()+d,w,w,C.f6,w,w)
else{x=B.eK(B.bz("upload",s?C.D:C.C,18),w,w)
s=x}p=B.S(w,s,C.bO,w,w,new B.Z(r,w,q,p,w,w,C.H),w,56,w,w,w,w,w,56)
s=!v||u?"Change photo":"Upload photo"
r=y.p
s=B.a([p,C.aJ,B.L(w,!1,w,w,w,w,w,s,new A.bRZ(f),C.am,C.aa)],r)
if(!v||u)C.e.u(s,B.a([C.cP,B.L(w,!1,w,w,w,w,w,"Remove",e,C.am,C.ak)],r))
v=B.Y(s,C.E,C.o,C.v)
return B.H(B.a([t,C.aL,v,R.TD,B.e("JPG or PNG \u2014 compressed automatically on upload.",w,w,w,w,w,B.k($.d?C.D:C.C,w,w,w,13,C.n).az(11.5),w,w)],r),C.B,w,C.o,C.M)},
cA0(d,e,f,g,h,i){var x,w=null,v=J.V(e)
if(v.q(e,i))x=i
else x=v.gbz(e)?v.gM(e):i
v=v.gbz(e)?e:B.a([i],y.s)
return B.Y(B.a([B.aB(Z.cW(!0,w,v,"Category",new A.bN0(g,i),x,y.N),1),C.aY,B.L(w,!1,w,w,w,w,w,"+",new A.bN1(d,h,f),C.G,C.aa)],y.p),C.cK,C.o,C.v)},
cC6(d,e,f){var x=null,w="Add category",v=$.ar(),u=new B.a3(C.aj,v),t=new B.cS(x,v)
B.bo(d,B.ax(u,!0,t,x,"e.g. Snacks",x,x,x,"Category name",!1,x,1,!1,x,x),B.a([B.L(x,!1,x,x,x,x,x,"Cancel",new A.bOJ(d),C.G,C.ak),B.L(x,!1,x,x,x,C.bq,x,w,new A.bOK(u,t,e,d,f),C.G,C.a9)],y.p),w,C.bL,y.z)},
czK(d,e,f,g,h){var x,w,v,u,t,s,r,q=null,p=B.e("Alternate Units",q,q,q,q,q,B.k(q,q,q,q,16,C.F),q,q),o=y.p
p=B.a([p,C.bK,B.e('Other units this item can be sold in, e.g. "1 BASTA = 50 '+d+'" \u2014 POS Billing offers these alongside '+d+" at checkout, converted to "+d+" for stock.",q,q,q,q,q,B.k($.d?C.D:C.C,q,q,q,13,C.n).az(11.5),q,q),C.b_],o)
if(h.length===0)p.push(new B.X(C.im,B.e("No alternate units yet \u2014 this item can only be sold in "+d+".",q,q,q,q,q,B.k($.d?C.D:C.C,q,q,q,13,C.n).az(12),q,q),q))
for(x=0;x<h.length;++x){w=$.d
v=w?C.as:C.aw
u=new B.aK(w?C.W:C.X,1,C.J,-1)
t=new B.be(8,8)
s=h[x]
r=w?C.w:C.t
s=B.e("1 "+s.a+" = "+B.j(s.b)+" "+d,q,q,q,q,q,new B.z(!0,r,q,"Inter",q,q,13.5,C.n,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q)
p.push(new B.X(K.fd,B.S(q,B.Y(B.a([new B.cY(1,C.b1,s,q),new B.j3(q,q,q,C.ap,B.bs(q,new B.cP("x",14,w?C.D:C.C,q),C.ah,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.bML(g,x),q,q,q),q)],o),C.E,C.o,C.v),C.y,q,q,new B.Z(v,q,new B.bH(u,u,u,u),new B.dp(t,t,t,t),q,q,C.H),q,q,q,q,W.jF,q,q,q),q))}p.push(B.L(q,!1,q,q,q,P.n5,q,"Add alternate unit",new A.bMM(e,d,f),C.am,C.aa))
return B.H(p,C.B,q,C.o,C.v)},
cC5(d,e,f){var x=null,w=$.ar(),v=new B.a3(C.aj,w),u=new B.a3(C.aj,w),t=new B.cS(x,w),s=new B.cS(x,w)
w=y.p
B.bo(d,new B.fp(B.a([B.ax(v,!0,t,x,"e.g. BASTA",x,x,x,"Unit code",!1,x,1,!1,x,x),B.ax(u,!0,s,x,"e.g. 50","1 of this unit = this many "+e,x,C.aZ,"Conversion factor",!1,x,1,!1,x,x)],w),C.aK,x),B.a([B.L(x,!1,x,x,x,x,x,"Cancel",new A.bOH(d),C.G,C.ak),B.L(x,!1,x,x,x,C.bq,x,"Add unit",new A.bOI(v,u,t,s,d,f),C.G,C.a9)],w),"Add alternate unit",C.bL,y.z)},
cAh(d,e,f,g){var x=null,w=f.w,v=B.e("This action cannot be undone.",x,x,x,x,x,B.k(x,x,1.45,x,14,C.n).c2(16,C.a5),x,x),u=B.k(x,x,1.45,x,14,C.n),t=y.p
B.bo(d,B.Y(B.a([Q.hG,C.dt,B.aB(B.H(B.a([v,C.dv,B.e(w+" will be removed from the item catalog.",x,x,x,x,x,u.k9($.d?C.U:C.P,13.5,1.45),x,x)],t),C.B,x,C.o,C.M),1)],t),C.B,C.o,C.v),B.a([B.L(x,!1,x,x,x,x,x,"Cancel",new A.bNk(d),C.G,C.ak),B.L(x,!1,x,x,x,O.dP,x,"Delete item",new A.bNl(e,f,d),C.G,C.c2)],t),"Delete "+w+"?",C.bL,y.z)},
cDl(d,e){var x=null,w=y.p
return B.H(B.a([B.e("Batches",x,x,x,x,x,B.k($.d?C.w:C.t,x,x,x,12,C.F),x,x),C.aL,B.bs(C.bV,new B.X(X.Bj,B.Y(B.a([new N.kv(e,d,x),C.aY,B.aB(B.e("Track batches (batch no. and expiry on Stock In)",x,x,x,x,x,B.k(x,x,1.45,x,14,C.n),x,x),1)],w),C.E,C.o,C.v),x),C.ah,!1,E.bme,x,x,x,x,x,x,x,x,x,x,x,x,x,new A.bSx(d,e),x,x,x)],w),C.B,x,C.o,C.v)},
z7:function z7(d){this.a=d},
amn:function amn(){this.d=$
this.c=this.a=null},
byt:function byt(d){this.a=d},
by2:function by2(d){this.a=d},
by3:function by3(){},
byj:function byj(d){this.a=d},
byi:function byi(d){this.a=d},
byl:function byl(){},
by4:function by4(d,e,f){this.a=d
this.b=e
this.c=f},
byf:function byf(){},
bym:function bym(d){this.a=d},
byn:function byn(){},
byp:function byp(d){this.a=d},
byo:function byo(d){this.a=d},
byq:function byq(){},
byr:function byr(d){this.a=d},
bys:function bys(){},
by5:function by5(d){this.a=d},
by7:function by7(){},
by6:function by6(){},
by8:function by8(){},
bya:function bya(){},
by9:function by9(){},
byb:function byb(d){this.a=d},
by1:function by1(d){this.a=d},
byc:function byc(){},
bye:function bye(){},
byd:function byd(){},
byg:function byg(){},
byh:function byh(){},
byk:function byk(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
by_:function by_(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
by0:function by0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bWl:function bWl(){},
bWn:function bWn(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
bWb:function bWb(d,e){this.a=d
this.b=e},
bW8:function bW8(d,e){this.a=d
this.b=e},
bWa:function bWa(d,e,f){this.a=d
this.b=e
this.c=f},
bW9:function bW9(d,e,f){this.a=d
this.b=e
this.c=f},
bWc:function bWc(d,e){this.a=d
this.b=e},
bW7:function bW7(d,e){this.a=d
this.b=e},
bWe:function bWe(d,e,f){this.a=d
this.b=e
this.c=f},
bW5:function bW5(d,e){this.a=d
this.b=e},
bWd:function bWd(d,e,f){this.a=d
this.b=e
this.c=f},
bW6:function bW6(d,e){this.a=d
this.b=e},
bWf:function bWf(d,e,f){this.a=d
this.b=e
this.c=f},
bW4:function bW4(d,e,f){this.a=d
this.b=e
this.c=f},
bWg:function bWg(d,e){this.a=d
this.b=e},
bW3:function bW3(d,e){this.a=d
this.b=e},
bWi:function bWi(d,e){this.a=d
this.b=e},
bW1:function bW1(d,e,f){this.a=d
this.b=e
this.c=f},
bWh:function bWh(d,e){this.a=d
this.b=e},
bW2:function bW2(d){this.a=d},
bWj:function bWj(d,e){this.a=d
this.b=e},
bW0:function bW0(d,e,f){this.a=d
this.b=e
this.c=f},
bWk:function bWk(d,e){this.a=d
this.b=e},
bW_:function bW_(d,e){this.a=d
this.b=e},
bWm:function bWm(d){this.a=d},
bWo:function bWo(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
_.at=q},
bO0:function bO0(){},
bO_:function bO_(d){this.a=d},
bNY:function bNY(){},
bNZ:function bNZ(d){this.a=d},
bSn:function bSn(){},
bSo:function bSo(d){this.a=d},
bSm:function bSm(d,e){this.a=d
this.b=e},
bRZ:function bRZ(d){this.a=d},
bN0:function bN0(d,e){this.a=d
this.b=e},
bN1:function bN1(d,e,f){this.a=d
this.b=e
this.c=f},
bOJ:function bOJ(d){this.a=d},
bOK:function bOK(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bML:function bML(d,e){this.a=d
this.b=e},
bMM:function bMM(d,e,f){this.a=d
this.b=e
this.c=f},
bOH:function bOH(d){this.a=d},
bOI:function bOI(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bNk:function bNk(d){this.a=d},
bNl:function bNl(d,e,f){this.a=d
this.b=e
this.c=f},
bSx:function bSx(d,e){this.a=d
this.b=e}},E,V,W,X,Y,Z,G,A_,N
J=c[1]
B=c[0]
C=c[2]
O=c[146]
I=c[284]
K=c[171]
P=c[237]
F=c[134]
L=c[133]
Q=c[206]
H=c[100]
R=c[207]
S=c[205]
T=c[120]
D=c[137]
U=c[136]
M=c[81]
A=a.updateHolder(c[28],A)
E=c[288]
V=c[77]
W=c[289]
X=c[290]
Y=c[144]
Z=c[135]
G=c[125]
A_=c[141]
N=c[142]
A.z7.prototype={
V(){return new A.amn()}}
A.amn.prototype={
ag(){this.au()
$.aw.rx$.push(new A.byt(this))},
H(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.gN()
i.eX($.oJ(),new A.by2(k))
x=$.eW()
w=i.T(x,y.j)
v=i.T($.cw(),y.B)
u=J.bg(v,new A.by3(),y.N).aI(0)
t=i.T($.lG(),y.a)
s=i.T($.ad(),y.S)
r=s==null
q=r?j:s.y.q(0,"retail_product.create")
p=q===!0
q=r?j:s.y.q(0,"retail_product.edit")
r=r?j:s.y.q(0,"retail_product.delete")
x=x.gK()
o=y.W
n=i.T(x,o).Q
o=i.T(x,o).z
i=p?"Add item":j
x=p?new A.by4(k,d,v):j
m=y.K
m=B.a([new F.bc(!0,"Category",t,new A.byf(),j,j,new A.bym(k),j,m),new F.bc(!0,"Store",u,new A.byn(),j,new A.byo(v),new A.byp(k),j,m),new F.bc(!0,"Warehouse",E.b0V,new A.byq(),j,j,new A.byr(k),j,m),new F.bc(!0,"Status",S.qa,new A.bys(),j,j,new A.by5(k),j,m)],y.g)
l=y.q
return B.H(B.a([new Y.dn("Product Master","Create and manage the item catalog. MRP and reseller margins are set in Resellers \u2192 Price list.",C.aV,j),D.ea(!1,B.a([new D.M("ITEM CODE",new A.by6(),!1,new A.by7(),j,0,j,l),new D.M("ITEM",new A.by8(),!1,j,j,0,j,l),new D.M("HSN CODE",new A.by9(),!1,new A.bya(),j,0,j,l),new D.M("STORE",new A.byb(v),!1,j,j,0,j,l),new D.M("CATEGORY",new A.byc(),!1,j,j,0,j,l),new D.M("QTY",new A.byd(),!0,new A.bye(),j,0,j,l),new D.M("THRESHOLD VALUE",new A.byg(),!0,j,j,0,j,l),new D.M("STATUS",new A.byh(),!1,j,j,0,j,l)],y.h),i,"Nothing matches these filters. Clear the search or add a new record.","product-master",m,o,j,x,new A.byi(k),j,new A.byj(k),j,8,new A.byk(k,w,q===!0,d,v,r===!0),w,new A.byl(),C.b9,!1,!1,!0,!0,n,y.Z)],y.p),C.B,j,C.o,C.v)}}
var z=a.updateTypes(["b(eE)","bk(co)","~(eE)","ab<i<eE>>(b)"])
A.byt.prototype={
$1(d){return this.amq(d)},
amq(d){var x=0,w=B.t(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$$1=B.o(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n=s.a
m=n.gN()
l=m.n(0,$.ad(),y.S)
k=l==null?null:l.as
j=k==null?"":k
if(J.T(j)===0){x=1
break}u=4
l=$.cw()
x=7
return B.h(m.n(0,l.gK(),y.R).bh(j),$async$$1)
case 7:if(n.c==null){x=1
break}q=$.eW().gK()
p=y.W
m.n(0,q,p).ZW(M.as_(m.n(0,$.oJ(),y.N),m.n(0,l,y.B)))
x=8
return B.h(B.eN(B.a([m.n(0,q,p).cZ(j),m.n(0,$.lG().gK(),y.m).bh(j)],y.M),y.H),$async$$1)
case 8:u=2
x=6
break
case 4:u=3
i=t.pop()
m=B.Q(i)
if(m instanceof B.at){r=m
n=n.c
if(n==null){x=1
break}B.K(n,r.a,null)}else throw i
x=6
break
case 3:x=2
break
case 6:case 1:return B.q(v,w)
case 2:return B.p(t.at(-1),w)}})
return B.r($async$$1,w)},
$S:27}
A.by2.prototype={
$2(d,e){var x=this.a.gN(),w=x.n(0,$.eW().gK(),y.W),v=x.n(0,$.ad(),y.S)
v=v==null?null:v.as
if(v==null)v=""
w.cV(v,"scope_store",M.as_(e,x.n(0,$.cw(),y.B)))},
$S:30}
A.by3.prototype={
$1(d){return d.gaq(d)},
$S:16}
A.byj.prototype={
$1(d){var x=this.a.gN(),w=x.n(0,$.eW().gK(),y.W)
x=x.n(0,$.ad(),y.S)
x=x==null?null:x.as
return w.dm(x==null?"":x,d)},
$S:1}
A.byi.prototype={
$0(){var x=this.a.gN(),w=x.n(0,$.eW().gK(),y.W)
x=x.n(0,$.ad(),y.S)
x=x==null?null:x.as
return w.bq(x==null?"":x)},
$S:2}
A.byl.prototype={
$1(d){return B.a([d.r,d.w],y.s)},
$S:216}
A.by4.prototype={
$0(){return A.a1i(this.b,this.a.gN(),this.c,null,null)},
$S:0}
A.byf.prototype={
$2(d,e){return d.x===e},
$S:69}
A.bym.prototype={
$1(d){var x=this.a.gN(),w=x.n(0,$.eW().gK(),y.W)
x=x.n(0,$.ad(),y.S)
x=x==null?null:x.as
return w.cV(x==null?"":x,"category",d)},
$S:1}
A.byn.prototype={
$2(d,e){return d.ax.q(0,e)},
$S:69}
A.byp.prototype={
$1(d){var x=this.a.gN(),w=x.n(0,$.eW().gK(),y.W)
x=x.n(0,$.ad(),y.S)
x=x==null?null:x.as
return w.cV(x==null?"":x,"store_id",d)},
$S:1}
A.byo.prototype={
$1(d){return H.Fq(d,this.a)},
$S:5}
A.byq.prototype={
$2(d,e){var x=d.ax
return x.ga3(x)},
$S:69}
A.byr.prototype={
$1(d){var x=this.a.gN(),w=x.n(0,$.eW().gK(),y.W)
x=x.n(0,$.ad(),y.S)
x=x==null?null:x.as
if(x==null)x=""
return w.cV(x,"unassigned",d.length===0?"":"true")},
$S:1}
A.bys.prototype={
$2(d,e){return d.gaM(0)===e},
$S:69}
A.by5.prototype={
$1(d){var x=this.a.gN(),w=x.n(0,$.eW().gK(),y.W)
x=x.n(0,$.ad(),y.S)
x=x==null?null:x.as
return w.cV(x==null?"":x,"status",d)},
$S:1}
A.by7.prototype={
$1(d){return d.r},
$S:103}
A.by6.prototype={
$1(d){var x=null
return B.e(d.r,x,x,x,x,x,B.k($.d?C.w:C.t,x,x,x,13.5,C.n),x,x)},
$S:28}
A.by8.prototype={
$1(d){var x=null
return B.e(d.w,x,x,x,x,x,B.k($.d?C.w:C.t,x,x,x,13.5,C.n),x,x)},
$S:28}
A.bya.prototype={
$1(d){return d.b},
$S:103}
A.by9.prototype={
$1(d){var x=null,w=d.b
if(w.length===0)w="\u2014"
return B.e(w,x,x,x,x,x,B.k($.d?C.w:C.t,x,x,x,13.5,C.n),x,x)},
$S:28}
A.byb.prototype={
$1(d){var x=null,w=d.ax
w=w.ga3(w)?"Central (unassigned)":new B.kF(w,new A.by1(this.a),B.A(w).i("kF<1,b>")).al(0,", ")
return B.e(w,x,x,x,x,x,B.k($.d?C.w:C.t,x,x,x,13.5,C.n),x,x)},
$S:28}
A.by1.prototype={
$1(d){return H.Fq(d,this.a)},
$S:5}
A.byc.prototype={
$1(d){var x=null
return B.e(d.x,x,x,x,x,x,B.k($.d?C.w:C.t,x,x,x,13.5,C.n),x,x)},
$S:28}
A.bye.prototype={
$1(d){return d.y},
$S:219}
A.byd.prototype={
$1(d){var x=null
return B.e(""+d.y,x,x,x,x,x,B.k($.d?C.w:C.t,x,x,x,13.5,C.n),x,x)},
$S:28}
A.byg.prototype={
$1(d){var x=null
return B.e(""+d.z,x,x,x,x,x,B.k($.d?C.w:C.t,x,x,x,13.5,C.n),x,x)},
$S:28}
A.byh.prototype={
$1(d){return U.dw(d.gaM(0))},
$S:z+1}
A.byk.prototype={
$2(d,e){var x=this,w=J.cnD(x.b,d),v=w!==-1?w:e,u=y.p,t=B.a([],u)
if(x.c)t.push(new L.de("edit",new A.by_(x.a,x.d,x.e,d,v),null,null))
if(x.f)C.e.u(t,B.a([C.cE,new L.de("trash",new A.by0(x.a,x.d,d,v),C.aA,null)],u))
return B.Y(t,C.E,C.o,C.M)},
$S:1115}
A.by_.prototype={
$0(){var x=this
return A.a1i(x.b,x.a.gN(),x.c,x.d,x.e)},
$S:0}
A.by0.prototype={
$0(){var x=this
return A.cAh(x.b,x.a.gN(),x.c,x.d)},
$S:0}
A.bWl.prototype={
$1(d){return d.gaq(d)},
$S:16}
A.bWn.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=B.ax(o.c,!0,o.b,n,"e.g. Parle-G 800 g",n,n,n,"Item name",!1,n,1,!1,n,n),l=o.d,k=o.a,j=k.f
j=A.cA0(d,k.e,new A.bWa(k,e,l),new A.bWb(k,e),l,j)
l=o.f
x=A.cBg(l,new A.bWc(k,e),k.c,o.e)
w=o.w
v=A.cD3(k.r,new A.bWd(k,e,w),new A.bWe(k,e,w),new A.bWf(k,e,w),w,o.r)
if(k.r)w="Sets this quantity at every store, not just one."
else{w=w.a
w=w>1?"Sets this quantity at each of the "+w+" selected stores.":n}w=B.ax(o.x,!0,n,n,"e.g. 500",w,n,C.aZ,"Quantity",!1,n,1,!1,n,n)
u=B.ax(o.y,!0,n,n,"e.g. 100",n,n,C.aZ,"Threshold Value (Low Stock Alert)",!1,n,1,!1,n,n)
t=o.z
s=B.ax(t,!0,n,n,"e.g. KG, PCS \u2014 stock is tracked in this unit",n,n,n,"Unit (UOM)",!1,n,1,!1,n,n)
r=A.cDl(new A.bWg(k,e),k.d)
q=k.d
p=q?"Stock In fills the expiry date as manufacturing date + this many days.":"Turn on Track batches to use it."
p=B.ax(o.Q,q,n,n,"e.g. 5",p,n,C.aZ,"Shelf life (days)",!1,n,1,!1,n,n)
l=l==null?n:l.ch
if(l==null)l=""
l=A.cCz(l,new A.bWh(k,e),new A.bWi(k,e),k.x)
q=k.b
t=C.f.C(t.a.a)
if(t.length===0)t="unit"
return new B.fp(B.a([m,j,new G.hz(x,n),new G.hz(v,n),w,u,s,r,p,new G.hz(l,n),new G.hz(A.czK(t,d,new A.bWj(k,e),new A.bWk(k,e),q),n)],y.p),C.aK,n)},
$S:68}
A.bWb.prototype={
$1(d){return this.b.$1(new A.bW8(this.a,d))},
$S:1}
A.bW8.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.bWa.prototype={
$1(d){return this.b.$1(new A.bW9(this.a,this.c,d))},
$S:1}
A.bW9.prototype={
$0(){var x=this.a
x.e=this.b.n(0,$.lG(),y.a)
x.f=this.c},
$S:0}
A.bWc.prototype={
$1(d){return this.b.$1(new A.bW7(this.a,d))},
$S:z+2}
A.bW7.prototype={
$0(){return this.a.c=this.b},
$S:0}
A.bWe.prototype={
$0(){return this.b.$1(new A.bW5(this.a,this.c))},
$S:0}
A.bW5.prototype={
$0(){this.a.r=!1
this.b.Y(0)},
$S:0}
A.bWd.prototype={
$0(){return this.b.$1(new A.bW6(this.a,this.c))},
$S:0}
A.bW6.prototype={
$0(){this.a.r=!0
this.b.Y(0)},
$S:0}
A.bWf.prototype={
$1(d){return this.b.$1(new A.bW4(this.a,this.c,d))},
$S:1}
A.bW4.prototype={
$0(){var x,w
this.a.r=!1
x=this.b
w=this.c
if(!x.L(0,w))x.E(0,w)},
$S:0}
A.bWg.prototype={
$1(d){return this.b.$1(new A.bW3(this.a,d))},
$S:14}
A.bW3.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.bWi.prototype={
$2(d,e){return this.b.$1(new A.bW1(this.a,d,e))},
$S:1116}
A.bW1.prototype={
$0(){var x=this.a
x.x=this.b
x.w=this.c},
$S:0}
A.bWh.prototype={
$0(){return this.b.$1(new A.bW2(this.a))},
$S:0}
A.bW2.prototype={
$0(){var x=this.a
x.w=x.x=null},
$S:0}
A.bWj.prototype={
$2(d,e){return this.b.$1(new A.bW0(this.a,d,e))},
$S:1117}
A.bW0.prototype={
$0(){var x=this.a,w=B.U(x.b,y.L)
w.push(new B.Yu(this.b,this.c))
return x.b=w},
$S:0}
A.bWk.prototype={
$1(d){return this.b.$1(new A.bW_(this.a,d))},
$S:12}
A.bW_.prototype={
$0(){var x,w,v,u,t=B.a([],y.F)
for(x=this.a,w=this.b,v=0;u=x.b,v<u.length;++v)if(v!==w)t.push(u[v])
return x.b=t},
$S:0}
A.bWm.prototype={
$0(){return B.ap(this.a,!0).S()},
$S:0}
A.bWo.prototype={
$0(){var x=0,w=B.t(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7
var $async$$0=B.o(function(c8,c9){if(c8===1){t.push(c9)
x=u}for(;;)switch(x){case 0:c2=s.a
if(c2.y){x=1
break}a6=C.f.C(s.b.a.a)
if(a6.length===0){s.c.sA(0,"Item name is required.")
x=1
break}a7=s.d
a8=a7==null
if(a8&&c2.c==null&&s.e.length!==0){B.K(s.f,"Choose the HSN code: it sets the GST for this item, and the item cannot be sold without it.",null)
x=1
break}r=a6
a9=B.bG(s.r.a.a,null)
q=a9==null?0:a9
b0=B.bG(s.w.a.a,null)
p=b0==null?0:b0
b1=c2.r
o=b1
if(b1)b2=null
else{a6=s.x
b2=B.U(a6,B.A(a6).c)}n=b2
a6=c2.r
m=!a6&&s.x.a===1?s.x.gM(0):null
b3=C.f.C(s.y.a.a)
l=b3.length===0?"unit":b3
if(a6){a6=s.z
b4=B.o2(a6,B.al(a6).c)}else b4=s.x
if(c2.x!=null&&s.e.length===0)B.K(s.f,"Photo upload needs a backend-linked sign-in \u2014 sign out and sign in again to attach photos.",null)
x=!a8&&s.Q!=null?3:5
break
case 3:a2=a7.ay
x=a2!=null&&s.e.length!==0?6:7
break
case 6:c2.y=!0
u=9
a6=s.e
a7=c2.f
a8=c2.d
if(a8){b5=B.bG(C.f.C(s.as.a.a),null)
if(b5==null)b5=0}else b5=0
x=12
return B.h(C.c4.b8J(o,n,m,a7,a8,a2,r,p,!0,b5,q,a6,l),$async$$0)
case 12:a7=s.f
x=a7.e!=null?13:14
break
case 13:x=15
return B.h(A.arB(a7,a6,a2,c2.c),$async$$0)
case 15:case 14:u=2
x=11
break
case 9:u=8
c3=t.pop()
i=B.Q(c3)
if(i instanceof B.at){k=i
c2.y=!1
i=s.f
if(i.e==null){x=1
break}B.K(i,k.a,null)
x=1
break}else throw c3
x=11
break
case 8:x=2
break
case 11:a6=c2.x
x=a6!=null?16:17
break
case 16:u=19
a7=c2.w
if(a7==null)a7="photo.jpg"
x=22
return B.h(C.c4.Fc(a6,a7,a2,s.e),$async$$0)
case 22:u=2
x=21
break
case 19:u=18
c4=t.pop()
a6=B.Q(c4)
if(a6 instanceof B.at){j=a6
a6=s.f
if(a6.e==null){x=1
break}B.K(a6,"Item saved, but the photo wasn't uploaded: "+j.a,null)}else throw c4
x=21
break
case 18:x=2
break
case 21:case 17:u=24
i=B.a([],y.O)
for(c2=c2.b,a6=c2.length,b7=0;b7<c2.length;c2.length===a6||(0,B.y)(c2),++b7){h=c2[b7]
a7=h.a
J.cr(i,new B.Yw(h.b,a7))}x=27
return B.h(C.c4.A_(a2,i,s.e),$async$$0)
case 27:u=2
x=26
break
case 24:u=23
c5=t.pop()
i=B.Q(c5)
if(i instanceof B.at){g=i
i=s.f
if(i.e==null){x=1
break}B.K(i,"Item saved, but alternate units didn't sync: "+g.a,null)}else throw c5
x=26
break
case 23:x=2
break
case 26:case 7:i=s.at
a2=i.n(0,$.eW().gK(),y.W)
i=i.n(0,$.ad(),y.S)
i=i==null?null:i.as
x=28
return B.h(a2.cZ(i==null?"":i),$async$$0)
case 28:i=s.f
if(i.e==null){x=1
break}B.ap(i,!0).S()
B.K(i,"Item updated in Product Master",null)
x=4
break
case 5:f=null
e=null
d=""
a0=c2.a
i=s.e
x=i.length!==0&&a0!=null?29:30
break
case 29:c2.y=!0
u=32
a6=c2.f
a7=c2.d
a8=a7?B.bG(C.f.C(s.as.a.a),null):null
x=35
return B.h(C.c4.aXh(o,n,a6,a7,r,p,a8,q,i,l,a0),$async$$0)
case 35:a1=c9
f=a1.a
e=a1.b
a6=s.f
x=a6.e!=null?36:37
break
case 36:x=38
return B.h(A.arB(a6,i,a1.a,c2.c),$async$$0)
case 38:case 37:a7=c2.x
x=a7!=null?39:40
break
case 39:a8=a1.a
b5=c2.w
x=41
return B.h(C.c4.Fc(a7,b5==null?"photo.jpg":b5,a8,i),$async$$0)
case 41:d=c9
case 40:x=m!=null?42:43
break
case 42:x=44
return B.h(C.c4.JR(a1.a,m,i),$async$$0)
case 44:case 43:x=c2.b.length!==0?45:46
break
case 45:u=48
a7=a1.a
a2=B.a([],y.O)
for(a8=c2.b,b5=a8.length,b7=0;b7<a8.length;a8.length===b5||(0,B.y)(a8),++b7){a3=a8[b7]
b8=a3.a
J.cr(a2,new B.Yw(a3.b,b8))}x=51
return B.h(C.c4.A_(a7,a2,i),$async$$0)
case 51:u=32
x=50
break
case 48:u=47
c6=t.pop()
i=B.Q(c6)
if(i instanceof B.at){a4=i
if(a6.e==null){x=1
break}B.K(a6,"Item created, but alternate units didn't sync: "+a4.a,null)}else throw c6
x=50
break
case 47:x=32
break
case 50:case 46:u=2
x=34
break
case 32:u=31
c7=t.pop()
i=B.Q(c7)
if(i instanceof B.at){a5=i
c2.y=!1
i=s.f
if(i.e==null){x=1
break}B.K(i,a5.a,null)
x=1
break}else throw c7
x=34
break
case 31:x=2
break
case 34:case 30:i=s.at
a2=$.eW()
b9=J.T(i.n(0,a2,y.j))
a2=a2.gK()
a6=y.W
a7=i.n(0,a2,a6)
a8=e
if(a8==null)a8="WH-"+(2000+b9)
b5=c2.f
b8=f
c0=d
c2=c2.d
c1=c2?B.bG(C.f.C(s.as.a.a),null):null
a7.E(0,B.c4W(b5,null,c2,"",c0,b8,null,r,"",null,q,p,c1,a8,b4,0,l,null,""))
a6=i.n(0,a2,a6)
i=i.n(0,$.ad(),y.S)
i=i==null?null:i.as
x=52
return B.h(a6.cZ(i==null?"":i),$async$$0)
case 52:i=s.f
if(i.e==null){x=1
break}B.ap(i,!0).S()
B.K(i,"Item added to Product Master",null)
case 4:case 1:return B.q(v,w)
case 2:return B.p(t.at(-1),w)}})
return B.r($async$$0,w)},
$S:2}
A.bO0.prototype={
$1(d){return d===C.q.cU(d)?C.q.a1(d,0):C.q.j(d)},
$S:187}
A.bO_.prototype={
$1(d){return this.amI(d)},
amI(d){var x=0,w=B.t(y.V),v,u=this,t,s,r,q
var $async$$1=B.o(function(e,f){if(e===1)return B.p(f,w)
for(;;)switch(x){case 0:s=B.a([],y.Y)
r=C.f.C(d)
if(r.length===0)r=null
q=J
x=3
return B.h(I.dd.b2a(20,r,u.a),$async$$1)
case 3:r=q.W(f)
while(r.m()){t=r.gv(r)
if(t.r)s.push(t)}v=s
x=1
break
case 1:return B.q(v,w)}})
return B.r($async$$1,w)},
$S:z+3}
A.bNY.prototype={
$1(d){return d.c},
$S:z+0}
A.bNZ.prototype={
$1(d){var x=B.a([],y.s),w=d.d
if((w==null?"":w).length!==0){w.toString
x.push(w)}w=d.a
x.push(w==null?"no GST rate yet":"GST "+B.j(this.a.$1(w))+"%")
return C.e.al(x," \xb7 ")},
$S:z+0}
A.bSn.prototype={
$3(d,e,f){var x=null
return new B.X(K.fd,B.Y(B.a([new N.kv(e,new A.bSo(f),x),C.aY,B.e(d,x,x,x,x,x,B.k($.d?C.w:C.t,x,x,x,12,C.F),x,x)],y.p),C.E,C.o,C.M),x)},
$S:1118}
A.bSo.prototype={
$1(d){return this.a.$0()},
$S:14}
A.bSm.prototype={
$0(){var x=this.b
return this.a.$1(x.gaq(x))},
$S:0}
A.bRZ.prototype={
$0(){var x=0,w=B.t(y.H),v,u=this,t,s,r
var $async$$0=B.o(function(d,e){if(d===1)return B.p(e,w)
for(;;)switch(x){case 0:x=3
return B.h($.aAJ.bB().ajL(C.Ca,!0),$async$$0)
case 3:s=e
r=s==null?null:J.AT(s.a)
if((r==null?null:r.c)==null){x=1
break}t=r.c
t.toString
u.a.$2(t,r.b)
case 1:return B.q(v,w)}})
return B.r($async$$0,w)},
$S:2}
A.bN0.prototype={
$1(d){var x=d==null?this.b:d
return this.a.$1(x)},
$S:7}
A.bN1.prototype={
$0(){return A.cC6(this.a,this.b,this.c)},
$S:0}
A.bOJ.prototype={
$0(){return B.ap(this.a,!0).S()},
$S:0}
A.bOK.prototype={
$0(){var x=0,w=B.t(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$$0=B.o(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:l=C.f.C(s.a.a.a)
if(J.T(l)===0){s.b.sA(0,"Category name is required.")
x=1
break}p=s.c
p.n(0,$.lG().gK(),y.m).E(0,l)
o=s.d
B.ap(o,!0).S()
s.e.$1(l)
p=p.n(0,$.ad(),y.S)
n=p==null?null:p.as
r=n==null?"":n
x=J.T(r)!==0?3:4
break
case 3:u=6
x=9
return B.h(C.c4.CY(l,r),$async$$0)
case 9:u=2
x=8
break
case 6:u=5
k=t.pop()
p=B.Q(k)
if(p instanceof B.at){q=p
if(o.e==null){x=1
break}B.K(o,"Category kept locally, but couldn't save to the server: "+q.a,null)}else throw k
x=8
break
case 5:x=2
break
case 8:case 4:case 1:return B.q(v,w)
case 2:return B.p(t.at(-1),w)}})
return B.r($async$$0,w)},
$S:2}
A.bML.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
A.bMM.prototype={
$0(){return A.cC5(this.a,this.b,this.c)},
$S:0}
A.bOH.prototype={
$0(){return B.ap(this.a,!0).S()},
$S:0}
A.bOI.prototype={
$0(){var x=this,w=C.f.C(x.a.a.a),v=A_.ee(x.b.a.a),u=x.c,t=x.d
B.H3(B.a([u,t],y.J))
if(w.length===0){u.sA(0,"Unit code is required.")
return}if(v==null||v<=0){t.sA(0,"Enter a conversion factor greater than 0.")
return}B.ap(x.e,!0).S()
x.f.$2(w,v)},
$S:0}
A.bNk.prototype={
$0(){return B.ap(this.a,!0).S()},
$S:0}
A.bNl.prototype={
$0(){var x=0,w=B.t(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$$0=B.o(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:p=s.a
o=$.ad()
n=y.S
m=p.n(0,o,n)
l=m==null?null:m.as
k=l==null?"":l
m=s.b.ay
x=m!=null&&J.T(k)!==0?3:4
break
case 3:u=6
x=9
return B.h(C.c4.D8(m,k),$async$$0)
case 9:u=2
x=8
break
case 6:u=5
j=t.pop()
p=B.Q(j)
if(p instanceof B.at){r=p
p=s.c
if(p.e==null){x=1
break}B.K(p,r.a,null)
x=1
break}else throw j
x=8
break
case 5:x=2
break
case 8:case 4:m=p.n(0,$.eW().gK(),y.W)
n=p.n(0,o,n)
p=n==null?null:n.as
x=10
return B.h(m.cZ(p==null?"":p),$async$$0)
case 10:p=s.c
if(p.e==null){x=1
break}B.ap(p,!0).S()
B.K(p,"Item removed from the item catalog",null)
case 1:return B.q(v,w)
case 2:return B.p(t.at(-1),w)}})
return B.r($async$$0,w)},
$S:2}
A.bSx.prototype={
$0(){return this.a.$1(!this.b)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.z7,B.dq)
x(A.amn,B.dj)
w(B.bC,[A.byt,A.by3,A.byj,A.byl,A.bym,A.byp,A.byo,A.byr,A.by5,A.by7,A.by6,A.by8,A.bya,A.by9,A.byb,A.by1,A.byc,A.bye,A.byd,A.byg,A.byh,A.bWl,A.bWb,A.bWa,A.bWc,A.bWf,A.bWg,A.bWk,A.bO0,A.bO_,A.bNY,A.bNZ,A.bSn,A.bSo,A.bN0])
w(B.cB,[A.by2,A.byf,A.byn,A.byq,A.bys,A.byk,A.bWn,A.bWi,A.bWj])
w(B.cm,[A.byi,A.by4,A.by_,A.by0,A.bW8,A.bW9,A.bW7,A.bWe,A.bW5,A.bWd,A.bW6,A.bW4,A.bW3,A.bW1,A.bWh,A.bW2,A.bW0,A.bW_,A.bWm,A.bWo,A.bSm,A.bRZ,A.bN1,A.bOJ,A.bOK,A.bML,A.bMM,A.bOH,A.bOI,A.bNk,A.bNl,A.bSx])})()
B.bA(b.typeUniverse,JSON.parse('{"z7":{"R":[],"f":[]},"amn":{"af":["z7"]}}'))
var y=(function rtii(){var x=B.C
return{q:x("M<co>"),K:x("bc<co>"),m:x("mN"),v:x("eE"),h:x("l<M<co>>"),g:x("l<bc<co>>"),J:x("l<cS>"),M:x("l<ab<~>>"),Y:x("l<eE>"),F:x("l<+code,factor(b,aQ)>"),O:x("l<+factor,uomCode(aQ,b)>"),s:x("l<b>"),p:x("l<f>"),V:x("i<eE>"),B:x("i<bM>"),a:x("i<b>"),j:x("i<co>"),L:x("+code,factor(b,aQ)"),R:x("fK"),N:x("b"),X:x("aJ<b>"),Z:x("co"),W:x("mq"),z:x("@"),S:x("bS?"),H:x("~")}})();(function constants(){var x=a.makeConstList
E.b0V=x(["Central (unassigned)"],y.s)
E.bm_=new B.aJ("hsn-note",y.X)
E.bme=new B.aJ("track-batches",y.X)})()};
(a=>{a["mDqYAiWoP670MzZxlxFcGhan2Ko="]=a.current})($__dart_deferred_initializers__);