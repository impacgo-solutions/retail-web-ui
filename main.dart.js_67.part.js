((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,X,E,F,T,Y,U,I,K,P,Z,V,G,H,Q,W,C={
i0(d){var x
switch(d.a){case 0:x="Daily"
break
case 1:x="Weekly"
break
case 2:x="Monthly"
break
case 3:x="Custom Range"
break
default:x=null}return x},
qZ(d,e){var x
if(d==null||d.length===0)return"Walk-in Customer"
x=e.h(0,d)
return x==null?d:x},
bTD(d,e){if(J.da(d.ghK(d)))return"\u2014"
return J.ba(d.ghK(d),new C.bTE(e),y.N).ar(0,", ")},
cdd(d){var x,w,v,u,t,s=A.aZ("^(\\d{1,2}):(\\d{2})\\s*([AaPp][Mm])$",!0,!1,!1).fd(B.h.F(d))
if(s==null)return null
x=s.b
w=x[1]
w.toString
v=A.cZ(w,null)
w=x[2]
w.toString
u=A.cZ(w,null)
t=x[3].toUpperCase()==="PM"
if(t&&v!==12)v+=12
return(!t&&v===12?0:v)*60+u},
cyC(d){var x,w,v=d.ay==="Open",u=v?"ongoing":d.w,t=d.r,s=C.cdd(t),r=new A.bn(Date.now(),0,!1),q=v?A.eH(r)*60+A.jN(r):C.cdd(d.w)
if(s==null||q==null)return t+" - "+u
x=q-s
if(x<0)x+=1440
w=B.r.bl(x,60)
v=""+B.r.aF(x,60)
return(w>0?""+w+"h "+v+"m":v+"m")+" ("+t+" - "+u+")"},
c3x(d,e){var x,w,v=A.l4(A.fk())
switch(d.a){case 0:x=new A.A8(v,v)
break
case 1:x=new A.A8(v.er(-6048e8),v)
break
case 2:x=new A.A8(v.er(-2592e9),v)
break
case 3:if(e==null)x=new A.A8(v,v)
else{x=e.a
x=A.ct(A.b7(x),A.b4(x),A.cC(x),0,0,0,0)
w=e.b
w=new A.A8(x,A.ct(A.b7(w),A.b4(w),A.cC(w),0,0,0,0))
x=w}break
default:x=null}return x},
a0y(d,e,f,g){return C.czC(d,e,f,g)},
czC(c8,c9,d0,d1){var x=0,w=A.t(y.d),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7
var $async$a0y=A.o(function(d2,d3){if(d2===1){t.push(d3)
x=u}for(;;)switch(x){case 0:b8=c8.m(0,$.af(),y.v)
b9=c8.m(0,$.iN(),y.U)
c0=c8.m(0,$.mq(),y.u)
c1=c8.m(0,$.M1(),y.e)
c2=c8.m(0,$.iP(),y.P)
c3=c8.m(0,$.pA(),y.r)
c4=c8.m(0,$.nn(),y.W)
c5=y.N
c6=A.A(c5,c5)
for(j=J.a0(c8.m(0,$.er(),y.l));j.n();){i=j.gB(j)
c6.l(0,i.a,i.b)}c5=A.A(c5,c5)
for(j=J.a0(c8.m(0,$.ft(),y.Y));j.n();){i=j.gB(j)
c5.l(0,i.a,i.c)}j=d0==null
if(j){i=b8==null?null:b8.a
h=i==null?"Cashier":i}else h=d0
g=new C.bQf(A.l4(A.fk()))
f=new C.bQg(d1)
i=J.b6(c0,new C.bQi(h,c9,f,g))
e=A.U(i,i.$ti.i("F.E"))
i=J.b6(c1,new C.bQh(h,c9,f,g))
d=A.U(i,i.$ti.i("F.E"))
i=A.al(d).i("ar<1>")
a0=i.i("F.E")
a1=A.U(new A.ar(d,new C.bQ2(),i),a0)
a2=A.U(new A.ar(d,new C.bQ3(),i),a0)
i=J.ci(c2)
a0=i.ct(c2,new C.bQ4(h))
a3=A.U(a0,a0.$ti.i("F.E"))
a0=A.al(a3).i("ar<1>")
a4=A.U(new A.ar(a3,new C.bQj(c9,f,g),a0),a0.i("F.E"))
a5=a3.length===0?null:B.e.i0(a3,new C.bQ7(),new C.bQ8(a3))
a6=B.e.bd(a4,0,new C.bQ9())
s=B.e.bd(a4,0,new C.bQa())
r=B.e.bd(a4,0,new C.bQb())
q=B.e.bd(a4,0,new C.bQc())
p=B.e.bd(a4,0,new C.bQd())
o=B.e.bd(a4,0,new C.bQe())
a0=c9===D.kb
x=a0?3:5
break
case 3:a7=b8==null
n=a7?null:b8.as
if(n==null)n=""
if(!j){j=A.cB(i.ct(c2,new C.bQ5(h)))
m=j==null?null:j.cy}else m=a7?null:b8.ax
x=n.length!==0&&m!=null?6:7
break
case 6:x=8
return A.h(B.eF.zv(m,J.AB(b9),n),$async$a0y)
case 8:a8=d3
a9=a8.a
s=a9
b0=a8.e
r=b0
b1=a8.c
q=b1
b2=a8.r
p=b2
o=a9+b1+b0+b2
case 7:x=4
break
case 5:a7=b8==null
b3=a7?null:b8.as
n=b3==null?"":b3
if(!j){j=A.cB(i.ct(c2,new C.bQ6(h)))
b4=j==null?null:j.cy}else b4=a7?null:b8.ax
m=b4
x=J.S(n)!==0&&m!=null?9:10
break
case 9:u=12
l=C.c3x(c9,d1)
j=l.a
i=l.b
x=15
return A.h(X.n2.En(m,j,J.AB(b9),i,n),$async$a0y)
case 15:k=d3
s=k.c
r=k.r
q=k.e
p=k.x
o=k.b
u=2
x=14
break
case 12:u=11
c7=t.pop()
if(!(A.Q(c7) instanceof A.av))throw c7
x=14
break
case 11:x=2
break
case 14:case 10:case 4:if(a0)b6=a5==null?"-":C.cyC(a5)
else{b7=a4.length
j=b7===1?"":"s"
b6=""+b7+" shift"+j+" worked"}switch(c9.a){case 0:j=Q.d0(A.fk())
break
case 1:j="Last 7 days"
break
case 2:j="Last 30 days"
break
case 3:j=d1==null?"Custom range":Q.d0(B.e.gM(d1.a.jG().split("T")))+" - "+Q.d0(B.e.gM(d1.b.jG().split("T")))
break
default:j=null}i=J.M5(b9)
a0=J.c4R(b9)
a7=a5==null?"\u2014":a5.d+" \xb7 "+a5.e
v=new C.a2m(c9,j,h,i+" \xb7 "+a0,a7,b6,a6,s,r,q,p,o,J.S(c3),c4,e,a1,a2,c6,c5)
x=1
break
case 1:return A.q(v,w)
case 2:return A.p(t.at(-1),w)}})
return A.r($async$a0y,w)},
yH:function yH(d,e){this.a=d
this.b=e},
a2m:function a2m(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){var _=this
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
_.ch=t
_.CW=u
_.cx=v},
aus:function aus(){},
aut:function aut(){},
auw:function auw(){},
auv:function auv(){},
auy:function auy(){},
auu:function auu(){},
auz:function auz(){},
aux:function aux(){},
auA:function auA(){},
bTE:function bTE(d){this.a=d},
bQf:function bQf(d){this.a=d},
bQg:function bQg(d){this.a=d},
bQi:function bQi(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bQh:function bQh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bQj:function bQj(d,e,f){this.a=d
this.b=e
this.c=f},
bQ2:function bQ2(){},
bQ3:function bQ3(){},
bQ4:function bQ4(d){this.a=d},
bQ7:function bQ7(){},
bQ8:function bQ8(d){this.a=d},
bQ9:function bQ9(){},
bQa:function bQa(){},
bQb:function bQb(){},
bQc:function bQc(){},
bQd:function bQd(){},
bQe:function bQe(){},
bQ5:function bQ5(d){this.a=d},
bQ6:function bQ6(d){this.a=d},
LO(d,e,f,g,h){return C.cBA(d,e,f,g,h)},
cBA(d,e,f,g,h){var x=0,w=A.t(y.H),v,u,t,s,r
var $async$LO=A.o(function(i,j){if(i===1)return A.p(j,w)
for(;;)switch(x){case 0:x=3
return A.h(C.a0y(e,f,g,h),$async$LO)
case 3:r=j
if(d.e==null){x=1
break}u=C.i0(f)
u=A.aR(u.toLowerCase()," ","_")
t=f===D.di?r.b:C.i0(f)
s=A.O(null,!1,null,null,null,null,null,"Close",new C.bSt(d),B.C,B.aa)
A.bx(d,new C.Vd(r,null),A.a([s,A.O(null,!1,null,null,null,A.bz("printer",$.d?B.v:B.t,14),null,"Print",new C.bSu(d),B.C,B.aa),A.O(null,!1,null,null,null,N.fg,null,"Download PDF",new C.bSv(d,r,"cashier_report_"+u+".pdf"),B.C,B.a8)],y.p),t+" Cashier Report \u2014 PDF Preview",B.bG,y.z)
case 1:return A.q(v,w)}})
return A.r($async$LO,w)},
LN(d,e,f,g,h){return C.cBz(d,e,f,g,h)},
cBz(d,e,f,g,h){var x=0,w=A.t(y.H),v,u,t,s
var $async$LN=A.o(function(i,j){if(i===1)return A.p(j,w)
for(;;)switch(x){case 0:x=3
return A.h(C.a0y(e,f,g,h),$async$LN)
case 3:s=j
if(d.e==null){x=1
break}u=C.i0(f)
u=A.aR(u.toLowerCase()," ","_")
t=f===D.di?s.b:C.i0(f)
A.bx(d,new C.ae4(s,null),A.a([A.O(null,!1,null,null,null,null,null,"Close",new C.bSr(d),B.C,B.aa),A.O(null,!1,null,null,null,N.fg,null,"Download .xlsx",new C.bSs(d,s,"cashier_report_"+u+".xlsx"),B.C,B.hL)],y.p),t+" Cashier Report \u2014 Excel Preview",B.bG,y.z)
case 1:return A.q(v,w)}})
return A.r($async$LN,w)},
cdH(d){var x,w,v,u,t,s,r=null,q=d.c,p=d.d,o=d.e,n=A.e(q+" \xb7 "+p+" \xb7 "+o,r,r,r,r,r,A.k($.d?B.E:B.D,r,r,r,13,B.n).aA(12.5),r,r),m=$.d,l=m?B.au:B.ax,k=A.aW(m?B.U:B.Y,B.K,1),j=A.at(14),i=A.e("SUMMARY",r,r,r,r,r,A.k(m?B.E:B.D,r,r,r,12,B.am),r,r),h=d.r,g=d.w,f=y.o
g=A.a([new A.Y("Date",d.b,!1),new A.Y("Branch",p,!1),new A.Y("Cashier",q,!1),new A.Y("Counter",o,!1),new A.Y("Shift Timings",d.f,!1),new A.Y("Opening Float",A.D(h),!1),new A.Y("Cash Sales",A.D(g),!1),new A.Y("UPI Sales",A.D(d.x),!1),new A.Y("Card Sales",A.D(d.y),!1),new A.Y("Wallet Sales",A.D(d.z),!1),new A.Y("Expected Drawer Total (Cash)",A.D(h+g),!1),new A.Y("Total Sales",A.D(d.Q),!1),new A.Y("No. of Bills",""+d.ax.length,!1),new A.Y("No. of Returns & Exchanges",""+(d.ay.length+d.ch.length),!1),new A.Y("Held Bills",""+d.as,!1)],f)
q=A.e("GST / TAX SUMMARY",r,r,r,r,r,A.k($.d?B.E:B.D,r,r,r,12,B.am),r,r)
f=A.a([new A.Y("Gross Sales (MRP)",A.D(d.gOJ()),!1),new A.Y("Discounts",A.D(d.gW9()),!1),new A.Y("Taxable Value",A.D(d.gyA()-d.gz7()),!1),new A.Y("CGST",A.D(d.gV8()),!1),new A.Y("SGST",A.D(d.gP5()),!1)],f)
if(d.gyg()>0)f.push(new A.Y("IGST",A.D(d.gyg()),!1))
f.push(new A.Y("Total GST",A.D(d.gz7()),!1))
f.push(new A.Y("Net Sales (Bills)",A.D(d.gyA()),!1))
p=A.e("DENOMINATION FINAL COUNT (AFTER CLOSING)",r,r,r,r,r,A.k($.d?B.E:B.D,r,r,r,12,B.am),r,r)
if(d.glc().length===0)o=A.e("No cash denominations counted yet.",r,r,r,r,r,A.k($.d?B.V:B.T,r,1.5,r,13.5,B.n),r,r)
else{o=A.a([],y.p)
for(m=d.glc(),h=m.length,x=0;x<m.length;m.length===h||(0,A.y)(m),++x){w=m[x]
v=$.d
u=v?B.ap:B.J
t=new A.aK(v?B.U:B.Y,1,B.K,-1)
s=new A.bk(6,6)
v=v?B.v:B.t
o.push(A.T(r,A.e("\u20b9"+w.a+" \xd7 "+w.b,r,r,r,r,r,new A.B(!0,v,r,"Inter",r,r,11.8,B.H,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),r,r),B.y,r,r,new A.a_(u,r,new A.bK(t,t,t,t),new A.dl(s,s,s,s),r,r,B.F),r,r,r,r,V.u5,r,r,r))}o=A.cf(B.aF,o,B.b2,8,8)}m=y.p
return A.I(A.a([n,B.at,A.T(r,A.I(A.a([i,B.aT,new A.dZ(g,2,r),B.at,q,B.aT,new A.dZ(f,2,r),B.at,p,B.b1,o],m),B.A,r,B.o,B.L),B.y,r,r,new A.a_(l,r,k,j,r,r,B.F),r,r,r,r,B.dv,r,r,1/0)],m),B.A,r,B.o,B.L)},
bSt:function bSt(d){this.a=d},
bSu:function bSu(d){this.a=d},
bSv:function bSv(d,e,f){this.a=d
this.b=e
this.c=f},
bSr:function bSr(d){this.a=d},
bSs:function bSs(d,e,f){this.a=d
this.b=e
this.c=f},
Vd:function Vd(d,e){this.c=d
this.a=e},
ae5:function ae5(){var _=this
_.f=_.e=_.d=!1
_.c=_.a=_.x=_.w=_.r=null},
b2Q:function b2Q(d){this.a=d},
b2P:function b2P(d){this.a=d},
b2R:function b2R(d){this.a=d},
b2O:function b2O(d){this.a=d},
b2S:function b2S(d){this.a=d},
b2N:function b2N(d){this.a=d},
b2I:function b2I(d,e,f){this.a=d
this.b=e
this.c=f},
b2H:function b2H(d,e,f){this.a=d
this.b=e
this.c=f},
b2M:function b2M(d,e,f){this.a=d
this.b=e
this.c=f},
b2L:function b2L(d,e,f){this.a=d
this.b=e
this.c=f},
b2K:function b2K(d,e,f){this.a=d
this.b=e
this.c=f},
b2J:function b2J(d,e,f){this.a=d
this.b=e
this.c=f},
ae4:function ae4(d,e){this.c=d
this.a=e},
cde(d){var x=A.aR(d,"\u2013","-")
x=A.aR(x,"\u2014","-")
x=A.aR(x,"\u2019","'")
x=A.aR(x,"\u2018","'")
x=A.aR(x,"\u201c",'"')
x=A.aR(x,"\u201d",'"')
return A.aR(x,"\xd7","x")},
bR5(d){var x=0,w=A.t(y.H),v,u,t
var $async$bR5=A.o(function(e,f){if(e===1)return A.p(f,w)
for(;;)switch(x){case 0:t=E.Gr(null)
t.ud(T.PR(new C.bR6(d,new C.bR7(),new C.bR8()),null,null,null,F.k3))
x=2
return A.h(t.hT(0),$async$bR5)
case 2:v=f
u=C.i0(d.a)
U.qY("cashier_report_"+A.aR(u.toLowerCase()," ","_")+".pdf",v,"application/pdf")
return A.q(null,w)}})
return A.r($async$bR5,w)},
cdO(d,e){var x=null,w=d?$.c4s():H.dN
return G.mz(w,e,G.MP($.c4u(),H.mW),x,!1,!1,H.cz,x,x,x,H.e1,!1,x,H.dA,x,0,x,x,H.cM,H.r7)},
cAa(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e="Cashier Report",d={},a0=G.a4k(new A.wS().bD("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")),a1=a0.EP()
a1.toString
a0.Nm(a1,e)
a0.oP(e)
x=a0.x.h(0,e)
x.kW(0,26)
x.kW(1,22)
x.kW(2,34)
x.kW(3,16)
x.kW(4,18)
x.kW(5,18)
d.a=0
w=new C.bR0(x)
v=new C.bR3(d,x,w)
u=new C.bR2(d,w)
t=new C.bR_(d)
s=new C.bR4(d,v,w,t)
a1=a2.a
v.$3$bold$fontSize(C.i0(a1)+" Cashier Report",!0,16)
r=a2.c
q=a2.d
p=a2.e
v.$4$bold$color$fontSize(r+" \xb7 "+q+" \xb7 "+p,!1,$.c4v(),10)
t.$0()
o=$.c4t()
v.$3$bold$color("SUMMARY",!0,o)
u.$2("Date",a2.b)
u.$2("Branch",q)
u.$2("Cashier",r)
u.$2("Counter",p)
u.$2("Shift Timings",a2.f)
p=a2.r
u.$2("Opening Float",A.D(p))
r=a2.w
u.$2("Cash Sales",A.D(r))
u.$2("UPI Sales",A.D(a2.x))
u.$2("Card Sales",A.D(a2.y))
u.$2("Wallet Sales",A.D(a2.z))
u.$2("Expected Drawer Total (Cash)",A.D(p+r))
u.$2("Total Sales",A.D(a2.Q))
r=a2.ax
u.$2("No. of Bills",""+r.length)
p=a2.ay
q=a2.ch
u.$2("No. of Returns & Exchanges",""+(p.length+q.length))
u.$2("Held Bills",""+a2.as)
if(a2.glc().length!==0){n=a2.glc()
u.$2("Denomination Final Count",new A.ax(n,new C.bR1(),A.al(n).i("ax<1,c>")).ar(0,"  "))}t.$0()
v.$3$bold$color("GST / TAX SUMMARY",!0,o)
u.$2("Gross Sales (MRP)",A.D(a2.gOJ()))
u.$2("Discounts",A.D(a2.gW9()))
u.$2("Taxable Value",A.D(a2.gyA()-a2.gz7()))
u.$2("CGST",A.D(a2.gV8()))
u.$2("SGST",A.D(a2.gP5()))
if(a2.gyg()>0)u.$2("IGST",A.D(a2.gyg()))
u.$2("Total GST",A.D(a2.gz7()))
u.$2("Net Sales (Bills)",A.D(a2.gyA()))
t.$0()
o=r.length
n=y.E
m=A.a([],n)
for(l=r.length,k=a2.CW,j=a2.cx,i=y.s,h=0;h<r.length;r.length===l||(0,A.y)(r),++h){g=r[h]
m.push(A.a([g.gac(g),C.qZ(g.gf9(),k),C.bTD(g,j),A.D(g.gfW()),g.gfU(g)],i))}s.$3("BILLS ("+o+")",D.aXD,m)
r=p.length
o=A.a([],n)
for(m=p.length,h=0;h<p.length;p.length===m||(0,A.y)(p),++h){f=p[h]
o.push(A.a([f.a,C.qZ(f.d,k),f.b,f.f,A.D(f.w),f.y],i))}s.$3("RETURNS ("+r+")",D.b0e,o)
r=q.length
n=A.a([],n)
for(p=q.length,h=0;h<q.length;q.length===p||(0,A.y)(q),++h){f=q[h]
n.push(A.a([f.a,C.qZ(f.d,k),f.b,f.f,A.D(f.w)],i))}s.$3("EXCHANGES ("+r+")",D.aQT,n)
r=a0.dx
r===$&&A.b()
r=new G.Io(a0,A.A(y.N,y.c),A.a([],y.T),r).Gs()
r.toString
a1=C.i0(a1)
U.qY("cashier_report_"+A.aR(a1.toLowerCase()," ","_")+".xlsx",new Uint8Array(A.f5(r)),"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")},
bR7:function bR7(){},
bR8:function bR8(){},
bR6:function bR6(d,e,f){this.a=d
this.b=e
this.c=f},
bR0:function bR0(d){this.a=d},
bR3:function bR3(d,e,f){this.a=d
this.b=e
this.c=f},
bR2:function bR2(d,e){this.a=d
this.b=e},
bR_:function bR_(d){this.a=d},
bR4:function bR4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bR1:function bR1(){},
caw(d,e,f){return new C.acC(f,e,new C.acD(),d)},
aW6:function aW6(d,e){this.a=d
this.b=e},
aW7:function aW7(d,e){this.a=d
this.b=e},
YD:function YD(d,e,f){this.a=d
this.b=e
this.c=f},
acD:function acD(){this.b=this.a=0},
acC:function acC(d,e,f,g){var _=this
_.f=d
_.w=e
_.z=f
_.b=g
_.a=null},
aop:function aop(){}},D,M,O,R,L,S,N,A_
J=c[1]
A=c[0]
B=c[2]
X=c[201]
E=c[106]
F=c[216]
T=c[100]
Y=c[232]
U=c[107]
I=c[99]
K=c[95]
P=c[264]
Z=c[98]
V=c[215]
G=c[89]
H=c[229]
Q=c[124]
W=c[174]
C=a.updateHolder(c[69],C)
D=c[256]
M=c[81]
O=c[230]
R=c[235]
L=c[239]
S=c[122]
N=c[254]
A_=c[237]
C.yH.prototype={
R(){return"ReportPeriod."+this.b}}
C.a2m.prototype={
glc(){var x=J.wI(this.at)
x=x.ct(x,new C.aus()).aE(0)
B.e.dL(x,new C.aut())
return x},
gOJ(){return B.e.bd(this.ax,0,new C.auw())},
gW9(){return B.e.bd(this.ax,0,new C.auv())},
gyA(){return B.e.bd(this.ax,0,new C.auy())},
gV8(){return B.e.bd(this.ax,0,new C.auu())},
gP5(){return B.e.bd(this.ax,0,new C.auz())},
gyg(){return B.e.bd(this.ax,0,new C.aux())},
gz7(){return B.e.bd(this.ax,0,new C.auA())}}
C.Vd.prototype={
V(){return new C.ae5()}}
C.ae5.prototype={
H(d){var x,w,v,u,t,s=this,r=null,q=s.a.c,p=C.cdH(q),o=A.e("DETAILS",r,r,r,r,r,A.k($.d?B.E:B.D,r,r,r,12,B.am),r,r),n=q.ax,m=n.length,l=s.d
if(m===0)n=A.a([A.e("No bills in this period.",r,r,r,r,r,A.k($.d?B.V:B.T,r,1.5,r,13.5,B.n),r,r)],y.p)
else{x=A.a([],y.p)
for(w=n.length,v=0;v<n.length;n.length===w||(0,A.y)(n),++v)x.push(s.atz(n[v]))
n=x}n=s.R1(m,new C.b2Q(s),l,n,"Bills")
l=q.ay
m=l.length
x=s.e
if(m===0)l=A.a([A.e("No returns in this period.",r,r,r,r,r,A.k($.d?B.V:B.T,r,1.5,r,13.5,B.n),r,r)],y.p)
else{w=A.a([],y.p)
for(u=l.length,v=0;v<l.length;l.length===u||(0,A.y)(l),++v)w.push(s.aKf(l[v]))
l=w}l=s.R1(m,new C.b2R(s),x,l,"Returns")
x=q.ch
m=x.length
w=s.f
if(m===0)x=A.a([A.e("No exchanges in this period.",r,r,r,r,r,A.k($.d?B.V:B.T,r,1.5,r,13.5,B.n),r,r)],y.p)
else{u=A.a([],y.p)
for(t=x.length,v=0;v<x.length;x.length===t||(0,A.y)(x),++v)u.push(s.axJ(x[v]))
x=u}return A.I(A.a([p,W.cl,o,B.aT,n,B.b1,l,B.b1,s.R1(m,new C.b2S(s),w,x,"Exchanges")],y.p),B.A,r,B.o,B.L)},
R1(d,e,f,g,h){var x,w=null,v=$.d,u=A.aW(v?B.U:B.Y,B.K,1),t=A.at(8),s=v?B.au:B.ax,r=f?0.5:0,q=y.p
r=A.V(A.a([A.c54(A.bz("chevdown",v?B.V:B.T,14),B.fp,r),B.aR,A.e(h,w,w,w,w,w,A.k(w,w,w,w,11.8,B.H).aA(13),w,w)],q),B.B,B.o,B.u)
x=A.at(20)
q=A.a([A.bH(A.bw(w,A.T(w,A.V(A.a([r,A.T(w,A.e(""+d,w,w,w,w,w,D.beq,w,w),B.y,w,w,new A.a_(B.a7,w,w,x,w,w,B.F),w,w,w,w,D.a5Q,w,w,w)],q),B.B,B.bX,B.u),B.y,s,w,w,w,w,w,w,A_.jq,w,w,w),B.af,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,e,w,w,w),B.an,w,w,w,w)],q)
if(f)q.push(new A.a2(D.a4O,A.I(g,B.A,w,B.o,B.L),w))
return A.T(w,A.I(q,B.A,w,B.o,B.L),B.c0,w,w,new A.a_(w,w,u,t,w,w,B.F),w,w,w,w,w,w,w,w)},
atz(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.r===d.gac(d),n=$.d?B.U:B.Y,m=A.e(d.gac(d)+" \xb7 "+C.qZ(d.gf9(),q.a.c.CW),p,p,p,p,p,A.k(p,p,p,p,11.8,B.H),p,p),l=C.bTD(d,q.a.c.cx)
l=A.e(l,p,2,B.a2,p,p,A.k($.d?B.E:B.D,p,p,p,11,B.n),p,p)
x=d.ge_(d)
w=d.gfU(d)
v=y.p
v=A.a([A.bH(A.bw(p,A.T(p,A.V(A.a([A.aC(A.I(A.a([m,B.cX,l,B.cX,A.e(x+" \xb7 "+w,p,p,p,p,p,A.k($.d?B.E:B.D,p,p,p,13,B.n).aA(11),p,p)],v),B.A,p,B.o,B.L),1),B.aI,A.e(A.D(d.gfW()),p,p,p,p,p,A.k(p,p,p,p,11.8,B.H),p,p)],v),B.A,B.o,B.u),B.y,p,p,new A.a_(p,p,new A.bK(new A.aK(n,1,B.K,-1),B.N,B.N,B.N),p,p,p,B.F),p,p,p,p,D.tY,p,p,p),B.af,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.b2I(q,o,d),p,p,p),B.an,p,p,p,p)],v)
if(o){n=$.d?B.au:B.ax
m=A.at(6)
l=d.gdR()
x=A.D(d.gOI())
w=A.D(d.gKA())
u=A.D(d.gNw())
t=A.D(d.gfW())
s=d.gfU(d)
r=d.gaM(d)
v.push(A.T(p,A.e(""+l+" items \xb7 MRP "+x+" \xb7 Discount "+w+" \xb7 GST "+u+" \xb7 Net "+t+" \xb7 Paid via "+s+", "+r+".",p,p,p,p,p,A.k($.d?B.E:B.D,p,p,p,13,B.n).aA(11.5),p,p),B.y,p,p,new A.a_(n,p,p,m,p,p,B.F),p,p,p,L.hp,B.fq,p,p,1/0))}return A.I(v,B.B,p,B.o,B.L)},
aKf(d){var x,w,v,u,t=null,s=d.a,r=this.w===s,q=$.d?B.U:B.Y
s=A.e(s+" \xb7 "+C.qZ(d.d,this.a.c.CW),t,t,t,t,t,A.k(t,t,t,t,11.8,B.H),t,t)
x=d.f
w=A.e(x,t,2,B.a2,t,t,A.k($.d?B.E:B.D,t,t,t,11,B.n),t,t)
v=d.y
u=y.p
u=A.a([A.bH(A.bw(t,A.T(t,A.V(A.a([A.aC(A.I(A.a([s,B.cX,w,B.cX,A.e("against "+d.b+" \xb7 "+v,t,t,t,t,t,A.k($.d?B.E:B.D,t,t,t,13,B.n).aA(11),t,t)],u),B.A,t,B.o,B.L),1),B.aI,A.e(A.D(d.w),t,t,t,t,t,A.k(t,t,t,t,11.8,B.H),t,t)],u),B.A,B.o,B.u),B.y,t,t,new A.a_(t,t,new A.bK(new A.aK(q,1,B.K,-1),B.N,B.N,B.N),t,t,t,B.F),t,t,t,t,D.tY,t,t,t),B.af,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.b2M(this,r,d),t,t,t),B.an,t,t,t,t)],u)
if(r){s=$.d
q=s?B.au:B.ax
w=A.at(6)
u.push(A.T(t,A.e(x+" \xd7 "+d.r+" \u2014 Reason: "+d.x+". Refunded as "+v+".",t,t,t,t,t,A.k(s?B.E:B.D,t,t,t,13,B.n).aA(11.5),t,t),B.y,t,t,new A.a_(q,t,t,w,t,t,B.F),t,t,t,L.hp,B.fq,t,t,1/0))}return A.I(u,B.B,t,B.o,B.L)},
axJ(d){var x,w,v=null,u=d.a,t=this.x===u,s=$.d?B.U:B.Y
u=A.e(u+" \xb7 "+C.qZ(d.d,this.a.c.CW),v,v,v,v,v,A.k(v,v,v,v,11.8,B.H),v,v)
x=A.e(d.y,v,2,B.a2,v,v,A.k($.d?B.E:B.D,v,v,v,11,B.n),v,v)
w=y.p
w=A.a([A.bH(A.bw(v,A.T(v,A.V(A.a([A.aC(A.I(A.a([u,B.cX,x,B.cX,A.e("against "+d.b,v,v,v,v,v,A.k($.d?B.E:B.D,v,v,v,13,B.n).aA(11),v,v)],w),B.A,v,B.o,B.L),1),B.aI,A.e(A.D(d.w),v,v,v,v,v,A.k(v,v,v,v,11.8,B.H),v,v)],w),B.A,B.o,B.u),B.y,v,v,new A.a_(v,v,new A.bK(new A.aK(s,1,B.K,-1),B.N,B.N,B.N),v,v,v,B.F),v,v,v,v,D.tY,v,v,v),B.af,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,new C.b2K(this,t,d),v,v,v),B.an,v,v,v,v)],w)
if(t){u=$.d
s=u?B.au:B.ax
x=A.at(6)
w.push(A.T(v,A.e(d.f+" \xd7 "+d.r+" \u2014 Reason: "+d.x+". Recorded as an exchange.",v,v,v,v,v,A.k(u?B.E:B.D,v,v,v,13,B.n).aA(11.5),v,v),B.y,v,v,new A.a_(s,v,v,x,v,v,B.F),v,v,v,L.hp,B.fq,v,v,1/0))}return A.I(w,B.B,v,B.o,B.L)}}
C.ae4.prototype={
H(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.c,j=C.cdH(k),i=k.ax,h=i.length
h=A.e("BILLS ("+h+")",l,l,l,l,l,A.k($.d?B.E:B.D,l,l,l,12,B.am),l,l)
x=y.E
w=A.a([],x)
for(v=i.length,u=k.CW,t=k.cx,s=y.s,r=0;r<i.length;i.length===v||(0,A.y)(i),++r){q=i[r]
w.push(A.a([q.gac(q),C.qZ(q.gf9(),u),C.bTD(q,t),A.D(q.gfW()),q.gfU(q)],s))}i=m.Ro(D.aWH,D.b9d,w)
w=k.ay
v=w.length
v=A.e("RETURNS ("+v+")",l,l,l,l,l,A.k($.d?B.E:B.D,l,l,l,12,B.am),l,l)
t=A.a([],x)
for(p=w.length,r=0;r<w.length;w.length===p||(0,A.y)(w),++r){o=w[r]
t.push(A.a([o.a,C.qZ(o.d,u),o.b,o.f,A.D(o.w),o.y],s))}w=m.Ro(D.b05,D.Sc,t)
t=k.ch
p=t.length
p=A.e("EXCHANGES ("+p+")",l,l,l,l,l,A.k($.d?B.E:B.D,l,l,l,12,B.am),l,l)
x=A.a([],x)
for(n=t.length,r=0;r<t.length;t.length===n||(0,A.y)(t),++r){o=t[r]
x.push(A.a([o.a,C.qZ(o.d,u),o.b,o.f,A.D(o.w)],s))}return A.I(A.a([j,W.cl,h,B.b1,i,B.dz,v,B.b1,w,B.dz,p,B.b1,m.Ro(D.aZU,D.Sc,x)],y.p),B.A,l,B.o,B.L)},
Ro(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=null
if(f.length===0){x=$.d
w=A.aW(x?B.U:B.Y,B.K,1)
v=A.at(8)
return A.T(B.ak,A.e("Nothing to show for this period.",l,l,l,l,l,A.k(x?B.V:B.T,l,1.5,l,13.5,B.n),l,l),B.y,l,l,new A.a_(l,l,w,v,l,l,B.F),l,l,l,l,V.nL,l,l,l)}x=A.aW($.d?B.U:B.Y,B.K,1)
w=A.at(8)
v=A.A(y.S,y.w)
for(u=d.length,t=0;t<u;++t)v.l(0,t,N.hR)
s=y.p
r=A.a([],s)
for(t=0;t<u;++t){q=d[t]
p=$.d?B.V:B.T
p=new A.B(!0,p,l,"Inter",l,l,12,B.H,l,0.3,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l).ak(B.J)
r.push(new A.a2(B.i6,A.e(q,l,l,l,l,l,p,e.q(0,t)?B.bJ:B.ch,l),l))}u=A.a([new S.i2(N.n_,r)],y.V)
for(o=0;o<f.length;++o){if((o&1)===0)r=$.d?B.ap:B.J
else r=$.d?B.au:B.ax
q=A.a([],s)
for(t=0;p=f[o],t<p.length;++t){p=p[t]
n=$.d?B.v:B.t
m=e.q(0,t)?B.bJ:B.ch
q.push(new A.a2(B.i6,A.e(p,l,l,l,l,l,new A.B(!0,n,l,"Inter",l,l,13.5,B.n,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l),m,l),l))}u.push(new S.i2(new A.a_(r,l,l,l,l,l,B.F),q))}return A.T(l,S.Tf(u,v,N.mq),B.c0,l,l,new A.a_(l,l,x,w,l,l,B.F),l,l,l,l,l,l,l,l)}}
C.aW6.prototype={
R(){return"WrapAlignment."+this.b}}
C.aW7.prototype={
R(){return"WrapCrossAlignment."+this.b}}
C.YD.prototype={}
C.acD.prototype={
ee(d){this.a=d.a
this.b=d.b},
nU(d){var x=new C.acD()
x.a=this.a
x.b=this.b
return x},
j(d){return A.N(this).j(0)+" first:"+this.a+" last:"+this.b}}
C.acC.prototype={
gmR(){return!0},
grE(){return this.z.b<this.b.length},
a4M(d){switch(0){case 0:return d.a.c}},
a4C(d){switch(0){case 0:return d.a.d}},
aza(d,e){switch(0){case 0:return new E.jM(d,e)}},
ayL(d,e,f){var x=e-f
switch(0){case 0:return d?x:0}},
e6(b3,b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=this,b1=b0.b,b2=b1.length
if(b2===0||b0.z.a>=b2){b0.a=new E.fJ(0,0,B.r.aK(0,b4.a,b4.b),B.r.aK(0,b4.c,b4.d))
return}x=E.Gq(b3)
switch(0){case 0:w=b4.b
v=new E.fF(0,w,0,1/0)
u=x===F.qX
break}t=A.a([],y.q)
s=A.A(y.j,y.S)
for(b2=b0.z,r=B.e.hh(b1,b2.a),q=r.length,p=b0.f,o=b0.w,n=0,m=0,l=0,k=0,j=0,i=0;i<r.length;r.length===q||(0,A.y)(r),++i){h=r[i]
h.e6(b3,v,!0)
g=b0.a4M(h)
g.toString
f=b0.a4C(h)
f.toString
if(j>0&&l+p+g>w){n=Math.max(n,l)
m+=k
if(t.length!==0)m+=o
t.push(new C.YD(l,k,j))
l=0
k=0
j=0}l+=g
if(j>0)l+=p
k=Math.max(k,f);++j
s.l(0,h,t.length)}if(j>0){n=Math.max(n,l)
m+=k
if(t.length!==0)m+=o
t.push(new C.YD(l,k,j))}e=t.length
switch(0){case 0:r=b4.be(new E.jM(n,m))
d=r.a
a0=r.b
b0.a=new E.fJ(0,0,d,a0)
break}Math.max(0,a0-m)
switch(0){case 0:break}r=b2.a
b2.b=r
for(q=a0+0.01,a1=r,a2=a0,a3=0;a3<e;++a3){a4=t[a3]
k=a4.b
Math.max(0,d-a4.a)
switch(0){case 0:break}a5=u?d:0
a6=a2-k
a2=a6
if(a2<-0.01||a2+k>q)break
for(r=B.e.hh(b1,a1),g=r.length,i=0;i<r.length;r.length===g||(0,A.y)(r),++i){h=r[i]
if(s.h(0,h)!==a3)break;++a1
a7=b0.a4M(h)
f=b0.a4C(h)
f.toString
a8=b0.ayL(!0,k,f)
if(u){a7.toString
a5-=a7}f=b0.aza(a5,a2+a8)
a9=h.a
h.a=new E.fJ(f.a,f.b,a9.c,a9.d)
if(u)a5-=p
else{a7.toString
a5+=a7+p}}a2-=o
a2=a2
b2.b=a1}},
fg(d){var x,w,v,u,t,s=this
s.l1(d)
x=d.b
x.fE()
w=new A.c0(new Float64Array(16))
w.d4()
v=s.a
w.dF(v.a,v.b,0,1)
x.qe(0,w)
for(v=s.z,v=B.e.bY(s.b,v.a,v.b),u=v.length,t=0;t<v.length;v.length===u||(0,A.y)(v),++t)v[t].fg(d)
x.pY(0)},
t2(d,e){var x=this.z
x.a=e.a
x.b=e.b
x.a=e.b},
fE(){return this.z}}
C.aop.prototype={}
var z=a.updateTypes(["x(dr)","ai<~>(aa,qK,yH{cashierName:c?,customRange:h_<bn>?})","cI(c,c)","cI(c,i<c>,i<i<c>>{columnWidths:aA<v,o5>?})","i<cI>(ia)","fZ(v,v)","~(c{bold!x,color:a4?,fontSize:v})"])
C.aus.prototype={
$1(d){return d.b>0},
$S:346}
C.aut.prototype={
$2(d,e){return B.r.bo(e.a,d.a)},
$S:350}
C.auw.prototype={
$2(d,e){return d+e.gOI()},
$S:57}
C.auv.prototype={
$2(d,e){return d+e.gKA()},
$S:57}
C.auy.prototype={
$2(d,e){return d+e.gfW()},
$S:57}
C.auu.prototype={
$2(d,e){return d+e.gad_()},
$S:57}
C.auz.prototype={
$2(d,e){return d+e.ga_W()},
$S:57}
C.aux.prototype={
$2(d,e){return d+e.gafS()},
$S:57}
C.auA.prototype={
$2(d,e){return d+e.gNw()},
$S:57}
C.bTE.prototype={
$1(d){var x=this.a.h(0,d.gcX())
return x==null?d.gcX():x},
$S:1073}
C.bQf.prototype={
$1(d){var x,w,v
try{x=A.l4(d)
w=B.r.bl(this.a.dI(x).a,864e8)
return w}catch(v){return null}},
$S:202}
C.bQg.prototype={
$1(d){var x,w,v,u,t,s=this.a
if(s==null)return!1
try{x=A.l4(d)
u=s.a
w=A.ct(A.b7(u),A.b4(u),A.cC(u),0,0,0,0)
s=s.b
v=A.ct(A.b7(s),A.b4(s),A.cC(s),0,0,0,0)
s=!x.mh(w)&&!x.oa(v)
return s}catch(t){return!1}},
$S:7}
C.bQi.prototype={
$1(d){var x,w,v,u=this
if(d.gk_()!==u.a)return!1
x=u.b
if(x===D.di)return u.c.$1(B.e.gM(d.ge_(d).split(" ")))
if(B.h.q(d.ge_(d),"now")||B.h.b7(d.ge_(d),A.fk()))return!0
w=u.d.$1(B.e.gM(d.ge_(d).split(" ")))
if(w==null)return!1
v=!1
switch(x.a){case 0:x=v
break
case 1:x=w>0&&w<=7
break
case 2:x=w>0&&w<=30
break
case 3:x=v
break
default:x=null}return x},
$S:40}
C.bQh.prototype={
$1(d){var x,w,v,u=this
if(!B.h.b7(d.Q,u.a))return!1
x=u.b
if(x===D.di)return u.c.$1(B.e.gM(d.e.split(" ")))
w=d.e
if(B.h.q(w,"now")||B.h.b7(w,A.fk()))return!0
v=u.d.$1(B.e.gM(w.split(" ")))
if(v==null)return!1
w=!1
switch(x.a){case 0:x=w
break
case 1:x=v>0&&v<=7
break
case 2:x=v>0&&v<=30
break
case 3:x=w
break
default:x=null}return x},
$S:z+0}
C.bQj.prototype={
$1(d){var x,w,v=this.a
if(v===D.di)return this.b.$1(d.f)
if(d.ay==="Open"||d.f===A.fk())return!0
x=this.c.$1(d.f)
if(x==null)return!1
w=!1
switch(v.a){case 0:v=w
break
case 1:v=x>0&&x<=7
break
case 2:v=x>0&&x<=30
break
case 3:v=w
break
default:v=null}return v},
$S:34}
C.bQ2.prototype={
$1(d){return d.z==="Refunded"},
$S:z+0}
C.bQ3.prototype={
$1(d){return d.z==="Exchanged"},
$S:z+0}
C.bQ4.prototype={
$1(d){return d.b===this.a},
$S:34}
C.bQ7.prototype={
$1(d){return d.ay==="Open"},
$S:34}
C.bQ8.prototype={
$0(){return B.e.gM(this.a)},
$S:182}
C.bQ9.prototype={
$2(d,e){return d+e.x},
$S:58}
C.bQa.prototype={
$2(d,e){return d+e.z},
$S:58}
C.bQb.prototype={
$2(d,e){return d+e.as},
$S:58}
C.bQc.prototype={
$2(d,e){return d+e.Q},
$S:58}
C.bQd.prototype={
$2(d,e){return d+e.at},
$S:58}
C.bQe.prototype={
$2(d,e){return d+e.y},
$S:58}
C.bQ5.prototype={
$1(d){return d.b===this.a},
$S:34}
C.bQ6.prototype={
$1(d){return d.b===this.a},
$S:34}
C.bSt.prototype={
$0(){return A.ao(this.a,!0).S()},
$S:0}
C.bSu.prototype={
$0(){return A.K(this.a,"Sent to Microsoft Print to PDF",null)},
$S:0}
C.bSv.prototype={
$0(){var x=0,w=A.t(y.H),v=this,u
var $async$$0=A.o(function(d,e){if(d===1)return A.p(e,w)
for(;;)switch(x){case 0:u=v.a
A.ao(u,!0).S()
x=2
return A.h(C.bR5(v.b),$async$$0)
case 2:if(u.e!=null)A.K(u,"Downloaded "+v.c,null)
return A.q(null,w)}})
return A.r($async$$0,w)},
$S:2}
C.bSr.prototype={
$0(){return A.ao(this.a,!0).S()},
$S:0}
C.bSs.prototype={
$0(){var x=this.a
A.ao(x,!0).S()
C.cAa(this.b)
A.K(x,"Downloaded "+this.c,null)},
$S:0}
C.b2Q.prototype={
$0(){var x=this.a
return x.t(new C.b2P(x))},
$S:0}
C.b2P.prototype={
$0(){var x=this.a
return x.d=!x.d},
$S:0}
C.b2R.prototype={
$0(){var x=this.a
return x.t(new C.b2O(x))},
$S:0}
C.b2O.prototype={
$0(){var x=this.a
return x.e=!x.e},
$S:0}
C.b2S.prototype={
$0(){var x=this.a
return x.t(new C.b2N(x))},
$S:0}
C.b2N.prototype={
$0(){var x=this.a
return x.f=!x.f},
$S:0}
C.b2I.prototype={
$0(){var x=this.a
return x.t(new C.b2H(x,this.b,this.c))},
$S:0}
C.b2H.prototype={
$0(){if(this.b)var x=null
else{x=this.c
x=x.gac(x)}return this.a.r=x},
$S:0}
C.b2M.prototype={
$0(){var x=this.a
return x.t(new C.b2L(x,this.b,this.c))},
$S:0}
C.b2L.prototype={
$0(){var x=this.b?null:this.c.a
return this.a.w=x},
$S:0}
C.b2K.prototype={
$0(){var x=this.a
return x.t(new C.b2J(x,this.b,this.c))},
$S:0}
C.b2J.prototype={
$0(){var x=this.b?null:this.c.a
return this.a.x=x},
$S:0}
C.bR7.prototype={
$2(d,e){var x=null
return new E.kd(O.nH,E.kg(A.a([E.bV(d,E.f1(x,R.fz,x,x,x,x,x,x,x,F.bk,x,x,9,x,x,x,!0,x,x,x,x),x,x),E.bV(C.cde(e),E.f1(x,x,x,x,x,x,x,x,x,F.bk,x,x,10,x,F.bB,x,!0,x,x,x,x),x,x)],y.n),F.es,F.iu))},
$S:z+2}
C.bR8.prototype={
$4$columnWidths(d,e,f,g){var x,w,v,u,t,s=null,r=A.a([new E.cR(s,14,s),E.bV(d,E.f1(s,L.hy,s,s,s,s,s,s,s,F.bk,s,s,10,s,F.bB,s,!0,s,s,s,s),s,s),new E.cR(s,6,s)],y.n)
if(f.length===0)r.push(E.bV("None in this period.",D.xz,s,s))
else{x=A.a([],y.t)
for(w=f.length,v=0;v<f.length;f.length===w||(0,A.y)(f),++v){u=[]
for(t=B.e.gW(f[v]);t.n();)u.push(C.cde(t.gB(0)))
x.push(u)}w=E.f1(s,Y.k2,s,s,s,s,s,s,s,F.bk,s,s,8.5,s,F.bB,s,!0,s,s,s,s)
r.push(T.Th(K.aT1(O.qh,0.5),s,s,D.B2,D.TM,g,x,s,1,O.mZ,w,e))}return I.iR(r,F.c7)},
$3(d,e,f){return this.$4$columnWidths(d,e,f,null)},
$S:z+3}
C.bR6.prototype={
$1(a3){var x,w,v,u,t,s,r,q=null,p="\u20b9",o="Rs ",n=this.a,m=E.bV(C.i0(n.a)+" Cashier Report",E.f1(q,q,q,q,q,q,q,q,q,F.bk,q,q,18,q,F.bB,q,!0,q,q,q,q),q,q),l=n.c,k=n.d,j=n.e,i=E.bV(l+" \xb7 "+k+" \xb7 "+j,D.xA,q,q),h=E.bV("SUMMARY",E.f1(q,L.hy,q,q,q,q,q,q,q,F.bk,q,q,10,q,F.bB,q,!0,q,q,q,q),q,q),g=this.b,f=y.n,e=n.r,d=n.w,a0=n.ax,a1=n.ay,a2=n.ch
d=E.kg(A.a([new I.hr(1,F.cH,I.iR(A.a([g.$2("Date",n.b),g.$2("Branch",k),g.$2("Cashier",l),g.$2("Counter",j),g.$2("Shift Timings",n.f),g.$2("Held Bills",""+n.as)],f),F.c7)),new E.cR(24,q,q),new I.hr(1,F.cH,I.iR(A.a([g.$2("Opening Float",B.h.cz(A.D(e),p,o)),g.$2("Cash Sales",B.h.cz(A.D(d),p,o)),g.$2("UPI Sales",B.h.cz(A.D(n.x),p,o)),g.$2("Card Sales",B.h.cz(A.D(n.y),p,o)),g.$2("Wallet Sales",B.h.cz(A.D(n.z),p,o)),g.$2("Expected Drawer Total (Cash)",B.h.cz(A.D(e+d),p,o)),g.$2("Total Sales",B.h.cz(A.D(n.Q),p,o)),g.$2("No. of Bills",""+a0.length),g.$2("No. of Returns & Exchanges",""+(a1.length+a2.length))],f),F.c7))],f),F.c7,F.e3)
e=E.bV("GST / TAX SUMMARY",E.f1(q,L.hy,q,q,q,q,q,q,q,F.bk,q,q,10,q,F.bB,q,!0,q,q,q,q),q,q)
j=I.iR(A.a([g.$2("Gross Sales (MRP)",B.h.cz(A.D(n.gOJ()),p,o)),g.$2("Discounts",B.h.cz(A.D(n.gW9()),p,o)),g.$2("Taxable Value",B.h.cz(A.D(n.gyA()-n.gz7()),p,o))],f),F.c7)
l=A.a([g.$2("CGST",B.h.cz(A.D(n.gV8()),p,o)),g.$2("SGST",B.h.cz(A.D(n.gP5()),p,o))],f)
if(n.gyg()>0)l.push(g.$2("IGST",B.h.cz(A.D(n.gyg()),p,o)))
l.push(g.$2("Total GST",B.h.cz(A.D(n.gz7()),p,o)))
l.push(g.$2("Net Sales (Bills)",B.h.cz(A.D(n.gyA()),p,o)))
m=A.a([m,new E.cR(q,2,q),i,new E.cR(q,14,q),h,new E.cR(q,8,q),d,new E.cR(q,6,q),e,new E.cR(q,8,q),E.kg(A.a([new I.hr(1,F.cH,j),new E.cR(24,q,q),new I.hr(1,F.cH,I.iR(l,F.c7))],f),F.c7,F.e3)],f)
if(n.glc().length!==0){l=E.bV("DENOMINATION FINAL COUNT (AFTER CLOSING)",E.f1(q,R.fz,q,q,q,q,q,q,q,F.bk,q,q,8.5,q,F.bB,q,!0,q,q,q,q),q,q)
k=A.a([],f)
for(j=n.glc(),i=j.length,x=0;x<j.length;j.length===i||(0,A.y)(j),++x){w=j[x]
k.push(E.bV("Rs "+w.a+" x "+w.b,L.kl,q,q))}B.e.u(m,A.a([new E.cR(q,6,q),l,new E.cR(q,4,q),C.caw(k,4,8)],f))}l=this.c
k=a0.length
j=y.s
i=A.a(["Bill","Customer","Items","Net","Tender"],j)
h=y.E
g=A.a([],h)
for(f=a0.length,e=n.CW,n=n.cx,x=0;x<a0.length;a0.length===f||(0,A.y)(a0),++x){v=a0[x]
d=v.gac(v)
u=C.qZ(v.gf9(),e)
t=C.bTD(v,n)
s=A.D(v.gfW())
g.push(A.a([d,u,t,A.kY(s,p,o,0),v.gfU(v)],j))}n=y.S
f=y.I
m.push(l.$4$columnWidths("BILLS ("+k+")",i,g,A.aw([0,D.lr,1,D.Bu,2,D.aat,3,D.Bt,4,D.aar],n,f)))
g=a1.length
i=A.a(["Return","Customer","Against Bill","Item","Amount","Mode"],j)
k=A.a([],h)
for(d=a1.length,x=0;x<a1.length;a1.length===d||(0,A.y)(a1),++x){r=a1[x]
a0=C.qZ(r.d,e)
u=A.D(r.w)
k.push(A.a([r.a,a0,r.b,r.f,A.kY(u,p,o,0),r.y],j))}m.push(l.$4$columnWidths("RETURNS ("+g+")",i,k,A.aw([0,D.lr,1,D.aas,2,D.lr,3,P.ia,4,D.aaq,5,P.ia],n,f)))
k=a2.length
i=A.a(["Return","Customer","Against Bill","Item Exchanged","Value"],j)
h=A.a([],h)
for(g=a2.length,x=0;x<a2.length;a2.length===g||(0,A.y)(a2),++x){r=a2[x]
d=C.qZ(r.d,e)
a0=A.D(r.w)
h.push(A.a([r.a,d,r.b,r.f,A.kY(a0,p,o,0)],j))}m.push(l.$4$columnWidths("EXCHANGES ("+k+")",i,h,A.aw([0,D.lr,1,D.Bu,2,D.lr,3,P.ia,4,D.Bt],n,f)))
return m},
$S:z+4}
C.bR0.prototype={
$2(d,e){return this.a.r5(new G.fh(e,d))},
$S:z+5}
C.bR3.prototype={
$4$bold$color$fontSize(d,e,f,g){var x,w,v=null,u=this.a,t=u.a
this.b.ah7(new G.fh(t,0),new G.fh(t,5))
x=this.c.$2(0,u.a)
t=x.c
w=x.f
t.jL(new G.fh(x.e,w),new G.f0(new G.fW(d,v,v)))
w=G.mz(H.dN,e,v,v,!1,!1,f==null?H.cz:f,v,v,g,H.e1,!1,v,H.dA,v,0,v,v,H.cM,H.eA)
t.a.a=!0
x.a=w;++u.a},
$2$bold(d,e){return this.$4$bold$color$fontSize(d,e,null,11)},
$3$bold$fontSize(d,e,f){return this.$4$bold$color$fontSize(d,e,null,f)},
$3$bold$color(d,e,f){return this.$4$bold$color$fontSize(d,e,f,11)},
$S:z+6}
C.bR2.prototype={
$2(d,e){var x,w=null,v=this.b,u=this.a,t=v.$2(0,u.a),s=t.c,r=t.f
s.jL(new G.fh(t.e,r),new G.f0(new G.fW(d,w,w)))
r=C.cdO(!1,!0)
s.a.a=!0
t.a=r
x=v.$2(1,u.a)
v=x.c
r=x.f
v.jL(new G.fh(x.e,r),new G.f0(new G.fW(e,w,w)))
r=C.cdO(!1,!1)
v.a.a=!0
x.a=r;++u.a},
$S:82}
C.bR_.prototype={
$0(){return this.a.a++},
$S:0}
C.bR4.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.b
m.$4$bold$color$fontSize(d,!0,$.c4t(),11)
for(x=e.length,w=o.c,v=o.a,u=0;u<x;++u){t=w.$2(u,v.a)
s=e[u]
r=t.c
q=t.f
r.jL(new G.fh(t.e,q),new G.f0(new G.fW(s,n,n)))
s=G.mz($.cjd(),!0,n,n,!1,!1,H.nU,n,n,n,H.e1,!1,n,H.dA,n,0,n,n,H.cM,H.r7)
r.a.a=!0
t.a=s}++v.a
if(f.length===0)m.$4$bold$color$fontSize("None in this period.",!1,$.c4v(),10)
else for(p=0;p<f.length;++p){for(m=(p&1)===0,u=0;u<f[p].length;++u){t=w.$2(u,v.a)
x=f[p][u]
s=t.c
r=t.f
s.jL(new G.fh(t.e,r),new G.f0(new G.fW(x,n,n)))
x=m?$.c4s():H.dN
r=$.c4u()
r=r.a
r=G.Lz(G.wu(r)||r==="none"?r:H.cz.gii())
r=G.mz(x,!1,new G.AV(H.mW,r),n,!1,!1,H.cz,n,n,n,H.e1,!1,n,H.dA,n,0,n,n,H.cM,H.r7)
s.a.a=!0
t.a=r}++v.a}o.d.$0()},
$S:1075}
C.bR1.prototype={
$1(d){return"\u20b9"+d.a+"\xd7"+d.b},
$S:358};(function installTearOffs(){var x=a.installStaticTearOff
x(C,"cdX",3,null,["$5$cashierName$customRange","$3","$4$customRange"],["LO",function(d,e,f){return C.LO(d,e,f,null,null)},function(d,e,f,g){return C.LO(d,e,f,null,g)}],1,0)
x(C,"cdW",3,null,["$5$cashierName$customRange","$3","$4$customRange"],["LN",function(d,e,f){return C.LN(d,e,f,null,null)},function(d,e,f,g){return C.LN(d,e,f,null,g)}],1,0)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.jX,[C.yH,C.aW6,C.aW7])
w(A.P,[C.a2m,C.YD])
w(A.bN,[C.aus,C.bTE,C.bQf,C.bQg,C.bQi,C.bQh,C.bQj,C.bQ2,C.bQ3,C.bQ4,C.bQ7,C.bQ5,C.bQ6,C.bR8,C.bR6,C.bR3,C.bR4,C.bR1])
w(A.cU,[C.aut,C.auw,C.auv,C.auy,C.auu,C.auz,C.aux,C.auA,C.bQ9,C.bQa,C.bQb,C.bQc,C.bQd,C.bQe,C.bR7,C.bR0,C.bR2])
w(A.cA,[C.bQ8,C.bSt,C.bSu,C.bSv,C.bSr,C.bSs,C.b2Q,C.b2P,C.b2R,C.b2O,C.b2S,C.b2N,C.b2I,C.b2H,C.b2M,C.b2L,C.b2K,C.b2J,C.bR_])
v(C.Vd,A.R)
v(C.ae5,A.ah)
v(C.ae4,A.aq)
v(C.acD,E.Uf)
v(C.aop,E.PO)
v(C.acC,C.aop)
x(C.aop,E.f_)})()
A.bJ(b.typeUniverse,JSON.parse('{"Vd":{"R":[],"f":[]},"ae5":{"ah":["Vd"]},"ae4":{"aq":[],"f":[]},"acC":{"f_":[],"cI":[]}}'))
var y=(function rtii(){var x=A.H
return{c:x("jx"),d:x("a2m"),R:x("h4<v>"),T:x("l<rl>"),o:x("l<Y>"),E:x("l<i<c>>"),t:x("l<i<@>>"),s:x("l<c>"),V:x("l<i2>"),p:x("l<f>"),n:x("l<cI>"),q:x("l<YD>"),l:x("i<d2>"),r:x("i<l7>"),Y:x("i<d3>"),u:x("i<bE>"),e:x("i<dr>"),P:x("i<dH>"),W:x("aA<v,v>"),U:x("bI"),N:x("c"),w:x("qB"),I:x("o5"),j:x("cI"),z:x("@"),S:x("v"),v:x("bW?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.tY=new A.ad(0,9,0,9)
D.a4O=new A.ad(14,6,14,10)
D.B2=new E.iV(6,5,6,5)
D.a5Q=new A.ad(9,2,9,2)
D.aaq=new K.rz(45)
D.Bt=new K.rz(48)
D.aar=new K.rz(50)
D.aas=new K.rz(62)
D.Bu=new K.rz(66)
D.lr=new K.rz(92)
D.aat=new Z.BE(3)
D.aQT=x(["Return","Customer","Against Bill","Item Exchanged","Value"],y.s)
D.aWH=x(["BILL","CUSTOMER","ITEMS","NET","TENDER"],y.s)
D.aXD=x(["Bill","Customer","Items","Net","Tender"],y.s)
D.aZU=x(["RETURN","CUSTOMER","AGAINST BILL","ITEM EXCHANGED","VALUE"],y.s)
D.b05=x(["RETURN","CUSTOMER","AGAINST BILL","ITEM","AMOUNT","MODE"],y.s)
D.b0e=x(["Return","Customer","Against Bill","Item","Amount","Mode"],y.s)
D.kb=new C.yH(0,"daily")
D.ww=new C.yH(1,"weekly")
D.wx=new C.yH(2,"monthly")
D.di=new C.yH(3,"custom")
D.Sc=new A.h4([4],y.R)
D.b9d=new A.h4([3],y.R)
D.beq=new A.B(!0,B.J,null,null,null,null,12,B.a4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.TM=new E.kQ(!0,null,null,null,null,null,F.bk,8.5,null,null,null,null,null,null,null,null,null,null,null,null)
D.xz=new E.kQ(!0,O.NU,null,null,null,null,F.bk,9,null,null,null,null,null,null,null,null,null,null,null,null)
D.xA=new E.kQ(!0,R.fz,null,null,null,null,F.bk,9,null,null,null,null,null,null,null,null,null,null,null,null)
D.bnK=new C.aW6(0,"start")
D.bnL=new C.aW7(0,"start")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cKw","cjd",()=>M.xn("FF182234"))
x($,"cKr","c4t",()=>M.xn("FF1E3A8A"))
x($,"cKu","c4v",()=>M.xn("FF6B7280"))
x($,"cKp","c4s",()=>M.xn("FFF3F5FA"))
x($,"cKt","c4u",()=>M.xn("FFE6E9F2"))})()};
(a=>{a["2xEf04//oAjQlA4P5V04O62bhpc="]=a.current})($__dart_deferred_initializers__);