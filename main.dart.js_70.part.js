((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,V,E,F,S,W,I,K,M,X,N,L,Y,Z,O,T,C={
i8(d){var x
switch(d.a){case 0:x="Daily"
break
case 1:x="Weekly"
break
case 2:x="Monthly"
break
case 3:x="Custom Range"
break
default:x=null}return x},
rh(d,e){var x
if(d==null||d.length===0)return"Walk-in Customer"
x=e.h(0,d)
return x==null?d:x},
bWV(d,e){if(J.d8(d.ghH(d)))return"\u2014"
return J.bg(d.ghH(d),new C.bWW(e),y.R).al(0,", ")},
cgK(d){var x,w,v,u,t,s=A.aV("^(\\d{1,2}):(\\d{2})\\s*([AaPp][Mm])$",!0,!1,!1).ex(B.f.C(d))
if(s==null)return null
x=s.b
w=x[1]
w.toString
v=A.cK(w,null)
w=x[2]
w.toString
u=A.cK(w,null)
t=x[3].toUpperCase()==="PM"
if(t&&v!==12)v+=12
return(!t&&v===12?0:v)*60+u},
cCX(d){var x,w,v=d.ay==="Open",u=v?"ongoing":d.w,t=d.r,s=C.cgK(t),r=new A.bw(Date.now(),0,!1),q=v?A.eq(r)*60+A.jp(r):C.cgK(d.w)
if(s==null||q==null)return t+" - "+u
x=q-s
if(x<0)x+=1440
w=B.u.bj(x,60)
v=""+B.u.aF(x,60)
return(w>0?""+w+"h "+v+"m":v+"m")+" ("+t+" - "+u+")"},
c72(d,e){var x,w,v=A.ld(A.f4())
switch(d.a){case 0:x=new A.Ao(v,v)
break
case 1:x=new A.Ao(v.ec(-6048e8),v)
break
case 2:x=new A.Ao(v.ec(-2592e9),v)
break
case 3:if(e==null)x=new A.Ao(v,v)
else{x=e.a
x=A.cu(A.b5(x),A.b2(x),A.cy(x),0,0,0,0)
w=e.b
w=new A.Ao(x,A.cu(A.b5(w),A.b2(w),A.cy(w),0,0,0,0))
x=w}break
default:x=null}return x},
a1b(d,e,f,g){return C.cDY(d,e,f,g)},
cDY(c8,c9,d0,d1){var x=0,w=A.t(y.d),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7
var $async$a1b=A.o(function(d2,d3){if(d2===1){t.push(d3)
x=u}for(;;)switch(x){case 0:b8=c8.n(0,$.ad(),y.u)
b9=c8.n(0,$.jg(),y.U)
c0=c8.n(0,$.mC(),y.c)
c1=c8.n(0,$.Mq(),y.e)
c2=c8.n(0,$.iU(),y.P)
c3=c8.n(0,$.pX(),y.r)
c4=c8.n(0,$.nF(),y.W)
c5=y.R
c6=A.B(c5,c5)
for(j=J.W(c8.n(0,$.es(),y.l));j.m();){i=j.gv(j)
c6.k(0,i.a,i.b)}c5=A.B(c5,c5)
for(j=J.W(c8.n(0,$.fA(),y.Y));j.m();){i=j.gv(j)
c5.k(0,i.a,i.c)}j=d0==null
if(j){i=b8==null?null:b8.a
h=i==null?"Cashier":i}else h=d0
g=new C.bTq(A.ld(A.f4()))
f=new C.bTr(d1)
i=J.b6(c0,new C.bTt(h,c9,f,g))
e=A.U(i,i.$ti.i("D.E"))
i=J.b6(c1,new C.bTs(h,c9,f,g))
d=A.U(i,i.$ti.i("D.E"))
i=A.al(d).i("ak<1>")
a0=i.i("D.E")
a1=A.U(new A.ak(d,new C.bTd(),i),a0)
a2=A.U(new A.ak(d,new C.bTe(),i),a0)
i=J.c6(c2)
a0=i.cv(c2,new C.bTf(h))
a3=A.U(a0,a0.$ti.i("D.E"))
a0=A.al(a3).i("ak<1>")
a4=A.U(new A.ak(a3,new C.bTu(c9,f,g),a0),a0.i("D.E"))
a5=a3.length===0?null:B.e.hZ(a3,new C.bTi(),new C.bTj(a3))
a6=B.e.bc(a4,0,new C.bTk())
s=B.e.bc(a4,0,new C.bTl())
r=B.e.bc(a4,0,new C.bTm())
q=B.e.bc(a4,0,new C.bTn())
p=B.e.bc(a4,0,new C.bTo())
o=B.e.bc(a4,0,new C.bTp())
a0=c9===D.kt
x=a0?3:5
break
case 3:a7=b8==null
n=a7?null:b8.as
if(n==null)n=""
if(!j){j=A.cx(i.cv(c2,new C.bTg(h)))
m=j==null?null:j.cy}else m=a7?null:b8.ax
x=n.length!==0&&m!=null?6:7
break
case 6:x=8
return A.h(B.eU.zP(m,J.AS(b9),n),$async$a1b)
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
if(!j){j=A.cx(i.cv(c2,new C.bTh(h)))
b4=j==null?null:j.cy}else b4=a7?null:b8.ax
m=b4
x=J.T(n)!==0&&m!=null?9:10
break
case 9:u=12
l=C.c72(c9,d1)
j=l.a
i=l.b
x=15
return A.h(V.nj.EU(m,j,J.AS(b9),i,n),$async$a1b)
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
if(!(A.Q(c7) instanceof A.at))throw c7
x=14
break
case 11:x=2
break
case 14:case 10:case 4:if(a0)b6=a5==null?"-":C.cCX(a5)
else{b7=a4.length
j=b7===1?"":"s"
b6=""+b7+" shift"+j+" worked"}switch(c9.a){case 0:j=O.d4(A.f4())
break
case 1:j="Last 7 days"
break
case 2:j="Last 30 days"
break
case 3:j=d1==null?"Custom range":O.d4(B.e.gM(d1.a.jL().split("T")))+" - "+O.d4(B.e.gM(d1.b.jL().split("T")))
break
default:j=null}i=J.a1P(b9)
a0=J.c8k(b9)
a7=a5==null?"\u2014":a5.d+" \xb7 "+a5.e
v=new C.a37(c9,j,h,i+" \xb7 "+a0,a7,b6,a6,s,r,q,p,o,J.T(c3),c4,e,a1,a2,c6,c5)
x=1
break
case 1:return A.q(v,w)
case 2:return A.p(t.at(-1),w)}})
return A.r($async$a1b,w)},
yY:function yY(d,e){this.a=d
this.b=e},
a37:function a37(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){var _=this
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
avD:function avD(){},
avE:function avE(){},
avH:function avH(){},
avG:function avG(){},
avJ:function avJ(){},
avF:function avF(){},
avK:function avK(){},
avI:function avI(){},
avL:function avL(){},
bWW:function bWW(d){this.a=d},
bTq:function bTq(d){this.a=d},
bTr:function bTr(d){this.a=d},
bTt:function bTt(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bTs:function bTs(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bTu:function bTu(d,e,f){this.a=d
this.b=e
this.c=f},
bTd:function bTd(){},
bTe:function bTe(){},
bTf:function bTf(d){this.a=d},
bTi:function bTi(){},
bTj:function bTj(d){this.a=d},
bTk:function bTk(){},
bTl:function bTl(){},
bTm:function bTm(){},
bTn:function bTn(){},
bTo:function bTo(){},
bTp:function bTp(){},
bTg:function bTg(d){this.a=d},
bTh:function bTh(d){this.a=d},
Mb(d,e,f,g,h){return C.cFS(d,e,f,g,h)},
cFS(d,e,f,g,h){var x=0,w=A.t(y.H),v,u,t,s,r
var $async$Mb=A.o(function(i,j){if(i===1)return A.p(j,w)
for(;;)switch(x){case 0:x=3
return A.h(C.a1b(e,f,g,h),$async$Mb)
case 3:r=j
if(d.e==null){x=1
break}u=C.i8(f)
u=A.aI(u.toLowerCase()," ","_")
t=f===D.ds?r.b:C.i8(f)
s=A.L(null,!1,null,null,null,null,null,"Close",new C.bVF(d),B.G,B.aa)
A.bo(d,new C.VM(r,null),A.a([s,A.L(null,!1,null,null,null,A.bz("printer",$.d?B.w:B.t,14),null,"Print",new C.bVG(d),B.G,B.aa),A.L(null,!1,null,null,null,U.fV,null,"Download PDF",new C.bVH(d,r,"cashier_report_"+u+".pdf"),B.G,B.a9)],y.p),t+" Cashier Report \u2014 PDF Preview",B.bF,y.z)
case 1:return A.q(v,w)}})
return A.r($async$Mb,w)},
Ma(d,e,f,g,h){return C.cFR(d,e,f,g,h)},
cFR(d,e,f,g,h){var x=0,w=A.t(y.H),v,u,t,s
var $async$Ma=A.o(function(i,j){if(i===1)return A.p(j,w)
for(;;)switch(x){case 0:x=3
return A.h(C.a1b(e,f,g,h),$async$Ma)
case 3:s=j
if(d.e==null){x=1
break}u=C.i8(f)
u=A.aI(u.toLowerCase()," ","_")
t=f===D.ds?s.b:C.i8(f)
A.bo(d,new C.af2(s,null),A.a([A.L(null,!1,null,null,null,null,null,"Close",new C.bVD(d),B.G,B.aa),A.L(null,!1,null,null,null,U.fV,null,"Download .xlsx",new C.bVE(d,s,"cashier_report_"+u+".xlsx"),B.G,B.hY)],y.p),t+" Cashier Report \u2014 Excel Preview",B.bF,y.z)
case 1:return A.q(v,w)}})
return A.r($async$Ma,w)},
chb(d){var x,w,v,u,t,s,r=null,q=d.c,p=d.d,o=d.e,n=A.e(q+" \xb7 "+p+" \xb7 "+o,r,r,r,r,r,A.k($.d?B.D:B.C,r,r,r,13,B.n).az(12.5),r,r),m=$.d,l=m?B.as:B.aw,k=A.aS(m?B.W:B.X,B.J,1),j=A.as(14),i=A.e("SUMMARY",r,r,r,r,r,A.k(m?B.D:B.C,r,r,r,12,B.ao),r,r),h=d.r,g=d.w,f=y.o
g=A.a([new A.a0("Date",d.b,!1),new A.a0("Branch",p,!1),new A.a0("Cashier",q,!1),new A.a0("Counter",o,!1),new A.a0("Shift Timings",d.f,!1),new A.a0("Opening Float",A.G(h),!1),new A.a0("Cash Sales",A.G(g),!1),new A.a0("UPI Sales",A.G(d.x),!1),new A.a0("Card Sales",A.G(d.y),!1),new A.a0("Wallet Sales",A.G(d.z),!1),new A.a0("Expected Drawer Total (Cash)",A.G(h+g),!1),new A.a0("Total Sales",A.G(d.Q),!1),new A.a0("No. of Bills",""+d.ax.length,!1),new A.a0("No. of Returns & Exchanges",""+(d.ay.length+d.ch.length),!1),new A.a0("Held Bills",""+d.as,!1)],f)
q=A.e("GST / TAX SUMMARY",r,r,r,r,r,A.k($.d?B.D:B.C,r,r,r,12,B.ao),r,r)
f=A.a([new A.a0("Gross Sales (MRP)",A.G(d.gPu()),!1),new A.a0("Discounts",A.G(d.gXa()),!1),new A.a0("Taxable Value",A.G(d.gz2()-d.gzs()),!1),new A.a0("CGST",A.G(d.gW6()),!1),new A.a0("SGST",A.G(d.gPS()),!1)],f)
if(d.gyE()>0)f.push(new A.a0("IGST",A.G(d.gyE()),!1))
f.push(new A.a0("Total GST",A.G(d.gzs()),!1))
f.push(new A.a0("Net Sales (Bills)",A.G(d.gz2()),!1))
p=A.e("DENOMINATION FINAL COUNT (AFTER CLOSING)",r,r,r,r,r,A.k($.d?B.D:B.C,r,r,r,12,B.ao),r,r)
if(d.glh().length===0)o=A.e("No cash denominations counted yet.",r,r,r,r,r,A.k($.d?B.U:B.P,r,1.5,r,13.5,B.n),r,r)
else{o=A.a([],y.p)
for(m=d.glh(),h=m.length,x=0;x<m.length;m.length===h||(0,A.y)(m),++x){w=m[x]
v=$.d
u=v?B.aq:B.K
t=new A.aK(v?B.W:B.X,1,B.J,-1)
s=new A.be(6,6)
v=v?B.w:B.t
o.push(A.S(r,A.e("\u20b9"+w.a+" \xd7 "+w.b,r,r,r,r,r,new A.z(!0,v,r,"Inter",r,r,11.8,B.F,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),r,r),B.y,r,r,new A.Z(u,r,new A.bH(t,t,t,t),new A.dp(s,s,s,s),r,r,B.H),r,r,r,r,Y.uH,r,r,r))}o=A.bW(B.ay,o,B.b0,8,8)}m=y.p
return A.H(A.a([n,B.ax,A.S(r,A.H(A.a([i,B.aU,new A.e0(g,2,r),B.ax,q,B.aU,new A.e0(f,2,r),B.ax,p,B.b_,o],m),B.B,r,B.o,B.M),B.y,r,r,new A.Z(l,r,k,j,r,r,B.H),r,r,r,r,B.dD,r,r,1/0)],m),B.B,r,B.o,B.M)},
bVF:function bVF(d){this.a=d},
bVG:function bVG(d){this.a=d},
bVH:function bVH(d,e,f){this.a=d
this.b=e
this.c=f},
bVD:function bVD(d){this.a=d},
bVE:function bVE(d,e,f){this.a=d
this.b=e
this.c=f},
VM:function VM(d,e){this.c=d
this.a=e},
af3:function af3(){var _=this
_.f=_.e=_.d=!1
_.c=_.a=_.x=_.w=_.r=null},
b4r:function b4r(d){this.a=d},
b4q:function b4q(d){this.a=d},
b4s:function b4s(d){this.a=d},
b4p:function b4p(d){this.a=d},
b4t:function b4t(d){this.a=d},
b4o:function b4o(d){this.a=d},
b4j:function b4j(d,e,f){this.a=d
this.b=e
this.c=f},
b4i:function b4i(d,e,f){this.a=d
this.b=e
this.c=f},
b4n:function b4n(d,e,f){this.a=d
this.b=e
this.c=f},
b4m:function b4m(d,e,f){this.a=d
this.b=e
this.c=f},
b4l:function b4l(d,e,f){this.a=d
this.b=e
this.c=f},
b4k:function b4k(d,e,f){this.a=d
this.b=e
this.c=f},
af2:function af2(d,e){this.c=d
this.a=e},
cgL(d){var x=A.aI(d,"\u2013","-")
x=A.aI(x,"\u2014","-")
x=A.aI(x,"\u2019","'")
x=A.aI(x,"\u2018","'")
x=A.aI(x,"\u201c",'"')
x=A.aI(x,"\u201d",'"')
return A.aI(x,"\xd7","x")},
bUg(d){var x=0,w=A.t(y.H),v,u,t
var $async$bUg=A.o(function(e,f){if(e===1)return A.p(f,w)
for(;;)switch(x){case 0:t=E.GM(null)
t.uD(S.Qi(new C.bUh(d,new C.bUi(),new C.bUj()),null,null,null,F.kl))
x=2
return A.h(t.hT(0),$async$bUg)
case 2:v=f
u=C.i8(d.a)
E.rg("cashier_report_"+A.aI(u.toLowerCase()," ","_")+".pdf",v,"application/pdf")
return A.q(null,w)}})
return A.r($async$bUg,w)},
chj(d,e){var x=null,w=d?$.c7X():H.dU
return G.mP(w,e,G.Nb($.c7Z(),H.nd),x,!1,!1,H.cC,x,x,x,H.ea,!1,x,H.dH,x,0,x,x,H.cR,H.rr)},
cEv(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e="Cashier Report",d={},a0=G.c3d(new A.Bb().bn("UEsDBBQACAgIAPwDN1AAAAAAAAAAAAAAAAAYAAAAeGwvZHJhd2luZ3MvZHJhd2luZzEueG1sndBdbsIwDAfwE+wOVd5pWhgTQxRe0E4wDuAlbhuRj8oOo9x+0Uo2aXsBHm3LP/nvzW50tvhEYhN8I+qyEgV6FbTxXSMO72+zlSg4gtdgg8dGXJDFbvu0GTWtz7ynIu17XqeyEX2Mw1pKVj064DIM6NO0DeQgppI6qQnOSXZWzqvqRfJACJp7xLifJuLqwQOaA+Pz/k3XhLY1CvdBnRz6OCGEFmL6Bfdm4KypB65RPVD8AcZ/gjOKAoc2liq46ynZSEL9PAk4/hr13chSvsrVX8jdFMcBHU/DLLlDesiHsSZevpNlRnfugbdoAx2By8i4OPjj3bEqyTa1KCtssV7ercyzIrdfUEsHCAdiaYMFAQAABwMAAFBLAwQUAAgICAD8AzdQAAAAAAAAAAAAAAAAGAAAAHhsL3dvcmtzaGVldHMvc2hlZXQxLnhtbJ2TzW7DIAyAn2DvEHFvaLZ2W6Mklbaq2m5TtZ8zI06DCjgC0qRvP5K20bpeot2MwZ8/gUmWrZLBHowVqFMShVMSgOaYC71Nycf7evJIAuuYzplEDSk5gCXL7CZp0OxsCeACD9A2JaVzVUyp5SUoZkOsQPudAo1izi/NltrKAMv7IiXp7XR6TxUTmhwJsRnDwKIQHFbIawXaHSEGJHNe35aismeaaq9wSnCDFgsXclQnkjfgFFoOvdDjhZDiY4wUM7u6mnhk5S2+hRTu0HsNmH1KaqPjE2MyaHQ1se8f75U8H26j2Tjvq8tc0MWFfRvN/0eKpjSK/qBm7PouxmsxPpDUOMzwIqcRyZIe+WayBGsnhYY3E9ha+cs/PIHEJiV+cE+JjdiWrkvQLKFDXR98CmjsrzjoxvgbcdctXvOLot9n1/2D+568tg7VCxxbRCTIoWC1dM8ov0TuSp+bhbO7Ib/BZjg8Dx/mHb4nrphjPs4Na/xXC0wsfHfzmke9wPC7sh9QSwcILzuxOoEBAAChAwAAUEsDBBQACAgIAPwDN1AAAAAAAAAAAAAAAAAjAAAAeGwvd29ya3NoZWV0cy9fcmVscy9zaGVldDEueG1sLnJlbHONz0sKwjAQBuATeIcwe5PWhYg07UaEbqUeYEimD2weJPHR25uNouDC5czPfMNfNQ8zsxuFODkroeQFMLLK6ckOEs7dcb0DFhNajbOzJGGhCE29qk40Y8o3cZx8ZBmxUcKYkt8LEdVIBiN3nmxOehcMpjyGQXhUFxxIbIpiK8KnAfWXyVotIbS6BNYtnv6xXd9Pig5OXQ3Z9OOF0AHvuVgmMQyUJHD+2r3DkmcWRF2Jr4r1E1BLBwitqOtNswAAACoBAABQSwMEFAAICAgA/AM3UAAAAAAAAAAAAAAAABMAAAB4bC90aGVtZS90aGVtZTEueG1szVfbbtwgEP2C/gPivcHXvSm7UbKbVR9aVeq26jOx8aXB2AI2af6+GHttfEuiZiNlXwLjM4czM8CQy6u/GQUPhIs0Z2toX1gQEBbkYcriNfz1c/95AYGQmIWY5oys4RMR8Grz6RKvZEIyApQ7Eyu8homUxQohESgzFhd5QZj6FuU8w1JNeYxCjh8VbUaRY1kzlOGUwdqfv8Y/j6I0ILs8OGaEyYqEE4qlki6StBAQMJwpjYeEECng5iTylpLSQ5SGgPJDoJUPsOG9Xf4RPL7bUg4eMF1DS/8g2lyiBkDlELfXvxpXA8J75yU+p+Ib4np8GoCDQEUxXNtzFv7eq7EGqBoOuW+vPdf1O3iD3x1qubnZWl1+t8V7A7zrXS98t4P3Wrw/EutsZ9kdvN/iZ8N4Zze77ayD16CEpux+gLZt399ua3QDiXL65WV4i0LGzqn8mZzaRxn+k/O9Aujiqu3JgHwqSIQDhbvmKaYlPV4RPG4PxJgd9YizlL3TKi0xMgPVYWfdqL/rI6mjjlJKD/KJkq9CSxI5TcO9MuqJdmqSXCRqWC/XwcUc6zHgufydyuSQ4EItY+sVYlFTxwIUuVCHCU5y66Qcs295eCrr6dwpByxbu+U3dpVCWVln8/aQNvR6FgtTgK9JXy/CWKwrwh0RMXdfJ8K2zqViOaJiYT+nAhlVUQcF4LJr+F6lCIgAUxKWdar8T9U9e6WnktkN2xkJb+mdrdIdEcZ264owtmGCQ9I3n7nWy+V4qZ1RGfPFe9QaDe8Gyroz8KjOnOsrmgAXaxip60wNs0LxCRZDgGmsHieBrBP9PzdLwYXcYZFUMP2pij9LJeGAppna62YZKGu12c7c+rjiltbHyxzqF5lEEQnkhKWdqm8VyejXN4LLSX5Uog9J+Aju6JH/wCpR/twuEximQjbZDFNubO42i73rqj6KIy88/YChRYLrjmJe5hVcjxs5RhxaaT8qNJbCu3h/jq77slPv0pxoIPPJW+z9mryhyh1X5Y/edcuF9XyXeHtDMKQtxqW549KmescZHwTGcrOJvDmT1XxjN+jvWmS8K/Ws90/bybL5B1BLBwhlo4FhKAMAAK0OAABQSwMEFAAICAgA/AM3UAAAAAAAAAAAAAAAABQAAAB4bC9zaGFyZWRTdHJpbmdzLnhtbA3LQQ7CIBBA0RN4BzJ7C7owxpR21xPoASZlLCQwEGZi9Pay/Hn58/ot2XyoS6rs4TI5MMR7DYkPD6/ndr6DEUUOmCuThx8JrMtpFlEzVhYPUbU9rJU9UkGZaiMe8q69oI7sh5XWCYNEIi3ZXp272YKJwS5/UEsHCK+9gnR0AAAAgAAAAFBLAwQUAAgICAD8AzdQAAAAAAAAAAAAAAAADQAAAHhsL3N0eWxlcy54bWylU01v3CAQ/QX9D4h7FieKqiayHeXiKpf2kK3UK8awRgHGAja1++s7gPdLG6mVygXmzfBm3jDUT7M15F36oME19HZTUSKdgEG7XUN/bLubL5SEyN3ADTjZ0EUG+tR+qkNcjHwdpYwEGVxo6Bjj9MhYEKO0PGxgkg49CrzlEU2/Y2Hykg8hXbKG3VXVZ2a5drQwPM6391xc8VgtPARQcSPAMlBKC3nN9MAeGBcHJntN80E5lvu3/XSDtBOPutdGxyVXRdtagYuBCNi7iF1ZgbYOv8k7N4hU2CjW1gIMeOJ3fUO7rsorwY5bWQKfveYmQawQ5C0gnTbmyH9HC9DWWEiU3nVokPW8XSZsu8PmF5oc95doo3dj/Or5cnYlb5i5Bz/gc59rK1AKXZ0oTBrzmp74p7oInRUpMS9DQ3FWEunhiMrWo9vbzh4MPk1mecaSnJWFpkAdFCvlPU9Xkv9/3ln9YwFtzQ9OksYKR/97SpUvh9Fr97aFTsds41eJWqSn7SFGsJT88nzayjm7k5ZZrYKOWrKyCzlH9FRlmpmGfkvzaSjp99pE7YrvokPIOcyn5hTv6Te2fwBQSwcIzh0LebYBAADSAwAAUEsDBBQACAgIAPwDN1AAAAAAAAAAAAAAAAAPAAAAeGwvd29ya2Jvb2sueG1snZJLbsIwEIZP0DtE3oNjRCuISNhUldhUldoewNgTYuFHZJs03L6TkESibKKu/JxvPtn/bt8anTTgg3I2J2yZkgSscFLZU06+v94WG5KEyK3k2lnIyRUC2RdPux/nz0fnzgnW25CTKsY6ozSICgwPS1eDxZPSecMjLv2JhtoDl6ECiEbTVZq+UMOVJTdC5ucwXFkqAa9OXAzYeIN40DyifahUHUaaaR9wRgnvgivjUjgzkNBAUGgF9EKbOyEj5hgZ7s+XeoHIGi2OSqt47b0mTJOTi7fZwFhMGl1Nhv2zxujxcsvW87wfHnNLt3f2LXv+H4mllLE/qDV/fIv5WlxMJDMPM/3IEJFiituHp8Wu54dh7NIZMZiNCuqogSSWG1x+dmcMs9uNB4nRJonPFE78Qa4JUuiIkVAqC/Id6wLuC65F34aOTYtfUEsHCE3Koq1HAQAAJgMAAFBLAwQUAAgICAD8AzdQAAAAAAAAAAAAAAAAGgAAAHhsL19yZWxzL3dvcmtib29rLnhtbC5yZWxzrZJBasMwEEVP0DuI2deyk1JKiZxNKGTbpgcQ0tgysSUhTdr69p024DoQQhdeif/F/P/QaLP9GnrxgSl3wSuoihIEehNs51sF74eX+ycQmbS3ug8eFYyYYVvfbV6x18Qz2XUxCw7xWYEjis9SZuNw0LkIET3fNCENmlimVkZtjrpFuSrLR5nmGVBfZIq9VZD2tgJxGCP+Jzs0TWdwF8xpQE9XKiTxLHKgTi2Sgl95NquCw0BeZ1gtyZBp7PkNJ4izvlW/XrTe6YT2jRIveE4xt2/BPCwJ8xnSMTtE+gOZrB9UPqbFyIsfV38DUEsHCJYZwVPqAAAAuQIAAFBLAwQUAAgICAD8AzdQAAAAAAAAAAAAAAAACwAAAF9yZWxzLy5yZWxzjc9BDoIwEAXQE3iHZvZScGGMobAxJmwNHqC2QyFAp2mrwu3tUo0Ll5P5836mrJd5Yg/0YSAroMhyYGgV6cEaAdf2vD0AC1FaLSeyKGDFAHW1KS84yZhuQj+4wBJig4A+RnfkPKgeZxkycmjTpiM/y5hGb7iTapQG+S7P99y/G1B9mKzRAnyjC2Dt6vAfm7puUHgidZ/Rxh8VX4kkS28wClgm/iQ/3ojGLKHAq5J/PFi9AFBLBwikb6EgsgAAACgBAABQSwMEFAAICAgA/AM3UAAAAAAAAAAAAAAAABMAAABbQ29udGVudF9UeXBlc10ueG1stVPLTsMwEPwC/iHyFTVuOSCEmvbA4whIlA9Y7E1j1S953dffs0laJKoggdRevLbHOzPrtafznbPFBhOZ4CsxKceiQK+CNn5ZiY/F8+hOFJTBa7DBYyX2SGI+u5ou9hGp4GRPlWhyjvdSkmrQAZUhomekDslB5mVayghqBUuUN+PxrVTBZ/R5lFsOMZs+Yg1rm4uHfr+lrgTEaI2CzL4kk4niacdgb7Ndyz/kbbw+MTM6GCkT2u4MNSbS9akAo9QqvPLNJKPxXxKhro1CHdTacUpJMSFoahCzs+U2pFU37zXfIOUXcEwqd1Z+gyS7MCkPlZ7fBzWQUL/nxI2mIS8/DpzTh06wZc4hzQNEx8kl6897i8OFd8g5lTN/CxyS6oB+vGirOZYOjP/tzX2GsDrqy+5nz74AUEsHCG2ItFA1AQAAGQQAAFBLAQIUABQACAgIAPwDN1AHYmmDBQEAAAcDAAAYAAAAAAAAAAAAAAAAAAAAAAB4bC9kcmF3aW5ncy9kcmF3aW5nMS54bWxQSwECFAAUAAgICAD8AzdQLzuxOoEBAAChAwAAGAAAAAAAAAAAAAAAAABLAQAAeGwvd29ya3NoZWV0cy9zaGVldDEueG1sUEsBAhQAFAAICAgA/AM3UK2o602zAAAAKgEAACMAAAAAAAAAAAAAAAAAEgMAAHhsL3dvcmtzaGVldHMvX3JlbHMvc2hlZXQxLnhtbC5yZWxzUEsBAhQAFAAICAgA/AM3UGWjgWEoAwAArQ4AABMAAAAAAAAAAAAAAAAAFgQAAHhsL3RoZW1lL3RoZW1lMS54bWxQSwECFAAUAAgICAD8AzdQr72CdHQAAACAAAAAFAAAAAAAAAAAAAAAAAB/BwAAeGwvc2hhcmVkU3RyaW5ncy54bWxQSwECFAAUAAgICAD8AzdQzh0LebYBAADSAwAADQAAAAAAAAAAAAAAAAA1CAAAeGwvc3R5bGVzLnhtbFBLAQIUABQACAgIAPwDN1BNyqKtRwEAACYDAAAPAAAAAAAAAAAAAAAAACYKAAB4bC93b3JrYm9vay54bWxQSwECFAAUAAgICAD8AzdQlhnBU+oAAAC5AgAAGgAAAAAAAAAAAAAAAACqCwAAeGwvX3JlbHMvd29ya2Jvb2sueG1sLnJlbHNQSwECFAAUAAgICAD8AzdQpG+hILIAAAAoAQAACwAAAAAAAAAAAAAAAADcDAAAX3JlbHMvLnJlbHNQSwECFAAUAAgICAD8AzdQbYi0UDUBAAAZBAAAEwAAAAAAAAAAAAAAAADHDQAAW0NvbnRlbnRfVHlwZXNdLnhtbFBLBQYAAAAACgAKAJoCAAA9DwAAAAA=")),a1=a0.Ph()
a1.toString
a0.ZR(a1,e)
a0.qF(e)
x=a0.x.h(0,e)
x.l3(0,26)
x.l3(1,22)
x.l3(2,34)
x.l3(3,16)
x.l3(4,18)
x.l3(5,18)
d.a=0
w=new C.bUb(x)
v=new C.bUe(d,x,w)
u=new C.bUd(d,w)
t=new C.bUa(d)
s=new C.bUf(d,v,w,t)
a1=a2.a
v.$3$bold$fontSize(C.i8(a1)+" Cashier Report",!0,16)
r=a2.c
q=a2.d
p=a2.e
v.$4$bold$color$fontSize(r+" \xb7 "+q+" \xb7 "+p,!1,$.c8_(),10)
t.$0()
o=$.c7Y()
v.$3$bold$color("SUMMARY",!0,o)
u.$2("Date",a2.b)
u.$2("Branch",q)
u.$2("Cashier",r)
u.$2("Counter",p)
u.$2("Shift Timings",a2.f)
p=a2.r
u.$2("Opening Float",A.G(p))
r=a2.w
u.$2("Cash Sales",A.G(r))
u.$2("UPI Sales",A.G(a2.x))
u.$2("Card Sales",A.G(a2.y))
u.$2("Wallet Sales",A.G(a2.z))
u.$2("Expected Drawer Total (Cash)",A.G(p+r))
u.$2("Total Sales",A.G(a2.Q))
r=a2.ax
u.$2("No. of Bills",""+r.length)
p=a2.ay
q=a2.ch
u.$2("No. of Returns & Exchanges",""+(p.length+q.length))
u.$2("Held Bills",""+a2.as)
if(a2.glh().length!==0){n=a2.glh()
u.$2("Denomination Final Count",new A.ay(n,new C.bUc(),A.al(n).i("ay<1,b>")).al(0,"  "))}t.$0()
v.$3$bold$color("GST / TAX SUMMARY",!0,o)
u.$2("Gross Sales (MRP)",A.G(a2.gPu()))
u.$2("Discounts",A.G(a2.gXa()))
u.$2("Taxable Value",A.G(a2.gz2()-a2.gzs()))
u.$2("CGST",A.G(a2.gW6()))
u.$2("SGST",A.G(a2.gPS()))
if(a2.gyE()>0)u.$2("IGST",A.G(a2.gyE()))
u.$2("Total GST",A.G(a2.gzs()))
u.$2("Net Sales (Bills)",A.G(a2.gz2()))
t.$0()
o=r.length
n=y.E
m=A.a([],n)
for(l=r.length,k=a2.CW,j=a2.cx,i=y.s,h=0;h<r.length;r.length===l||(0,A.y)(r),++h){g=r[h]
m.push(A.a([g.gaq(g),C.rh(g.gff(),k),C.bWV(g,j),A.G(g.gfY()),g.gfW(g)],i))}s.$3("BILLS ("+o+")",D.aYY,m)
r=p.length
o=A.a([],n)
for(m=p.length,h=0;h<p.length;p.length===m||(0,A.y)(p),++h){f=p[h]
o.push(A.a([f.a,C.rh(f.d,k),f.b,f.f,A.G(f.w),f.y],i))}s.$3("RETURNS ("+r+")",D.b1M,o)
r=q.length
n=A.a([],n)
for(p=q.length,h=0;h<q.length;q.length===p||(0,A.y)(q),++h){f=q[h]
n.push(A.a([f.a,C.rh(f.d,k),f.b,f.f,A.G(f.w)],i))}s.$3("EXCHANGES ("+r+")",D.aS5,n)
r=a0.Xo()
r.toString
a1=C.i8(a1)
E.rg("cashier_report_"+A.aI(a1.toLowerCase()," ","_")+".xlsx",new Uint8Array(A.eI(r)),"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")},
bUi:function bUi(){},
bUj:function bUj(){},
bUh:function bUh(d,e,f){this.a=d
this.b=e
this.c=f},
bUb:function bUb(d){this.a=d},
bUe:function bUe(d,e,f){this.a=d
this.b=e
this.c=f},
bUd:function bUd(d,e){this.a=d
this.b=e},
bUa:function bUa(d){this.a=d},
bUf:function bUf(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bUc:function bUc(){},
ce0(d,e,f){return new C.ady(f,e,new C.adz(),d)},
aXN:function aXN(d,e){this.a=d
this.b=e},
aXO:function aXO(d,e){this.a=d
this.b=e},
Ze:function Ze(d,e,f){this.a=d
this.b=e
this.c=f},
adz:function adz(){this.b=this.a=0},
ady:function ady(d,e,f,g){var _=this
_.f=d
_.w=e
_.z=f
_.b=g
_.a=null},
apu:function apu(){}},D,G,H,P,Q,R,A_,U
J=c[1]
A=c[0]
B=c[2]
V=c[227]
E=c[124]
F=c[242]
S=c[122]
W=c[258]
I=c[121]
K=c[115]
M=c[306]
X=c[117]
N=c[261]
L=c[295]
Y=c[241]
Z=c[246]
O=c[139]
T=c[195]
C=a.updateHolder(c[75],C)
D=c[294]
G=c[90]
H=c[256]
P=c[273]
Q=c[138]
R=c[291]
A_=c[272]
U=c[296]
C.yY.prototype={
R(){return"ReportPeriod."+this.b}}
C.a37.prototype={
glh(){var x=J.ro(this.at)
x=x.cv(x,new C.avD()).aI(0)
B.e.dz(x,new C.avE())
return x},
gPu(){return B.e.bc(this.ax,0,new C.avH())},
gXa(){return B.e.bc(this.ax,0,new C.avG())},
gz2(){return B.e.bc(this.ax,0,new C.avJ())},
gW6(){return B.e.bc(this.ax,0,new C.avF())},
gPS(){return B.e.bc(this.ax,0,new C.avK())},
gyE(){return B.e.bc(this.ax,0,new C.avI())},
gzs(){return B.e.bc(this.ax,0,new C.avL())}}
C.VM.prototype={
V(){return new C.af3()}}
C.af3.prototype={
H(d){var x,w,v,u,t,s=this,r=null,q=s.a.c,p=C.chb(q),o=A.e("DETAILS",r,r,r,r,r,A.k($.d?B.D:B.C,r,r,r,12,B.ao),r,r),n=q.ax,m=n.length,l=s.d
if(m===0)n=A.a([A.e("No bills in this period.",r,r,r,r,r,A.k($.d?B.U:B.P,r,1.5,r,13.5,B.n),r,r)],y.p)
else{x=A.a([],y.p)
for(w=n.length,v=0;v<n.length;n.length===w||(0,A.y)(n),++v)x.push(s.avY(n[v]))
n=x}n=s.RW(m,new C.b4r(s),l,n,"Bills")
l=q.ay
m=l.length
x=s.e
if(m===0)l=A.a([A.e("No returns in this period.",r,r,r,r,r,A.k($.d?B.U:B.P,r,1.5,r,13.5,B.n),r,r)],y.p)
else{w=A.a([],y.p)
for(u=l.length,v=0;v<l.length;l.length===u||(0,A.y)(l),++v)w.push(s.aN5(l[v]))
l=w}l=s.RW(m,new C.b4s(s),x,l,"Returns")
x=q.ch
m=x.length
w=s.f
if(m===0)x=A.a([A.e("No exchanges in this period.",r,r,r,r,r,A.k($.d?B.U:B.P,r,1.5,r,13.5,B.n),r,r)],y.p)
else{u=A.a([],y.p)
for(t=x.length,v=0;v<x.length;x.length===t||(0,A.y)(x),++v)u.push(s.aAg(x[v]))
x=u}return A.H(A.a([p,T.cc,o,B.aU,n,B.b_,l,B.b_,s.RW(m,new C.b4t(s),w,x,"Exchanges")],y.p),B.B,r,B.o,B.M)},
RW(d,e,f,g,h){var x,w=null,v=$.d,u=A.aS(v?B.W:B.X,B.J,1),t=A.as(8),s=v?B.as:B.aw,r=f?0.5:0,q=y.p
r=A.Y(A.a([A.c2u(A.bz("chevdown",v?B.U:B.P,14),B.fb,r),B.aY,A.e(h,w,w,w,w,w,A.k(w,w,w,w,11.8,B.F).az(13),w,w)],q),B.E,B.o,B.v)
x=A.as(20)
q=A.a([A.bJ(A.bs(w,A.S(w,A.Y(A.a([r,A.S(w,A.e(""+d,w,w,w,w,w,D.bgR,w,w),B.y,w,w,new A.Z(B.a8,w,w,x,w,w,B.H),w,w,w,w,D.a6W,w,w,w)],q),B.E,B.c_,B.v),B.y,s,w,w,w,w,w,w,A_.jJ,w,w,w),B.ah,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,e,w,w,w),B.ap,w,w,w,w)],q)
if(f)q.push(new A.X(D.a5U,A.H(g,B.B,w,B.o,B.M),w))
return A.S(w,A.H(q,B.B,w,B.o,B.M),B.bO,w,w,new A.Z(w,w,u,t,w,w,B.H),w,w,w,w,w,w,w,w)},
avY(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.r===d.gaq(d),n=$.d?B.W:B.X,m=A.e(d.gaq(d)+" \xb7 "+C.rh(d.gff(),q.a.c.CW),p,p,p,p,p,A.k(p,p,p,p,11.8,B.F),p,p),l=C.bWV(d,q.a.c.cx)
l=A.e(l,p,2,B.a_,p,p,A.k($.d?B.D:B.C,p,p,p,11,B.n),p,p)
x=d.ge8(d)
w=d.gfW(d)
v=y.p
v=A.a([A.bJ(A.bs(p,A.S(p,A.Y(A.a([A.aB(A.H(A.a([m,B.d1,l,B.d1,A.e(x+" \xb7 "+w,p,p,p,p,p,A.k($.d?B.D:B.C,p,p,p,13,B.n).az(11),p,p)],v),B.B,p,B.o,B.M),1),B.aJ,A.e(A.G(d.gfY()),p,p,p,p,p,A.k(p,p,p,p,11.8,B.F),p,p)],v),B.B,B.o,B.v),B.y,p,p,new A.Z(p,p,new A.bH(new A.aK(n,1,B.J,-1),B.N,B.N,B.N),p,p,p,B.H),p,p,p,p,D.ux,p,p,p),B.ah,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.b4j(q,o,d),p,p,p),B.ap,p,p,p,p)],v)
if(o){n=$.d?B.as:B.aw
m=A.as(6)
l=d.ge_()
x=A.G(d.gPt())
w=A.G(d.gLi())
u=A.G(d.gOf())
t=A.G(d.gfY())
s=d.gfW(d)
r=d.gaM(d)
v.push(A.S(p,A.e(""+l+" items \xb7 MRP "+x+" \xb7 Discount "+w+" \xb7 GST "+u+" \xb7 Net "+t+" \xb7 Paid via "+s+", "+r+".",p,p,p,p,p,A.k($.d?B.D:B.C,p,p,p,13,B.n).az(11.5),p,p),B.y,p,p,new A.Z(n,p,p,m,p,p,B.H),p,p,p,P.ik,B.ff,p,p,1/0))}return A.H(v,B.E,p,B.o,B.M)},
aN5(d){var x,w,v,u,t=null,s=d.a,r=this.w===s,q=$.d?B.W:B.X
s=A.e(s+" \xb7 "+C.rh(d.d,this.a.c.CW),t,t,t,t,t,A.k(t,t,t,t,11.8,B.F),t,t)
x=d.f
w=A.e(x,t,2,B.a_,t,t,A.k($.d?B.D:B.C,t,t,t,11,B.n),t,t)
v=d.y
u=y.p
u=A.a([A.bJ(A.bs(t,A.S(t,A.Y(A.a([A.aB(A.H(A.a([s,B.d1,w,B.d1,A.e("against "+d.b+" \xb7 "+v,t,t,t,t,t,A.k($.d?B.D:B.C,t,t,t,13,B.n).az(11),t,t)],u),B.B,t,B.o,B.M),1),B.aJ,A.e(A.G(d.w),t,t,t,t,t,A.k(t,t,t,t,11.8,B.F),t,t)],u),B.B,B.o,B.v),B.y,t,t,new A.Z(t,t,new A.bH(new A.aK(q,1,B.J,-1),B.N,B.N,B.N),t,t,t,B.H),t,t,t,t,D.ux,t,t,t),B.ah,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.b4n(this,r,d),t,t,t),B.ap,t,t,t,t)],u)
if(r){s=$.d
q=s?B.as:B.aw
w=A.as(6)
u.push(A.S(t,A.e(x+" \xd7 "+d.r+" \u2014 Reason: "+d.x+". Refunded as "+v+".",t,t,t,t,t,A.k(s?B.D:B.C,t,t,t,13,B.n).az(11.5),t,t),B.y,t,t,new A.Z(q,t,t,w,t,t,B.H),t,t,t,P.ik,B.ff,t,t,1/0))}return A.H(u,B.E,t,B.o,B.M)},
aAg(d){var x,w,v=null,u=d.a,t=this.x===u,s=$.d?B.W:B.X
u=A.e(u+" \xb7 "+C.rh(d.d,this.a.c.CW),v,v,v,v,v,A.k(v,v,v,v,11.8,B.F),v,v)
x=A.e(d.y,v,2,B.a_,v,v,A.k($.d?B.D:B.C,v,v,v,11,B.n),v,v)
w=y.p
w=A.a([A.bJ(A.bs(v,A.S(v,A.Y(A.a([A.aB(A.H(A.a([u,B.d1,x,B.d1,A.e("against "+d.b,v,v,v,v,v,A.k($.d?B.D:B.C,v,v,v,13,B.n).az(11),v,v)],w),B.B,v,B.o,B.M),1),B.aJ,A.e(A.G(d.w),v,v,v,v,v,A.k(v,v,v,v,11.8,B.F),v,v)],w),B.B,B.o,B.v),B.y,v,v,new A.Z(v,v,new A.bH(new A.aK(s,1,B.J,-1),B.N,B.N,B.N),v,v,v,B.H),v,v,v,v,D.ux,v,v,v),B.ah,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,new C.b4l(this,t,d),v,v,v),B.ap,v,v,v,v)],w)
if(t){u=$.d
s=u?B.as:B.aw
x=A.as(6)
w.push(A.S(v,A.e(d.f+" \xd7 "+d.r+" \u2014 Reason: "+d.x+". Recorded as an exchange.",v,v,v,v,v,A.k(u?B.D:B.C,v,v,v,13,B.n).az(11.5),v,v),B.y,v,v,new A.Z(s,v,v,x,v,v,B.H),v,v,v,P.ik,B.ff,v,v,1/0))}return A.H(w,B.E,v,B.o,B.M)}}
C.af2.prototype={
H(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.c,j=C.chb(k),i=k.ax,h=i.length
h=A.e("BILLS ("+h+")",l,l,l,l,l,A.k($.d?B.D:B.C,l,l,l,12,B.ao),l,l)
x=y.E
w=A.a([],x)
for(v=i.length,u=k.CW,t=k.cx,s=y.s,r=0;r<i.length;i.length===v||(0,A.y)(i),++r){q=i[r]
w.push(A.a([q.gaq(q),C.rh(q.gff(),u),C.bWV(q,t),A.G(q.gfY()),q.gfW(q)],s))}i=m.Sf(D.aY_,D.bbl,w)
w=k.ay
v=w.length
v=A.e("RETURNS ("+v+")",l,l,l,l,l,A.k($.d?B.D:B.C,l,l,l,12,B.ao),l,l)
t=A.a([],x)
for(p=w.length,r=0;r<w.length;w.length===p||(0,A.y)(w),++r){o=w[r]
t.push(A.a([o.a,C.rh(o.d,u),o.b,o.f,A.G(o.w),o.y],s))}w=m.Sf(D.b1C,D.T8,t)
t=k.ch
p=t.length
p=A.e("EXCHANGES ("+p+")",l,l,l,l,l,A.k($.d?B.D:B.C,l,l,l,12,B.ao),l,l)
x=A.a([],x)
for(n=t.length,r=0;r<t.length;t.length===n||(0,A.y)(t),++r){o=t[r]
x.push(A.a([o.a,C.rh(o.d,u),o.b,o.f,A.G(o.w)],s))}return A.H(A.a([j,T.cc,h,B.b_,i,B.du,v,B.b_,w,B.du,p,B.b_,m.Sf(D.b0o,D.T8,x)],y.p),B.B,l,B.o,B.M)},
Sf(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=null
if(f.length===0){x=$.d
w=A.aS(x?B.W:B.X,B.J,1)
v=A.as(8)
return A.S(B.an,A.e("Nothing to show for this period.",l,l,l,l,l,A.k(x?B.U:B.P,l,1.5,l,13.5,B.n),l,l),B.y,l,l,new A.Z(l,l,w,v,l,l,B.H),l,l,l,l,Z.ls,l,l,l)}x=A.aS($.d?B.W:B.X,B.J,1)
w=A.as(8)
v=A.B(y.S,y.w)
for(u=d.length,t=0;t<u;++t)v.k(0,t,R.i5)
s=y.p
r=A.a([],s)
for(t=0;t<u;++t){q=d[t]
p=$.d?B.U:B.P
p=new A.z(!0,p,l,"Inter",l,l,12,B.F,l,0.3,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l).a4(B.K)
r.push(new A.X(B.hC,A.e(q,l,l,l,l,l,p,e.q(0,t)?B.by:B.c0,l),l))}u=A.a([new Q.ia(R.ng,r)],y.T)
for(o=0;o<f.length;++o){if((o&1)===0)r=$.d?B.aq:B.K
else r=$.d?B.as:B.aw
q=A.a([],s)
for(t=0;p=f[o],t<p.length;++t){p=p[t]
n=$.d?B.w:B.t
m=e.q(0,t)?B.by:B.c0
q.push(new A.X(B.hC,A.e(p,l,l,l,l,l,new A.z(!0,n,l,"Inter",l,l,13.5,B.n,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l),m,l),l))}u.push(new Q.ia(new A.Z(r,l,l,l,l,l,B.H),q))}return A.S(l,Q.TN(u,v,R.mE),B.bO,l,l,new A.Z(l,l,x,w,l,l,B.H),l,l,l,l,l,l,l,l)}}
C.aXN.prototype={
R(){return"WrapAlignment."+this.b}}
C.aXO.prototype={
R(){return"WrapCrossAlignment."+this.b}}
C.Ze.prototype={}
C.adz.prototype={
ep(d){this.a=d.a
this.b=d.b},
jo(d){var x=new C.adz()
x.a=this.a
x.b=this.b
return x},
j(d){return A.P(this).j(0)+" first:"+this.a+" last:"+this.b}}
C.ady.prototype={
gn_(){return!0},
grU(){return this.z.b<this.b.length},
a6f(d){switch(0){case 0:return d.a.c}},
a63(d){switch(0){case 0:return d.a.d}},
aBJ(d,e){switch(0){case 0:return new E.jS(d,e)}},
aBj(d,e,f){var x=e-f
switch(0){case 0:return d?x:0}},
eh(b3,b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=this,b1=b0.b,b2=b1.length
if(b2===0||b0.z.a>=b2){b0.a=new E.fW(0,0,B.u.aJ(0,b4.a,b4.b),B.u.aJ(0,b4.c,b4.d))
return}x=E.GL(b3)
switch(0){case 0:w=b4.b
v=new E.fS(0,w,0,1/0)
u=x===F.re
break}t=A.a([],y.q)
s=A.B(y.j,y.S)
for(b2=b0.z,r=B.e.hg(b1,b2.a),q=r.length,p=b0.f,o=b0.w,n=0,m=0,l=0,k=0,j=0,i=0;i<r.length;r.length===q||(0,A.y)(r),++i){h=r[i]
h.eh(b3,v,!0)
g=b0.a6f(h)
g.toString
f=b0.a63(h)
f.toString
if(j>0&&l+p+g>w){n=Math.max(n,l)
m+=k
if(t.length!==0)m+=o
t.push(new C.Ze(l,k,j))
l=0
k=0
j=0}l+=g
if(j>0)l+=p
k=Math.max(k,f);++j
s.k(0,h,t.length)}if(j>0){n=Math.max(n,l)
m+=k
if(t.length!==0)m+=o
t.push(new C.Ze(l,k,j))}e=t.length
switch(0){case 0:r=b4.bf(new E.jS(n,m))
d=r.a
a0=r.b
b0.a=new E.fW(0,0,d,a0)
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
for(r=B.e.hg(b1,a1),g=r.length,i=0;i<r.length;r.length===g||(0,A.y)(r),++i){h=r[i]
if(s.h(0,h)!==a3)break;++a1
a7=b0.a6f(h)
f=b0.a63(h)
f.toString
a8=b0.aBj(!0,k,f)
if(u){a7.toString
a5-=a7}f=b0.aBJ(a5,a2+a8)
a9=h.a
h.a=new E.fW(f.a,f.b,a9.c,a9.d)
if(u)a5-=p
else{a7.toString
a5+=a7+p}}a2-=o
a2=a2
b2.b=a1}},
fn(d){var x,w,v,u,t,s=this
s.l6(d)
x=d.b
x.fJ()
w=A.fG()
v=s.a
w.dL(v.a,v.b,0,1)
x.qr(0,w)
for(v=s.z,v=B.e.c0(s.b,v.a,v.b),u=v.length,t=0;t<v.length;v.length===u||(0,A.y)(v),++t)v[t].fn(d)
x.qa(0)},
ti(d,e){var x=this.z
x.a=e.a
x.b=e.b
x.a=e.b},
fJ(){return this.z}}
C.apu.prototype={}
var z=a.updateTypes(["x(dv)","ab<~>(a8,r3,yY{cashierName:b?,customRange:h7<bw>?})","cN(b,b)","cN(b,i<b>,i<i<b>>{columnWidths:aA<v,om>?})","i<cN>(ig)","kE(v,v)","~(b{bold!x,color:a4?,fontSize:v})"])
C.avD.prototype={
$1(d){return d.b>0},
$S:403}
C.avE.prototype={
$2(d,e){return B.u.bm(e.a,d.a)},
$S:404}
C.avH.prototype={
$2(d,e){return d+e.gPt()},
$S:52}
C.avG.prototype={
$2(d,e){return d+e.gLi()},
$S:52}
C.avJ.prototype={
$2(d,e){return d+e.gfY()},
$S:52}
C.avF.prototype={
$2(d,e){return d+e.gaeX()},
$S:52}
C.avK.prototype={
$2(d,e){return d+e.ga15()},
$S:52}
C.avI.prototype={
$2(d,e){return d+e.gahZ()},
$S:52}
C.avL.prototype={
$2(d,e){return d+e.gOf()},
$S:52}
C.bWW.prototype={
$1(d){var x=this.a.h(0,d.gd_())
return x==null?d.gd_():x},
$S:1087}
C.bTq.prototype={
$1(d){var x,w,v
try{x=A.ld(d)
w=B.u.bj(this.a.dD(x).a,864e8)
return w}catch(v){return null}},
$S:234}
C.bTr.prototype={
$1(d){var x,w,v,u,t,s=this.a
if(s==null)return!1
try{x=A.ld(d)
u=s.a
w=A.cu(A.b5(u),A.b2(u),A.cy(u),0,0,0,0)
s=s.b
v=A.cu(A.b5(s),A.b2(s),A.cy(s),0,0,0,0)
s=!x.mm(w)&&!x.oo(v)
return s}catch(t){return!1}},
$S:6}
C.bTt.prototype={
$1(d){var x,w,v,u=this
if(d.gk6()!==u.a)return!1
x=u.b
if(x===D.ds)return u.c.$1(B.e.gM(d.ge8(d).split(" ")))
if(B.f.q(d.ge8(d),"now")||B.f.ba(d.ge8(d),A.f4()))return!0
w=u.d.$1(B.e.gM(d.ge8(d).split(" ")))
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
C.bTs.prototype={
$1(d){var x,w,v,u=this
if(!B.f.ba(d.Q,u.a))return!1
x=u.b
if(x===D.ds)return u.c.$1(B.e.gM(d.e.split(" ")))
w=d.e
if(B.f.q(w,"now")||B.f.ba(w,A.f4()))return!0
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
C.bTu.prototype={
$1(d){var x,w,v=this.a
if(v===D.ds)return this.b.$1(d.f)
if(d.ay==="Open"||d.f===A.f4())return!0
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
$S:35}
C.bTd.prototype={
$1(d){return d.z==="Refunded"},
$S:z+0}
C.bTe.prototype={
$1(d){return d.z==="Exchanged"},
$S:z+0}
C.bTf.prototype={
$1(d){return d.b===this.a},
$S:35}
C.bTi.prototype={
$1(d){return d.ay==="Open"},
$S:35}
C.bTj.prototype={
$0(){return B.e.gM(this.a)},
$S:169}
C.bTk.prototype={
$2(d,e){return d+e.x},
$S:54}
C.bTl.prototype={
$2(d,e){return d+e.z},
$S:54}
C.bTm.prototype={
$2(d,e){return d+e.as},
$S:54}
C.bTn.prototype={
$2(d,e){return d+e.Q},
$S:54}
C.bTo.prototype={
$2(d,e){return d+e.at},
$S:54}
C.bTp.prototype={
$2(d,e){return d+e.y},
$S:54}
C.bTg.prototype={
$1(d){return d.b===this.a},
$S:35}
C.bTh.prototype={
$1(d){return d.b===this.a},
$S:35}
C.bVF.prototype={
$0(){return A.ap(this.a,!0).S()},
$S:0}
C.bVG.prototype={
$0(){return A.K(this.a,"Sent to Microsoft Print to PDF",null)},
$S:0}
C.bVH.prototype={
$0(){var x=0,w=A.t(y.H),v=this,u
var $async$$0=A.o(function(d,e){if(d===1)return A.p(e,w)
for(;;)switch(x){case 0:u=v.a
A.ap(u,!0).S()
x=2
return A.h(C.bUg(v.b),$async$$0)
case 2:if(u.e!=null)A.K(u,"Downloaded "+v.c,null)
return A.q(null,w)}})
return A.r($async$$0,w)},
$S:2}
C.bVD.prototype={
$0(){return A.ap(this.a,!0).S()},
$S:0}
C.bVE.prototype={
$0(){var x=this.a
A.ap(x,!0).S()
C.cEv(this.b)
A.K(x,"Downloaded "+this.c,null)},
$S:0}
C.b4r.prototype={
$0(){var x=this.a
return x.t(new C.b4q(x))},
$S:0}
C.b4q.prototype={
$0(){var x=this.a
return x.d=!x.d},
$S:0}
C.b4s.prototype={
$0(){var x=this.a
return x.t(new C.b4p(x))},
$S:0}
C.b4p.prototype={
$0(){var x=this.a
return x.e=!x.e},
$S:0}
C.b4t.prototype={
$0(){var x=this.a
return x.t(new C.b4o(x))},
$S:0}
C.b4o.prototype={
$0(){var x=this.a
return x.f=!x.f},
$S:0}
C.b4j.prototype={
$0(){var x=this.a
return x.t(new C.b4i(x,this.b,this.c))},
$S:0}
C.b4i.prototype={
$0(){if(this.b)var x=null
else{x=this.c
x=x.gaq(x)}return this.a.r=x},
$S:0}
C.b4n.prototype={
$0(){var x=this.a
return x.t(new C.b4m(x,this.b,this.c))},
$S:0}
C.b4m.prototype={
$0(){var x=this.b?null:this.c.a
return this.a.w=x},
$S:0}
C.b4l.prototype={
$0(){var x=this.a
return x.t(new C.b4k(x,this.b,this.c))},
$S:0}
C.b4k.prototype={
$0(){var x=this.b?null:this.c.a
return this.a.x=x},
$S:0}
C.bUi.prototype={
$2(d,e){var x=null
return new E.kd(H.nZ,E.jU(A.a([E.bU(d,E.f8(x,N.fN,x,x,x,x,x,x,x,F.bn,x,x,9,x,x,x,!0,x,x,x,x),x,x),E.bU(C.cgL(e),E.f8(x,x,x,x,x,x,x,x,x,F.bn,x,x,10,x,F.bH,x,!0,x,x,x,x),x,x)],y.n),F.eq,F.iH))},
$S:z+2}
C.bUj.prototype={
$4$columnWidths(d,e,f,g){var x,w,v,u,t,s=null,r=A.a([new E.cR(s,14,s),E.bU(d,E.f8(s,L.hI,s,s,s,s,s,s,s,F.bn,s,s,10,s,F.bH,s,!0,s,s,s,s),s,s),new E.cR(s,6,s)],y.n)
if(f.length===0)r.push(E.bU("None in this period.",D.yc,s,s))
else{x=A.a([],y.t)
for(w=f.length,v=0;v<f.length;f.length===w||(0,A.y)(f),++v){u=[]
for(t=B.e.gU(f[v]);t.m();)u.push(C.cgL(t.gv(0)))
x.push(u)}w=E.f8(s,W.kk,s,s,s,s,s,s,s,F.bn,s,s,8.5,s,F.bH,s,!0,s,s,s,s)
r.push(S.TP(K.aUK(H.qA,0.5),s,s,D.BM,D.UG,g,x,s,1,H.nf,w,e))}return I.iV(r,F.cj)},
$3(d,e,f){return this.$4$columnWidths(d,e,f,null)},
$S:z+3}
C.bUh.prototype={
$1(a3){var x,w,v,u,t,s,r,q=null,p="\u20b9",o="Rs ",n=this.a,m=E.bU(C.i8(n.a)+" Cashier Report",E.f8(q,q,q,q,q,q,q,q,q,F.bn,q,q,18,q,F.bH,q,!0,q,q,q,q),q,q),l=n.c,k=n.d,j=n.e,i=E.bU(l+" \xb7 "+k+" \xb7 "+j,D.yd,q,q),h=E.bU("SUMMARY",E.f8(q,L.hI,q,q,q,q,q,q,q,F.bn,q,q,10,q,F.bH,q,!0,q,q,q,q),q,q),g=this.b,f=y.n,e=n.r,d=n.w,a0=n.ax,a1=n.ay,a2=n.ch
d=E.jU(A.a([new I.h9(1,F.cw,I.iV(A.a([g.$2("Date",n.b),g.$2("Branch",k),g.$2("Cashier",l),g.$2("Counter",j),g.$2("Shift Timings",n.f),g.$2("Held Bills",""+n.as)],f),F.cj)),new E.cR(24,q,q),new I.h9(1,F.cw,I.iV(A.a([g.$2("Opening Float",B.f.cH(A.G(e),p,o)),g.$2("Cash Sales",B.f.cH(A.G(d),p,o)),g.$2("UPI Sales",B.f.cH(A.G(n.x),p,o)),g.$2("Card Sales",B.f.cH(A.G(n.y),p,o)),g.$2("Wallet Sales",B.f.cH(A.G(n.z),p,o)),g.$2("Expected Drawer Total (Cash)",B.f.cH(A.G(e+d),p,o)),g.$2("Total Sales",B.f.cH(A.G(n.Q),p,o)),g.$2("No. of Bills",""+a0.length),g.$2("No. of Returns & Exchanges",""+(a1.length+a2.length))],f),F.cj))],f),F.cj,F.dX)
e=E.bU("GST / TAX SUMMARY",E.f8(q,L.hI,q,q,q,q,q,q,q,F.bn,q,q,10,q,F.bH,q,!0,q,q,q,q),q,q)
j=I.iV(A.a([g.$2("Gross Sales (MRP)",B.f.cH(A.G(n.gPu()),p,o)),g.$2("Discounts",B.f.cH(A.G(n.gXa()),p,o)),g.$2("Taxable Value",B.f.cH(A.G(n.gz2()-n.gzs()),p,o))],f),F.cj)
l=A.a([g.$2("CGST",B.f.cH(A.G(n.gW6()),p,o)),g.$2("SGST",B.f.cH(A.G(n.gPS()),p,o))],f)
if(n.gyE()>0)l.push(g.$2("IGST",B.f.cH(A.G(n.gyE()),p,o)))
l.push(g.$2("Total GST",B.f.cH(A.G(n.gzs()),p,o)))
l.push(g.$2("Net Sales (Bills)",B.f.cH(A.G(n.gz2()),p,o)))
m=A.a([m,new E.cR(q,2,q),i,new E.cR(q,14,q),h,new E.cR(q,8,q),d,new E.cR(q,6,q),e,new E.cR(q,8,q),E.jU(A.a([new I.h9(1,F.cw,j),new E.cR(24,q,q),new I.h9(1,F.cw,I.iV(l,F.cj))],f),F.cj,F.dX)],f)
if(n.glh().length!==0){l=E.bU("DENOMINATION FINAL COUNT (AFTER CLOSING)",E.f8(q,N.fN,q,q,q,q,q,q,q,F.bn,q,q,8.5,q,F.bH,q,!0,q,q,q,q),q,q)
k=A.a([],f)
for(j=n.glh(),i=j.length,x=0;x<j.length;j.length===i||(0,A.y)(j),++x){w=j[x]
k.push(E.bU("Rs "+w.a+" x "+w.b,L.kA,q,q))}B.e.u(m,A.a([new E.cR(q,6,q),l,new E.cR(q,4,q),C.ce0(k,4,8)],f))}l=this.c
k=a0.length
j=y.s
i=A.a(["Bill","Customer","Items","Net","Tender"],j)
h=y.E
g=A.a([],h)
for(f=a0.length,e=n.CW,n=n.cx,x=0;x<a0.length;a0.length===f||(0,A.y)(a0),++x){v=a0[x]
d=v.gaq(v)
u=C.rh(v.gff(),e)
t=C.bWV(v,n)
s=A.G(v.gfY())
g.push(A.a([d,u,t,A.l5(s,p,o,0),v.gfW(v)],j))}n=y.S
f=y.I
m.push(l.$4$columnWidths("BILLS ("+k+")",i,g,A.av([0,D.lA,1,D.Ce,2,D.abB,3,D.Cd,4,D.abz],n,f)))
g=a1.length
i=A.a(["Return","Customer","Against Bill","Item","Amount","Mode"],j)
k=A.a([],h)
for(d=a1.length,x=0;x<a1.length;a1.length===d||(0,A.y)(a1),++x){r=a1[x]
a0=C.rh(r.d,e)
u=A.G(r.w)
k.push(A.a([r.a,a0,r.b,r.f,A.l5(u,p,o,0),r.y],j))}m.push(l.$4$columnWidths("RETURNS ("+g+")",i,k,A.av([0,D.lA,1,D.abA,2,D.lA,3,M.iq,4,D.aby,5,M.iq],n,f)))
k=a2.length
i=A.a(["Return","Customer","Against Bill","Item Exchanged","Value"],j)
h=A.a([],h)
for(g=a2.length,x=0;x<a2.length;a2.length===g||(0,A.y)(a2),++x){r=a2[x]
d=C.rh(r.d,e)
a0=A.G(r.w)
h.push(A.a([r.a,d,r.b,r.f,A.l5(a0,p,o,0)],j))}m.push(l.$4$columnWidths("EXCHANGES ("+k+")",i,h,A.av([0,D.lA,1,D.Ce,2,D.lA,3,M.iq,4,D.Cd],n,f)))
return m},
$S:z+4}
C.bUb.prototype={
$2(d,e){return this.a.ro(new G.fm(e,d))},
$S:z+5}
C.bUe.prototype={
$4$bold$color$fontSize(d,e,f,g){var x,w,v=null,u=this.a,t=u.a
this.b.MV(new G.fm(t,0),new G.fm(t,5))
x=this.c.$2(0,u.a)
t=x.c
w=x.f
t.jO(new G.fm(x.e,w),new G.hv(new G.ir(d,v,v)))
w=G.mP(H.dU,e,v,v,!1,!1,f==null?H.cC:f,v,v,g,H.ea,!1,v,H.dH,v,0,v,v,H.cR,H.eQ)
t.a.a=!0
x.a=w;++u.a},
$2$bold(d,e){return this.$4$bold$color$fontSize(d,e,null,11)},
$3$bold$fontSize(d,e,f){return this.$4$bold$color$fontSize(d,e,null,f)},
$3$bold$color(d,e,f){return this.$4$bold$color$fontSize(d,e,f,11)},
$S:z+6}
C.bUd.prototype={
$2(d,e){var x,w=null,v=this.b,u=this.a,t=v.$2(0,u.a),s=t.c,r=t.f
s.jO(new G.fm(t.e,r),new G.hv(new G.ir(d,w,w)))
r=C.chj(!1,!0)
s.a.a=!0
t.a=r
x=v.$2(1,u.a)
v=x.c
r=x.f
v.jO(new G.fm(x.e,r),new G.hv(new G.ir(e,w,w)))
r=C.chj(!1,!1)
v.a.a=!0
x.a=r;++u.a},
$S:83}
C.bUa.prototype={
$0(){return this.a.a++},
$S:0}
C.bUf.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.b
m.$4$bold$color$fontSize(d,!0,$.c7Y(),11)
for(x=e.length,w=o.c,v=o.a,u=0;u<x;++u){t=w.$2(u,v.a)
s=e[u]
r=t.c
q=t.f
r.jO(new G.fm(t.e,q),new G.hv(new G.ir(s,n,n)))
s=G.mP($.cn0(),!0,n,n,!1,!1,H.ob,n,n,n,H.ea,!1,n,H.dH,n,0,n,n,H.cR,H.rr)
r.a.a=!0
t.a=s}++v.a
if(f.length===0)m.$4$bold$color$fontSize("None in this period.",!1,$.c8_(),10)
else for(p=0;p<f.length;++p){for(m=(p&1)===0,u=0;u<f[p].length;++u){t=w.$2(u,v.a)
x=f[p][u]
s=t.c
r=t.f
s.jO(new G.fm(t.e,r),new G.hv(new G.ir(x,n,n)))
x=m?$.c7X():H.dU
r=$.c7Z()
r=r.a
r=G.LZ(G.wO(r)||r==="none"?r:H.cC.gii())
r=G.mP(x,!1,new G.Bd(H.nd,r),n,!1,!1,H.cC,n,n,n,H.ea,!1,n,H.dH,n,0,n,n,H.cR,H.rr)
s.a.a=!0
t.a=r}++v.a}o.d.$0()},
$S:1089}
C.bUc.prototype={
$1(d){return"\u20b9"+d.a+"\xd7"+d.b},
$S:406};(function installTearOffs(){var x=a.installStaticTearOff
x(C,"cht",3,null,["$5$cashierName$customRange","$3","$4$customRange"],["Mb",function(d,e,f){return C.Mb(d,e,f,null,null)},function(d,e,f,g){return C.Mb(d,e,f,null,g)}],1,0)
x(C,"chs",3,null,["$5$cashierName$customRange","$3","$4$customRange"],["Ma",function(d,e,f){return C.Ma(d,e,f,null,null)},function(d,e,f,g){return C.Ma(d,e,f,null,g)}],1,0)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.jz,[C.yY,C.aXN,C.aXO])
w(A.O,[C.a37,C.Ze])
w(A.bC,[C.avD,C.bWW,C.bTq,C.bTr,C.bTt,C.bTs,C.bTu,C.bTd,C.bTe,C.bTf,C.bTi,C.bTg,C.bTh,C.bUj,C.bUh,C.bUe,C.bUf,C.bUc])
w(A.cB,[C.avE,C.avH,C.avG,C.avJ,C.avF,C.avK,C.avI,C.avL,C.bTk,C.bTl,C.bTm,C.bTn,C.bTo,C.bTp,C.bUi,C.bUb,C.bUd])
w(A.cm,[C.bTj,C.bVF,C.bVG,C.bVH,C.bVD,C.bVE,C.b4r,C.b4q,C.b4s,C.b4p,C.b4t,C.b4o,C.b4j,C.b4i,C.b4n,C.b4m,C.b4l,C.b4k,C.bUa])
v(C.VM,A.R)
v(C.af3,A.af)
v(C.af2,A.aq)
v(C.adz,E.UQ)
v(C.apu,E.Qf)
v(C.ady,C.apu)
x(C.apu,E.f7)})()
A.bA(b.typeUniverse,JSON.parse('{"VM":{"R":[],"f":[]},"af3":{"af":["VM"]},"af2":{"aq":[],"f":[]},"ady":{"f7":[],"cN":[]}}'))
var y=(function rtii(){var x=A.C
return{d:x("a37"),N:x("hm<v>"),o:x("l<a0>"),E:x("l<i<b>>"),t:x("l<i<@>>"),s:x("l<b>"),T:x("l<ia>"),p:x("l<f>"),n:x("l<cN>"),q:x("l<Ze>"),l:x("i<d5>"),r:x("i<lf>"),Y:x("i<d6>"),c:x("i<bI>"),e:x("i<dv>"),P:x("i<dI>"),W:x("aA<v,v>"),U:x("bM"),R:x("b"),w:x("qV"),I:x("om"),j:x("cN"),z:x("@"),S:x("v"),u:x("bS?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ux=new A.ac(0,9,0,9)
D.a5U=new A.ac(14,6,14,10)
D.BM=new E.j_(6,5,6,5)
D.a6W=new A.ac(9,2,9,2)
D.aby=new K.rU(45)
D.Cd=new K.rU(48)
D.abz=new K.rU(50)
D.abA=new K.rU(62)
D.Ce=new K.rU(66)
D.lA=new K.rU(92)
D.abB=new X.BY(3)
D.aS5=x(["Return","Customer","Against Bill","Item Exchanged","Value"],y.s)
D.aY_=x(["BILL","CUSTOMER","ITEMS","NET","TENDER"],y.s)
D.aYY=x(["Bill","Customer","Items","Net","Tender"],y.s)
D.b0o=x(["RETURN","CUSTOMER","AGAINST BILL","ITEM EXCHANGED","VALUE"],y.s)
D.b1C=x(["RETURN","CUSTOMER","AGAINST BILL","ITEM","AMOUNT","MODE"],y.s)
D.b1M=x(["Return","Customer","Against Bill","Item","Amount","Mode"],y.s)
D.kt=new C.yY(0,"daily")
D.x6=new C.yY(1,"weekly")
D.x7=new C.yY(2,"monthly")
D.ds=new C.yY(3,"custom")
D.T8=new A.hm([4],y.N)
D.bbl=new A.hm([3],y.N)
D.bgR=new A.z(!0,B.K,null,null,null,null,12,B.a5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.UG=new E.kW(!0,null,null,null,null,null,F.bn,8.5,null,null,null,null,null,null,null,null,null,null,null,null)
D.yc=new E.kW(!0,H.OF,null,null,null,null,F.bn,9,null,null,null,null,null,null,null,null,null,null,null,null)
D.yd=new E.kW(!0,N.fN,null,null,null,null,F.bn,9,null,null,null,null,null,null,null,null,null,null,null,null)
D.bqu=new C.aXN(0,"start")
D.bqv=new C.aXO(0,"start")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cPd","cn0",()=>G.xM("FF182234"))
x($,"cP8","c7Y",()=>G.xM("FF1E3A8A"))
x($,"cPb","c8_",()=>G.xM("FF6B7280"))
x($,"cP6","c7X",()=>G.xM("FFF3F5FA"))
x($,"cPa","c7Z",()=>G.xM("FFE6E9F2"))})()};
(a=>{a["fBMQuHZwxzFecANbSOIBdqiNuy0="]=a.current})($__dart_deferred_initializers__);