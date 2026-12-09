(function dartProgram(){function copyProperties(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
b[q]=a[q]}}function mixinPropertiesHard(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
if(!b.hasOwnProperty(q)){b[q]=a[q]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var s=function(){}
s.prototype={p:{}}
var r=new s()
if(!(Object.getPrototypeOf(r)&&Object.getPrototypeOf(r).p===s.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var q=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(q))return true}}catch(p){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var s=Object.create(b.prototype)
copyProperties(a.prototype,s)
a.prototype=s}}function inheritMany(a,b){for(var s=0;s<b.length;s++){inherit(b[s],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){var r=d()
if(a[b]!==s){A.kR(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.f(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.eP(b)
return new s(c,this)}:function(){if(s===null)s=A.eP(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.eP(a).prototype
return s}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var s=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var r=staticTearOffGetter(s)
a[b]=r}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var s=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var r=instanceTearOffGetter(c,s)
a[b]=r}function setOrUpdateInterceptorsByTag(a){var s=v.interceptorsByTag
if(!s){v.interceptorsByTag=a
return}copyProperties(a,s)}function setOrUpdateLeafTags(a){var s=v.leafTags
if(!s){v.leafTags=a
return}copyProperties(a,s)}function updateTypes(a){var s=v.types
var r=s.length
s.push.apply(s,a)
return r}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var s=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},r=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:s(0,0,null,["$0"],0),_instance_1u:s(0,1,null,["$1"],0),_instance_2u:s(0,2,null,["$2"],0),_instance_0i:s(1,0,null,["$0"],0),_instance_1i:s(1,1,null,["$1"],0),_instance_2i:s(1,2,null,["$2"],0),_static_0:r(0,null,["$0"],0),_static_1:r(1,null,["$1"],0),_static_2:r(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
eU(a,b,c,d){return{i:a,p:b,e:c,x:d}},
eQ(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.eS==null){A.kl()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.b(A.fz("Return interceptor for "+A.c(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.dy
if(o==null)o=$.dy=A.e9(n)
p=q[o]}if(p!=null)return p
p=A.kt(a)
if(p!=null)return p
if(typeof a=="function")return B.L
s=Object.getPrototypeOf(a)
if(s==null)return B.w
if(s===Object.prototype)return B.w
if(typeof q=="function"){o=$.dy
if(o==null)o=$.dy=A.e9(n)
Object.defineProperty(q,o,{value:B.m,enumerable:false,writable:true,configurable:true})
return B.m}return B.m},
fg(a,b){if(a<0||a>4294967295)throw A.b(A.ad(a,0,4294967295,"length",null))
return J.i7(new Array(a),b)},
fh(a,b){if(a<0)throw A.b(A.cc("Length must be a non-negative integer: "+a))
return A.f(new Array(a),b.h("p<0>"))},
d0(a,b){if(a<0)throw A.b(A.cc("Length must be a non-negative integer: "+a))
return A.f(new Array(a),b.h("p<0>"))},
i7(a,b){var s=A.f(a,b.h("p<0>"))
s.$flags=1
return s},
i8(a,b){var s=t.c
return J.hR(s.a(a),s.a(b))},
aH(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.br.prototype
return J.cq.prototype}if(typeof a=="string")return J.aP.prototype
if(a==null)return J.bs.prototype
if(typeof a=="boolean")return J.cp.prototype
if(Array.isArray(a))return J.p.prototype
if(typeof a!="object"){if(typeof a=="function")return J.ax.prototype
if(typeof a=="symbol")return J.bw.prototype
if(typeof a=="bigint")return J.bt.prototype
return a}if(a instanceof A.m)return a
return J.eQ(a)},
K(a){if(typeof a=="string")return J.aP.prototype
if(a==null)return a
if(Array.isArray(a))return J.p.prototype
if(typeof a!="object"){if(typeof a=="function")return J.ax.prototype
if(typeof a=="symbol")return J.bw.prototype
if(typeof a=="bigint")return J.bt.prototype
return a}if(a instanceof A.m)return a
return J.eQ(a)},
ag(a){if(a==null)return a
if(Array.isArray(a))return J.p.prototype
if(typeof a!="object"){if(typeof a=="function")return J.ax.prototype
if(typeof a=="symbol")return J.bw.prototype
if(typeof a=="bigint")return J.bt.prototype
return a}if(a instanceof A.m)return a
return J.eQ(a)},
ka(a){if(typeof a=="number")return J.b6.prototype
if(typeof a=="string")return J.aP.prototype
if(a==null)return a
if(!(a instanceof A.m))return J.ba.prototype
return a},
ab(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.aH(a).H(a,b)},
eZ(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.kp(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.K(a).i(a,b)},
hP(a,b,c){return J.ag(a).q(a,b,c)},
f_(a,b){return J.ag(a).n(a,b)},
hQ(a,b){return J.ag(a).ab(a,b)},
hR(a,b){return J.ka(a).X(a,b)},
ca(a,b){return J.ag(a).v(a,b)},
f0(a,b,c,d){return J.ag(a).ac(a,b,c,d)},
cb(a){return J.ag(a).gC(a)},
V(a){return J.aH(a).gB(a)},
cS(a){return J.K(a).gA(a)},
f1(a){return J.ag(a).gU(a)},
t(a){return J.ag(a).gp(a)},
cT(a){return J.ag(a).gJ(a)},
a1(a){return J.K(a).gj(a)},
hS(a){return J.aH(a).gV(a)},
hT(a,b){return J.ag(a).E(a,b)},
hU(a,b){return J.K(a).sj(a,b)},
av(a){return J.aH(a).m(a)},
cn:function cn(){},
cp:function cp(){},
bs:function bs(){},
bv:function bv(){},
ay:function ay(){},
cz:function cz(){},
ba:function ba(){},
ax:function ax(){},
bt:function bt(){},
bw:function bw(){},
p:function p(a){this.$ti=a},
co:function co(){},
d1:function d1(a){this.$ti=a},
aI:function aI(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
b6:function b6(){},
br:function br(){},
cq:function cq(){},
aP:function aP(){}},A={eA:function eA(){},
hZ(a,b,c){if(t.Q.b(a))return new A.bV(a,b.h("@<0>").F(c).h("bV<1,2>"))
return new A.aL(a,b.h("@<0>").F(c).h("aL<1,2>"))},
ap(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
dt(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
fv(a,b,c){return A.dt(A.ap(A.ap(c,a),b))},
h4(a,b,c){return a},
eT(a){var s,r
for(s=$.a0.length,r=0;r<s;++r)if(a===$.a0[r])return!0
return!1},
dk(a,b,c,d){A.aV(b,"start")
if(c!=null){A.aV(c,"end")
if(b>c)A.N(A.ad(b,0,c,"start",null))}return new A.T(a,b,c,d.h("T<0>"))},
im(a,b,c){var s="takeCount"
A.hV(b,s,t.S)
A.aV(b,s)
if(t.Q.b(a))return new A.bo(a,b,c.h("bo<0>"))
return new A.aY(a,b,c.h("aY<0>"))},
i5(a,b,c){return new A.bn(a,b,c.h("bn<0>"))},
S(){return new A.bJ("No element")},
aB:function aB(){},
bk:function bk(a,b){this.a=a
this.$ti=b},
aL:function aL(a,b){this.a=a
this.$ti=b},
bV:function bV(a,b){this.a=a
this.$ti=b},
bU:function bU(){},
ai:function ai(a,b){this.a=a
this.$ti=b},
cu:function cu(a){this.a=a},
dj:function dj(){},
n:function n(){},
y:function y(){},
T:function T(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
aS:function aS(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aU:function aU(a,b,c){this.a=a
this.b=b
this.$ti=c},
al:function al(a,b,c){this.a=a
this.b=b
this.$ti=c},
bB:function bB(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
o:function o(a,b,c){this.a=a
this.b=b
this.$ti=c},
b_:function b_(a,b,c){this.a=a
this.b=b
this.$ti=c},
bS:function bS(a,b,c){this.a=a
this.b=b
this.$ti=c},
aY:function aY(a,b,c){this.a=a
this.b=b
this.$ti=c},
bo:function bo(a,b,c){this.a=a
this.b=b
this.$ti=c},
bM:function bM(a,b,c){this.a=a
this.b=b
this.$ti=c},
bb:function bb(a,b){this.a=a
this.$ti=b},
bT:function bT(a,b){this.a=a
this.$ti=b},
bq:function bq(a,b,c){this.a=a
this.b=b
this.$ti=c},
bn:function bn(a,b,c){this.a=a
this.b=b
this.$ti=c},
aO:function aO(a,b,c){var _=this
_.a=a
_.b=b
_.c=-1
_.$ti=c},
am:function am(){},
aW:function aW(a,b){this.a=a
this.$ti=b},
c7:function c7(){},
fc(a,b,c){var s,r,q,p,o,n,m,l=A.j(a),k=A.cw(new A.P(a,l.h("P<1>")),!0,b),j=k.length,i=0
for(;;){if(!(i<j)){s=!0
break}r=k[i]
if(typeof r!="string"||"__proto__"===r){s=!1
break}++i}if(s){q={}
for(p=0,i=0;i<k.length;k.length===j||(0,A.w)(k),++i,p=o){r=k[i]
c.a(a.i(0,r))
o=p+1
q[r]=p}n=A.cw(new A.az(a,l.h("az<2>")),!0,c)
m=new A.ak(q,n,b.h("@<0>").F(c).h("ak<1,2>"))
m.$keys=k
return m}return new A.bm(A.a2(a,b,c),b.h("@<0>").F(c).h("bm<1,2>"))},
hy(a){var s=A.hx(a)
if(s!=null)return s
return"minified:"+a},
kp(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.E.b(a)},
c(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.av(a)
return s},
cA(a){var s,r=$.fp
if(r==null)r=$.fp=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
fq(a,b){var s,r=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(r==null)return null
if(3>=r.length)return A.h(r,3)
s=r[3]
if(s!=null)return parseInt(a,10)
if(r[2]!=null)return parseInt(a,16)
return null},
cB(a){var s,r,q,p
if(a instanceof A.m)return A.R(A.aa(a),null)
s=J.aH(a)
if(s===B.K||s===B.M||t.cr.b(a)){r=B.n(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.R(A.aa(a),null)},
fr(a){var s,r,q
if(a==null||typeof a=="number"||A.eN(a))return J.av(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.O)return a.m(0)
if(a instanceof A.a_)return a.aM(!0)
s=$.hO()
for(r=0;r<1;++r){q=s[r].bt(a)
if(q!=null)return q}return"Instance of '"+A.cB(a)+"'"},
C(a){var s
if(0<=a){if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.b.aK(s,10)|55296)>>>0,s&1023|56320)}}throw A.b(A.ad(a,0,1114111,null,null))},
c9(a){throw A.b(A.h2(a))},
h(a,b){if(a==null)J.a1(a)
throw A.b(A.e6(a,b))},
e6(a,b){var s,r="index"
if(!A.c8(b))return new A.ah(!0,b,r,null)
s=J.a1(a)
if(b<0||b>=s)return A.d_(b,s,a,r)
return new A.b9(null,null,!0,b,r,"Value not in range")},
h2(a){return new A.ah(!0,a,null,null)},
b(a){return A.I(a,new Error())},
I(a,b){var s
if(a==null)a=new A.bN()
b.dartException=a
s=A.kS
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
kS(){return J.av(this.dartException)},
N(a,b){throw A.I(a,b==null?new Error():b)},
au(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.N(A.iY(a,b,c),s)},
iY(a,b,c){var s,r,q,p,o,n,m,l,k
if(typeof b=="string")s=b
else{r="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
q=r.length
p=b
if(p>q){c=p/q|0
p%=q}s=r[p]}o=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
n=t.j.b(a)?"list":"ByteData"
m=a.$flags|0
l="a "
if((m&4)!==0)k="constant "
else if((m&2)!==0){k="unmodifiable "
l="an "}else k=(m&1)!==0?"fixed-length ":""
return new A.bR("'"+s+"': Cannot "+o+" "+l+k+n)},
w(a){throw A.b(A.F(a))},
aq(a){var s,r,q,p,o,n
a=A.hn(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.f([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.dv(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
dw(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
fy(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
eB(a,b){var s=b==null,r=s?null:b.method
return new A.cr(a,r,s?null:b.receiver)},
eX(a){if(a==null)return new A.dg(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.b2(a,a.dartException)
return A.jB(a)},
b2(a,b){if(t.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
jB(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.b.aK(r,16)&8191)===10)switch(q){case 438:return A.b2(a,A.eB(A.c(s)+" (Error "+q+")",null))
case 445:case 5007:A.c(s)
return A.b2(a,new A.bF())}}if(a instanceof TypeError){p=$.hA()
o=$.hB()
n=$.hC()
m=$.hD()
l=$.hG()
k=$.hH()
j=$.hF()
$.hE()
i=$.hJ()
h=$.hI()
g=p.N(s)
if(g!=null)return A.b2(a,A.eB(A.Q(s),g))
else{g=o.N(s)
if(g!=null){g.method="call"
return A.b2(a,A.eB(A.Q(s),g))}else if(n.N(s)!=null||m.N(s)!=null||l.N(s)!=null||k.N(s)!=null||j.N(s)!=null||m.N(s)!=null||i.N(s)!=null||h.N(s)!=null){A.Q(s)
return A.b2(a,new A.bF())}}return A.b2(a,new A.cH(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.bI()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.b2(a,new A.ah(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.bI()
return a},
hc(a){if(a==null)return J.V(a)
if(typeof a=="object")return A.cA(a)
return J.V(a)},
jZ(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.q(0,a[s],a[r])}return b},
k_(a,b){var s,r=a.length
for(s=0;s<r;++s)b.n(0,a[s])
return b},
jd(a,b,c,d,e,f){t.Z.a(a)
switch(A.l(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.b(new A.dx("Unsupported number of arguments for wrapped closure"))},
jR(a,b){var s=a.$identity
if(!!s)return s
s=A.jS(a,b)
a.$identity=s
return s},
jS(a,b){var s
switch(b){case 0:s=a.$0
break
case 1:s=a.$1
break
case 2:s=a.$2
break
case 3:s=a.$3
break
case 4:s=a.$4
break
default:s=null}if(s!=null)return s.bind(a)
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.jd)},
i3(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.cE().constructor.prototype):Object.create(new A.b5(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.f9(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.i_(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.f9(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
i_(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.b("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.hX)}throw A.b("Error in functionType of tearoff")},
i0(a,b,c,d){var s=A.f8
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
f9(a,b,c,d){if(c)return A.i2(a,b,d)
return A.i0(b.length,d,a,b)},
i1(a,b,c,d){var s=A.f8,r=A.hY
switch(b?-1:a){case 0:throw A.b(new A.cC("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
i2(a,b,c){var s,r
if($.f6==null)$.f6=A.f5("interceptor")
if($.f7==null)$.f7=A.f5("receiver")
s=b.length
r=A.i1(s,c,a,b)
return r},
eP(a){return A.i3(a)},
hX(a,b){return A.c4(v.typeUniverse,A.aa(a.a),b)},
f8(a){return a.a},
hY(a){return a.b},
f5(a){var s,r,q,p=new A.b5("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.b(A.cc("Field name "+a+" not found."))},
e9(a){return v.getIsolateTag(a)},
kt(a){var s,r,q,p,o,n=A.Q($.h6.$1(a)),m=$.e7[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.eg[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.eJ($.h1.$2(a,n))
if(q!=null){m=$.e7[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.eg[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.ek(s)
$.e7[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.eg[n]=s
return s}if(p==="-"){o=A.ek(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.hd(a,s)
if(p==="*")throw A.b(A.fz(n))
if(v.leafTags[n]===true){o=A.ek(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.hd(a,s)},
hd(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.eU(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
ek(a){return J.eU(a,!1,null,!!a.$ibu)},
kv(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.ek(s)
else return J.eU(s,c,null,null)},
kl(){if(!0===$.eS)return
$.eS=!0
A.km()},
km(){var s,r,q,p,o,n,m,l
$.e7=Object.create(null)
$.eg=Object.create(null)
A.kk()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.hm.$1(o)
if(n!=null){m=A.kv(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
kk(){var s,r,q,p,o,n,m=B.y()
m=A.bi(B.z,A.bi(B.A,A.bi(B.o,A.bi(B.o,A.bi(B.B,A.bi(B.C,A.bi(B.D(B.n),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.h6=new A.ed(p)
$.h1=new A.ee(o)
$.hm=new A.ef(n)},
bi(a,b){return a(b)||b},
iz(a,b){var s,r
for(s=0;s<a.length;++s){r=a[s]
if(!(s<b.length))return A.h(b,s)
if(!J.ab(r,b[s]))return!1}return!0},
jV(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
jX(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
hn(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
v(a,b,c){var s=A.kE(a,b,c)
return s},
kE(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.hn(b),"g"),A.jX(c))},
q:function q(a,b){this.a=a
this.b=b},
L:function L(a,b,c){this.a=a
this.b=b
this.c=c},
aD:function aD(a,b,c){this.a=a
this.b=b
this.c=c},
a4:function a4(a,b,c){this.a=a
this.b=b
this.c=c},
aE:function aE(a){this.a=a},
bm:function bm(a,b){this.a=a
this.$ti=b},
bl:function bl(){},
ak:function ak(a,b,c){this.a=a
this.b=b
this.$ti=c},
bW:function bW(a,b){this.a=a
this.$ti=b},
bX:function bX(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cm:function cm(){},
aw:function aw(a,b){this.a=a
this.$ti=b},
bG:function bG(){},
dv:function dv(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bF:function bF(){},
cr:function cr(a,b,c){this.a=a
this.b=b
this.c=c},
cH:function cH(a){this.a=a},
dg:function dg(a){this.a=a},
O:function O(){},
cf:function cf(){},
cg:function cg(){},
cF:function cF(){},
cE:function cE(){},
b5:function b5(a,b){this.a=a
this.b=b},
cC:function cC(a){this.a=a},
ao:function ao(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
db:function db(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
P:function P(a,b){this.a=a
this.$ti=b},
bz:function bz(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
az:function az(a,b){this.a=a
this.$ti=b},
bA:function bA(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aQ:function aQ(a,b){this.a=a
this.$ti=b},
by:function by(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
ed:function ed(a){this.a=a},
ee:function ee(a){this.a=a},
ef:function ef(a){this.a=a},
a_:function a_(){},
bc:function bc(){},
aC:function aC(){},
bd:function bd(){},
iZ(a){return a},
eL(a,b,c){if(a>>>0!==a||a>=c)throw A.b(A.e6(b,a))},
bD:function bD(){},
b8:function b8(){},
bC:function bC(){},
cx:function cx(){},
cy:function cy(){},
bY:function bY(){},
bZ:function bZ(){},
eD(a,b){var s=b.c
return s==null?b.c=A.c2(a,"fe",[b.x]):s},
fu(a){var s=a.w
if(s===6||s===7)return A.fu(a.x)
return s===11||s===12},
ik(a){return a.as},
ky(a,b){var s,r=b.length
for(s=0;s<r;++s)if(!a[s].b(b[s]))return!1
return!0},
at(a){return A.dE(v.typeUniverse,a,!1)},
ko(a,b){var s,r,q,p,o
if(a==null)return null
s=b.y
r=a.Q
if(r==null)r=a.Q=new Map()
q=b.as
p=r.get(q)
if(p!=null)return p
o=A.aG(v.typeUniverse,a.x,s,0)
r.set(q,o)
return o},
aG(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.aG(a1,s,a3,a4)
if(r===s)return a2
return A.fH(a1,r,!0)
case 7:s=a2.x
r=A.aG(a1,s,a3,a4)
if(r===s)return a2
return A.fG(a1,r,!0)
case 8:q=a2.y
p=A.bh(a1,q,a3,a4)
if(p===q)return a2
return A.c2(a1,a2.x,p)
case 9:o=a2.x
n=A.aG(a1,o,a3,a4)
m=a2.y
l=A.bh(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.eH(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.bh(a1,j,a3,a4)
if(i===j)return a2
return A.fI(a1,k,i)
case 11:h=a2.x
g=A.aG(a1,h,a3,a4)
f=a2.y
e=A.jx(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.fF(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.bh(a1,d,a3,a4)
o=a2.x
n=A.aG(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.eI(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.b(A.ce("Attempted to substitute unexpected RTI kind "+a0))}},
bh(a,b,c,d){var s,r,q,p,o=b.length,n=A.dF(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.aG(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
jy(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.dF(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.aG(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
jx(a,b,c,d){var s,r=b.a,q=A.bh(a,r,c,d),p=b.b,o=A.bh(a,p,c,d),n=b.c,m=A.jy(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.cJ()
s.a=q
s.b=o
s.c=m
return s},
f(a,b){a[v.arrayRti]=b
return a},
e5(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.kc(s)
return a.$S()}return null},
kn(a,b){var s
if(A.fu(b))if(a instanceof A.O){s=A.e5(a)
if(s!=null)return s}return A.aa(a)},
aa(a){if(a instanceof A.m)return A.j(a)
if(Array.isArray(a))return A.r(a)
return A.eM(J.aH(a))},
r(a){var s=a[v.arrayRti],r=t.q
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
j(a){var s=a.$ti
return s!=null?s:A.eM(a)},
eM(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.ja(a,s)},
ja(a,b){var s=a instanceof A.O?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.iI(v.typeUniverse,s.name)
b.$ccache=r
return r},
kc(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.dE(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
kb(a){return A.as(A.j(a))},
eR(a){var s=A.e5(a)
return A.as(s==null?A.aa(a):s)},
eO(a){var s
if(a instanceof A.a_)return A.jY(a.$r,a.aa())
s=a instanceof A.O?A.e5(a):null
if(s!=null)return s
if(t.bW.b(a))return J.hS(a).a
if(Array.isArray(a))return A.r(a)
return A.aa(a)},
as(a){var s=a.r
return s==null?a.r=new A.dD(a):s},
jY(a,b){var s,r,q=b,p=q.length
if(p===0)return t.F
if(0>=p)return A.h(q,0)
s=A.c4(v.typeUniverse,A.eO(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.h(q,r)
s=A.fK(v.typeUniverse,s,A.eO(q[r]))}return A.c4(v.typeUniverse,s,a)},
eW(a){return A.as(A.dE(v.typeUniverse,a,!1))},
j9(a){var s=this
s.b=A.jw(s)
return s.b(a)},
jw(a){var s,r,q,p,o
if(a===t.K)return A.jj
if(A.b1(a))return A.jn
s=a.w
if(s===6)return A.j2
if(s===1)return A.fY
if(s===7)return A.je
r=A.jv(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.b1)){a.f="$i"+q
if(q==="i")return A.jh
if(a===t.m)return A.jg
return A.jm}}else if(s===10){p=A.jV(a.x,a.y)
o=p==null?A.fY:p
return o==null?A.fQ(o):o}return A.j0},
jv(a){if(a.w===8){if(a===t.S)return A.c8
if(a===t.i||a===t.H)return A.ji
if(a===t.N)return A.jl
if(a===t.y)return A.eN}return null},
j8(a){var s=this,r=A.j_
if(A.b1(s))r=A.iQ
else if(s===t.K)r=A.fQ
else if(A.bj(s)){r=A.j1
if(s===t.I)r=A.fO
else if(s===t.aD)r=A.eJ
else if(s===t.u)r=A.iL
else if(s===t.ae)r=A.fP
else if(s===t.dd)r=A.iN
else if(s===t.aQ)r=A.iP}else if(s===t.S)r=A.l
else if(s===t.N)r=A.Q
else if(s===t.y)r=A.fN
else if(s===t.H)r=A.cP
else if(s===t.i)r=A.iM
else if(s===t.m)r=A.iO
s.a=r
return s.a(a)},
j0(a){var s=this
if(a==null)return A.bj(s)
return A.h8(v.typeUniverse,A.kn(a,s),s)},
j2(a){if(a==null)return!0
return this.x.b(a)},
jm(a){var s,r=this
if(a==null)return A.bj(r)
s=r.f
if(a instanceof A.m)return!!a[s]
return!!J.aH(a)[s]},
jh(a){var s,r=this
if(a==null)return A.bj(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.m)return!!a[s]
return!!J.aH(a)[s]},
jg(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.m)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
fX(a){if(typeof a=="object"){if(a instanceof A.m)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
j_(a){var s=this
if(a==null){if(A.bj(s))return a}else if(s.b(a))return a
throw A.I(A.fS(a,s),new Error())},
j1(a){var s=this
if(a==null||s.b(a))return a
throw A.I(A.fS(a,s),new Error())},
fS(a,b){return new A.bf("TypeError: "+A.fA(a,A.R(b,null)))},
h5(a,b,c,d){if(A.h8(v.typeUniverse,a,b))return a
throw A.I(A.iA("The type argument '"+A.R(a,null)+"' is not a subtype of the type variable bound '"+A.R(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
fA(a,b){return A.cl(a)+": type '"+A.R(A.eO(a),null)+"' is not a subtype of type '"+b+"'"},
iA(a){return new A.bf("TypeError: "+a)},
a5(a,b){return new A.bf("TypeError: "+A.fA(a,b))},
je(a){var s=this
return s.x.b(a)||A.eD(v.typeUniverse,s).b(a)},
jj(a){return a!=null},
fQ(a){if(a!=null)return a
throw A.I(A.a5(a,"Object"),new Error())},
jn(a){return!0},
iQ(a){return a},
fY(a){return!1},
eN(a){return!0===a||!1===a},
fN(a){if(!0===a)return!0
if(!1===a)return!1
throw A.I(A.a5(a,"bool"),new Error())},
iL(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.I(A.a5(a,"bool?"),new Error())},
iM(a){if(typeof a=="number")return a
throw A.I(A.a5(a,"double"),new Error())},
iN(a){if(typeof a=="number")return a
if(a==null)return a
throw A.I(A.a5(a,"double?"),new Error())},
c8(a){return typeof a=="number"&&Math.floor(a)===a},
l(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.I(A.a5(a,"int"),new Error())},
fO(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.I(A.a5(a,"int?"),new Error())},
ji(a){return typeof a=="number"},
cP(a){if(typeof a=="number")return a
throw A.I(A.a5(a,"num"),new Error())},
fP(a){if(typeof a=="number")return a
if(a==null)return a
throw A.I(A.a5(a,"num?"),new Error())},
jl(a){return typeof a=="string"},
Q(a){if(typeof a=="string")return a
throw A.I(A.a5(a,"String"),new Error())},
eJ(a){if(typeof a=="string")return a
if(a==null)return a
throw A.I(A.a5(a,"String?"),new Error())},
iO(a){if(A.fX(a))return a
throw A.I(A.a5(a,"JSObject"),new Error())},
iP(a){if(a==null)return a
if(A.fX(a))return a
throw A.I(A.a5(a,"JSObject?"),new Error())},
fZ(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.R(a[q],b)
return s},
jt(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.fZ(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.R(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
fU(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.f([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.a.n(a4,"T"+(r+q))
for(p=t.X,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.h(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.R(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.R(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.R(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.R(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.R(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
R(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.R(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.R(a.x,b)+">"
if(l===8){p=A.jA(a.x)
o=a.y
return o.length>0?p+("<"+A.fZ(o,b)+">"):p}if(l===10)return A.jt(a,b)
if(l===11)return A.fU(a,b,null)
if(l===12)return A.fU(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.h(b,n)
return b[n]}return"?"},
jA(a){var s=A.hx(a)
if(s!=null)return s
return"minified:"+a},
iJ(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
iI(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.dE(a,b,!1)
else if(typeof m=="number"){s=m
r=A.c3(a,5,"#")
q=A.dF(s)
for(p=0;p<s;++p)q[p]=r
o=A.c2(a,b,q)
n[b]=o
return o}else return m},
iH(a,b){return A.fL(a.tR,b)},
iG(a,b){return A.fL(a.eT,b)},
dE(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.fJ(a,null,b,!1)
r.set(b,s)
return s},
c4(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.fJ(a,b,c,!0)
q.set(c,r)
return r},
fK(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.eH(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
fJ(a,b,c,d){return A.ix(A.ir(a,b,c,d))},
aF(a,b){b.a=A.j8
b.b=A.j9
return b},
c3(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.a8(null,null)
s.w=b
s.as=c
r=A.aF(a,s)
a.eC.set(c,r)
return r},
fH(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.iE(a,b,r,c)
a.eC.set(r,s)
return s},
iE(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.b1(b))if(!(b===t.P||b===t.T))if(s!==6)r=s===7&&A.bj(b.x)
if(r)return b
else if(s===1)return t.P}q=new A.a8(null,null)
q.w=6
q.x=b
q.as=c
return A.aF(a,q)},
fG(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.iC(a,b,r,c)
a.eC.set(r,s)
return s},
iC(a,b,c,d){var s,r
if(d){s=b.w
if(A.b1(b)||b===t.K)return b
else if(s===1)return A.c2(a,"fe",[b])
else if(b===t.P||b===t.T)return t.bc}r=new A.a8(null,null)
r.w=7
r.x=b
r.as=c
return A.aF(a,r)},
iF(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.a8(null,null)
s.w=13
s.x=b
s.as=q
r=A.aF(a,s)
a.eC.set(q,r)
return r},
c1(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
iB(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
c2(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.c1(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.a8(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.aF(a,r)
a.eC.set(p,q)
return q},
eH(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.c1(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.a8(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.aF(a,o)
a.eC.set(q,n)
return n},
fI(a,b,c){var s,r,q="+"+(b+"("+A.c1(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.a8(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.aF(a,s)
a.eC.set(q,r)
return r},
fF(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.c1(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.c1(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.iB(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.a8(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.aF(a,p)
a.eC.set(r,o)
return o},
eI(a,b,c,d){var s,r=b.as+("<"+A.c1(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.iD(a,b,c,r,d)
a.eC.set(r,s)
return s},
iD(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.dF(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.aG(a,b,r,0)
m=A.bh(a,c,r,0)
return A.eI(a,n,m,c!==m)}}l=new A.a8(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.aF(a,l)},
ir(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
ix(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.it(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.fC(a,r,l,k,!1)
else if(q===46)r=A.fC(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.b0(a.u,a.e,k.pop()))
break
case 94:k.push(A.iF(a.u,k.pop()))
break
case 35:k.push(A.c3(a.u,5,"#"))
break
case 64:k.push(A.c3(a.u,2,"@"))
break
case 126:k.push(A.c3(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.iv(a,k)
break
case 38:A.iu(a,k)
break
case 63:p=a.u
k.push(A.fH(p,A.b0(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.fG(p,A.b0(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.is(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.fD(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.iy(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-2)
break
case 43:n=l.indexOf("(",r)
k.push(l.substring(r,n))
k.push(-4)
k.push(a.p)
a.p=k.length
r=n+1
break
default:throw"Bad character "+q}}}m=k.pop()
return A.b0(a.u,a.e,m)},
it(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
fC(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.iJ(s,o.x)[p]
if(n==null)A.N('No "'+p+'" in "'+A.ik(o)+'"')
d.push(A.c4(s,o,n))}else d.push(p)
return m},
iv(a,b){var s,r=a.u,q=A.fB(a,b),p=b.pop()
if(typeof p=="string")b.push(A.c2(r,p,q))
else{s=A.b0(r,a.e,p)
switch(s.w){case 11:b.push(A.eI(r,s,q,a.n))
break
default:b.push(A.eH(r,s,q))
break}}},
is(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.fB(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.b0(p,a.e,o)
q=new A.cJ()
q.a=s
q.b=n
q.c=m
b.push(A.fF(p,r,q))
return
case-4:b.push(A.fI(p,b.pop(),s))
return
default:throw A.b(A.ce("Unexpected state under `()`: "+A.c(o)))}},
iu(a,b){var s=b.pop()
if(0===s){b.push(A.c3(a.u,1,"0&"))
return}if(1===s){b.push(A.c3(a.u,4,"1&"))
return}throw A.b(A.ce("Unexpected extended operation "+A.c(s)))},
fB(a,b){var s=b.splice(a.p)
A.fD(a.u,a.e,s)
a.p=b.pop()
return s},
b0(a,b,c){if(typeof c=="string")return A.c2(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.iw(a,b,c)}else return c},
fD(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.b0(a,b,c[s])},
iy(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.b0(a,b,c[s])},
iw(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.b(A.ce("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.b(A.ce("Bad index "+c+" for "+b.m(0)))},
h8(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.D(a,b,null,c,null)
r.set(c,s)}return s},
D(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.b1(d))return!0
s=b.w
if(s===4)return!0
if(A.b1(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.D(a,c[b.x],c,d,e))return!0
q=d.w
p=t.P
if(b===p||b===t.T){if(q===7)return A.D(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.D(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.D(a,b.x,c,d,e))return!1
return A.D(a,A.eD(a,b),c,d,e)}if(s===6)return A.D(a,p,c,d,e)&&A.D(a,b.x,c,d,e)
if(q===7){if(A.D(a,b,c,d.x,e))return!0
return A.D(a,b,c,A.eD(a,d),e)}if(q===6)return A.D(a,b,c,p,e)||A.D(a,b,c,d.x,e)
if(r)return!1
p=s!==11
if((!p||s===12)&&d===t.Z)return!0
o=s===10
if(o&&d===t.cY)return!0
if(q===12){if(b===t.a)return!0
if(s!==12)return!1
n=b.y
m=d.y
l=n.length
if(l!==m.length)return!1
c=c==null?n:n.concat(c)
e=e==null?m:m.concat(e)
for(k=0;k<l;++k){j=n[k]
i=m[k]
if(!A.D(a,j,c,i,e)||!A.D(a,i,e,j,c))return!1}return A.fW(a,b.x,c,d.x,e)}if(q===11){if(b===t.a)return!0
if(p)return!1
return A.fW(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.jf(a,b,c,d,e)}if(o&&q===10)return A.jk(a,b,c,d,e)
return!1},
fW(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.D(a3,a4.x,a5,a6.x,a7))return!1
s=a4.y
r=a6.y
q=s.a
p=r.a
o=q.length
n=p.length
if(o>n)return!1
m=n-o
l=s.b
k=r.b
j=l.length
i=k.length
if(o+j<n+i)return!1
for(h=0;h<o;++h){g=q[h]
if(!A.D(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.D(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.D(a3,k[h],a7,g,a5))return!1}f=s.c
e=r.c
d=f.length
c=e.length
for(b=0,a=0;a<c;a+=3){a0=e[a]
for(;;){if(b>=d)return!1
a1=f[b]
b+=3
if(a0<a1)return!1
a2=f[b-2]
if(a1<a0){if(a2)return!1
continue}g=e[a+1]
if(a2&&!g)return!1
g=f[b-1]
if(!A.D(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
jf(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.c4(a,b,r[o])
return A.fM(a,p,null,c,d.y,e)}return A.fM(a,b.y,null,c,d.y,e)},
fM(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.D(a,b[s],d,e[s],f))return!1
return!0},
jk(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.D(a,r[s],c,q[s],e))return!1
return!0},
bj(a){var s=a.w,r=!0
if(!(a===t.P||a===t.T))if(!A.b1(a))if(s!==6)r=s===7&&A.bj(a.x)
return r},
b1(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
fL(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
dF(a){return a>0?new Array(a):v.typeUniverse.sEA},
a8:function a8(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
cJ:function cJ(){this.c=this.b=this.a=null},
dD:function dD(a){this.a=a},
cI:function cI(){},
bf:function bf(a){this.a=a},
fE(a,b,c){return 0},
c0:function c0(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
be:function be(a,b){this.a=a
this.$ti=b},
ib(a,b){return new A.ao(a.h("@<0>").F(b).h("ao<1,2>"))},
H(a,b,c){return b.h("@<0>").F(c).h("fk<1,2>").a(A.jZ(a,new A.ao(b.h("@<0>").F(c).h("ao<1,2>"))))},
ac(a,b){return new A.ao(a.h("@<0>").F(b).h("ao<1,2>"))},
eC(a){return new A.a9(a.h("a9<0>"))},
aR(a){return new A.a9(a.h("a9<0>"))},
dd(a,b){return b.h("fl<0>").a(A.k_(a,new A.a9(b.h("a9<0>"))))},
eG(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
iq(a,b,c){var s=new A.ar(a,b,c.h("ar<0>"))
s.c=a.e
return s},
a2(a,b,c){var s=A.ib(b,c)
a.T(0,new A.dc(s,b,c))
return s},
ic(a,b){var s,r,q=A.eC(b)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.w)(a),++r)q.n(0,b.a(a[r]))
return q},
fm(a,b){var s=A.eC(b)
s.a1(0,a)
return s},
de(a){var s,r
if(A.eT(a))return"{...}"
s=new A.a3("")
try{r={}
B.a.n($.a0,a)
s.a+="{"
r.a=!0
a.T(0,new A.df(r,s))
s.a+="}"}finally{if(0>=$.a0.length)return A.h($.a0,-1)
$.a0.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
iK(){throw A.b(A.aZ("Cannot change an unmodifiable set"))},
a9:function a9(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
cM:function cM(a){this.a=a
this.b=null},
ar:function ar(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
dc:function dc(a,b,c){this.a=a
this.b=b
this.c=c},
J:function J(){},
Y:function Y(){},
df:function df(a,b){this.a=a
this.b=b},
c5:function c5(){},
b7:function b7(){},
bP:function bP(){},
aX:function aX(){},
c_:function c_(){},
cO:function cO(){},
bQ:function bQ(a,b){this.a=a
this.$ti=b},
bg:function bg(){},
c6:function c6(){},
jp(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.eX(r)
q=A.fd(String(s))
throw A.b(q)}q=A.dI(p)
return q},
dI(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.cK(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.dI(a[s])
return a},
fi(a,b,c){return new A.bx(a,b)},
iX(a){return a.af()},
io(a,b){return new A.dz(a,[],A.jT())},
ip(a,b,c){var s,r=new A.a3(""),q=A.io(r,b)
q.ah(a)
s=r.a
return s.charCodeAt(0)==0?s:s},
cK:function cK(a,b){this.a=a
this.b=b
this.c=null},
cL:function cL(a){this.a=a},
ch:function ch(){},
ck:function ck(){},
bx:function bx(a,b){this.a=a
this.b=b},
cs:function cs(a,b){this.a=a
this.b=b},
d2:function d2(){},
d4:function d4(a){this.b=a},
d3:function d3(a){this.a=a},
dA:function dA(){},
dB:function dB(a,b){this.a=a
this.b=b},
dz:function dz(a,b,c){this.c=a
this.a=b
this.b=c},
h7(a){var s=A.fq(a,null)
if(s!=null)return s
throw A.b(A.fd(a))},
aA(a,b,c,d){var s,r=c?J.fh(a,d):J.fg(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
cw(a,b,c){var s,r=A.f([],c.h("p<0>"))
for(s=J.t(a);s.k();)B.a.n(r,c.a(s.gl()))
if(b)return r
r.$flags=1
return r},
A(a,b){var s,r
if(Array.isArray(a))return A.f(a.slice(0),b.h("p<0>"))
s=A.f([],b.h("p<0>"))
for(r=J.t(a);r.k();)B.a.n(s,r.gl())
return s},
fn(a,b){return A.aT(t.V.a(a),b)},
aT(a,b){var s=A.cw(a,!1,b)
s.$flags=3
return s},
eE(a,b,c){var s=J.t(b)
if(!s.k())return a
if(c.length===0){do a+=A.c(s.gl())
while(s.k())}else{a+=A.c(s.gl())
while(s.k())a=a+c+A.c(s.gl())}return a},
cl(a){if(typeof a=="number"||A.eN(a)||a==null)return J.av(a)
if(typeof a=="string")return JSON.stringify(a)
return A.fr(a)},
ce(a){return new A.cd(a)},
cc(a){return new A.ah(!1,null,null,a)},
W(a,b,c){return new A.ah(!0,a,b,c)},
hV(a,b,c){return a},
ig(a){var s=null
return new A.b9(s,s,!1,s,s,a)},
ad(a,b,c,d,e){return new A.b9(b,c,!0,a,d,"Invalid value")},
ih(a,b,c){if(0>a||a>c)throw A.b(A.ad(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.b(A.ad(b,a,c,"end",null))
return b}return c},
aV(a,b){if(a<0)throw A.b(A.ad(a,0,null,b,null))
return a},
d_(a,b,c,d){return new A.bp(b,!0,a,d,"Index out of range")},
aZ(a){return new A.bR(a)},
fz(a){return new A.cG(a)},
cD(a){return new A.bJ(a)},
F(a){return new A.cj(a)},
fd(a){return new A.a6(a)},
i6(a,b,c){var s,r
if(A.eT(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.f([],t.s)
B.a.n($.a0,a)
try{A.jo(a,s)}finally{if(0>=$.a0.length)return A.h($.a0,-1)
$.a0.pop()}r=A.eE(b,t.V.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
ez(a,b,c){var s,r
if(A.eT(a))return b+"..."+c
s=new A.a3(b)
B.a.n($.a0,a)
try{r=s
r.a=A.eE(r.a,a,", ")}finally{if(0>=$.a0.length)return A.h($.a0,-1)
$.a0.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
jo(a,b){var s,r,q,p,o,n,m,l=a.gp(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.k())return
s=A.c(l.gl())
B.a.n(b,s)
k+=s.length+2;++j}if(!l.k()){if(j<=5)return
if(0>=b.length)return A.h(b,-1)
r=b.pop()
if(0>=b.length)return A.h(b,-1)
q=b.pop()}else{p=l.gl();++j
if(!l.k()){if(j<=4){B.a.n(b,A.c(p))
return}r=A.c(p)
if(0>=b.length)return A.h(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gl();++j
for(;l.k();p=o,o=n){n=l.gl();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.h(b,-1)
k-=b.pop().length+2;--j}B.a.n(b,"...")
return}}q=A.c(p)
r=A.c(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.h(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.a.n(b,m)
B.a.n(b,q)
B.a.n(b,r)},
dh(a,b,c,d){var s
if(B.d===c)return A.fv(J.V(a),J.V(b),$.cR())
if(B.d===d){s=J.V(a)
b=J.V(b)
c=J.V(c)
return A.dt(A.ap(A.ap(A.ap($.cR(),s),b),c))}s=J.V(a)
b=J.V(b)
c=J.V(c)
d=J.V(d)
d=A.dt(A.ap(A.ap(A.ap(A.ap($.cR(),s),b),c),d))
return d},
id(a){var s,r,q=$.cR()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.w)(a),++r)q=A.ap(q,J.V(a[r]))
return A.dt(q)},
x:function x(){},
cd:function cd(a){this.a=a},
bN:function bN(){},
ah:function ah(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
b9:function b9(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
bp:function bp(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
bR:function bR(a){this.a=a},
cG:function cG(a){this.a=a},
bJ:function bJ(a){this.a=a},
cj:function cj(a){this.a=a},
bI:function bI(){},
dx:function dx(a){this.a=a},
a6:function a6(a){this.a=a},
d:function d(){},
B:function B(a,b,c){this.a=a
this.b=b
this.$ti=c},
bE:function bE(){},
m:function m(){},
a3:function a3(a){this.a=a},
hb(a,b,c){A.h5(c,t.H,"T","min")
return Math.min(c.a(a),c.a(b))},
ha(a,b,c){A.h5(c,t.H,"T","max")
return Math.max(c.a(a),c.a(b))},
af:function af(){this.b=this.a=0},
k:function k(a,b,c){this.a=a
this.b=b
this.$ti=c},
f2(a,b,c){var s,r,q,p=A.aR(t.N)
for(s=c.length,r=0;r<c.length;c.length===s||(0,A.w)(c),++r){q=B.a.a_(c[r])
B.a.K(q)
p.n(0,B.a.E(q,","))}return new A.b4(b,c,a,p)},
f3(a){var s,r,q,p,o,n=a.i(0,"attribute_count"),m=a.i(0,"cards"),l=J.aH(n),k=!0
if(!(!l.H(n,3)&&!l.H(n,4)))if(t.j.b(m)){k=J.K(m)
k=k.gj(m)<3||k.gj(m)>21}if(k)throw A.b(B.G)
s=A.f([],t.k)
for(k=J.t(m),r=t.j;k.k();){q=k.gl()
p=!0
if(r.b(q)){o=J.K(q)
if(o.gj(q)===4)if(!o.W(q,new A.cU()))p=l.H(n,3)&&!J.ab(o.i(q,2),0)}if(p)throw A.b(B.I)
p=J.K(q)
B.a.n(s,new A.aJ(A.l(p.i(q,0)),A.l(p.i(q,1)),A.l(p.i(q,2)),A.l(p.i(q,3))))}l=A.aT(s,t.A)
A.l(n)
return A.f2(n,l,A.fT(s,n))},
jC(a,b,c){return $.hN().ae(a,b,new A.e0(a,b,c),c)},
j6(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
A:{if("\ucd08\uae09"===a){s=B.an
break A}if("\ubcf4\ud1b5"===a){s=B.ac
break A}if("\ub3c4\uc804"===a){s=B.ad
break A}if("\uace0\uae09"===a){s=B.ae
break A}s=A.N(A.W(a,"difficulty",null))}r=s.a
q=s.b
p=new A.af()
p.Y((s.c^b*73244475^c*668265263)&2147483647)
s=A.f([],t.k)
for(o=q===4,n=0;n<3;++n)for(m=0;m<3;++m){l=0
for(;;){if(!(l<(o?3:1)))break
for(k=0;k<3;++k)s.push(new A.aJ(n,m,l,k));++l}}for(o=t.A,j=t.aI,i=0;i<1e4;++i){B.a.a2(s,p)
h=new A.T(s,0,r,j)
h.a4(s,0,r,o)
g=h.ag(0,!1)
f=A.fT(g,q)
h=f.length
if(h!==0&&h<=12)return A.f2(q,g,f)}throw A.b(A.cD("Could not generate a solvable attribute set board."))},
fT(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=A.f([],t.p)
for(s=t.t,r=0;q=a.length,r<q-2;r=p)for(p=r+1,o=p;o<q-1;o=n)for(n=o+1,m=n;q=a.length,m<q;++m){k=0
for(;;){if(!(k<b)){l=!0
break}A:{if(!(r<a.length))return A.h(a,r)
j=a[r].aB(k,b)
if(!(o<a.length))return A.h(a,o)
i=a[o].aB(k,b)
if(!(m<a.length))return A.h(a,m)
h=a[m].aB(k,b)
q=j===i
g=q&&i===h
f=!q&&j!==h&&i!==h
if(g||f)break A
l=!1
break}++k}if(l)B.a.n(e,A.f([r,o,m],s))}return e},
aJ:function aJ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
b4:function b4(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cU:function cU(){},
e0:function e0(a,b,c){this.a=a
this.b=b
this.c=c},
jr(a,b,c,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=b.length
if(a0&&a.aS()<0.16){s=a.D(Math.min(3,d)-1)
r=t.S
q=J.d0(d,r)
for(p=0;p<d;++p)q[p]=p
B.a.a2(q,a)
o=A.dk(q,0,A.h4(2+s,"count",r),A.r(q).c).a_(0)
B.a.K(o)
return new A.G(o,B.l,B.a.ac(o,0,new A.dZ(b),r),0)}n=a.aS()<0.45
s=t.t
m=0
for(;;){if(!(m<(n?40:1)))break
A:{r=A.f(new Array(d),s)
for(p=0;p<d;++p)r[p]=p
B.a.a2(r,a)
l=1+a.D(c)
k=1+a.D(c)
if(l+k>d)break A
q=A.r(r)
j=q.c
q=q.h("T<1>")
i=new A.T(r,0,l,q)
i.a4(r,0,l,j)
h=i.a_(0)
B.a.K(h)
q=new A.T(r,l,e,q)
q.a4(r,l,e,j)
g=q.aV(0,k).a_(0)
B.a.K(g)
q=new A.G(h,g,e,0).aN(b)
if(q>0)f=1
else f=q<0?-1:q
if(n&&f!==0)break A
return new A.G(h,g,e,f)}++m}return e},
jH(a,b,c){return $.hM().ae(a,b,new A.e3(a,b,c),c)},
j7(b9,c0,c1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6=null,b7=A.jI(b9,c0),b8=new A.af()
b8.Y(A.ho(b9,c0,c1))
s=b7.a
r=b7.c
q=A.h3(s,r)
for(p=t.t,o=b7.b,n=t.bX,m=t.b8,l=q.length,k=t.J,j=t.N,i=0;;++i){h=A.f(new Array(r),p)
for(g=0;g<r;g=f){f=g+1
h[g]=f}B.a.a2(h,b8)
e=A.r(h)
d=new A.T(h,0,s,e.h("T<1>"))
d.a4(h,0,s,e.c)
c=d.a_(0)
b=i<30?1:2
a=A.f([],k)
a0=A.aR(j)
h=A.f([],p)
for(a1=0;a1<l;a1+=s)h.push(a1)
a2=h
a3=0
for(;;){h=a2.length
if(!(h>1&&a.length<14&&a3<60))break
A:{for(h=new A.b_(a,n.a(new A.dJ()),m).gj(0)<b,a4=b6,a5=a4,a6=0;a6<4;++a6){a7=A.jr(b8,c,o,h)
e=!0
if(a7!=null)if(!a0.I(0,a7.gaz()))e=a0.I(0,a7.c!=null?a7.gaz():B.a.E(a7.b,",")+"|"+B.a.E(a7.a,","))
if(e)continue
a8=A.fb(a7,s)
e=A.f([],p)
for(d=a2.length,a9=0;b0=a2.length,a9<b0;a2.length===d||(0,A.w)(a2),++a9){a1=a2[a9]
if(a8.aP(q,a1))e.push(a1)}d=e.length
if(d>=b0)continue
if(a4==null||d<a4.length){a4=e
a5=a7}}if(a5==null){++a3
break A}B.a.n(a,a5)
a0.n(0,a5.gaz())
a4.toString
a2=a4}}if(h!==1)continue
b1=a.length
p=A.f(new Array(b1),p)
for(g=0;g<b1;++g)p[g]=g
B.a.a2(p,b8)
b2=A.A(a,t.bG)
for(o=p.length,n=t.bT,m=n.h("d.E"),a9=0;a9<p.length;p.length===o||(0,A.w)(p),++a9){g=p[a9]
if(!(g>=0&&g<b2.length))return A.h(b2,g)
b3=b2[g]
B.a.q(b2,g,b6)
b4=A.A(new A.bb(b2,n),m)
if(A.jJ(b4,s,r,2)!==1){if(!(g<b2.length))return A.h(b2,g)
b2[g]=b3}}b5=A.A(new A.bb(b2,n),m)
B.a.a3(b5,new A.dK())
return new A.aK(r,c,b5,b6)}},
dZ:function dZ(a){this.a=a},
e3:function e3(a,b,c){this.a=a
this.b=b
this.c=c},
dJ:function dJ(){},
dK:function dK(){},
hW(a){var s,r,q=t.t,p=A.f([],q)
for(s=t.j,r=J.t(s.a(a.i(0,"left")));r.k();)p.push(A.l(r.gl()))
q=A.f([],q)
for(s=J.t(s.a(a.i(0,"right")));s.k();)q.push(A.l(s.gl()))
s=A.l(a.i(0,"tilt"))
return new A.G(p,q,A.fO(a.i(0,"constant")),s)},
f4(a,b){var s,r,q,p,o=A.l(a.i(0,"count")),n=A.l(a.i(0,"max_weight")),m=A.f([],t.J)
for(s=J.t(t.j.a(a.i(0,"clues"))),r=t.G,q=t.N,p=t.z;s.k();)m.push(A.hW(A.a2(r.a(s.gl()),q,p)))
if(!(o>=1&&n>=o&&m.length!==0&&B.a.au(m,new A.cX(o))))throw A.b(B.J)
return new A.aK(n,B.l,m,o)},
jG(a){return A.C(65+A.l(a))},
jI(a,b){var s
A:{if("\ucd08\uae09"===a){s=new A.aD(3,2,b>15?6:5)
break A}if("\ubcf4\ud1b5"===a){s=new A.aD(4,2,b>15?7:6)
break A}if("\ub3c4\uc804"===a){s=b>20?9:8
s=new A.aD(5,b>10?3:2,s)
break A}if("\uace0\uae09"===a){s=new A.aD(6,b>10?3:2,9)
break A}s=A.N(A.W(a,"difficulty",null))}return s},
G:function G(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cV:function cV(){},
aK:function aK(a,b,c,d){var _=this
_.c=a
_.d=b
_.e=c
_.f=d},
cX:function cX(a){this.a=a},
cW:function cW(a){this.a=a},
h3(a,b){return $.iR.aT(a*100+b,new A.e1(a,b))},
fb(a,b){var s=new Int8Array(b),r=a.c
if(r==null)r=0
r=new A.aM(s,r,a.d)
r.b0(a,b)
return r},
jJ(a,b,c,d){var s,r,q,p,o=A.h3(b,c),n=A.f([],t.w)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.w)(a),++r)n.push(A.fb(a[r],b))
for(s=o.length,q=0,p=0;p<s;p+=b)if(B.a.au(n,new A.e4(o,p))){++q
if(q>=d)return q}return q},
e1:function e1(a,b){this.a=a
this.b=b},
e2:function e2(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
aM:function aM(a,b,c){this.a=a
this.b=b
this.c=c},
e4:function e4(a,b){this.a=a
this.b=b},
i4(a){var s,r,q,p,o=A.f([],t.p)
for(s=a.length,r=t.S,q=0;q<a.length;a.length===s||(0,A.w)(a),++q){p=A.A(a[q],r)
o.push(p)}return A.H(["paths",o],t.N,t.X)},
fa(a,b){var s,r,q,p,o,n,m,l,k=B.c.P(A.cP(a.i(0,"size"))),j=A.f([],t.p)
for(s=t.j,r=J.t(s.a(a.i(0,"pairs"))),q=t.t;r.k();){p=r.gl()
o=A.f([],q)
for(n=J.t(s.a(p));n.k();)o.push(B.c.P(A.cP(n.gl())))
j.push(o)}if(k<2||k>10||j.length===0)throw A.b(B.k)
m=A.aR(t.S)
for(s=j.length,r=k*k,l=0;l<j.length;j.length===s||(0,A.w)(j),++l){p=j[l]
if(p.length!==2)throw A.b(B.k)
for(q=B.a.gp(p);q.k();){o=q.gl()
if(o<0||o>=r||!m.n(0,o))throw A.b(B.k)}}return new A.ci(k,A.aT(new A.o(j,t.ap.a(B.x),t.bB),t.L))},
ju(a,b){var s
A:{if("\ucd08\uae09"===a){s=B.aj
break A}if("\ubcf4\ud1b5"===a){s=B.ak
break A}if("\ub3c4\uc804"===a){s=B.al
break A}if("\uace0\uae09"===a){s=B.am
break A}s=A.N(A.W(a,"difficulty",null))}return new A.q(s.a,Math.max(s.c,s.b-B.b.G(b-1,10)))},
j5(a,b,c,d){var s,r,q,p,o,n,m=A.ju(a,b),l=m.a,k=m.b,j=new A.af()
j.Y(d)
for(s=0;;++s){r=A.js(l,j)
for(q=s<=60,p=0;p<40;++p){o=A.iW(r,l,k,j)
if(o!=null)n=!q||A.jc(o,l)
else n=!1
if(n)return new A.ci(l,o)}}},
js(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f={},e=t.t,d=A.f([],e)
for(s=a-1,r=0;r<a;++r)for(q=(r&1)===0,p=r*a,o=0;o<a;++o)d.push(p+(q?o:s-o))
f.a=d
d=a*a
q=t.S
n=A.aA(d,0,!1,q)
m=new A.e_(f,n)
m.$0()
l=30*a*a
for(k=0;k<l;++k){if(b.bp()){p=f.a
j=A.r(p).h("aW<1>")
i=A.A(new A.aW(p,j),j.h("y.E"))
f.a=i
m.$0()}p=B.a.gC(f.a)
r=B.b.L(p,a)
h=B.b.t(p,a)
j=A.f([],e)
if(r>0)j.push(p-a)
if(r<s)j.push(p+a)
if(h>0)j.push(p-1)
if(h<s)j.push(p+1)
p=b.D(j.length)
if(!(p>=0&&p<j.length))return A.h(j,p)
g=j[p]
if(!(g>=0&&g<d))return A.h(n,g)
o=n[g]
if(o<=1)continue
p=B.a.ai(f.a,0,o)
p=A.A(new A.aW(p,A.r(p).h("aW<1>")),q)
B.a.a1(p,B.a.aZ(f.a,o))
f.a=p
m.$0()}return f.a},
iW(a,b,c,d){var s,r,q,p,o,n,m,l,k=a.length,j=A.aA(c,3,!1,t.S)
for(s=k-3*c;s>0;--s){r=d.D(c)
if(!(r>=0&&r<c))return A.h(j,r)
B.a.q(j,r,j[r]+1)}q=A.f([],t.p)
for(p=0,o=0;o<c;++o,p=n){n=p+j[o]
m=B.a.ai(a,p,n)
r=B.a.gC(m)
l=B.a.gJ(m)
if(Math.abs(B.b.L(r,b)-B.b.L(l,b))+Math.abs(B.b.t(r,b)-B.b.t(l,b))===1)return null
B.a.n(q,m)}return q},
jc(a,b){var s,r,q,p,o,n,m,l
for(s=a.length,r=b*b*0.4,q=t.S,p=0,o=0;o<a.length;a.length===s||(0,A.w)(a),++o){n=a[o]
m=B.a.aR(n,new A.dV(b),q).a6(0)
l=B.a.aR(n,new A.dW(b),q).a6(0)
if(m.a===1||l.a===1)++p
if(n.length>r)return!1}return p<=1},
ci:function ci(a,b){this.a=a
this.b=b},
e_:function e_(a,b){this.a=a
this.b=b},
dV:function dV(a){this.a=a},
dW:function dW(a){this.a=a},
da(a){return new A.cv(A.ac(t.N,a),a.h("cv<0>"))},
cv:function cv(a,b){this.b=a
this.$ti=b},
eK(a,b){var s,r,q
for(s=0;r=$.b3(),s<r.length;++s){q=r[s]
if(q.a===a&&q.b===b)return s}return null},
ff(a){var s,r,q=a.i(0,"values"),p=a.i(0,"target"),o=a.i(0,"memorize_seconds")
if(t.j.b(q)){s=J.K(q)
s=s.gj(q)!==$.b3().length||s.W(q,new A.cY())||!A.c8(p)||!A.c8(o)||o<0||o>60}else s=!0
if(s)throw A.b(B.H)
s=t.S
r=A.aT(J.hQ(q,s),s)
return new A.aN(r,p,A.aT(A.kf(r,p),t.L),o)},
kf(a,b){var s,r,q,p=A.f([],t.p)
for(s=J.t($.eY()),r=t.S;s.k();){q=s.gl()
if(J.ab(J.f0(q,0,new A.eb(a),r),b))p.push(q)}return p},
kd(a,b,c){return $.hK().ae(a,b,new A.ea(a,b,c),c)},
ke(a,b){var s
A:{if("\ucd08\uae09"===a){s=new A.q(3,b<6?3:4)
break A}if("\ubcf4\ud1b5"===a){s=new A.q(4,b<6?4:5)
break A}if("\ub3c4\uc804"===a){s=new A.q(4,b<8?5:6)
break A}if("\uace0\uae09"===a){s=new A.q(b<10?5:6,7)
break A}s=A.N(A.W(a,"difficulty",null))}return s},
kg(a,b){var s
A:{if("\ucd08\uae09"===a||"\ubcf4\ud1b5"===a){s=0
break A}if("\ub3c4\uc804"===a){s=Math.max(12,15-B.b.G(b-1,5))
break A}if("\uace0\uae09"===a){s=Math.max(7,10-B.b.G(b-1,5))
break A}s=A.N(A.W(a,"difficulty",null))}return s},
j4(a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=new A.af()
a0.Y(A.ho(a1,a2,a3))
s=A.ke(a1,a2)
r=s.a
q=r+a0.D(s.b-r+1)
p=new A.dU(a1==="\uace0\uae09",a0)
for(o=t.S,n=t.B,m=t.t,l=q;l>=1;--l)for(k=0;k<4000;++k){j=$.b3().length
i=A.f(new Array(j),m)
for(h=0;h<j;++h)i[h]=p.$0()
g=A.ac(o,n)
for(f=J.t($.eY());f.k();){e=f.gl()
J.f_(g.aT(J.f0(e,0,new A.dQ(i),o),new A.dR()),e)}f=g.$ti.h("aQ<1,2>")
e=f.h("aU<d.E,a>")
d=A.A(new A.aU(new A.b_(new A.aQ(g,f),f.h("E(d.E)").a(new A.dS(l)),f.h("b_<d.E>")),f.h("a(d.E)").a(new A.dT()),e),e.h("d.E"))
B.a.K(d)
f=d.length
if(f===0)continue
n=a0.D(f)
if(!(n>=0&&n<d.length))return A.h(d,n)
c=d[n]
b=A.cw(i,!1,o)
b.$flags=3
n=g.i(0,c)
n.toString
a=A.cw(n,!1,t.L)
a.$flags=3
return new A.aN(b,c,a,A.kg(a1,a2))}throw A.b(A.cD("No hexagon board for "+a1+" "+a2))},
ec:function ec(){},
aN:function aN(a,b,c,d){var _=this
_.c=a
_.d=b
_.e=c
_.f=d},
cY:function cY(){},
cZ:function cZ(){},
eb:function eb(a){this.a=a},
ea:function ea(a,b,c){this.a=a
this.b=b
this.c=c},
dU:function dU(a,b){this.a=a
this.b=b},
dQ:function dQ(a){this.a=a},
dR:function dR(){},
dS:function dS(a){this.a=a},
dT:function dT(){},
h9(a,b){var s,r,q,p,o=B.b.L(b,a),n=B.b.t(b,a),m=A.f([],t.t)
for(s=0;s<8;++s){r=B.P[s]
q=r.b
r=o+r.a
p=!1
if(r>=0)if(r<a){p=n+q
p=p>=0&&p<a}if(p)m.push(r*a+n+q)}return m},
i9(a,b,c,d,e){var s,r,q=A.ic(e,A.r(e).c),p=B.a.gC(e),o=t.S
o=A.ac(o,o)
for(s=a.ga5(),s=s.gp(s);s.k();){r=s.gl()
o.q(0,r.b,r.a)}return new A.ct(d,e,a,q,p)},
ia(a,b,c,d,e){var s,r,q=t.S
q=A.ac(q,q)
for(s=a.ga5(),s=s.gp(s);s.k();){r=s.gl()
q.q(0,r.b,r.a)}return new A.ct(d,B.l,a,c,e)},
fj(a,b){var s,r,q,p,o,n,m=new A.d5(),l=m.$1(a.i(0,"size")),k=m.$1(a.i(0,"start")),j=t.S,i=A.aR(j)
for(s=t.j,r=J.t(s.a(a.i(0,"open")));r.k();)i.n(0,m.$1(r.gl()))
r=A.ac(j,j)
for(q=J.t(s.a(a.i(0,"checkpoints")));q.k();){p=s.a(q.gl())
o=J.K(p)
r.q(0,m.$1(o.i(p,0)),m.$1(o.i(p,1)))}n=!0
if(!(l<3))if(!(l>10)){if(!i.W(0,new A.d6(l)))if(i.I(0,k)){s=r.$ti
if(!new A.P(r,s.h("P<1>")).W(0,new A.d7(k,i))){s=s.h("az<2>")
s=new A.az(r,s).W(0,new A.d8(i))||A.fm(new A.az(r,s),s.h("d.E")).a!==r.a}else s=n}else s=n
else s=n
n=s}if(n)throw A.b(B.F)
i=A.fm(i,j)
return A.ia(A.fc(r,j,j),b,new A.bQ(i,t.c2),l,k)},
h_(a){var s
A:{if("\ucd08\uae09"===a){s=new A.aE([0,0.56,5,0,0.8])
break A}if("\ubcf4\ud1b5"===a){s=new A.aE([0,0.62,6,0,0.9])
break A}if("\ub3c4\uc804"===a){s=new A.aE([2,0.68,7,3,0.94])
break A}if("\uace0\uae09"===a){s=new A.aE([3,0.75,8,4,1])
break A}s=A.N(A.W(a,"difficulty",null))}return s},
k9(a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=A.h_(a0).a,c=d[2],b=c*c,a=new A.af()
a.Y(a3)
s=Math.min(1,(a1-1)/40)
r=A.h_(a0).a
q=r[2]
p=q*q
q=r[1]
o=B.b.P(B.b.ap(B.c.aO(p*(q+(r[4]-q)*s)),4,p))
n=o+a.D(Math.min(b,o+Math.max(2,B.c.aU(b*0.08)))-o+1)
m=A.f([],t.t)
for(l=0;l<400;++l){r=new A.af()
r.Y((a3^l*2654435761)&2147483647)
k=A.h0(c,n,r)
if(k.length>m.length)m=k
if(m.length>=n)break}if(m.length<o){l=400
for(;;){if(!(l<4000&&m.length<o))break
r=new A.af()
r.Y((a3^l*2654435761)&2147483647)
k=A.h0(c,o,r)
if(k.length>m.length)m=k;++l}}r=d[0]
j=r+B.b.P(B.b.ap(B.c.aO((d[3]-r+1)*s),0,d[3]-d[0]))
d=t.S
i=A.ac(d,d)
if(j>0){h=m.length-3+1
for(g=0;g<j;){f=3+B.b.L(h*g,j);++g
e=f+a.D(Math.max(1,3+B.b.L(h*g,j)-1-f+1))
r=e-1
if(!(r>=0&&r<m.length))return A.h(m,r)
i.q(0,m[r],e)}}r=A.aT(m,d)
return A.i9(A.fc(i,d,d),a0,a1,c,r)},
h0(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=a*a,g=A.aA(h,!1,!1,t.y),f=c.D(h),e=t.t,d=A.f([f],e)
B.a.q(g,f,!0)
while(d.length<b){s=A.f([],e)
for(r=A.h9(a,f),q=r.length,p=0;p<r.length;r.length===q||(0,A.w)(r),++p){o=r[p]
if(!(o>=0&&o<h))return A.h(g,o)
if(!g[o])s.push(o)}if(s.length===0)break
n=A.f([],e)
for(r=s.length,m=99,p=0;p<s.length;s.length===r||(0,A.w)(s),++p){o=s[p]
for(q=A.h9(a,o),l=q.length,k=0,j=0;j<l;++j){i=q[j]
if(!(i>=0&&i<h))return A.h(g,i)
if(!g[i])++k}if(k===0&&d.length+1<b&&s.length>1)k=50
if(k<m){B.a.bh(n)
B.a.n(n,o)
m=k}else if(k===m)B.a.n(n,o)}s=c.D(n.length)
if(!(s>=0&&s<n.length))return A.h(n,s)
f=n[s]
B.a.q(g,f,!0)
B.a.n(d,f)}return d},
ct:function ct(a,b,c,d,e){var _=this
_.c=a
_.d=b
_.e=c
_.r=d
_.w=e},
d9:function d9(){},
d5:function d5(){},
d6:function d6(a){this.a=a},
d7:function d7(a,b){this.a=a
this.b=b},
d8:function d8(a){this.a=a},
fs(a,b,c,d){var s=A.ij(c,a,d)
A.ii(s,c,a)
return new A.di(c,a,d,s)},
ft(a,b){var s=A.l(a.i(0,"rows")),r=A.l(a.i(0,"columns"))
if(s<1||s>12)throw A.b(A.W(s,"rows",null))
if(r<1||r>12)throw A.b(A.W(r,"columns",null))
return A.fs(r,b,s,A.fN(a.i(0,"squares_only")))},
ij(a,b,c){var s,r,q
if(!c)return B.b.G(a*(a+1),2)*B.b.G(b*(b+1),2)
for(s=Math.min(a,b),r=0,q=1;q<=s;++q)r+=(a-q+1)*(b-q+1)
return r},
ii(a,b,c){var s,r,q,p,o,n=[b,c,b*c+1,b+c+2],m=A.dd([a],t.S)
for(s=0;s<4;++s){r=n[s]
m.n(0,a+r)
m.n(0,Math.max(1,a-r))
if(m.a>=4)break}q=a+1
for(;m.a<4;q=p){p=q+1
m.n(0,q)}o=A.im(m,4,m.$ti.c)
o=A.A(o,A.j(o).h("d.E"))
B.a.K(o)
return o},
kA(a){var s
A:{if("\ucd08\uae09"===a){s=B.a3
break A}if("\ubcf4\ud1b5"===a){s=B.a5
break A}if("\ub3c4\uc804"===a){s=B.a6
break A}if("\uace0\uae09"===a){s=B.a7
break A}s=A.N(A.W(a,"difficulty",null))}return s},
di:function di(a,b,c,d){var _=this
_.a=a
_.b=b
_.d=c
_.e=d},
eF(a,b){var s=A.r(a),r=s.h("a(1)")
s=s.h("o<1,a>")
return new A.bK(b,a,new A.o(a,r.a(new A.dm()),s).O(0,B.j)+1,new A.o(a,r.a(new A.dn()),s).O(0,B.j)+1)},
kG(a,b,c,d){return $.hL().ae(a,b,new A.ev(a,b,c,d),c+d*1000)},
j3(c3,c4,c5,c6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2
A:{if("\ucd08\uae09"===c3){s=B.af
break A}if("\ubcf4\ud1b5"===c3){s=B.ah
break A}if("\ub3c4\uc804"===c3){s=B.ag
break A}if("\uace0\uae09"===c3){s=B.ai
break A}s=A.N(A.W(c3,"difficulty",null))}r=s.a
q=s.b
p=(c4*3+c5)*7919+q*104729+s.c
o=c6===0?new A.cN(!1,p&2147483647):new A.cN(!0,(p^c6*39083849+1799596469)&2147483647)
n=q/2|0
s=t.D
m=A.dd([new A.k(n,n,s)],s)
l=A.dd([new A.k(n,n,s)],s)
k=r*3+o.D(r+2)
for(j=q-1,i=l.$ti,h=i.h("ar<1>"),i=i.c;m.a<k;){g=A.aR(s)
for(f=new A.ar(l,l.r,h),f.c=l.e;f.k();){e=f.d
if(e==null)e=i.a(e)
for(d=e.a,e=e.b,c=0;c<4;++c){b=B.u[c]
a=d+b.a
a0=e+b.b
a1=new A.k(a,a0,s)
if(a<1||a>=j||a0<1||a0>n||l.I(0,a1))continue
g.n(0,a1)}}if(g.a===0)break
a2=A.A(g,g.$ti.c)
o.a7(0,a2,s)
a3=B.a.gC(a2)
l.n(0,a3)
m.n(0,a3)
m.n(0,new A.k(a3.a,j-a3.b,s))}m.n(0,new A.k(n,j-n,s))
a4=A.A(m,m.$ti.c)
B.a.a3(a4,new A.dL())
o.a7(0,a4,s)
i=t.S
a5=A.dk(a4,0,A.h4(r,"count",i),A.r(a4).c).a_(0)
a6=J.d0(r,t.cE)
for(a7=0;a7<r;++a7)a6[a7]=A.aR(s)
a8=A.ac(s,i)
for(a9=0;a9<a5.length;++a9){if(!(a9<a6.length))return A.h(a6,a9)
a6[a9].n(0,a5[a9])
if(!(a9<a5.length))return A.h(a5,a9)
a8.q(0,a5[a9],a9)}for(h=t.bu,f=t.x;a8.a<a4.length;){b0=A.f([],f)
for(e=a4.length,c=0;c<a4.length;a4.length===e||(0,A.w)(a4),++c){b1=a4[c]
if(a8.Z(b1))continue
for(d=b1.a,a=b1.b,b2=0;b2<4;++b2){b=B.u[b2]
b3=a8.i(0,new A.k(d+b.a,a+b.b,s))
if(b3!=null)B.a.n(b0,new A.q(b1,b3))}}o.a7(0,b0,h)
b4=B.a.gC(b0)
e=b4.a
d=b4.b
a8.q(0,e,d)
if(!(d>=0&&d<a6.length))return A.h(a6,d)
a6[d].n(0,e)}b5=A.f([],t.Y)
b6=A.ac(i,t.ac)
for(b7=0;b7<a6.length;++b7){b8=a6[b7]
i=A.j(b8)
h=i.h("a(1)")
f=i.h("al<1,a>")
b9=new A.al(b8,h.a(new A.dM()),f).O(0,B.e)
c0=new A.al(b8,h.a(new A.dN()),f).O(0,B.e)
c1=new A.al(b8,h.a(new A.dO()),f).O(0,B.j)
f=i.h("al<1,k<a>>")
i=A.A(new A.al(b8,i.h("k<a>(1)").a(new A.dP(b9,c0)),f),f.h("d.E"))
c2=A.eF(i,b7)
B.a.n(b5,c2)
b6.q(0,b7,new A.bL(c2.bs(),new A.k(j-c1,b9,s)))}o.a7(0,b5,t.bg)
return new A.ae(q,b5,b6)},
fR(a){var s,r,q=A.f(a.slice(0),A.r(a))
B.a.a3(q,new A.dG())
s=A.r(q)
r=s.h("o<1,i<a>>")
q=A.A(new A.o(q,s.h("i<a>(1)").a(new A.dH()),r),r.h("y.E"))
return q},
kI(a){var s,r,q,p,o,n,m,l,k=B.a.gC(a),j=A.f([],t.M)
for(s=a.length,r=t.o,q=0;q<a.length;a.length===s||(0,A.w)(a),++q){p=a[q]
o=A.f([],r)
for(n=p.b,m=n.length,l=0;l<n.length;n.length===m||(0,A.w)(n),++l)o.push(A.fR(n[l].b))
j.push(o)}return A.H(["size",k.a,"sets",j],t.N,t.X)},
kH(a){var s,r,q,p,o,n,m,l,k,j,i=A.f([],t.M)
for(s=a.length,r=t.o,q=0;q<a.length;a.length===s||(0,A.w)(a),++q){p=a[q]
o=A.f([],r)
for(n=p.b,m=n.length,l=p.c,k=0;k<n.length;n.length===m||(0,A.w)(n),++k){j=l.i(0,n[k].a)
o.push(A.fR(j.a.bg(j.b)))}i.push(o)}return A.H(["sets",i],t.N,t.X)},
hw(a){var s,r,q,p,o,n,m,l,k,j,i=A.l(a.i(0,"size")),h=t.j,g=h.a(a.i(0,"sets"))
if(i<2||i>16||J.cS(g))throw A.b(B.E)
s=A.f([],t.R)
for(r=J.t(g),q=t.z,p=t.Y;r.k();){o=r.gl()
n=A.f([],p)
for(m=A.i5(h.a(o),0,q),l=J.t(m.a),k=m.b,m=new A.aO(l,k,A.j(m).h("aO<1>"));m.k();){j=m.c
j=j>=0?new A.q(k+j,l.gl()):A.N(A.S())
n.push(A.jq(j.a,h.a(j.b),i))}s.push(new A.ae(i,n,B.R))}return s},
jq(a,b,c){var s,r,q,p,o,n,m,l,k,j,i=t.U,h=A.f([],i)
for(s=J.t(b),r=t.j,q=t.D;s.k();){p=r.a(s.gl())
o=J.K(p)
h.push(new A.k(A.l(o.i(p,0)),A.l(o.i(p,1)),q))}if(h.length===0)throw A.b(B.p)
s=t.l
r=t.cm
n=new A.o(h,s.a(new A.dX()),r).O(0,B.e)
m=new A.o(h,s.a(new A.dY()),r).O(0,B.e)
i=A.f([],i)
for(s=h.length,l=0;l<h.length;h.length===s||(0,A.w)(h),++l){k=h[l]
i.push(new A.k(k.a-n,k.b-m,q))}j=A.eF(i,a)
if(j.c>c||j.d>c)throw A.b(B.p)
return j},
bK:function bK(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
dm:function dm(){},
dn:function dn(){},
dp:function dp(a){this.a=a},
dr:function dr(){},
ds:function ds(){},
dq:function dq(a,b){this.a=a
this.b=b},
dl:function dl(a){this.a=a},
bL:function bL(a,b){this.a=a
this.b=b},
ae:function ae(a,b,c){this.a=a
this.b=b
this.c=c},
cN:function cN(a,b){this.a=a
this.b=b},
ev:function ev(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
dL:function dL(){},
dM:function dM(){},
dN:function dN(){},
dO:function dO(){},
dP:function dP(a,b){this.a=a
this.b=b},
dG:function dG(){},
dH:function dH(){},
dX:function dX(){},
dY:function dY(){},
fw(a,b,c){var s=A.iV(b,a,c),r=A.aT(a,t.S)
A.iU(s)
return new A.du(b,r,c,s)},
fx(a){var s,r,q=A.l(a.i(0,"size"))
if(q<1||q>8)throw A.b(A.W(q,"size",null))
s=A.f([],t.t)
for(r=J.t(t.j.a(a.i(0,"cells")));r.k();)s.push(A.l(r.gl()))
r=s.length
if(r!==q*q)throw A.b(A.W(r,"cells",null))
return A.fw(s,q,A.l(a.i(0,"target")))},
kM(a){var s
A:{if("\ucd08\uae09"===a){s=3
break A}if("\ubcf4\ud1b5"===a){s=4
break A}if("\ub3c4\uc804"===a){s=5
break A}if("\uace0\uae09"===a){s=6
break A}s=A.N(A.W(a,"difficulty",null))}return s},
iV(a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=a0+1,b=c*c,a=A.aA(b,0,!1,t.S)
for(s=0;s<a0;s=r)for(r=s+1,q=r*c,p=s*a0,o=s*c,n=0;n<a0;++n){m=q+n
l=p+n
if(!(l>=0&&l<a1.length))return A.h(a1,l)
l=a1[l]
k=o+n
j=k+1
if(!(j>=0&&j<b))return A.h(a,j)
j=a[j]
if(!(m>=0&&m<b))return A.h(a,m)
i=a[m]
if(!(k>=0&&k<b))return A.h(a,k)
B.a.q(a,m+1,l+j+i-a[k])}for(h=0,g=0;g<a0;++g)for(q=g*c,f=0;f<a0;++f)for(p=q+f,e=g;e<a0;)for(++e,o=e*c,m=o+f,d=f;d<a0;++d){l=o+d+1
if(!(l>=0&&l<b))return A.h(a,l)
l=a[l]
k=q+d+1
if(!(k>=0&&k<b))return A.h(a,k)
k=a[k]
if(!(m>=0&&m<b))return A.h(a,m)
j=a[m]
if(!(p>=0&&p<b))return A.h(a,p)
if(l-k-j+a[p]===a2)++h}return h},
iU(a){var s,r,q=A.dd([a],t.S)
for(s=1;q.a<4;++s)q.n(0,Math.max(0,a+((s&1)===0?B.b.G(s,2):-B.b.G(s+1,2))))
r=A.A(q,q.$ti.c)
B.a.K(r)
return r},
kN(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d={}
d.a=B.b.t(b,2147483646)+1
s=new A.ew(d)
for(r=0;r<3;++r)s.$1(2)
q=A.kM(a)
p=s.$1(2)
if(typeof p!=="number")return A.c9(p)
o=q+p
n=o*o
m=J.d0(n,t.S)
for(l=0;l<n;++l){q=s.$1(5)
if(typeof q!=="number")return A.c9(q)
m[l]=1+q}k=s.$1(o)
j=s.$1(o)
q=s.$1(o-k)
if(typeof q!=="number")return A.c9(q)
i=k+q
q=s.$1(o-j)
if(typeof q!=="number")return A.c9(q)
h=j+q
for(g=k,f=0;g<=i;++g)for(q=g*o,e=j;e<=h;++e)f+=B.a.i(m,q+e)
return A.fw(m,o,f)},
du:function du(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ew:function ew(a){this.a=a},
k0(a,b){var s,r=A.jC(a,10,65536+B.b.t(Math.abs(b),458752)),q=r.a0(),p=r.d.a6(0)
p=A.A(p,A.j(p).c)
B.a.K(p)
s=A.H(["sets",p],t.N,t.X)
return new A.X(q,s,A.hv(q),A.hl(q,s))},
hv(a){var s=A.f3(A.a2(t.f.a(a),t.N,t.z))
return"\uce74\ub4dc "+s.a.length+"\uc7a5 \xb7 \uc18d\uc131 "+s.c+"\uac1c \xb7 \uc138\ud2b8 "+s.b.length+"\uac1c"},
hl(a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5
t.f.a(a6)
t.b.a(a7)
s=t.N
r=A.f3(A.a2(a6,s,t.z))
q=r.a
p=B.c.bf(q.length/3)
o=t.s
n=A.f([],o)
if(a7!=null&&t.j.b(a7.i(0,"sets"))){m=a7.i(0,"sets")
m.toString
m=J.t(t.j.a(m))
while(m.k())n.push(A.c(m.gl()))}l=12+p*68
o=A.f([],o)
for(m=t.ce,k=0;j=n.length,k<j;k+=4){j=new A.T(n,k,null,m)
j.a4(n,k,null,s)
j=j.aV(0,4)
i=j.$ti
o.push(new A.o(j,i.h("e(y.E)").a(new A.en()),i.h("o<y.E,e>")).E(0,"   "))}s=o.length
h=l+(s===0?4:10+s*18)
g=new A.a3("")
s=""+h
m='<svg xmlns="http://www.w3.org/2000/svg" width="352" height="'+B.b.aU(h)+'" viewBox="0 0 352 '+s+'" font-family="sans-serif">'
g.a=m
g.a=m+('<rect width="352" height="'+s+'" fill="#F6F7F2"/>')
s=A.aR(t.I)
for(f=0;f<n.length;n.length===j||(0,A.w)(n),++f)for(m=n[f].split(","),i=m.length,e=0;e<i;++e)s.n(0,A.fq(m[e],null))
for(n=r.c===4,k=0;k<q.length;){d=q[k]
c=12+B.b.t(k,3)*112
b=12+B.b.G(k,3)*68
m=s.I(0,k)?"#3E8E5E":"#D9DED6"
j=s.I(0,k)?2:1
j='<rect x="'+c+'" y="'+b+'" width="104" height="60" rx="8" fill="#FFFFFF" stroke="'+m+'" stroke-width="'+j+'"/>'
j=g.a+=j;++k
m=A.v(""+k,"&","&amp;")
m=A.v(m,"<","&lt;")
m=g.a=j+('<text x="'+(c+6)+'" y="'+(b+13)+'" font-size="10" fill="#8A9188">'+A.v(m,">","&gt;")+"</text>")
a=d.d+1
a0=c+52-(a-1)*22/2
a1=b+30+3
for(j=d.a,i=d.b,a2=d.c,a3=0;a3<a;++a3,m=a5){if(!(i>=0&&i<3))return A.h(B.t,i)
a4=B.t[i]
a5=n?a2:0
a5=m+A.jz(j,a0+a3*22,a1,16,a4,a5)
g.a=a5}}for(s=l+14,k=0;k<o.length;++k){q=o[k]
q=A.v(q,"&","&amp;")
q=A.v(q,"<","&lt;")
q='<text x="12" y="'+(s+k*18)+'" font-size="13" fill="#1F2A22">'+A.v(q,">","&gt;")+"</text>"
g.a+=q}s=g.a+="</svg>"
return s.charCodeAt(0)==0?s:s},
jz(a,b,c,d,e,f){var s,r,q,p='<polygon points="',o=d/2
A:{if(0===f){s='fill="'+e+'"'
break A}if(1===f){s='fill="none" stroke="'+e+'" stroke-width="2"'
break A}s='fill="'+e+'" fill-opacity="0.3" stroke="'+e+'" stroke-width="1"'
break A}B:{if(0===a){s='<circle cx="'+A.c(b)+'" cy="'+c+'" r="'+A.c(o)+'" '+s+"/>"
break B}if(1===a){r=A.c(b)
q=""+c
s=p+r+","+A.c(c-o)+" "+A.c(b+o)+","+q+" "+r+","+A.c(c+o)+" "+A.c(b-o)+","+q+'" '+s+"/>"
break B}r=A.c(c+o)
s=p+A.c(b)+","+A.c(c-o)+" "+A.c(b+o)+","+r+" "+A.c(b-o)+","+r+'" '+s+"/>"
break B}return s},
en:function en(){},
el:function el(){},
ku(){var s,r,q,p=A.f([],t.s)
for(s=B.i.gM(),s=s.gp(s);s.k();)p.push(s.gl())
s=A.fV(new A.eh())
r=new A.ei()
if(typeof r=="function")A.N(A.cc("Attempting to rewrap a JS function."))
q=function(a,b){return function(c,d){return a(b,c,d,arguments.length)}}(A.iS,r)
q[$.ex()]=r
v.G.ChallengeGen={games:p,generate:s,summary:q,preview:A.fV(new A.ej())}},
eh:function eh(){},
ei:function ei(){},
ej:function ej(){},
k1(a,b){var s=A.j5(a,15,0,(739982445^b)&2147483647),r=s.a0(),q=A.i4(s.b)
return new A.X(r,q,A.ht(r),A.hj(r,q))},
ht(a){var s=A.fa(t.f.a(a),"\ucd08\uae09"),r=""+s.a
return r+"\xd7"+r+" \xb7 \uc30d "+s.b.length+"\uac1c"},
hj(a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4
t.f.a(a5)
t.b.a(a6)
s=A.fa(a5,"\ucd08\uae09")
r=s.a
q=320/r
p=new A.es(r,q)
o=new A.et(r,q)
n=new A.a3("")
n.a=u.k
m=n.a=u.c
for(l=r*r,k=q-3,j=q*0.18,i=0;i<l;++i){m+='<rect x="'+B.c.u(10+B.b.t(i,r)*q+1.5,1)+'" y="'+B.c.u(10+B.b.L(i,r)*q+1.5,1)+'" width="'+B.c.u(k,1)+'" height="'+B.c.u(k,1)+'" rx="'+B.c.u(j,1)+'" fill="#ffffff" stroke="#e1e4da"/>'
n.a=m}h=a6==null?null:a6.i(0,"paths")
m=t.j
if(m.b(h))for(l=J.K(h),k=q*0.3,j=t.s,g=0;g<l.gj(h);++g){f=l.i(h,g)
if(!m.b(f)||J.a1(f)<2)continue
e=A.f([],j)
for(d=J.t(f);d.k();){c=d.gl()
if(typeof c=="number"){b=B.c.P(c)
e.push(A.c(p.$1(b))+","+A.c(o.$1(b)))}}e='<polyline points="'+B.a.E(e," ")+'" fill="none" stroke="'+B.r[B.b.t(g,10)]+'" stroke-width="'+B.c.u(k,1)+'" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>'
n.a+=e}for(m=s.b,l=q*0.34,k=q*0.36,g=0;g<m.length;++g){a=J.cb(m[g])
if(!(g<m.length))return A.h(m,g)
for(j=[a,J.cT(m[g])],e=65+g,a0=0;a0<2;++a0){a1=j[a0]
d='<circle cx="'+A.c(p.$1(a1))+'" cy="'+A.c(o.$1(a1))+'" r="'+B.c.u(l,1)+'" fill="'+B.r[B.b.t(g,10)]+'" stroke="#1f2a1f" stroke-width="1.5"/>'
d=n.a+=d
b=A.c(p.$1(a1))
a2=A.c(o.$1(a1))
a3=B.c.u(k,1)
a4=A.C(e)
a4=A.v(a4,"&","&amp;")
a4=A.v(a4,"<","&lt;")
n.a=d+('<text x="'+b+'" y="'+a2+u.e+a3+'" font-weight="700" fill="#ffffff">'+A.v(a4,">","&gt;")+"</text>")}}m=n.a+="</svg>"
return m.charCodeAt(0)==0?m:m},
es:function es(a,b){this.a=a
this.b=b},
et:function et(a,b){this.a=a
this.b=b},
cQ(a){var s=A.v(a,"&","&amp;")
s=A.v(s,"<","&lt;")
return A.v(s,">","&gt;")},
X:function X(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
k2(a,b){var s=A.kd(a,10,65536+B.b.t(Math.abs(b),458752)),r=A.H(["values",s.c,"target",s.d,"memorize_seconds",s.f],t.N,t.X),q=s.bq()
return new A.X(r,q,A.eV(r),A.hi(r,q))},
eV(a){var s=A.ff(A.a2(t.f.a(a),t.N,t.z)),r=s.f,q=r>0?" \xb7 \uae30\uc5b5 "+r+"\ucd08":""
return"\ubaa9\ud45c "+s.d+" \xb7 \uc904 "+s.e.length+"\uac1c"+q},
hi(a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7='<svg xmlns="http://www.w3.org/2000/svg" width="340" height="340" viewBox="0 0 340 340" font-family="sans-serif"><rect width="340" height="340" fill="#F6F7F2"/>'
t.f.a(a8)
t.b.a(a9)
s=A.ff(A.a2(a8,t.N,t.z))
r=new A.em(170,187)
q=new A.er()
p=A.f([],t.p)
if(a9!=null&&t.j.b(a9.i(0,"lines"))){o=a9.i(0,"lines")
o.toString
o=J.t(t.j.a(o))
n=t.t
while(o.k()){m=o.gl()
l=A.f([],n)
for(k=A.c(m).split(","),j=k.length,i=0;i<j;++i)l.push(A.h7(k[i]))
p.push(l)}}o=A.aR(t.S)
for(n=p.length,i=0;i<p.length;p.length===n||(0,A.w)(p),++i)for(l=B.a.gp(p[i]);l.k();)o.n(0,A.l(l.gl()))
h=new A.a3("")
h.a='<svg xmlns="http://www.w3.org/2000/svg" width="340" height="340" viewBox="0 0 340 340" font-family="sans-serif">'
h.a=a7
h.a=a7+('<text x="12" y="22" font-size="15" font-weight="bold" fill="#1F2A22">'+A.cQ(A.eV(a8))+"</text>")
for(n=t.s,g=0;g<$.b3().length;++g){f=r.$1(g)
e=f.a
d=f.b
l=A.f([],n)
for(c=0;c<6;++c){k=0.017453292519943295*(60*c-30)
l.push(A.c(q.$1(e+Math.cos(k)*34*0.95))+","+A.c(q.$1(d+Math.sin(k)*34*0.95)))}b=B.a.E(l," ")
l=o.I(0,g)?"#E4F2C8":"#FFFFFF"
l='<polygon points="'+b+'" fill="'+l+'" stroke="#C9D0C6" stroke-width="1.5"/>'
h.a+=l}for(o=p.length,i=0;i<p.length;p.length===o||(0,A.w)(p),++i){a=p[i]
if(a.length!==3)continue
a0=r.$1(B.a.gC(a))
a1=a0.a
a2=a0.b
a3=r.$1(B.a.gJ(a))
a4=a3.a
a5=a3.b
n='<line x1="'+A.c(q.$1(a1))+'" y1="'+A.c(q.$1(a2))+'" x2="'+A.c(q.$1(a4))+'" y2="'+A.c(q.$1(a5))+'" stroke="#3E8E5E" stroke-width="5" stroke-linecap="round" stroke-opacity="0.55"/>'
h.a+=n}for(p=s.c,o=p.length,g=0;g<$.b3().length;++g){a6=r.$1(g)
e=a6.a
d=a6.b
n=A.c(q.$1(e))
l=A.c(q.$1(d+6))
if(!(g<o))return A.h(p,g)
k=p[g]
k=A.v(""+k,"&","&amp;")
k=A.v(k,"<","&lt;")
n='<text x="'+n+'" y="'+l+'" font-size="18" font-weight="bold" text-anchor="middle" fill="#1F2A22">'+A.v(k,">","&gt;")+"</text>"
h.a+=n}p=h.a+="</svg>"
return p.charCodeAt(0)==0?p:p},
em:function em(a,b){this.a=a
this.b=b},
er:function er(){},
k3(a,b){var s=A.k9(a,20,0,(1779033703^b)&2147483647),r=s.a0(),q=A.A(s.d,t.S),p=A.H(["path",q],t.N,t.X)
return new A.X(r,p,A.hs(r),A.hh(r,p))},
hs(a){var s,r=A.fj(t.f.a(a),"\ucd08\uae09"),q=r.e,p=q.gA(q)?"":" \xb7 \uccb4\ud06c\ud3ec\uc778\ud2b8 "+q.gj(q)+"\uac1c"
q=""+r.c
s=r.r
return q+"\xd7"+q+" \xb7 "+s.gj(s)+"\uce78"+p},
hh(b0,b1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
t.f.a(b0)
t.b.a(b1)
s=A.fj(b0,"\ucd08\uae09")
r=s.c
q=320/r
p=new A.eq()
o=new A.eo(r,q)
n=new A.ep(r,q)
m=t.S
l=A.ac(m,m)
k=b1==null?null:b1.i(0,"path")
m=t.j.b(k)
if(m)for(j=J.K(k),i=0;i<j.gj(k);++i){h=j.i(k,i)
if(typeof h=="number")l.q(0,B.c.P(h),i+1)}g=new A.a3("")
g.a=u.k
j=g.a=u.c
for(f=r*r,e=q-3,d=q*0.16,c=s.w,b=s.e,a=s.r,a0=0;a0<f;++a0){a1=a.I(0,a0)
a2=B.b.L(a0,r)
a3=B.b.t(a0,r)
if(!a1)a4="#4a5148"
else if(b.Z(a0))a4="#f6e3a1"
else{if(a0===c)a5="#d9f27a"
else a5=(a2+a3&1)===0?"#ffffff":"#eef0e8"
a4=a5}j+='<rect x="'+A.c(p.$1(10+a3*q+1.5))+'" y="'+A.c(p.$1(10+a2*q+1.5))+'" width="'+A.c(p.$1(e))+'" height="'+A.c(p.$1(e))+'" rx="'+A.c(p.$1(d))+'" fill="'+a4+'"/>'
g.a=j}if(m&&J.a1(k)>1){m=A.f([],t.s)
for(j=J.t(k);j.k();){h=j.gl()
if(typeof h=="number"){e=B.c.P(h)
m.push(A.c(p.$1(o.$1(e)))+","+A.c(p.$1(n.$1(e))))}}m='<polyline points="'+B.a.E(m," ")+'" fill="none" stroke="#2e9e5b" stroke-width="2" stroke-linejoin="round" opacity=".55"/>'
g.a+=m}for(a0=0;a0<f;++a0){if(!a.I(0,a0))continue
a6=b.i(0,a0)
a7=l.i(0,a0)
m=a0===c
if(m){a8="\u265e"
a9="#1f2a1f"}else if(a7!=null){a8=A.c(a7)
a9=a6!=null?"#c2410c":"#1f6b3d"}else{if(a6!=null)a8=A.c(a6)
else continue
a9="#c2410c"}j=A.c(p.$1(o.$1(a0)))
e=A.c(p.$1(n.$1(a0)))
d=A.c(p.$1(q*(m?0.55:0.34)))
m=A.v(a8,"&","&amp;")
m=A.v(m,"<","&lt;")
m='<text x="'+j+'" y="'+e+u.e+d+'" font-weight="700" fill="'+a9+'">'+A.v(m,">","&gt;")+"</text>"
g.a+=m}m=g.a+="</svg>"
return m.charCodeAt(0)==0?m:m},
eq:function eq(){},
eo:function eo(a,b){this.a=a
this.b=b},
ep:function ep(a,b){this.a=a
this.b=b},
k4(a,b){var s,r,q,p,o,n,m,l,k={},j=A.kA(a),i=j.a
k.a=B.b.t(b,2147483646)+1
s=new A.e8(k)
for(r=0;r<3;++r)s.$1(2)
q=j.b-i+1
p=s.$1(q)
if(typeof p!=="number")return A.c9(p)
o=s.$1(q)
if(typeof o!=="number")return A.c9(o)
n=A.fs(i+o,a,i+p,J.ab(s.$1(2),1))
p=t.N
o=t.X
m=A.H(["rows",n.a,"columns",n.b,"squares_only",n.d],p,o)
l=A.H(["answer",n.e],p,o)
return new A.X(m,l,A.hr(m),A.hg(m,l))},
hr(a){var s=A.ft(t.f.a(a),"\ucd08\uae09"),r=s.d?"\uc815\uc0ac\uac01\ud615\ub9cc":"\ubaa8\ub4e0 \uc0ac\uac01\ud615"
return""+s.a+"\xd7"+s.b+" \xb7 "+r+" \xb7 \uc815\ub2f5 "+s.e+"\uac1c"},
hg(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b='" stroke="#1f2a1f" stroke-width="1.2"/>'
t.f.a(a)
t.b.a(a0)
s=A.ft(a,"\ucd08\uae09")
r=s.a
q=s.b
p=260/(r>q?r:q)
o=p*q
n=p*r
m=(340-o)/2
l=46+n
k=a0==null
j=l+(k?20:50)
i=s.d?"\uc815\uc0ac\uac01\ud615\uc740 \uba87 \uac1c?":"\uc0ac\uac01\ud615\uc740 \uba87 \uac1c?"
h=A.c(j)
g=A.c(m)
h=u.g+B.c.P(j)+'" viewBox="0 0 340 '+h+'">'+('<rect width="340" height="'+h+'" fill="#f7f8f4"/>')+(u.a+A.cQ(""+r+"\xd7"+q+" \xb7 "+i)+"</text>")+('<rect x="'+g+'" y="46" width="'+A.c(o)+'" height="'+A.c(n)+'" fill="#ffffff" stroke="#1f2a1f" stroke-width="2"/>')
for(g='<line x1="'+g+'" y1="',f=A.c(m+o),e=1;e<r;++e,h=d){d=A.c(46+e*p)
d=h+(g+d+'" x2="'+f+'" y2="'+d+b)}for(r=A.c(l),c=1;c<q;++c,h=g){g=A.c(m+c*p)
g=h+('<line x1="'+g+'" y1="46" x2="'+g+'" y2="'+r+b)}r=(!k?h+('<text x="170" y="'+A.c(l+34)+'" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="800" fill="#2e7d32">'+A.cQ("\uc815\ub2f5 "+A.c(a0.i(0,"answer"))+"\uac1c")+"</text>"):h)+"</svg>"
return r.charCodeAt(0)==0?r:r},
e8:function e8(a){this.a=a},
k5(a,b){var s,r,q,p=1+B.b.t(b,999983),o=A.f([],t.R)
for(s=1;s<=3;++s)o.push(A.kG(a,10,s,p))
r=A.kI(o)
q=A.kH(o)
return new A.X(r,q,A.hq(r),A.hf(r,q))},
hq(a){var s=A.hw(A.a2(t.f.a(a),t.N,t.z)),r=B.a.gC(s),q=A.r(s),p=new A.o(s,q.h("a(1)").a(new A.eu()),q.h("o<1,a>")).E(0,"\xb7")
r=""+r.a
return r+"\xd7"+r+" \xb7 \ubaa8\uc591 "+s.length+"\uac1c \xb7 \uc870\uac01 "+p+"\uac1c"},
hf(b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0='" stroke="#ffffff" stroke-width="0.6"/>'
t.f.a(b1)
t.b.a(b2)
s=A.hw(A.a2(b1,t.N,t.z))
r=B.a.gC(s)
q=b2==null?null:t.W.a(b2.i(0,"sets"))
p=120/r.a
o=10+s.length*130
n=new A.a3("")
for(r=t.W,m=q==null,l=0,k=0;k<s.length;k=h){j=10+k*130
n.a+='<rect x="'+j+'" y="10" width="120" height="120" fill="#ffffff" stroke="#c9cec4"/>'
i=""+(j+60)
h=k+1
g=A.v("\ubaa8\uc591 "+h,"&","&amp;")
g=A.v(g,"<","&lt;")
g='<text x="'+i+'" y="146" font-size="12" text-anchor="middle" fill="#55605a">'+A.v(g,">","&gt;")+"</text>"
n.a+=g
f=m?null:r.a(J.eZ(q,k))
if(f!=null)for(g=J.K(f),e=0;e<g.gj(f);++e)for(d=J.t(r.a(g.i(f,e)));d.k();){c=r.a(d.gl())
b=J.K(c)
b='<rect x="'+B.c.u(j+A.l(b.i(c,0))*p,1)+'" y="'+B.c.u(10+A.l(b.i(c,1))*p,1)+'" width="'+B.c.u(p,1)+'" height="'+B.c.u(p,1)+'" fill="'+B.v[B.b.t(e,8)]+b0
n.a+=b}n.a+='<line x1="'+i+'" y1="10" x2="'+i+'" y2="130" stroke="#2e7d4f" stroke-opacity="0.5" stroke-dasharray="3 3"/>'
if(!(k<s.length))return A.h(s,k)
a=s[k].b
for(i=j+120,a0=j,a1=154,a2=0,e=0;e<a.length;++e){a3=a[e]
a4=a3.c*7
a5=a3.d*7
if(a0+a4>i&&a0>j){a1+=a2+6
a0=j
a2=0}for(g=a3.b,d=g.length,a6=0;a6<g.length;g.length===d||(0,A.w)(g),++a6){a7=g[a6]
b='<rect x="'+B.b.u(a0+a7.a*7,1)+'" y="'+B.b.u(a1+a7.b*7,1)+'" width="7" height="7" fill="'+B.v[B.b.t(e,8)]+b0
n.a+=b}a0+=a4+6
if(a5>a2)a2=a5}a8=a1+a2-154
if(a8>l)l=a8}a9=154+l+10
return'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+B.b.u(o,0)+" "+B.b.u(a9,0)+'" width="'+B.b.u(o,0)+'" height="'+B.b.u(a9,0)+'" font-family="sans-serif"><rect width="100%" height="100%" fill="#f7f7f2"/>'+n.m(0)+"</svg>"},
eu:function eu(){},
hx(a){return v.mangledGlobalNames[a]},
kR(a){throw A.I(new A.cu("Field '"+a+"' has been assigned during initialization."),new Error())},
fV(a){var s
if(typeof a=="function")throw A.b(A.cc("Attempting to rewrap a JS function."))
s=function(b,c){return function(d,e,f){return b(c,d,e,f,arguments.length)}}(A.iT,a)
s[$.ex()]=a
return s},
iS(a,b,c,d){t.Z.a(a)
A.l(d)
if(d>=2)return a.$2(b,c)
if(d===1)return a.$1(b)
return a.$0()},
iT(a,b,c,d,e){t.Z.a(a)
A.l(e)
if(e>=3)return a.$3(b,c,d)
if(e===2)return a.$2(b,c)
if(e===1)return a.$1(b)
return a.$0()},
jW(a){var s
A:{if("\ucd08\uae09"===a){s=461845907
break A}if("\ubcf4\ud1b5"===a){s=2246822507
break A}if("\ub3c4\uc804"===a){s=3266489909
break A}if("\uace0\uae09"===a){s=668265263
break A}s=A.N(A.W(a,"difficulty",null))}return s},
ho(a,b,c){return(1597463007^b*73244475^c*668265263^A.jW(a))&2147483647},
k6(a,b){var s=A.jH(a,12,1e5+Math.abs(B.b.t(b,9e5))),r=s.a0(),q=A.A(s.d,t.S),p=A.H(["weights",q],t.N,t.X)
return new A.X(r,p,A.hu(r),A.hk(r,p))},
hu(a){var s=A.f4(A.a2(t.f.a(a),t.N,t.z),"\ubcf4\ud1b5")
return"\ubb3c\uac74 "+s.gaA()+"\uac1c \xb7 \ubb34\uac8c 1~"+s.c+" \xb7 \uc800\uc6b8 "+s.e.length+"\uac1c"},
hk(a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
t.f.a(a3)
t.b.a(a4)
s=A.f4(A.a2(a3,t.N,t.z),"\ubcf4\ud1b5")
if(a4==null)r=null
else{q=A.f([],t.t)
for(p=J.t(t.W.a(a4.i(0,"weights")));p.k();)q.push(A.l(p.gl()))
r=q}q=s.e
p=""+(64+q.length*28+16)
p='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 '+p+'" width="360" height="'+p+'" font-family="sans-serif">'+('<rect width="360" height="'+p+'" fill="#f7f7f2"/>')
o=336/s.gaA()
n=s.f
m=o/2
l=r==null
k=o-6
j=n==null
i=s.d
h=0
for(;;){if(!(h<(j?i.length:n)))break
g=12+o*h
f=A.C(65+h)
if(l)e="?"
else{if(!(h<r.length))return A.h(r,h)
e=r[h]}e=A.c(e)
d=B.c.u(g+3,1)
c=B.c.u(k,1)
b=l?"#ffffff":"#e3f1d9"
a=B.c.u(g+m,1)
f=A.v(f+" = "+e,"&","&amp;")
f=A.v(f,"<","&lt;")
p=p+('<rect x="'+d+'" y="10" width="'+c+'" height="36" rx="8" fill="'+b+'" stroke="#9aa39a"/>')+('<text x="'+a+'" y="33" font-size="15" font-weight="700" text-anchor="middle" fill="#1f2a1f">'+A.v(f,">","&gt;")+"</text>");++h}for(n=!l,m=t.L,h=0;h<q.length;p=j,h=a2){a0=q[h]
if(n){k=a0.aN(m.a(r))
if(k>0)k=1
else if(k<0)k=-1
a1=k===a0.d}else a1=!1
a2=h+1
k=a0.bl()
k=A.v(""+a2+". "+k,"&","&amp;")
k=A.v(k,"<","&lt;")
k=A.v(k,">","&gt;")
if(l)j=""
else j=a1?" \u2713":" \u2717"
j=p+('<text x="20" y="'+(64+h*28+18)+'" font-size="16" fill="#1f2a1f">'+k+j+"</text>")}q=p+"</svg>"
return q.charCodeAt(0)==0?q:q},
k8(a,b,c){var s,r,q,p=B.i.i(0,a)
if(p==null){r=t.N
return B.f.ar(A.H(["error","unknown game "+a],r,r),null)}try{r=B.f.ar(p.a.$2(b,c).af(),null)
return r}catch(q){s=A.eX(q)
r=t.N
r=B.f.ar(A.H(["error",A.c(s)],r,r),null)
return r}},
kF(a,b){var s,r
try{s=B.i.i(0,a)
s=s==null?null:s.c.$1(A.a2(t.G.a(B.f.aq(b,null)),t.N,t.X))
if(s==null)s=""
return s}catch(r){return""}},
kz(a,b,c){var s,r,q,p,o,n,m=null
try{s=B.i.i(0,a)
if(s==null)s=m
else{s=s.b
r=t.G
q=t.N
p=t.X
o=A.a2(r.a(B.f.aq(b,m)),q,p)
s=s.$2(o,c==null?m:A.a2(r.a(B.f.aq(c,m)),q,p))}if(s==null)s=""
return s}catch(n){return""}},
k7(a,b){var s=A.kN(a,b),r=t.N,q=t.X,p=A.H(["size",s.a,"cells",s.b,"target",s.c],r,q),o=A.H(["answer",s.d],r,q)
return new A.X(p,o,A.hp(p),A.he(p,o))},
hp(a){var s=A.fx(t.f.a(a)),r=""+s.a
return r+"\xd7"+r+" \xb7 \ubaa9\ud45c \ud569 "+s.c+" \xb7 \uc815\ub2f5 "+s.d+"\uac1c"},
he(a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0
t.f.a(a1)
t.b.a(a2)
s=A.fx(a1)
r=s.a
q=280/r
p=a2==null
o=326+(p?20:50)
n=new A.a3("")
m=""+o
l=u.g+B.b.P(o)+'" viewBox="0 0 340 '+m+'">'
n.a=l
m=l+('<rect width="340" height="'+m+'" fill="#f7f8f4"/>')
n.a=m
l=""+r
n.a=m+(u.a+A.cQ(l+"\xd7"+l+" \xb7 \ubaa9\ud45c \ud569 "+s.c)+"</text>")
for(m=A.c(q-4),l=q/2,k=A.c(B.c.ap(q*0.42,10,30)),j=s.b,i=j.length,h=0;h<r;++h)for(g=46+h*q,f=A.c(g+2),e=A.c(g+l),d=h*r,c=0;c<r;++c){b=30+c*q
a=n.a+='<rect x="'+A.c(b+2)+'" y="'+f+'" width="'+m+'" height="'+m+'" rx="6" fill="#ffffff" stroke="#d5dbcf"/>'
a0=d+c
if(!(a0>=0&&a0<i))return A.h(j,a0)
n.a=a+('<text x="'+A.c(b+l)+'" y="'+e+'" text-anchor="middle" dominant-baseline="central" font-family="sans-serif" font-size="'+k+'" font-weight="800" fill="#1f2a1f">'+j[a0]+"</text>")}if(!p){p='<text x="170" y="360" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="800" fill="#2e7d32">'+A.cQ("\uc815\ub2f5 "+A.c(a2.i(0,"answer"))+"\uac1c")+"</text>"
n.a+=p}p=n.a+="</svg>"
return p.charCodeAt(0)==0?p:p}},B={}
var w=[A,J,B]
var $={}
A.eA.prototype={}
J.cn.prototype={
H(a,b){return a===b},
gB(a){return A.cA(a)},
m(a){return"Instance of '"+A.cB(a)+"'"},
gV(a){return A.as(A.eM(this))}}
J.cp.prototype={
m(a){return String(a)},
gB(a){return a?519018:218159},
gV(a){return A.as(t.y)},
$iZ:1,
$iE:1}
J.bs.prototype={
H(a,b){return null==b},
m(a){return"null"},
gB(a){return 0},
$iZ:1}
J.bv.prototype={$ia7:1}
J.ay.prototype={
gB(a){return 0},
m(a){return String(a)}}
J.cz.prototype={}
J.ba.prototype={}
J.ax.prototype={
m(a){var s=a[$.hz()]
if(s==null)s=a[$.ex()]
if(s==null)return this.b_(a)
return"JavaScript function for "+J.av(s)},
$ian:1}
J.bt.prototype={
gB(a){return 0},
m(a){return String(a)}}
J.bw.prototype={
gB(a){return 0},
m(a){return String(a)}}
J.p.prototype={
ab(a,b){return new A.ai(a,A.r(a).h("@<1>").F(b).h("ai<1,2>"))},
n(a,b){A.r(a).c.a(b)
a.$flags&1&&A.au(a,29)
a.push(b)},
a1(a,b){var s
A.r(a).h("d<1>").a(b)
a.$flags&1&&A.au(a,"addAll",2)
if(Array.isArray(b)){this.b2(a,b)
return}for(s=J.t(b);s.k();)a.push(s.gl())},
b2(a,b){var s,r
t.q.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.b(A.F(a))
for(r=0;r<s;++r)a.push(b[r])},
bh(a){a.$flags&1&&A.au(a,"clear","clear")
a.length=0},
aR(a,b,c){var s=A.r(a)
return new A.o(a,s.F(c).h("1(2)").a(b),s.h("@<1>").F(c).h("o<1,2>"))},
E(a,b){var s,r=A.aA(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.q(r,s,A.c(a[s]))
return r.join(b)},
ac(a,b,c,d){var s,r,q
d.a(b)
A.r(a).F(d).h("1(1,2)").a(c)
s=a.length
for(r=b,q=0;q<s;++q){r=c.$2(r,a[q])
if(a.length!==s)throw A.b(A.F(a))}return r},
v(a,b){if(!(b>=0&&b<a.length))return A.h(a,b)
return a[b]},
ai(a,b,c){if(b<0||b>a.length)throw A.b(A.ad(b,0,a.length,"start",null))
if(c==null)c=a.length
else if(c<b||c>a.length)throw A.b(A.ad(c,b,a.length,"end",null))
if(b===c)return A.f([],A.r(a))
return A.f(a.slice(b,c),A.r(a))},
aZ(a,b){return this.ai(a,b,null)},
gC(a){if(a.length>0)return a[0]
throw A.b(A.S())},
gJ(a){var s=a.length
if(s>0)return a[s-1]
throw A.b(A.S())},
W(a,b){var s,r
A.r(a).h("E(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.b(A.F(a))}return!1},
au(a,b){var s,r
A.r(a).h("E(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.b(A.F(a))}return!0},
a3(a,b){var s,r,q,p,o,n=A.r(a)
n.h("a(1,1)?").a(b)
a.$flags&2&&A.au(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.jb()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.bx()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.jR(b,2))
if(p>0)this.ba(a,p)},
K(a){return this.a3(a,null)},
ba(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
a2(a,b){var s,r,q,p
a.$flags&2&&A.au(a,"shuffle")
s=a.length
while(s>1){r=b.D(s);--s
q=a.length
if(!(s<q))return A.h(a,s)
p=a[s]
if(!(r>=0&&r<q))return A.h(a,r)
a[s]=a[r]
a[r]=p}},
gA(a){return a.length===0},
gU(a){return a.length!==0},
m(a){return A.ez(a,"[","]")},
ag(a,b){var s=A.f(a.slice(0),A.r(a))
return s},
a_(a){return this.ag(a,!0)},
gp(a){return new J.aI(a,a.length,A.r(a).h("aI<1>"))},
gB(a){return A.cA(a)},
gj(a){return a.length},
sj(a,b){a.$flags&1&&A.au(a,"set length","change the length of")
if(b<0)throw A.b(A.ad(b,0,null,"newLength",null))
if(b>a.length)A.r(a).c.a(null)
a.length=b},
i(a,b){if(!(b>=0&&b<a.length))throw A.b(A.e6(a,b))
return a[b]},
q(a,b,c){A.r(a).c.a(c)
a.$flags&2&&A.au(a)
if(!(b>=0&&b<a.length))throw A.b(A.e6(a,b))
a[b]=c},
$in:1,
$id:1,
$ii:1}
J.co.prototype={
bt(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.cB(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.d1.prototype={}
J.aI.prototype={
gl(){var s=this.d
return s==null?this.$ti.c.a(s):s},
k(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.w(q)
throw A.b(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iu:1}
J.b6.prototype={
X(a,b){var s
A.cP(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gad(b)
if(this.gad(a)===s)return 0
if(this.gad(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gad(a){return a===0?1/a<0:a<0},
P(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.b(A.aZ(""+a+".toInt()"))},
bf(a){var s,r
if(a>=0){if(a<=2147483647){s=a|0
return a===s?s:s+1}}else if(a>=-2147483648)return a|0
r=Math.ceil(a)
if(isFinite(r))return r
throw A.b(A.aZ(""+a+".ceil()"))},
aO(a){var s,r
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){s=a|0
return a===s?s:s-1}r=Math.floor(a)
if(isFinite(r))return r
throw A.b(A.aZ(""+a+".floor()"))},
aU(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.b(A.aZ(""+a+".round()"))},
ap(a,b,c){if(B.b.X(b,c)>0)throw A.b(A.h2(b))
if(this.X(a,b)<0)return b
if(this.X(a,c)>0)return c
return a},
u(a,b){var s
if(b>20)throw A.b(A.ad(b,0,20,"fractionDigits",null))
s=a.toFixed(b)
if(a===0&&this.gad(a))return"-"+s
return s},
m(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gB(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
t(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
if(b<0)return s-b
else return s+b},
L(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.aL(a,b)},
G(a,b){return(a|0)===a?a/b|0:this.aL(a,b)},
aL(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.b(A.aZ("Result of truncating division is "+A.c(s)+": "+A.c(a)+" ~/ "+b))},
aK(a,b){var s
if(a>0)s=this.bc(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
bc(a,b){return b>31?0:a>>>b},
gV(a){return A.as(t.H)},
$iaj:1,
$iU:1,
$iM:1}
J.br.prototype={
gaY(a){var s
if(a>0)s=1
else s=a<0?-1:a
return s},
gV(a){return A.as(t.S)},
$iZ:1,
$ia:1}
J.cq.prototype={
gV(a){return A.as(t.i)},
$iZ:1}
J.aP.prototype={
a8(a,b,c){return a.substring(b,A.ih(b,c,a.length))},
X(a,b){var s
A.Q(b)
if(a===b)s=0
else s=a<b?-1:1
return s},
m(a){return a},
gB(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gV(a){return A.as(t.N)},
gj(a){return a.length},
$iZ:1,
$iaj:1,
$ifo:1,
$ie:1}
A.aB.prototype={
gp(a){return new A.bk(J.t(this.gS()),A.j(this).h("bk<1,2>"))},
gj(a){return J.a1(this.gS())},
gA(a){return J.cS(this.gS())},
gU(a){return J.f1(this.gS())},
v(a,b){return A.j(this).y[1].a(J.ca(this.gS(),b))},
gC(a){return A.j(this).y[1].a(J.cb(this.gS()))},
gJ(a){return A.j(this).y[1].a(J.cT(this.gS()))},
m(a){return J.av(this.gS())}}
A.bk.prototype={
k(){return this.a.k()},
gl(){return this.$ti.y[1].a(this.a.gl())},
$iu:1}
A.aL.prototype={
gS(){return this.a}}
A.bV.prototype={$in:1}
A.bU.prototype={
i(a,b){return this.$ti.y[1].a(J.eZ(this.a,b))},
q(a,b,c){var s=this.$ti
J.hP(this.a,b,s.c.a(s.y[1].a(c)))},
sj(a,b){J.hU(this.a,b)},
n(a,b){var s=this.$ti
J.f_(this.a,s.c.a(s.y[1].a(b)))},
$in:1,
$ii:1}
A.ai.prototype={
ab(a,b){return new A.ai(this.a,this.$ti.h("@<1>").F(b).h("ai<1,2>"))},
gS(){return this.a}}
A.cu.prototype={
m(a){return"LateInitializationError: "+this.a}}
A.dj.prototype={}
A.n.prototype={}
A.y.prototype={
gp(a){var s=this
return new A.aS(s,s.gj(s),A.j(s).h("aS<y.E>"))},
gA(a){return this.gj(this)===0},
gC(a){if(this.gj(this)===0)throw A.b(A.S())
return this.v(0,0)},
gJ(a){var s=this
if(s.gj(s)===0)throw A.b(A.S())
return s.v(0,s.gj(s)-1)},
E(a,b){var s,r,q,p=this,o=p.gj(p)
if(b.length!==0){if(o===0)return""
s=A.c(p.v(0,0))
if(o!==p.gj(p))throw A.b(A.F(p))
for(r=s,q=1;q<o;++q){r=r+b+A.c(p.v(0,q))
if(o!==p.gj(p))throw A.b(A.F(p))}return r.charCodeAt(0)==0?r:r}else{for(q=0,r="";q<o;++q){r+=A.c(p.v(0,q))
if(o!==p.gj(p))throw A.b(A.F(p))}return r.charCodeAt(0)==0?r:r}},
O(a,b){var s,r,q,p=this
A.j(p).h("y.E(y.E,y.E)").a(b)
s=p.gj(p)
if(s===0)throw A.b(A.S())
r=p.v(0,0)
for(q=1;q<s;++q){r=b.$2(r,p.v(0,q))
if(s!==p.gj(p))throw A.b(A.F(p))}return r},
a6(a){var s,r=this,q=A.eC(A.j(r).h("y.E"))
for(s=0;s<r.gj(r);++s)q.n(0,r.v(0,s))
return q}}
A.T.prototype={
a4(a,b,c,d){var s,r=this.b
A.aV(r,"start")
s=this.c
if(s!=null){A.aV(s,"end")
if(r>s)throw A.b(A.ad(r,0,s,"start",null))}},
gb5(){var s=J.a1(this.a),r=this.c
if(r==null||r>s)return s
return r},
gbd(){var s=J.a1(this.a),r=this.b
if(r>s)return s
return r},
gj(a){var s,r=J.a1(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
v(a,b){var s=this,r=s.gbd()+b
if(b<0||r>=s.gb5())throw A.b(A.d_(b,s.gj(0),s,"index"))
return J.ca(s.a,r)},
aV(a,b){var s,r,q,p=this
A.aV(b,"count")
s=p.c
r=p.b
q=r+b
if(s==null)return A.dk(p.a,r,q,p.$ti.c)
else{if(s<q)return p
return A.dk(p.a,r,q,p.$ti.c)}},
ag(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.K(n),l=m.gj(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=p.$ti.c
return b?J.fh(0,n):J.fg(0,n)}r=A.aA(s,m.v(n,o),b,p.$ti.c)
for(q=1;q<s;++q){B.a.q(r,q,m.v(n,o+q))
if(m.gj(n)<l)throw A.b(A.F(p))}return r},
a_(a){return this.ag(0,!0)}}
A.aS.prototype={
gl(){var s=this.d
return s==null?this.$ti.c.a(s):s},
k(){var s,r=this,q=r.a,p=J.K(q),o=p.gj(q)
if(r.b!==o)throw A.b(A.F(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.v(q,s);++r.c
return!0},
$iu:1}
A.aU.prototype={
gp(a){return new A.bB(J.t(this.a),this.b,A.j(this).h("bB<1,2>"))},
gj(a){return J.a1(this.a)},
gA(a){return J.cS(this.a)},
gC(a){return this.b.$1(J.cb(this.a))},
gJ(a){return this.b.$1(J.cT(this.a))},
v(a,b){return this.b.$1(J.ca(this.a,b))}}
A.al.prototype={$in:1}
A.bB.prototype={
k(){var s=this,r=s.b
if(r.k()){s.a=s.c.$1(r.gl())
return!0}s.a=null
return!1},
gl(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iu:1}
A.o.prototype={
gj(a){return J.a1(this.a)},
v(a,b){return this.b.$1(J.ca(this.a,b))}}
A.b_.prototype={
gp(a){return new A.bS(J.t(this.a),this.b,this.$ti.h("bS<1>"))}}
A.bS.prototype={
k(){var s,r
for(s=this.a,r=this.b;s.k();)if(r.$1(s.gl()))return!0
return!1},
gl(){return this.a.gl()},
$iu:1}
A.aY.prototype={
gp(a){var s=this.a
return new A.bM(s.gp(s),this.b,A.j(this).h("bM<1>"))}}
A.bo.prototype={
gj(a){var s=this.a,r=s.gj(s)
s=this.b
if(r>s)return s
return r},
$in:1}
A.bM.prototype={
k(){if(--this.b>=0)return this.a.k()
this.b=-1
return!1},
gl(){if(this.b<0){this.$ti.c.a(null)
return null}return this.a.gl()},
$iu:1}
A.bb.prototype={
gp(a){return new A.bT(J.t(this.a),this.$ti.h("bT<1>"))}}
A.bT.prototype={
k(){var s,r
for(s=this.a,r=this.$ti.c;s.k();)if(r.b(s.gl()))return!0
return!1},
gl(){return this.$ti.c.a(this.a.gl())},
$iu:1}
A.bq.prototype={
gj(a){return J.a1(this.a)},
gA(a){return J.cS(this.a)},
gU(a){return J.f1(this.a)},
gC(a){return new A.q(this.b,J.cb(this.a))},
v(a,b){return new A.q(b+this.b,J.ca(this.a,b))},
gp(a){return new A.aO(J.t(this.a),this.b,A.j(this).h("aO<1>"))}}
A.bn.prototype={
gJ(a){var s,r=this.a,q=J.K(r),p=q.gj(r)
if(p<=0)throw A.b(A.S())
s=q.gJ(r)
if(p!==q.gj(r))throw A.b(A.F(this))
return new A.q(p-1+this.b,s)},
$in:1}
A.aO.prototype={
k(){if(++this.c>=0&&this.a.k())return!0
this.c=-2
return!1},
gl(){var s=this.c
return s>=0?new A.q(this.b+s,this.a.gl()):A.N(A.S())},
$iu:1}
A.am.prototype={
sj(a,b){throw A.b(A.aZ("Cannot change the length of a fixed-length list"))},
n(a,b){A.aa(a).h("am.E").a(b)
throw A.b(A.aZ("Cannot add to a fixed-length list"))}}
A.aW.prototype={
gj(a){return J.a1(this.a)},
v(a,b){var s=this.a,r=J.K(s)
return r.v(s,r.gj(s)-1-b)}}
A.c7.prototype={}
A.q.prototype={$r:"+(1,2)",$s:1}
A.L.prototype={$r:"+(1,2,3)",$s:2}
A.aD.prototype={$r:"+count,maxPan,maxWeight(1,2,3)",$s:3}
A.a4.prototype={$r:"+generate,preview,summary(1,2,3)",$s:4}
A.aE.prototype={$r:"+fromMarks,fromShare,size,toMarks,toShare(1,2,3,4,5)",$s:5}
A.bm.prototype={}
A.bl.prototype={
gA(a){return this.gj(this)===0},
m(a){return A.de(this)},
ga5(){return new A.be(this.bk(),A.j(this).h("be<B<1,2>>"))},
bk(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$ga5(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.gM(),o=o.gp(o),n=A.j(s),m=n.y[1],n=n.h("B<1,2>")
case 2:if(!o.k()){r=3
break}l=o.gl()
k=s.i(0,l)
r=4
return a.b=new A.B(l,k==null?m.a(k):k,n),1
case 4:r=2
break
case 3:return 0
case 1:return a.c=p.at(-1),3}}}},
$iz:1}
A.ak.prototype={
gj(a){return this.b.length},
gaH(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
Z(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
i(a,b){if(!this.Z(b))return null
return this.b[this.a[b]]},
T(a,b){var s,r,q,p
this.$ti.h("~(1,2)").a(b)
s=this.gaH()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
gM(){return new A.bW(this.gaH(),this.$ti.h("bW<1>"))}}
A.bW.prototype={
gj(a){return this.a.length},
gA(a){return 0===this.a.length},
gU(a){return 0!==this.a.length},
gp(a){var s=this.a
return new A.bX(s,s.length,this.$ti.h("bX<1>"))}}
A.bX.prototype={
gl(){var s=this.d
return s==null?this.$ti.c.a(s):s},
k(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iu:1}
A.cm.prototype={
H(a,b){if(b==null)return!1
return b instanceof A.aw&&this.a.H(0,b.a)&&A.eR(this)===A.eR(b)},
gB(a){return A.dh(this.a,A.eR(this),B.d,B.d)},
m(a){var s=B.a.E([A.as(this.$ti.c)],", ")
return this.a.m(0)+" with "+("<"+s+">")}}
A.aw.prototype={
$1(a){return this.a.$1$1(a,this.$ti.y[0])},
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$S(){return A.ko(A.e5(this.a),this.$ti)}}
A.bG.prototype={}
A.dv.prototype={
N(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
if(p==null)return null
s=Object.create(null)
r=q.b
if(r!==-1)s.arguments=p[r+1]
r=q.c
if(r!==-1)s.argumentsExpr=p[r+1]
r=q.d
if(r!==-1)s.expr=p[r+1]
r=q.e
if(r!==-1)s.method=p[r+1]
r=q.f
if(r!==-1)s.receiver=p[r+1]
return s}}
A.bF.prototype={
m(a){return"Null check operator used on a null value"}}
A.cr.prototype={
m(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.cH.prototype={
m(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.dg.prototype={
m(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.O.prototype={
m(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.hy(r==null?"unknown":r)+"'"},
$ian:1,
gbw(){return this},
$C:"$1",
$R:1,
$D:null}
A.cf.prototype={$C:"$0",$R:0}
A.cg.prototype={$C:"$2",$R:2}
A.cF.prototype={}
A.cE.prototype={
m(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.hy(s)+"'"}}
A.b5.prototype={
H(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.b5))return!1
return this.$_target===b.$_target&&this.a===b.a},
gB(a){return(A.hc(this.a)^A.cA(this.$_target))>>>0},
m(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.cB(this.a)+"'")}}
A.cC.prototype={
m(a){return"RuntimeError: "+this.a}}
A.ao.prototype={
gj(a){return this.a},
gA(a){return this.a===0},
gM(){return new A.P(this,A.j(this).h("P<1>"))},
Z(a){var s
if(typeof a=="number"&&(a&0x3fffffff)===a){s=this.c
if(s==null)return!1
return s[a]!=null}else return this.bm(a)},
bm(a){var s=this.d
if(s==null)return!1
return this.av(this.aG(s,a),a)>=0},
i(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.bn(b)},
bn(a){var s,r,q=this.d
if(q==null)return null
s=this.aG(q,a)
r=this.av(s,a)
if(r<0)return null
return s[r].b},
q(a,b,c){var s,r,q=this,p=A.j(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.aC(s==null?q.b=q.an():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.aC(r==null?q.c=q.an():r,b,c)}else q.bo(b,c)},
bo(a,b){var s,r,q,p,o=this,n=A.j(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.an()
r=o.aQ(a)
q=s[r]
if(q==null)s[r]=[o.aj(a,b)]
else{p=o.av(q,a)
if(p>=0)q[p].b=b
else q.push(o.aj(a,b))}},
aT(a,b){var s,r,q=this,p=A.j(q)
p.c.a(a)
p.h("2()").a(b)
if(q.Z(a)){s=q.i(0,a)
return s==null?p.y[1].a(s):s}r=b.$0()
q.q(0,a,r)
return r},
br(a,b){var s=this.b9(this.b,b)
return s},
T(a,b){var s,r,q=this
A.j(q).h("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.b(A.F(q))
s=s.c}},
aC(a,b,c){var s,r=A.j(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.aj(b,c)
else s.b=c},
b9(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.be(s)
delete a[b]
return s.b},
aI(){this.r=this.r+1&1073741823},
aj(a,b){var s=this,r=A.j(s),q=new A.db(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.aI()
return q},
be(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.aI()},
aQ(a){return J.V(a)&1073741823},
aG(a,b){return a[this.aQ(b)]},
av(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.ab(a[r].a,b))return r
return-1},
m(a){return A.de(this)},
an(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$ifk:1}
A.db.prototype={}
A.P.prototype={
gj(a){return this.a.a},
gA(a){return this.a.a===0},
gp(a){var s=this.a
return new A.bz(s,s.r,s.e,this.$ti.h("bz<1>"))}}
A.bz.prototype={
gl(){return this.d},
k(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.b(A.F(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iu:1}
A.az.prototype={
gj(a){return this.a.a},
gA(a){return this.a.a===0},
gp(a){var s=this.a
return new A.bA(s,s.r,s.e,this.$ti.h("bA<1>"))}}
A.bA.prototype={
gl(){return this.d},
k(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.b(A.F(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iu:1}
A.aQ.prototype={
gj(a){return this.a.a},
gA(a){return this.a.a===0},
gp(a){var s=this.a
return new A.by(s,s.r,s.e,this.$ti.h("by<1,2>"))}}
A.by.prototype={
gl(){var s=this.d
s.toString
return s},
k(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.b(A.F(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.B(s.a,s.b,r.$ti.h("B<1,2>"))
r.c=s.c
return!0}},
$iu:1}
A.ed.prototype={
$1(a){return this.a(a)},
$S:12}
A.ee.prototype={
$2(a,b){return this.a(a,b)},
$S:34}
A.ef.prototype={
$1(a){return this.a(A.Q(a))},
$S:41}
A.a_.prototype={
m(a){return this.aM(!1)},
aM(a){var s,r,q,p,o,n=this.b6(),m=this.aa(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.h(m,q)
o=m[q]
l=a?l+A.fr(o):l+A.c(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
b6(){var s,r=this.$s
while($.dC.length<=r)B.a.n($.dC,null)
s=$.dC[r]
if(s==null){s=this.b3()
B.a.q($.dC,r,s)}return s},
b3(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=t.K,j=J.d0(l,k)
for(s=0;s<l;++s)j[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.a.q(j,q,r[s])}}return A.aT(j,k)}}
A.bc.prototype={
aa(){return[this.a,this.b]},
H(a,b){if(b==null)return!1
return b instanceof A.bc&&this.$s===b.$s&&J.ab(this.a,b.a)&&J.ab(this.b,b.b)},
gB(a){return A.dh(this.$s,this.a,this.b,B.d)}}
A.aC.prototype={
aa(){return[this.a,this.b,this.c]},
H(a,b){var s=this
if(b==null)return!1
return b instanceof A.aC&&s.$s===b.$s&&J.ab(s.a,b.a)&&J.ab(s.b,b.b)&&J.ab(s.c,b.c)},
gB(a){var s=this
return A.dh(s.$s,s.a,s.b,s.c)}}
A.bd.prototype={
aa(){return this.a},
H(a,b){if(b==null)return!1
return b instanceof A.bd&&this.$s===b.$s&&A.iz(this.a,b.a)},
gB(a){return A.dh(this.$s,A.id(this.a),B.d,B.d)}}
A.bD.prototype={}
A.b8.prototype={
gj(a){return a.length},
$ibu:1}
A.bC.prototype={
q(a,b,c){A.l(c)
a.$flags&2&&A.au(a)
A.eL(b,a,a.length)
a[b]=c},
$in:1,
$id:1,
$ii:1}
A.cx.prototype={
gV(a){return B.aw},
i(a,b){A.eL(b,a,a.length)
return a[b]},
$iZ:1,
$iey:1}
A.cy.prototype={
gV(a){return B.ay},
gj(a){return a.length},
i(a,b){A.eL(b,a,a.length)
return a[b]},
$iZ:1,
$ibO:1}
A.bY.prototype={}
A.bZ.prototype={}
A.a8.prototype={
h(a){return A.c4(v.typeUniverse,this,a)},
F(a){return A.fK(v.typeUniverse,this,a)}}
A.cJ.prototype={}
A.dD.prototype={
m(a){return A.R(this.a,null)}}
A.cI.prototype={
m(a){return this.a}}
A.bf.prototype={}
A.c0.prototype={
gl(){var s=this.b
return s==null?this.$ti.c.a(s):s},
bb(a,b){var s,r,q
a=A.l(a)
b=b
s=this.a
for(;;)try{r=s(this,a,b)
return r}catch(q){b=q
a=1}},
k(){var s,r,q,p,o=this,n=null,m=0
for(;;){s=o.d
if(s!=null)try{if(s.k()){o.b=s.gl()
return!0}else o.d=null}catch(r){n=r
m=1
o.d=null}q=o.bb(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.fE
return!1}if(0>=p.length)return A.h(p,-1)
o.a=p.pop()
m=0
n=null
continue}if(2===q){m=0
n=null
continue}if(3===q){n=o.c
o.c=null
p=o.e
if(p==null||p.length===0){o.b=null
o.a=A.fE
throw n
return!1}if(0>=p.length)return A.h(p,-1)
o.a=p.pop()
m=1
continue}throw A.b(A.cD("sync*"))}return!1},
by(a){var s,r,q=this
if(a instanceof A.be){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.a.n(r,q.a)
q.a=s
return 2}else{q.d=J.t(a)
return 2}},
$iu:1}
A.be.prototype={
gp(a){return new A.c0(this.a(),this.$ti.h("c0<1>"))}}
A.a9.prototype={
b7(){return new A.a9(A.j(this).h("a9<1>"))},
gp(a){var s=this,r=new A.ar(s,s.r,A.j(s).h("ar<1>"))
r.c=s.e
return r},
gj(a){return this.a},
gA(a){return this.a===0},
gU(a){return this.a!==0},
I(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.g.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.g.a(r[b])!=null}else return this.b4(b)},
b4(a){var s=this.d
if(s==null)return!1
return this.aF(s[this.aE(a)],a)>=0},
gC(a){var s=this.e
if(s==null)throw A.b(A.cD("No elements"))
return A.j(this).c.a(s.a)},
gJ(a){var s=this.f
if(s==null)throw A.b(A.cD("No elements"))
return A.j(this).c.a(s.a)},
n(a,b){var s,r,q=this
A.j(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.aD(s==null?q.b=A.eG():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.aD(r==null?q.c=A.eG():r,b)}else return q.b1(b)},
b1(a){var s,r,q,p=this
A.j(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.eG()
r=p.aE(a)
q=s[r]
if(q==null)s[r]=[p.ao(a)]
else{if(p.aF(q,a)>=0)return!1
q.push(p.ao(a))}return!0},
aD(a,b){A.j(this).c.a(b)
if(t.g.a(a[b])!=null)return!1
a[b]=this.ao(b)
return!0},
ao(a){var s=this,r=new A.cM(A.j(s).c.a(a))
if(s.e==null)s.e=s.f=r
else s.f=s.f.b=r;++s.a
s.r=s.r+1&1073741823
return r},
aE(a){return J.V(a)&1073741823},
aF(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.ab(a[r].a,b))return r
return-1},
$ifl:1}
A.cM.prototype={}
A.ar.prototype={
gl(){var s=this.d
return s==null?this.$ti.c.a(s):s},
k(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.b(A.F(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.h("1?").a(r.a)
s.c=r.b
return!0}},
$iu:1}
A.dc.prototype={
$2(a,b){this.a.q(0,this.b.a(a),this.c.a(b))},
$S:28}
A.J.prototype={
gp(a){return new A.aS(a,this.gj(a),A.aa(a).h("aS<J.E>"))},
v(a,b){return this.i(a,b)},
gA(a){return this.gj(a)===0},
gU(a){return!this.gA(a)},
gC(a){if(this.gj(a)===0)throw A.b(A.S())
return this.i(a,0)},
gJ(a){if(this.gj(a)===0)throw A.b(A.S())
return this.i(a,this.gj(a)-1)},
W(a,b){var s,r
A.aa(a).h("E(J.E)").a(b)
s=this.gj(a)
for(r=0;r<s;++r){if(b.$1(this.i(a,r)))return!0
if(s!==this.gj(a))throw A.b(A.F(a))}return!1},
E(a,b){var s
if(this.gj(a)===0)return""
s=A.eE("",a,b)
return s.charCodeAt(0)==0?s:s},
ac(a,b,c,d){var s,r,q
d.a(b)
A.aa(a).F(d).h("1(1,J.E)").a(c)
s=this.gj(a)
for(r=b,q=0;q<s;++q){r=c.$2(r,this.i(a,q))
if(s!==this.gj(a))throw A.b(A.F(a))}return r},
n(a,b){var s
A.aa(a).h("J.E").a(b)
s=this.gj(a)
this.sj(a,s+1)
this.q(a,s,b)},
ab(a,b){return new A.ai(a,A.aa(a).h("@<J.E>").F(b).h("ai<1,2>"))},
m(a){return A.ez(a,"[","]")}}
A.Y.prototype={
T(a,b){var s,r,q,p=A.j(this)
p.h("~(Y.K,Y.V)").a(b)
for(s=this.gM(),s=s.gp(s),p=p.h("Y.V");s.k();){r=s.gl()
q=this.i(0,r)
b.$2(r,q==null?p.a(q):q)}},
gj(a){var s=this.gM()
return s.gj(s)},
gA(a){var s=this.gM()
return s.gA(s)},
m(a){return A.de(this)},
$iz:1}
A.df.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.c(a)
r.a=(r.a+=s)+": "
s=A.c(b)
r.a+=s},
$S:19}
A.c5.prototype={}
A.b7.prototype={
i(a,b){return this.a.i(0,b)},
Z(a){return this.a.Z(a)},
T(a,b){this.a.T(0,this.$ti.h("~(1,2)").a(b))},
gA(a){return this.a.a===0},
gj(a){return this.a.a},
gM(){var s=this.a
return new A.P(s,A.j(s).h("P<1>"))},
m(a){return A.de(this.a)},
ga5(){var s=this.a
return new A.aQ(s,A.j(s).h("aQ<1,2>"))},
$iz:1}
A.bP.prototype={}
A.aX.prototype={
gA(a){return this.gj(this)===0},
gU(a){return this.gj(this)!==0},
a1(a,b){var s
A.j(this).h("d<1>").a(b)
for(s=b.gp(b);s.k();)this.n(0,s.gl())},
m(a){return A.ez(this,"{","}")},
W(a,b){var s,r,q
A.j(this).h("E(1)").a(b)
for(s=this.gp(this),r=s.$ti.c;s.k();){q=s.d
if(b.$1(q==null?r.a(q):q))return!0}return!1},
gC(a){var s,r=this.gp(this)
if(!r.k())throw A.b(A.S())
s=r.d
return s==null?r.$ti.c.a(s):s},
gJ(a){var s,r,q=this.gp(this)
if(!q.k())throw A.b(A.S())
s=q.$ti.c
do{r=q.d
if(r==null)r=s.a(r)}while(q.k())
return r},
v(a,b){var s,r,q
A.aV(b,"index")
s=this.gp(this)
for(r=b;s.k();){if(r===0){q=s.d
return q==null?s.$ti.c.a(q):q}--r}throw A.b(A.d_(b,b-r,this,"index"))},
$in:1,
$id:1,
$ibH:1}
A.c_.prototype={
a6(a){var s=this.b7()
s.a1(0,this)
return s}}
A.cO.prototype={
n(a,b){this.$ti.c.a(b)
return A.iK()}}
A.bQ.prototype={
I(a,b){return this.a.I(0,b)},
gj(a){return this.a.a},
gp(a){var s=this.a
return A.iq(s,s.r,A.j(s).c)}}
A.bg.prototype={}
A.c6.prototype={}
A.cK.prototype={
i(a,b){var s,r=this.b
if(r==null)return this.c.i(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.b8(b):s}},
gj(a){return this.b==null?this.c.a:this.a9().length},
gA(a){return this.gj(0)===0},
gM(){if(this.b==null){var s=this.c
return new A.P(s,A.j(s).h("P<1>"))}return new A.cL(this)},
T(a,b){var s,r,q,p,o=this
t.cQ.a(b)
if(o.b==null)return o.c.T(0,b)
s=o.a9()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.dI(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.b(A.F(o))}},
a9(){var s=t.aL.a(this.c)
if(s==null)s=this.c=A.f(Object.keys(this.a),t.s)
return s},
b8(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.dI(this.a[a])
return this.b[a]=s}}
A.cL.prototype={
gj(a){return this.a.gj(0)},
v(a,b){var s=this.a
if(s.b==null)s=s.gM().v(0,b)
else{s=s.a9()
if(!(b>=0&&b<s.length))return A.h(s,b)
s=s[b]}return s},
gp(a){var s=this.a
if(s.b==null){s=s.gM()
s=s.gp(s)}else{s=s.a9()
s=new J.aI(s,s.length,A.r(s).h("aI<1>"))}return s}}
A.ch.prototype={}
A.ck.prototype={}
A.bx.prototype={
m(a){var s=A.cl(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+s}}
A.cs.prototype={
m(a){return"Cyclic error in JSON stringify"}}
A.d2.prototype={
aq(a,b){var s=A.jp(a,this.gbi().a)
return s},
ar(a,b){var s=A.ip(a,this.gbj().b,null)
return s},
gbj(){return B.O},
gbi(){return B.N}}
A.d4.prototype={}
A.d3.prototype={}
A.dA.prototype={
aX(a){var s,r,q,p,o,n,m=a.length
for(s=this.c,r=0,q=0;q<m;++q){p=a.charCodeAt(q)
if(p>92){if(p>=55296){o=p&64512
if(o===55296){n=q+1
n=!(n<m&&(a.charCodeAt(n)&64512)===56320)}else n=!1
if(!n)if(o===56320){o=q-1
o=!(o>=0&&(a.charCodeAt(o)&64512)===55296)}else o=!1
else o=!0
if(o){if(q>r)s.a+=B.h.a8(a,r,q)
r=q+1
o=A.C(92)
s.a+=o
o=A.C(117)
s.a+=o
o=A.C(100)
s.a+=o
o=p>>>8&15
o=A.C(o<10?48+o:87+o)
s.a+=o
o=p>>>4&15
o=A.C(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.C(o<10?48+o:87+o)
s.a+=o}}continue}if(p<32){if(q>r)s.a+=B.h.a8(a,r,q)
r=q+1
o=A.C(92)
s.a+=o
switch(p){case 8:o=A.C(98)
s.a+=o
break
case 9:o=A.C(116)
s.a+=o
break
case 10:o=A.C(110)
s.a+=o
break
case 12:o=A.C(102)
s.a+=o
break
case 13:o=A.C(114)
s.a+=o
break
default:o=A.C(117)
s.a+=o
o=A.C(48)
s.a=(s.a+=o)+o
o=p>>>4&15
o=A.C(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.C(o<10?48+o:87+o)
s.a+=o
break}}else if(p===34||p===92){if(q>r)s.a+=B.h.a8(a,r,q)
r=q+1
o=A.C(92)
s.a+=o
o=A.C(p)
s.a+=o}}if(r===0)s.a+=a
else if(r<m)s.a+=B.h.a8(a,r,m)},
ak(a){var s,r,q,p
for(s=this.a,r=s.length,q=0;q<r;++q){p=s[q]
if(a==null?p==null:a===p)throw A.b(new A.cs(a,null))}B.a.n(s,a)},
ah(a){var s,r,q,p,o=this
if(o.aW(a))return
o.ak(a)
try{s=o.b.$1(a)
if(!o.aW(s)){q=A.fi(a,null,o.gaJ())
throw A.b(q)}q=o.a
if(0>=q.length)return A.h(q,-1)
q.pop()}catch(p){r=A.eX(p)
q=A.fi(a,r,o.gaJ())
throw A.b(q)}},
aW(a){var s,r,q=this
if(typeof a=="number"){if(!isFinite(a))return!1
q.c.a+=B.c.m(a)
return!0}else if(a===!0){q.c.a+="true"
return!0}else if(a===!1){q.c.a+="false"
return!0}else if(a==null){q.c.a+="null"
return!0}else if(typeof a=="string"){s=q.c
s.a+='"'
q.aX(a)
s.a+='"'
return!0}else if(t.j.b(a)){q.ak(a)
q.bu(a)
s=q.a
if(0>=s.length)return A.h(s,-1)
s.pop()
return!0}else if(t.G.b(a)){q.ak(a)
r=q.bv(a)
s=q.a
if(0>=s.length)return A.h(s,-1)
s.pop()
return r}else return!1},
bu(a){var s,r,q=this.c
q.a+="["
s=J.ag(a)
if(s.gU(a)){this.ah(s.i(a,0))
for(r=1;r<s.gj(a);++r){q.a+=","
this.ah(s.i(a,r))}}q.a+="]"},
bv(a){var s,r,q,p,o,n,m=this,l={}
if(a.gA(a)){m.c.a+="{}"
return!0}s=a.gj(a)*2
r=A.aA(s,null,!1,t.X)
q=l.a=0
l.b=!0
a.T(0,new A.dB(l,r))
if(!l.b)return!1
p=m.c
p.a+="{"
for(o='"';q<s;q+=2,o=',"'){p.a+=o
m.aX(A.Q(r[q]))
p.a+='":'
n=q+1
if(!(n<s))return A.h(r,n)
m.ah(r[n])}p.a+="}"
return!0}}
A.dB.prototype={
$2(a,b){var s,r
if(typeof a!="string")this.a.b=!1
s=this.b
r=this.a
B.a.q(s,r.a++,a)
B.a.q(s,r.a++,b)},
$S:19}
A.dz.prototype={
gaJ(){var s=this.c.a
return s.charCodeAt(0)==0?s:s}}
A.x.prototype={}
A.cd.prototype={
m(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.cl(s)
return"Assertion failed"}}
A.bN.prototype={}
A.ah.prototype={
gam(){return"Invalid argument"+(!this.a?"(s)":"")},
gal(){return""},
m(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+p,n=s.gam()+q+o
if(!s.a)return n
return n+s.gal()+": "+A.cl(s.gaw())},
gaw(){return this.b}}
A.b9.prototype={
gaw(){return A.fP(this.b)},
gam(){return"RangeError"},
gal(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.c(q):""
else if(q==null)s=": Not greater than or equal to "+A.c(r)
else if(q>r)s=": Not in inclusive range "+A.c(r)+".."+A.c(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.c(r)
return s}}
A.bp.prototype={
gaw(){return A.l(this.b)},
gam(){return"RangeError"},
gal(){if(A.l(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gj(a){return this.f}}
A.bR.prototype={
m(a){return"Unsupported operation: "+this.a}}
A.cG.prototype={
m(a){return"UnimplementedError: "+this.a}}
A.bJ.prototype={
m(a){return"Bad state: "+this.a}}
A.cj.prototype={
m(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.cl(s)+"."}}
A.bI.prototype={
m(a){return"Stack Overflow"},
$ix:1}
A.dx.prototype={
m(a){return"Exception: "+this.a}}
A.a6.prototype={
m(a){var s=this.a,r=""!==s?"FormatException: "+s:"FormatException"
return r}}
A.d.prototype={
ab(a,b){return A.hZ(this,A.j(this).h("d.E"),b)},
O(a,b){var s,r
A.j(this).h("d.E(d.E,d.E)").a(b)
s=this.gp(this)
if(!s.k())throw A.b(A.S())
r=s.gl()
while(s.k())r=b.$2(r,s.gl())
return r},
ac(a,b,c,d){var s,r
d.a(b)
A.j(this).F(d).h("1(1,d.E)").a(c)
for(s=this.gp(this),r=b;s.k();)r=c.$2(r,s.gl())
return r},
E(a,b){var s,r,q=this.gp(this)
if(!q.k())return""
s=J.av(q.gl())
if(!q.k())return s
r=b.gA(b)
if(r){r=s
do r+=J.av(q.gl())
while(q.k())}else{r=s
do r=r+A.c(b)+J.av(q.gl())
while(q.k())}return r.charCodeAt(0)==0?r:r},
W(a,b){var s
A.j(this).h("E(d.E)").a(b)
for(s=this.gp(this);s.k();)if(b.$1(s.gl()))return!0
return!1},
gj(a){var s,r=this.gp(this)
for(s=0;r.k();)++s
return s},
gA(a){return!this.gp(this).k()},
gU(a){return!this.gA(this)},
gC(a){var s=this.gp(this)
if(!s.k())throw A.b(A.S())
return s.gl()},
gJ(a){var s,r=this.gp(this)
if(!r.k())throw A.b(A.S())
do s=r.gl()
while(r.k())
return s},
v(a,b){var s,r
A.aV(b,"index")
s=this.gp(this)
for(r=b;s.k();){if(r===0)return s.gl();--r}throw A.b(A.d_(b,b-r,this,"index"))},
m(a){return A.i6(this,"(",")")}}
A.B.prototype={
m(a){return"MapEntry("+A.c(this.a)+": "+A.c(this.b)+")"}}
A.bE.prototype={
gB(a){return A.m.prototype.gB.call(this,0)},
m(a){return"null"}}
A.m.prototype={$im:1,
H(a,b){return this===b},
gB(a){return A.cA(this)},
m(a){return"Instance of '"+A.cB(this)+"'"},
gV(a){return A.kb(this)},
toString(){return this.m(this)}}
A.a3.prototype={
gj(a){return this.a.length},
m(a){var s=this.a
return s.charCodeAt(0)==0?s:s},
$iil:1}
A.af.prototype={
Y(a){var s,r,q,p,o,n,m,l=this,k=4294967296
do{s=a>>>0
a=B.b.G(a-s,k)
r=a>>>0
a=B.b.G(a-r,k)
q=(~s>>>0)+(s<<21>>>0)
p=q>>>0
r=(~r>>>0)+((r<<21|s>>>11)>>>0)+B.b.G(q-p,k)>>>0
q=((p^(p>>>24|r<<8))>>>0)*265
s=q>>>0
r=((r^r>>>24)>>>0)*265+B.b.G(q-s,k)>>>0
q=((s^(s>>>14|r<<18))>>>0)*21
s=q>>>0
r=((r^r>>>14)>>>0)*21+B.b.G(q-s,k)>>>0
s=(s^(s>>>28|r<<4))>>>0
r=(r^r>>>28)>>>0
q=(s<<31>>>0)+s
p=q>>>0
o=B.b.G(q-p,k)
q=l.a*1037
n=l.a=q>>>0
m=l.b*1037+B.b.G(q-n,k)>>>0
l.b=m
n=(n^p)>>>0
l.a=n
o=(m^r+((r<<31|s>>>1)>>>0)+o>>>0)>>>0
l.b=o}while(a!==0)
if(o===0&&n===0)l.a=23063
l.R()
l.R()
l.R()
l.R()},
R(){var s=this,r=s.a,q=4294901760*r,p=q>>>0,o=55905*r,n=o>>>0,m=n+p+s.b
r=m>>>0
s.a=r
s.b=B.b.G(o-n+(q-p)+(m-r),4294967296)>>>0},
D(a){var s,r,q,p=this
if(a<=0||a>4294967296)throw A.b(A.ig("max must be in range 0 < max \u2264 2^32, was "+a))
s=a-1
if((a&s)>>>0===0){p.R()
return(p.a&s)>>>0}do{p.R()
r=p.a
q=r%a}while(r-q+a>=4294967296)
return q},
aS(){var s,r=this
r.R()
s=r.a
r.R()
return((s&67108863)*134217728+(r.a&134217727))/9007199254740992},
bp(){this.R()
return(this.a&1)===0},
$iie:1}
A.k.prototype={
m(a){return"Point("+this.a+", "+this.b+")"},
H(a,b){if(b==null)return!1
return b instanceof A.k&&this.a===b.a&&this.b===b.b},
gB(a){return A.fv(B.b.gB(this.a),B.b.gB(this.b),0)}}
A.aJ.prototype={
aB(a,b){var s,r=this
A:{if(0===a){s=r.a
break A}if(1===a){s=r.b
break A}if(2===a){s=b===3?r.d:r.c
break A}if(3===a){s=r.d
break A}s=A.N(new A.bp(4,!0,a,null,"Index out of range"))}return s}}
A.b4.prototype={
a0(){var s,r,q,p,o,n=A.f([],t.p)
for(s=this.a,r=s.length,q=t.t,p=0;p<s.length;s.length===r||(0,A.w)(s),++p){o=s[p]
n.push(A.f([o.a,o.b,o.c,o.d],q))}return A.H(["attribute_count",this.c,"cards",n],t.N,t.X)}}
A.cU.prototype={
$1(a){return!A.c8(a)||a<0||a>2},
$S:10}
A.e0.prototype={
$0(){return A.j6(this.a,this.b,this.c)},
$S:29}
A.dZ.prototype={
$2(a,b){var s
A.l(a)
A.l(b)
s=this.a
if(!(b>=0&&b<s.length))return A.h(s,b)
return a+s[b]},
$S:7}
A.e3.prototype={
$0(){return A.j7(this.a,this.b,this.c)},
$S:42}
A.dJ.prototype={
$1(a){return t.O.a(a).c!=null},
$S:14}
A.dK.prototype={
$2(a,b){var s=t.O
s.a(a)
s.a(b)
s=a.c!=null?1:0
return s-(b.c!=null?1:0)},
$S:21}
A.G.prototype={
aN(a){var s,r,q,p,o,n
t.L.a(a)
s=this.c
r=-(s==null?0:s)
for(s=this.a,q=s.length,p=a.length,o=0;o<q;++o){n=s[o]
if(!(n>=0&&n<p))return A.h(a,n)
r+=a[n]}for(s=this.b,q=s.length,o=0;o<q;++o){n=s[o]
if(!(n>=0&&n<p))return A.h(a,n)
r-=a[n]}return r},
bl(){var s,r,q,p=this,o=new A.cV(),n=p.d
A:{if(1===n){s=">"
break A}if(-1===n){s="<"
break A}s="="
break A}r=p.c
q=r!=null?A.c(r):o.$1(p.b)
return A.c(o.$1(p.a))+" "+s+" "+q},
gaz(){var s=B.a.E(this.a,","),r=this.c,q=r!=null?"#"+A.c(r):B.a.E(this.b,",")
return s+"|"+q},
af(){var s,r=this,q=A.ac(t.N,t.X)
q.q(0,"left",r.a)
q.q(0,"right",r.b)
q.q(0,"tilt",r.d)
s=r.c
if(s!=null)q.q(0,"constant",s)
return q}}
A.cV.prototype={
$1(a){var s
t.L.a(a)
s=A.r(a)
return new A.o(a,s.h("e(1)").a(A.jN()),s.h("o<1,e>")).E(0," + ")},
$S:11}
A.aK.prototype={
gaA(){var s=this.f
return s==null?this.d.length:s},
a0(){var s,r,q,p=this.gaA(),o=A.f([],t.d)
for(s=this.e,r=s.length,q=0;q<s.length;s.length===r||(0,A.w)(s),++q)o.push(s[q].af())
return A.H(["count",p,"max_weight",this.c,"clues",o],t.N,t.X)}}
A.cX.prototype={
$1(a){var s,r
t.O.a(a)
s=a.d
r=!1
if(s>=-1)if(s<=1){s=A.A(a.a,t.S)
B.a.a1(s,a.b)
s=B.a.au(s,new A.cW(this.a))}else s=r
else s=r
return s},
$S:14}
A.cW.prototype={
$1(a){A.l(a)
return a>=0&&a<this.a},
$S:4}
A.e1.prototype={
$0(){var s=A.f([],t.t),r=this.a,q=this.b
new A.e2(r,s,A.aA(r,0,!1,t.S),q,A.aA(q+1,!1,!1,t.y)).$1(0)
return new Uint8Array(A.iZ(s))},
$S:36}
A.e2.prototype={
$1(a){var s,r,q,p,o,n,m=this
if(a===m.a){B.a.a1(m.b,m.c)
return}for(s=m.d,r=m.e,q=m.c,p=a+1,o=r.length,n=1;n<=s;++n){if(!(n<o))return A.h(r,n)
if(r[n])continue
B.a.q(r,n,!0)
B.a.q(q,a,n)
m.$1(p)
B.a.q(r,n,!1)}},
$S:31}
A.aM.prototype={
b0(a,b){var s,r,q,p,o,n
for(s=a.a,r=s.length,q=this.a,p=q.$flags|0,o=0;o<r;++o){n=s[o]
p&2&&A.au(q)
if(!(n>=0&&n<q.length))return A.h(q,n)
q[n]=1}for(s=a.b,r=s.length,o=0;o<r;++o){n=s[o]
p&2&&A.au(q)
if(!(n>=0&&n<q.length))return A.h(q,n)
q[n]=-1}},
aP(a,b){var s,r,q,p,o,n,m=-this.b
for(s=this.a,r=s.length,q=a.length,p=0;p<r;++p){o=s[p]
n=b+p
if(!(n>=0&&n<q))return A.h(a,n)
m+=o*a[n]}return B.b.gaY(m)===this.c}}
A.e4.prototype={
$1(a){return t.h.a(a).aP(this.a,this.b)},
$S:22}
A.ci.prototype={
a0(){var s,r,q,p,o=A.f([],t.p)
for(s=this.b,r=t.t,q=0;q<s.length;++q){p=J.cb(s[q])
if(!(q<s.length))return A.h(s,q)
o.push(A.f([p,J.cT(s[q])],r))}return A.H(["size",this.a,"pairs",o],t.N,t.X)}}
A.e_.prototype={
$0(){var s,r,q,p
for(s=this.a,r=this.b,q=0;p=s.a,q<p.length;++q)B.a.q(r,p[q],q)},
$S:30}
A.dV.prototype={
$1(a){return B.b.L(A.l(a),this.a)},
$S:5}
A.dW.prototype={
$1(a){return B.b.t(A.l(a),this.a)},
$S:5}
A.cv.prototype={
ae(a,b,c,d){var s,r,q,p
this.$ti.h("1()").a(c)
s=a+"|"+b+"|"+d
r=this.b
q=r.i(0,s)
if(q!=null)return q
p=c.$0()
if(r.a>=256)r.br(0,new A.P(r,A.j(r).h("P<1>")).gC(0))
r.q(0,s,p)
return p}}
A.ec.prototype={
$0(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=A.f([],t.p)
for(s=t.t,r=0;r<3;++r){q=B.Q[r]
p=q.a
o=q.b
for(q=$.b3(),n=q.length,m=2*p,l=2*o,k=0;k<q.length;q.length===n||(0,A.w)(q),++k){j=q[k]
i=j.a
h=j.b
g=A.eK(i+p,h+o)
f=A.eK(i+m,h+l)
if(g==null||f==null)continue
j=A.eK(i,h)
j.toString
j=A.f([j,g,f],s)
B.a.K(j)
B.a.n(e,j)}}return e},
$S:13}
A.aN.prototype={
bq(){var s=this.e,r=A.r(s)
r=new A.o(s,r.h("e(1)").a(new A.cZ()),r.h("o<1,e>")).a6(0)
s=A.A(r,A.j(r).c)
B.a.K(s)
return A.H(["lines",s],t.N,t.X)}}
A.cY.prototype={
$1(a){return!A.c8(a)||a<0||a>99},
$S:10}
A.cZ.prototype={
$1(a){return J.hT(t.L.a(a),",")},
$S:11}
A.eb.prototype={
$2(a,b){var s
A.l(a)
A.l(b)
s=this.a
if(!(b>=0&&b<s.length))return A.h(s,b)
return a+s[b]},
$S:7}
A.ea.prototype={
$0(){return A.j4(this.a,this.b,this.c)},
$S:25}
A.dU.prototype={
$0(){var s,r=this
if(r.a&&r.b.D(100)<14){s=r.b.D(4)
if(!(s>=0&&s<4))return A.h(B.q,s)
return B.q[s]}return 1+r.b.D(9)},
$S:20}
A.dQ.prototype={
$2(a,b){var s
A.l(a)
A.l(b)
s=this.a
if(!(b>=0&&b<s.length))return A.h(s,b)
return a+s[b]},
$S:7}
A.dR.prototype={
$0(){return A.f([],t.p)},
$S:13}
A.dS.prototype={
$1(a){t._.a(a)
return J.a1(a.b)===this.a&&a.a>=6},
$S:26}
A.dT.prototype={
$1(a){return t._.a(a).a},
$S:44}
A.ct.prototype={
a0(){var s,r,q,p,o,n,m=this,l=m.r
l=A.A(l,A.j(l).c)
B.a.K(l)
s=A.f([],t.p)
r=m.e.ga5()
r=A.A(r,A.j(r).h("d.E"))
B.a.a3(r,new A.d9())
q=r.length
p=t.t
o=0
for(;o<r.length;r.length===q||(0,A.w)(r),++o){n=r[o]
s.push(A.f([n.a,n.b],p))}return A.H(["size",m.c,"start",m.w,"open",l,"checkpoints",s],t.N,t.X)}}
A.d9.prototype={
$2(a,b){var s=t.aS
return B.b.X(s.a(a).b,s.a(b).b)},
$S:23}
A.d5.prototype={
$1(a){return B.c.P(A.cP(a))},
$S:24}
A.d6.prototype={
$1(a){var s
A.l(a)
if(a>=0){s=this.a
s=a>=s*s}else s=!0
return s},
$S:4}
A.d7.prototype={
$1(a){A.l(a)
return a===this.a||!this.b.I(0,a)},
$S:4}
A.d8.prototype={
$1(a){A.l(a)
return a<2||a>this.a.a},
$S:4}
A.di.prototype={}
A.bK.prototype={
bs(){var s,r=this.b,q=A.r(r),p=q.h("o<1,k<a>>"),o=A.A(new A.o(r,q.h("k<a>(1)").a(new A.dp(this)),p),p.h("y.E"))
r=A.r(o)
q=r.h("a(1)")
p=r.h("o<1,a>")
s=r.h("o<1,k<a>>")
r=A.A(new A.o(o,r.h("k<a>(1)").a(new A.dq(new A.o(o,q.a(new A.dr()),p).O(0,B.e),new A.o(o,q.a(new A.ds()),p).O(0,B.e))),s),s.h("y.E"))
return A.eF(r,this.a)},
bg(a){var s=this.b,r=A.r(s),q=r.h("o<1,k<a>>")
s=A.A(new A.o(s,r.h("k<a>(1)").a(new A.dl(t.D.a(a))),q),q.h("y.E"))
return s}}
A.dm.prototype={
$1(a){return t.D.a(a).a},
$S:0}
A.dn.prototype={
$1(a){return t.D.a(a).b},
$S:0}
A.dp.prototype={
$1(a){var s=t.D
s.a(a)
return new A.k(this.a.d-1-a.b,a.a,s)},
$S:6}
A.dr.prototype={
$1(a){return t.D.a(a).a},
$S:0}
A.ds.prototype={
$1(a){return t.D.a(a).b},
$S:0}
A.dq.prototype={
$1(a){var s=t.D
s.a(a)
return new A.k(a.a-this.a,a.b-this.b,s)},
$S:6}
A.dl.prototype={
$1(a){var s,r=t.D
r.a(a)
s=this.a
return new A.k(s.a+a.a,s.b+a.b,r)},
$S:6}
A.bL.prototype={}
A.ae.prototype={}
A.cN.prototype={
D(a){var s=this.b
s=this.a?s*20077+(s*16838&32767)*65536+12345&2147483647:s*1103515245+12345&2147483647
this.b=s
return B.b.t(s,a)},
a7(a,b,c){var s,r,q,p
c.h("i<0>").a(b)
for(s=b.length-1;s>0;--s){r=this.D(s+1)
q=b.length
if(!(s<q))return A.h(b,s)
p=b[s]
if(!(r>=0&&r<q))return A.h(b,r)
b[s]=b[r]
b[r]=p}}}
A.ev.prototype={
$0(){var s=this
return A.j3(s.a,s.b,s.c,s.d)},
$S:27}
A.dL.prototype={
$2(a,b){var s,r=t.D
r.a(a)
r.a(b)
r=a.b
s=b.b
return r===s?B.b.X(a.a,b.a):B.b.X(r,s)},
$S:17}
A.dM.prototype={
$1(a){return t.D.a(a).a},
$S:0}
A.dN.prototype={
$1(a){return t.D.a(a).b},
$S:0}
A.dO.prototype={
$1(a){return t.D.a(a).b},
$S:0}
A.dP.prototype={
$1(a){var s=t.D
s.a(a)
return new A.k(a.a-this.a,a.b-this.b,s)},
$S:6}
A.dG.prototype={
$2(a,b){var s,r=t.D
r.a(a)
r.a(b)
r=a.b
s=b.b
return r===s?a.a-b.a:r-s},
$S:17}
A.dH.prototype={
$1(a){t.D.a(a)
return A.f([a.a,a.b],t.t)},
$S:37}
A.dX.prototype={
$1(a){return t.D.a(a).a},
$S:0}
A.dY.prototype={
$1(a){return t.D.a(a).b},
$S:0}
A.du.prototype={}
A.ew.prototype={
$1(a){var s=this.a,r=B.b.t(s.a*48271,2147483647)
s.a=r
return B.b.t(r,a)},
$S:5}
A.en.prototype={
$1(a){return new A.o(A.f(A.Q(a).split(","),t.s),t.bm.a(new A.el()),t.e).E(0,"-")},
$S:16}
A.el.prototype={
$1(a){return""+(A.h7(A.Q(a))+1)},
$S:16}
A.eh.prototype={
$3(a,b,c){return A.k8(A.Q(a),A.Q(b),A.l(c))},
$S:43}
A.ei.prototype={
$2(a,b){return A.kF(A.Q(a),A.Q(b))},
$S:32}
A.ej.prototype={
$3(a,b,c){return A.kz(A.Q(a),A.Q(b),A.eJ(c))},
$S:33}
A.es.prototype={
$1(a){return B.c.u(10+(B.b.t(a,this.a)+0.5)*this.b,1)},
$S:8}
A.et.prototype={
$1(a){return B.c.u(10+(B.b.L(a,this.a)+0.5)*this.b,1)},
$S:8}
A.X.prototype={
af(){var s=this
return A.H(["puzzle",s.a,"answer",s.b,"summary",s.c,"svg",s.d],t.N,t.X)}}
A.em.prototype={
$1(a){var s,r,q=$.b3()
if(!(a>=0&&a<q.length))return A.h(q,a)
s=q[a]
r=s.b
return new A.q(this.a+34*Math.sqrt(3)*(s.a+r/2),this.b+51*r)},
$S:35}
A.er.prototype={
$1(a){return B.c.u(a,1)},
$S:18}
A.eq.prototype={
$1(a){return B.c.u(a,1)},
$S:18}
A.eo.prototype={
$1(a){return 10+(B.b.t(a,this.a)+0.5)*this.b},
$S:9}
A.ep.prototype={
$1(a){return 10+(B.b.L(a,this.a)+0.5)*this.b},
$S:9}
A.e8.prototype={
$1(a){var s=this.a,r=B.b.t(s.a*48271,2147483647)
s.a=r
return B.b.t(r,a)},
$S:5}
A.eu.prototype={
$1(a){return t.r.a(a).b.length},
$S:38};(function aliases(){var s=J.ay.prototype
s.b_=s.m})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._static_1,q=hunkHelpers.installStaticTearOff
s(J,"jb","i8",39)
r(A,"jT","iX",12)
q(A,"jU",1,null,["$1$1","$1"],["fn",function(a){return A.fn(a,t.z)}],40,0)
q(A,"kx",2,null,["$1$2","$2"],["hb",function(a,b){return A.hb(a,b,t.H)}],15,0)
q(A,"kw",2,null,["$1$2","$2"],["ha",function(a,b){return A.ha(a,b,t.H)}],15,0)
r(A,"jN","jG",8)
s(A,"jD","k0",3)
r(A,"jF","hv",1)
s(A,"jE","hl",2)
s(A,"jO","k1",3)
r(A,"jQ","ht",1)
s(A,"jP","hj",2)
s(A,"kh","k2",3)
r(A,"kj","eV",1)
s(A,"ki","hi",2)
s(A,"kq","k3",3)
r(A,"ks","hs",1)
s(A,"kr","hh",2)
s(A,"kB","k4",3)
r(A,"kD","hr",1)
s(A,"kC","hg",2)
s(A,"kJ","k5",3)
r(A,"kL","hq",1)
s(A,"kK","hf",2)
s(A,"jK","k6",3)
r(A,"jM","hu",1)
s(A,"jL","hk",2)
s(A,"kO","k7",3)
r(A,"kQ","hp",1)
s(A,"kP","he",2)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.m,null)
q(A.m,[A.eA,J.cn,A.bG,J.aI,A.d,A.bk,A.x,A.dj,A.aS,A.bB,A.bS,A.bM,A.bT,A.aO,A.am,A.a_,A.b7,A.bl,A.bX,A.O,A.dv,A.dg,A.Y,A.db,A.bz,A.bA,A.by,A.a8,A.cJ,A.dD,A.c0,A.aX,A.cM,A.ar,A.J,A.c5,A.cO,A.ch,A.ck,A.dA,A.bI,A.dx,A.a6,A.B,A.bE,A.a3,A.af,A.k,A.aJ,A.b4,A.G,A.aK,A.aM,A.ci,A.cv,A.aN,A.ct,A.di,A.bK,A.bL,A.ae,A.cN,A.du,A.X])
q(J.cn,[J.cp,J.bs,J.bv,J.bt,J.bw,J.b6,J.aP])
q(J.bv,[J.ay,J.p,A.bD])
q(J.ay,[J.cz,J.ba,J.ax])
r(J.co,A.bG)
r(J.d1,J.p)
q(J.b6,[J.br,J.cq])
q(A.d,[A.aB,A.n,A.aU,A.b_,A.aY,A.bb,A.bq,A.bW,A.be])
q(A.aB,[A.aL,A.c7])
r(A.bV,A.aL)
r(A.bU,A.c7)
r(A.ai,A.bU)
q(A.x,[A.cu,A.bN,A.cr,A.cH,A.cC,A.cI,A.bx,A.cd,A.ah,A.bR,A.cG,A.bJ,A.cj])
q(A.n,[A.y,A.P,A.az,A.aQ])
q(A.y,[A.T,A.o,A.aW,A.cL])
r(A.al,A.aU)
r(A.bo,A.aY)
r(A.bn,A.bq)
q(A.a_,[A.bc,A.aC,A.bd])
r(A.q,A.bc)
q(A.aC,[A.L,A.aD,A.a4])
r(A.aE,A.bd)
r(A.bg,A.b7)
r(A.bP,A.bg)
r(A.bm,A.bP)
r(A.ak,A.bl)
q(A.O,[A.cm,A.cf,A.cg,A.cF,A.ed,A.ef,A.cU,A.dJ,A.cV,A.cX,A.cW,A.e2,A.e4,A.dV,A.dW,A.cY,A.cZ,A.dS,A.dT,A.d5,A.d6,A.d7,A.d8,A.dm,A.dn,A.dp,A.dr,A.ds,A.dq,A.dl,A.dM,A.dN,A.dO,A.dP,A.dH,A.dX,A.dY,A.ew,A.en,A.el,A.eh,A.ej,A.es,A.et,A.em,A.er,A.eq,A.eo,A.ep,A.e8,A.eu])
r(A.aw,A.cm)
r(A.bF,A.bN)
q(A.cF,[A.cE,A.b5])
q(A.Y,[A.ao,A.cK])
q(A.cg,[A.ee,A.dc,A.df,A.dB,A.dZ,A.dK,A.eb,A.dQ,A.d9,A.dL,A.dG,A.ei])
r(A.b8,A.bD)
r(A.bY,A.b8)
r(A.bZ,A.bY)
r(A.bC,A.bZ)
q(A.bC,[A.cx,A.cy])
r(A.bf,A.cI)
q(A.aX,[A.c_,A.c6])
r(A.a9,A.c_)
r(A.bQ,A.c6)
r(A.cs,A.bx)
r(A.d2,A.ch)
q(A.ck,[A.d4,A.d3])
r(A.dz,A.dA)
q(A.ah,[A.b9,A.bp])
q(A.cf,[A.e0,A.e3,A.e1,A.e_,A.ec,A.ea,A.dU,A.dR,A.ev])
s(A.c7,A.J)
s(A.bY,A.J)
s(A.bZ,A.am)
s(A.bg,A.c5)
s(A.c6,A.cO)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{a:"int",U:"double",M:"num",e:"String",E:"bool",bE:"Null",i:"List",m:"Object",z:"Map",a7:"JSObject"},mangledNames:{},types:["a(k<a>)","e(z<e,m?>)","e(z<e,m?>,z<e,m?>?)","X(e,a)","E(a)","a(a)","k<a>(k<a>)","a(a,a)","e(a)","U(a)","E(@)","e(i<a>)","@(@)","i<i<a>>()","E(G)","0^(0^,0^)<M>","e(e)","a(k<a>,k<a>)","e(U)","~(m?,m?)","a()","a(G,G)","E(aM)","a(B<a,a>,B<a,a>)","a(m?)","aN()","E(B<a,i<i<a>>>)","ae()","~(@,@)","b4()","~()","~(a)","e(e,e)","e(e,e,e?)","@(@,e)","+(U,U)(a)","bO()","i<a>(k<a>)","a(ae)","a(@,@)","i<0^>(d<@>)<m?>","@(e)","aK()","e(e,e,a)","a(B<a,i<i<a>>>)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.q&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.L&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;count,maxPan,maxWeight":(a,b,c)=>d=>d instanceof A.aD&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;generate,preview,summary":(a,b,c)=>d=>d instanceof A.a4&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"5;fromMarks,fromShare,size,toMarks,toShare":a=>b=>b instanceof A.aE&&A.ky(a,b.a)}}
A.iH(v.typeUniverse,JSON.parse('{"cz":"ay","ba":"ay","ax":"ay","cp":{"E":[],"Z":[]},"bs":{"Z":[]},"bv":{"a7":[]},"ay":{"a7":[]},"p":{"i":["1"],"n":["1"],"a7":[],"d":["1"]},"co":{"bG":[]},"d1":{"p":["1"],"i":["1"],"n":["1"],"a7":[],"d":["1"]},"aI":{"u":["1"]},"b6":{"U":[],"M":[],"aj":["M"]},"br":{"U":[],"a":[],"M":[],"aj":["M"],"Z":[]},"cq":{"U":[],"M":[],"aj":["M"],"Z":[]},"aP":{"e":[],"aj":["e"],"fo":[],"Z":[]},"aB":{"d":["2"]},"bk":{"u":["2"]},"aL":{"aB":["1","2"],"d":["2"],"d.E":"2"},"bV":{"aL":["1","2"],"aB":["1","2"],"n":["2"],"d":["2"],"d.E":"2"},"bU":{"J":["2"],"i":["2"],"aB":["1","2"],"n":["2"],"d":["2"]},"ai":{"bU":["1","2"],"J":["2"],"i":["2"],"aB":["1","2"],"n":["2"],"d":["2"],"J.E":"2","d.E":"2"},"cu":{"x":[]},"n":{"d":["1"]},"y":{"n":["1"],"d":["1"]},"T":{"y":["1"],"n":["1"],"d":["1"],"y.E":"1","d.E":"1"},"aS":{"u":["1"]},"aU":{"d":["2"],"d.E":"2"},"al":{"aU":["1","2"],"n":["2"],"d":["2"],"d.E":"2"},"bB":{"u":["2"]},"o":{"y":["2"],"n":["2"],"d":["2"],"y.E":"2","d.E":"2"},"b_":{"d":["1"],"d.E":"1"},"bS":{"u":["1"]},"aY":{"d":["1"],"d.E":"1"},"bo":{"aY":["1"],"n":["1"],"d":["1"],"d.E":"1"},"bM":{"u":["1"]},"bb":{"d":["1"],"d.E":"1"},"bT":{"u":["1"]},"bq":{"d":["+(a,1)"],"d.E":"+(a,1)"},"bn":{"bq":["1"],"n":["+(a,1)"],"d":["+(a,1)"],"d.E":"+(a,1)"},"aO":{"u":["+(a,1)"]},"aW":{"y":["1"],"n":["1"],"d":["1"],"y.E":"1","d.E":"1"},"q":{"bc":[],"a_":[]},"L":{"aC":[],"a_":[]},"aD":{"aC":[],"a_":[]},"a4":{"aC":[],"a_":[]},"aE":{"bd":[],"a_":[]},"bm":{"bP":["1","2"],"bg":["1","2"],"b7":["1","2"],"c5":["1","2"],"z":["1","2"]},"bl":{"z":["1","2"]},"ak":{"bl":["1","2"],"z":["1","2"]},"bW":{"d":["1"],"d.E":"1"},"bX":{"u":["1"]},"cm":{"O":[],"an":[]},"aw":{"O":[],"an":[]},"bF":{"x":[]},"cr":{"x":[]},"cH":{"x":[]},"O":{"an":[]},"cf":{"O":[],"an":[]},"cg":{"O":[],"an":[]},"cF":{"O":[],"an":[]},"cE":{"O":[],"an":[]},"b5":{"O":[],"an":[]},"cC":{"x":[]},"ao":{"Y":["1","2"],"fk":["1","2"],"z":["1","2"],"Y.K":"1","Y.V":"2"},"P":{"n":["1"],"d":["1"],"d.E":"1"},"bz":{"u":["1"]},"az":{"n":["1"],"d":["1"],"d.E":"1"},"bA":{"u":["1"]},"aQ":{"n":["B<1,2>"],"d":["B<1,2>"],"d.E":"B<1,2>"},"by":{"u":["B<1,2>"]},"bc":{"a_":[]},"aC":{"a_":[]},"bd":{"a_":[]},"bD":{"a7":[]},"b8":{"bu":["1"],"a7":[]},"bC":{"J":["a"],"i":["a"],"bu":["a"],"n":["a"],"a7":[],"d":["a"],"am":["a"]},"cx":{"ey":[],"J":["a"],"i":["a"],"bu":["a"],"n":["a"],"a7":[],"d":["a"],"am":["a"],"Z":[],"J.E":"a","am.E":"a"},"cy":{"bO":[],"J":["a"],"i":["a"],"bu":["a"],"n":["a"],"a7":[],"d":["a"],"am":["a"],"Z":[],"J.E":"a","am.E":"a"},"cI":{"x":[]},"bf":{"x":[]},"c0":{"u":["1"]},"be":{"d":["1"],"d.E":"1"},"a9":{"aX":["1"],"fl":["1"],"bH":["1"],"n":["1"],"d":["1"]},"ar":{"u":["1"]},"Y":{"z":["1","2"]},"b7":{"z":["1","2"]},"bP":{"bg":["1","2"],"b7":["1","2"],"c5":["1","2"],"z":["1","2"]},"aX":{"bH":["1"],"n":["1"],"d":["1"]},"c_":{"aX":["1"],"bH":["1"],"n":["1"],"d":["1"]},"bQ":{"aX":["1"],"cO":["1"],"bH":["1"],"n":["1"],"d":["1"]},"cK":{"Y":["e","@"],"z":["e","@"],"Y.K":"e","Y.V":"@"},"cL":{"y":["e"],"n":["e"],"d":["e"],"y.E":"e","d.E":"e"},"bx":{"x":[]},"cs":{"x":[]},"U":{"M":[],"aj":["M"]},"a":{"M":[],"aj":["M"]},"i":{"n":["1"],"d":["1"]},"M":{"aj":["M"]},"bH":{"n":["1"],"d":["1"]},"e":{"aj":["e"],"fo":[]},"cd":{"x":[]},"bN":{"x":[]},"ah":{"x":[]},"b9":{"x":[]},"bp":{"x":[]},"bR":{"x":[]},"cG":{"x":[]},"bJ":{"x":[]},"cj":{"x":[]},"bI":{"x":[]},"a3":{"il":[]},"af":{"ie":[]},"ey":{"i":["a"],"n":["a"],"d":["a"]},"bO":{"i":["a"],"n":["a"],"d":["a"]}}'))
A.iG(v.typeUniverse,JSON.parse('{"c7":2,"b8":1,"c_":1,"c6":1,"ch":2,"ck":2}'))
var u={e:'" dy=".35em" text-anchor="middle" font-family="sans-serif" font-size="',g:'<svg xmlns="http://www.w3.org/2000/svg" width="340" height="',k:'<svg xmlns="http://www.w3.org/2000/svg" width="340" height="340" viewBox="0 0 340 340">',c:'<svg xmlns="http://www.w3.org/2000/svg" width="340" height="340" viewBox="0 0 340 340"><rect width="340" height="340" fill="#f7f8f4"/>',a:'<text x="170" y="28" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="700" fill="#1f2a1f">'}
var t=(function rtii(){var s=A.at
return{A:s("aJ"),O:s("G"),c:s("aj<@>"),h:s("aM"),Q:s("n<@>"),C:s("x"),Z:s("an"),v:s("aw<a>"),V:s("d<@>"),k:s("p<aJ>"),J:s("p<G>"),w:s("p<aM>"),M:s("p<i<i<i<a>>>>"),o:s("p<i<i<a>>>"),p:s("p<i<a>>"),d:s("p<z<e,m?>>"),U:s("p<k<a>>"),x:s("p<+(k<a>,a)>"),n:s("p<+(a,a)>"),s:s("p<e>"),R:s("p<ae>"),Y:s("p<bK>"),q:s("p<@>"),t:s("p<a>"),T:s("bs"),m:s("a7"),a:s("ax"),E:s("bu<@>"),B:s("i<i<a>>"),j:s("i<@>"),L:s("i<a>"),W:s("i<m?>"),aS:s("B<a,a>"),_:s("B<a,i<i<a>>>"),G:s("z<@,@>"),f:s("z<e,m?>"),e:s("o<e,e>"),bB:s("o<i<a>,@>"),cm:s("o<k<a>,a>"),P:s("bE"),K:s("m"),D:s("k<a>"),cY:s("kV"),F:s("+()"),bu:s("+(k<a>,a)"),cE:s("bH<k<a>>"),N:s("e"),bm:s("e(e)"),aI:s("T<aJ>"),ce:s("T<e>"),r:s("ae"),bg:s("bK"),ac:s("bL"),bW:s("Z"),cr:s("ba"),c2:s("bQ<a>"),b8:s("b_<G>"),bT:s("bb<G>"),y:s("E"),bX:s("E(G)"),i:s("U"),z:s("@"),ap:s("@(i<a>)"),S:s("a"),l:s("a(k<a>)"),bG:s("G?"),bc:s("fe<bE>?"),aQ:s("a7?"),aL:s("i<@>?"),b:s("z<e,m?>?"),X:s("m?"),aD:s("e?"),g:s("cM?"),u:s("E?"),dd:s("U?"),I:s("a?"),ae:s("M?"),H:s("M"),cQ:s("~(e,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.K=J.cn.prototype
B.a=J.p.prototype
B.b=J.br.prototype
B.c=J.b6.prototype
B.h=J.aP.prototype
B.L=J.ax.prototype
B.M=J.bv.prototype
B.w=J.cz.prototype
B.m=J.ba.prototype
B.x=new A.aw(A.jU(),t.v)
B.j=new A.aw(A.kw(),t.v)
B.e=new A.aw(A.kx(),t.v)
B.n=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.y=function() {
  var toStringFunction = Object.prototype.toString;
  function getTag(o) {
    var s = toStringFunction.call(o);
    return s.substring(8, s.length - 1);
  }
  function getUnknownTag(object, tag) {
    if (/^HTML[A-Z].*Element$/.test(tag)) {
      var name = toStringFunction.call(object);
      if (name == "[object Object]") return null;
      return "HTMLElement";
    }
  }
  function getUnknownTagGenericBrowser(object, tag) {
    if (object instanceof HTMLElement) return "HTMLElement";
    return getUnknownTag(object, tag);
  }
  function prototypeForTag(tag) {
    if (typeof window == "undefined") return null;
    if (typeof window[tag] == "undefined") return null;
    var constructor = window[tag];
    if (typeof constructor != "function") return null;
    return constructor.prototype;
  }
  function discriminator(tag) { return null; }
  var isBrowser = typeof HTMLElement == "function";
  return {
    getTag: getTag,
    getUnknownTag: isBrowser ? getUnknownTagGenericBrowser : getUnknownTag,
    prototypeForTag: prototypeForTag,
    discriminator: discriminator };
}
B.D=function(getTagFallback) {
  return function(hooks) {
    if (typeof navigator != "object") return hooks;
    var userAgent = navigator.userAgent;
    if (typeof userAgent != "string") return hooks;
    if (userAgent.indexOf("DumpRenderTree") >= 0) return hooks;
    if (userAgent.indexOf("Chrome") >= 0) {
      function confirm(p) {
        return typeof window == "object" && window[p] && window[p].name == p;
      }
      if (confirm("Window") && confirm("HTMLElement")) return hooks;
    }
    hooks.getTag = getTagFallback;
  };
}
B.z=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.C=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Firefox") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "GeoGeolocation": "Geolocation",
    "Location": "!Location",
    "WorkerMessageEvent": "MessageEvent",
    "XMLDocument": "!Document"};
  function getTagFirefox(o) {
    var tag = getTag(o);
    return quickMap[tag] || tag;
  }
  hooks.getTag = getTagFirefox;
}
B.B=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Trident/") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "HTMLDDElement": "HTMLElement",
    "HTMLDTElement": "HTMLElement",
    "HTMLPhraseElement": "HTMLElement",
    "Position": "Geoposition"
  };
  function getTagIE(o) {
    var tag = getTag(o);
    var newTag = quickMap[tag];
    if (newTag) return newTag;
    if (tag == "Object") {
      if (window.DataView && (o instanceof window.DataView)) return "DataView";
    }
    return tag;
  }
  function prototypeForTagIE(tag) {
    var constructor = window[tag];
    if (constructor == null) return null;
    return constructor.prototype;
  }
  hooks.getTag = getTagIE;
  hooks.prototypeForTag = prototypeForTagIE;
}
B.A=function(hooks) {
  var getTag = hooks.getTag;
  var prototypeForTag = hooks.prototypeForTag;
  function getTagFixed(o) {
    var tag = getTag(o);
    if (tag == "Document") {
      if (!!o.xmlVersion) return "!Document";
      return "!HTMLDocument";
    }
    return tag;
  }
  function prototypeForTagFixed(tag) {
    if (tag == "Document") return null;
    return prototypeForTag(tag);
  }
  hooks.getTag = getTagFixed;
  hooks.prototypeForTag = prototypeForTagFixed;
}
B.o=function(hooks) { return hooks; }

B.f=new A.d2()
B.d=new A.dj()
B.E=new A.a6("invalid symmetry_puzzle puzzle")
B.F=new A.a6("knight_tour puzzle_data")
B.G=new A.a6("Invalid attribute set puzzle")
B.H=new A.a6("Invalid hexagon sum puzzle")
B.I=new A.a6("Invalid attribute set card")
B.p=new A.a6("invalid symmetry_puzzle piece")
B.k=new A.a6("color_link puzzle_data")
B.J=new A.a6("invalid balance_scale puzzle")
B.N=new A.d3(null)
B.O=new A.d4(null)
B.q=s([0,10,11,12],t.t)
B.r=s(["#f26b3a","#3e7bd6","#2e9e5b","#e2b228","#8a5cd0","#e0609b","#2ba6a0","#9a6b45","#5b6b86","#d64545"],t.s)
B.t=s(["#536BA2","#3E8E5E","#D77651"],t.s)
B.a_=new A.q(1,2)
B.a2=new A.q(2,1)
B.a4=new A.q(2,-1)
B.a1=new A.q(1,-2)
B.a9=new A.q(-1,-2)
B.ab=new A.q(-2,-1)
B.aa=new A.q(-2,1)
B.a8=new A.q(-1,2)
B.P=s([B.a_,B.a2,B.a4,B.a1,B.a9,B.ab,B.aa,B.a8],t.n)
B.l=s([],t.t)
B.Z=new A.q(1,0)
B.Y=new A.q(0,1)
B.a0=new A.q(1,-1)
B.Q=s([B.Z,B.Y,B.a0],t.n)
B.W=new A.k(1,0,t.D)
B.X=new A.k(-1,0,t.D)
B.U=new A.k(0,1,t.D)
B.V=new A.k(0,-1,t.D)
B.u=s([B.W,B.X,B.U,B.V],t.U)
B.v=s(["#7fb069","#e6aa68","#6c9bd2","#d67ab1","#c9b458","#8f7fd1","#5bb3a8","#d9705f"],t.s)
B.T={attribute_set:0,balance_scale:1,color_link:2,hexagon_sum:3,knight_tour:4,rectangle_count:5,symmetry_puzzle:6,target_sum_rectangles:7}
B.ao=new A.a4(A.jD(),A.jE(),A.jF())
B.ap=new A.a4(A.jK(),A.jL(),A.jM())
B.aq=new A.a4(A.jO(),A.jP(),A.jQ())
B.ar=new A.a4(A.kh(),A.ki(),A.kj())
B.as=new A.a4(A.kq(),A.kr(),A.ks())
B.at=new A.a4(A.kB(),A.kC(),A.kD())
B.au=new A.a4(A.kJ(),A.kK(),A.kL())
B.av=new A.a4(A.kO(),A.kP(),A.kQ())
B.i=new A.ak(B.T,[B.ao,B.ap,B.aq,B.ar,B.as,B.at,B.au,B.av],A.at("ak<e,+generate,preview,summary(X(e,a),e(z<e,m?>,z<e,m?>?),e(z<e,m?>))>"))
B.S={}
B.R=new A.ak(B.S,[],A.at("ak<a,bL>"))
B.a3=new A.q(2,3)
B.a5=new A.q(4,6)
B.a6=new A.q(6,8)
B.a7=new A.q(8,12)
B.ac=new A.L(12,3,149131)
B.ad=new A.L(12,4,223661)
B.ae=new A.L(15,4,297678)
B.af=new A.L(3,8,13)
B.ag=new A.L(4,10,47)
B.ah=new A.L(4,9,29)
B.ai=new A.L(5,11,71)
B.aj=new A.L(5,5,4)
B.ak=new A.L(6,6,5)
B.al=new A.L(7,7,6)
B.am=new A.L(8,9,7)
B.an=new A.L(9,3,79225)
B.aw=A.eW("ey")
B.ax=A.eW("m")
B.ay=A.eW("bO")})();(function staticFields(){$.dy=null
$.a0=A.f([],A.at("p<m>"))
$.fp=null
$.f7=null
$.f6=null
$.h6=null
$.h1=null
$.hm=null
$.e7=null
$.eg=null
$.eS=null
$.dC=A.f([],A.at("p<i<m>?>"))
$.iR=A.ac(t.S,A.at("bO"))})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"kU","hz",()=>A.e9("_$dart_dartClosure"))
s($,"kT","ex",()=>A.e9("_$dart_dartClosure_dartJSInterop"))
s($,"la","hO",()=>A.f([new J.co()],A.at("p<bG>")))
s($,"kW","hA",()=>A.aq(A.dw({
toString:function(){return"$receiver$"}})))
s($,"kX","hB",()=>A.aq(A.dw({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"kY","hC",()=>A.aq(A.dw(null)))
s($,"kZ","hD",()=>A.aq(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"l1","hG",()=>A.aq(A.dw(void 0)))
s($,"l2","hH",()=>A.aq(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"l0","hF",()=>A.aq(A.fy(null)))
s($,"l_","hE",()=>A.aq(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"l4","hJ",()=>A.aq(A.fy(void 0)))
s($,"l3","hI",()=>A.aq(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"l5","cR",()=>A.hc(B.ax))
s($,"l7","hN",()=>A.da(A.at("b4")))
s($,"l8","hM",()=>A.da(A.at("aK")))
s($,"lb","b3",()=>{var r,q,p=A.f([],t.n)
for(r=-2;r<=2;++r)for(q=-2;q<=2;++q)if(Math.abs(q+r)<=2)p.push(new A.q(q,r))
return p})
s($,"lc","eY",()=>new A.ec().$0())
s($,"l6","hK",()=>A.da(A.at("aN")))
s($,"l9","hL",()=>A.da(t.r))})();(function nativeSupport(){!function(){var s=function(a){var m={}
m[a]=1
return Object.keys(hunkHelpers.convertToFastObject(m))[0]}
v.getIsolateTag=function(a){return s("___dart_"+a+v.isolateTag)}
var r="___dart_isolate_tags_"
var q=Object[r]||(Object[r]=Object.create(null))
var p="_ZxYxX"
for(var o=0;;o++){var n=s(p+"_"+o+"_")
if(!(n in q)){q[n]=1
v.isolateTag=n
break}}v.dispatchPropertyName=v.getIsolateTag("dispatch_record")}()
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBufferView:A.bD,Int8Array:A.cx,Uint8Array:A.cy})
hunkHelpers.setOrUpdateLeafTags({ArrayBufferView:false,Int8Array:true,Uint8Array:false})
A.b8.$nativeSuperclassTag="ArrayBufferView"
A.bY.$nativeSuperclassTag="ArrayBufferView"
A.bZ.$nativeSuperclassTag="ArrayBufferView"
A.bC.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$0=function(){return this()}
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$1$0=function(){return this()}
Function.prototype.$1$2=function(a,b){return this(a,b)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var s=document.scripts
function onLoad(b){for(var q=0;q<s.length;++q){s[q].removeEventListener("load",onLoad,false)}a(b.target)}for(var r=0;r<s.length;++r){s[r].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var s=A.ku
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()