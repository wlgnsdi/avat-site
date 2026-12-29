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
if(a[b]!==s){A.r5(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.c(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.iP(b)
return new s(c,this)}:function(){if(s===null)s=A.iP(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.iP(a).prototype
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
iX(a,b,c,d){return{i:a,p:b,e:c,x:d}},
hG(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.iT==null){A.pB()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.d(A.jL("Return interceptor for "+A.e(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.f5
if(o==null)o=$.f5=A.hF(n)
p=q[o]}if(p!=null)return p
p=A.pX(a)
if(p!=null)return p
if(typeof a=="function")return B.at
s=Object.getPrototypeOf(a)
if(s==null)return B.a8
if(s===Object.prototype)return B.a8
if(typeof q=="function"){o=$.f5
if(o==null)o=$.f5=A.hF(n)
Object.defineProperty(q,o,{value:B.R,enumerable:false,writable:true,configurable:true})
return B.R}return B.R},
jq(a,b){if(a<0||a>4294967295)throw A.d(A.ay(a,0,4294967295,"length",null))
return J.mf(new Array(a),b)},
is(a,b){if(a<0)throw A.d(A.bP("Length must be a non-negative integer: "+a))
return A.c(new Array(a),b.h("p<0>"))},
a2(a,b){if(a<0)throw A.d(A.bP("Length must be a non-negative integer: "+a))
return A.c(new Array(a),b.h("p<0>"))},
mf(a,b){var s=A.c(a,b.h("p<0>"))
s.$flags=1
return s},
mg(a,b){var s=t.e8
return J.lX(s.a(a),s.a(b))},
b9(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.bU.prototype
return J.cs.prototype}if(typeof a=="string")return J.bu.prototype
if(a==null)return J.cr.prototype
if(typeof a=="boolean")return J.dJ.prototype
if(Array.isArray(a))return J.p.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aX.prototype
if(typeof a=="symbol")return J.bY.prototype
if(typeof a=="bigint")return J.bW.prototype
return a}if(a instanceof A.v)return a
return J.hG(a)},
E(a){if(typeof a=="string")return J.bu.prototype
if(a==null)return a
if(Array.isArray(a))return J.p.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aX.prototype
if(typeof a=="symbol")return J.bY.prototype
if(typeof a=="bigint")return J.bW.prototype
return a}if(a instanceof A.v)return a
return J.hG(a)},
ad(a){if(a==null)return a
if(Array.isArray(a))return J.p.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aX.prototype
if(typeof a=="symbol")return J.bY.prototype
if(typeof a=="bigint")return J.bW.prototype
return a}if(a instanceof A.v)return a
return J.hG(a)},
pq(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.bU.prototype
return J.cs.prototype}if(a==null)return a
if(!(a instanceof A.v))return J.bH.prototype
return a},
pr(a){if(typeof a=="number")return J.bV.prototype
if(typeof a=="string")return J.bu.prototype
if(a==null)return a
if(!(a instanceof A.v))return J.bH.prototype
return a},
kB(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.aX.prototype
if(typeof a=="symbol")return J.bY.prototype
if(typeof a=="bigint")return J.bW.prototype
return a}if(a instanceof A.v)return a
return J.hG(a)},
V(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.b9(a).N(a,b)},
j4(a){if(typeof a=="number")return-a
return J.pq(a).bH(a)},
bo(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.pF(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.E(a).i(a,b)},
lT(a,b,c){return J.ad(a).n(a,b,c)},
ip(a,b){return J.ad(a).k(a,b)},
j5(a,b){return J.ad(a).X(a,b)},
lU(a,b,c){return J.kB(a).bq(a,b,c)},
lV(a,b,c){return J.kB(a).br(a,b,c)},
lW(a,b){return J.ad(a).aF(a,b)},
lX(a,b){return J.pr(a).Y(a,b)},
lY(a,b){return J.E(a).q(a,b)},
dt(a,b){return J.ad(a).G(a,b)},
lZ(a,b){return J.ad(a).S(a,b)},
du(a){return J.ad(a).gA(a)},
ao(a){return J.b9(a).gL(a)},
ed(a){return J.E(a).gH(a)},
j6(a){return J.ad(a).ga4(a)},
n(a){return J.ad(a).gv(a)},
dv(a){return J.ad(a).gP(a)},
W(a){return J.E(a).gm(a)},
m_(a){return J.b9(a).ga_(a)},
m0(a,b){return J.ad(a).B(a,b)},
m1(a,b){return J.E(a).sm(a,b)},
ee(a,b){return J.ad(a).W(a,b)},
ba(a){return J.b9(a).t(a)},
m2(a,b){return J.ad(a).av(a,b)},
dH:function dH(){},
dJ:function dJ(){},
cr:function cr(){},
ct:function ct(){},
be:function be(){},
dS:function dS(){},
bH:function bH(){},
aX:function aX(){},
bW:function bW(){},
bY:function bY(){},
p:function p(a){this.$ti=a},
dI:function dI(){},
en:function en(a){this.$ti=a},
bp:function bp(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bV:function bV(){},
bU:function bU(){},
cs:function cs(){},
bu:function bu(){}},A={it:function it(){},
jg(a,b,c){if(t.Q.b(a))return new A.cZ(a,b.h("@<0>").O(c).h("cZ<1,2>"))
return new A.br(a,b.h("@<0>").O(c).h("br<1,2>"))},
mm(a){return new A.bZ("Field '"+a+"' has not been initialized.")},
ml(a){return new A.bZ("Field '"+a+"' has already been initialized.")},
b1(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
f0(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
jG(a,b,c){return A.f0(A.b1(A.b1(c,a),b))},
bL(a,b,c){return a},
iU(a){var s,r
for(s=$.au.length,r=0;r<s;++r)if(a===$.au[r])return!0
return!1},
at(a,b,c,d){A.aO(b,"start")
if(c!=null){A.aO(c,"end")
if(b>c)A.t(A.ay(b,0,c,"start",null))}return new A.a_(a,b,c,d.h("a_<0>"))},
jH(a,b,c){var s="takeCount"
A.j7(b,s,t.S)
A.aO(b,s)
if(t.Q.b(a))return new A.cj(a,b,c.h("cj<0>"))
return new A.bG(a,b,c.h("bG<0>"))},
jF(a,b,c){if(t.Q.b(a)){A.dk(b)
return void 1}A.dk(b)
return void 1},
dk(a){A.j7(a,"count",t.S)
A.aO(a,"count")
return a},
aq(a,b,c){return new A.ci(a,b,c.h("ci<0>"))},
B(){return new A.c3("No element")},
md(){return new A.c3("Too many elements")},
bi:function bi(){},
cf:function cf(a,b){this.a=a
this.$ti=b},
br:function br(a,b){this.a=a
this.$ti=b},
cZ:function cZ(a,b){this.a=a
this.$ti=b},
cY:function cY(){},
aS:function aS(a,b){this.a=a
this.$ti=b},
bZ:function bZ(a){this.a=a},
eQ:function eQ(){},
w:function w(){},
D:function D(){},
a_:function a_(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
ar:function ar(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
by:function by(a,b,c){this.a=a
this.b=b
this.$ti=c},
aU:function aU(a,b,c){this.a=a
this.b=b
this.$ti=c},
cC:function cC(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
z:function z(a,b,c){this.a=a
this.b=b
this.$ti=c},
L:function L(a,b,c){this.a=a
this.b=b
this.$ti=c},
cW:function cW(a,b,c){this.a=a
this.b=b
this.$ti=c},
bG:function bG(a,b,c){this.a=a
this.b=b
this.$ti=c},
cj:function cj(a,b,c){this.a=a
this.b=b
this.$ti=c},
cR:function cR(a,b,c){this.a=a
this.b=b
this.$ti=c},
cN:function cN(a,b,c){this.a=a
this.b=b
this.$ti=c},
ej:function ej(a,b,c){this.a=a
this.b=b
this.$ti=c},
cO:function cO(a,b,c){this.a=a
this.b=b
this.$ti=c},
ck:function ck(a){this.$ti=a},
cl:function cl(a){this.$ti=a},
aG:function aG(a,b){this.a=a
this.$ti=b},
cX:function cX(a,b){this.a=a
this.$ti=b},
cp:function cp(a,b,c){this.a=a
this.b=b
this.$ti=c},
ci:function ci(a,b,c){this.a=a
this.b=b
this.$ti=c},
A:function A(a,b,c){var _=this
_.a=a
_.b=b
_.c=-1
_.$ti=c},
aC:function aC(){},
aZ:function aZ(a,b){this.a=a
this.$ti=b},
dj:function dj(){},
jk(a,b,c){var s,r,q,p,o,n,m,l=A.m(a),k=A.aD(new A.ab(a,l.h("ab<1>")),!0,b),j=k.length,i=0
for(;;){if(!(i<j)){s=!0
break}r=k[i]
if(typeof r!="string"||"__proto__"===r){s=!1
break}++i}if(s){q={}
for(p=0,i=0;i<k.length;k.length===j||(0,A.k)(k),++i,p=o){r=k[i]
c.a(a.i(0,r))
o=p+1
q[r]=p}n=A.aD(new A.aL(a,l.h("aL<2>")),!0,c)
m=new A.ap(q,n,b.h("@<0>").O(c).h("ap<1,2>"))
m.$keys=k
return m}return new A.cg(A.S(a,b,c),b.h("@<0>").O(c).h("cg<1,2>"))},
jl(){throw A.d(A.aQ("Cannot modify constant Set"))},
lv(a){var s=A.lu(a)
if(s!=null)return s
return"minified:"+a},
pF(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.aU.b(a)},
e(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.ba(a)
return s},
cL(a){var s,r=$.jy
if(r==null)r=$.jy=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
eN(a,b){var s,r=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(r==null)return null
if(3>=r.length)return A.a(r,3)
s=r[3]
if(s!=null)return parseInt(a,10)
if(r[2]!=null)return parseInt(a,16)
return null},
dT(a){var s,r,q,p
if(a instanceof A.v)return A.aj(A.an(a),null)
s=J.b9(a)
if(s===B.as||s===B.au||t.ak.b(a)){r=B.S(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.aj(A.an(a),null)},
jz(a){var s,r,q
if(a==null||typeof a=="number"||A.iJ(a))return J.ba(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.ah)return a.t(0)
if(a instanceof A.H)return a.bp(!0)
s=$.lQ()
for(r=0;r<1;++r){q=s[r].cu(a)
if(q!=null)return q}return"Instance of '"+A.dT(a)+"'"},
Z(a){var s
if(0<=a){if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.b.bn(s,10)|55296)>>>0,s&1023|56320)}}throw A.d(A.ay(a,0,1114111,null,null))},
aB(a){throw A.d(A.iM(a))},
a(a,b){if(a==null)J.W(a)
throw A.d(A.hB(a,b))},
hB(a,b){var s,r="index"
if(!A.bl(b))return new A.aR(!0,b,r,null)
s=J.W(a)
if(b<0||b>=s)return A.em(b,s,a,r)
return A.ms(b,r)},
iM(a){return new A.aR(!0,a,null,null)},
d(a){return A.a1(a,new Error())},
a1(a,b){var s
if(a==null)a=new A.cS()
b.dartException=a
s=A.r6
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
r6(){return J.ba(this.dartException)},
t(a,b){throw A.a1(a,b==null?new Error():b)},
J(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.t(A.ns(a,b,c),s)},
ns(a,b,c){var s,r,q,p,o,n,m,l,k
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
return new A.cV("'"+s+"': Cannot "+o+" "+l+k+n)},
k(a){throw A.d(A.R(a))},
b2(a){var s,r,q,p,o,n
a=A.la(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.c([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.f2(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
f3(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
jK(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
iu(a,b){var s=b==null,r=s?null:b.method
return new A.dL(a,r,s?null:b.receiver)},
j2(a){if(a==null)return new A.eJ(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.bN(a,a.dartException)
return A.oy(a)},
bN(a,b){if(t.bU.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
oy(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.b.bn(r,16)&8191)===10)switch(q){case 438:return A.bN(a,A.iu(A.e(s)+" (Error "+q+")",null))
case 445:case 5007:A.e(s)
return A.bN(a,new A.cK())}}if(a instanceof TypeError){p=$.ly()
o=$.lz()
n=$.lA()
m=$.lB()
l=$.lE()
k=$.lF()
j=$.lD()
$.lC()
i=$.lH()
h=$.lG()
g=p.a5(s)
if(g!=null)return A.bN(a,A.iu(A.aa(s),g))
else{g=o.a5(s)
if(g!=null){g.method="call"
return A.bN(a,A.iu(A.aa(s),g))}else if(n.a5(s)!=null||m.a5(s)!=null||l.a5(s)!=null||k.a5(s)!=null||j.a5(s)!=null||m.a5(s)!=null||i.a5(s)!=null||h.a5(s)!=null){A.aa(s)
return A.bN(a,new A.cK())}}return A.bN(a,new A.dZ(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.cP()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.bN(a,new A.aR(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.cP()
return a},
i3(a){if(a==null)return J.ao(a)
if(typeof a=="object")return A.cL(a)
return J.ao(a)},
oS(a){if(typeof a=="number")return B.c.gL(a)
if(a instanceof A.e6)return A.cL(a)
if(a instanceof A.H)return a.gL(a)
return A.i3(a)},
kA(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.n(0,a[s],a[r])}return b},
p4(a,b){var s,r=a.length
for(s=0;s<r;++s)b.k(0,a[s])
return b},
nP(a,b,c,d,e,f){t.Z.a(a)
switch(A.j(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.d(new A.f4("Unsupported number of arguments for wrapped closure"))},
oT(a,b){var s=a.$identity
if(!!s)return s
s=A.oU(a,b)
a.$identity=s
return s},
oU(a,b){var s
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.nP)},
ma(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.dW().constructor.prototype):Object.create(new A.bR(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.jh(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.m6(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.jh(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
m6(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.d("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.m4)}throw A.d("Error in functionType of tearoff")},
m7(a,b,c,d){var s=A.je
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
jh(a,b,c,d){if(c)return A.m9(a,b,d)
return A.m7(b.length,d,a,b)},
m8(a,b,c,d){var s=A.je,r=A.m5
switch(b?-1:a){case 0:throw A.d(new A.dU("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
m9(a,b,c){var s,r
if($.jc==null)$.jc=A.jb("interceptor")
if($.jd==null)$.jd=A.jb("receiver")
s=b.length
r=A.m8(s,c,a,b)
return r},
iP(a){return A.ma(a)},
m4(a,b){return A.dg(v.typeUniverse,A.an(a.a),b)},
je(a){return a.a},
m5(a){return a.b},
jb(a){var s,r,q,p=new A.bR("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.d(A.bP("Field name "+a+" not found."))},
hF(a){return v.getIsolateTag(a)},
mi(a,b){return new A.cv(a.h("@<0>").O(b).h("cv<1,2>"))},
ry(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
pX(a){var s,r,q,p,o,n=A.aa($.kC.$1(a)),m=$.hC[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.hM[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.iE($.ku.$2(a,n))
if(q!=null){m=$.hC[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.hM[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.hW(s)
$.hC[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.hM[n]=s
return s}if(p==="-"){o=A.hW(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.kQ(a,s)
if(p==="*")throw A.d(A.jL(n))
if(v.leafTags[n]===true){o=A.hW(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.kQ(a,s)},
kQ(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.iX(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
hW(a){return J.iX(a,!1,null,!!a.$ibX)},
pZ(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.hW(s)
else return J.iX(s,c,null,null)},
pB(){if(!0===$.iT)return
$.iT=!0
A.pC()},
pC(){var s,r,q,p,o,n,m,l
$.hC=Object.create(null)
$.hM=Object.create(null)
A.pA()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.l9.$1(o)
if(n!=null){m=A.pZ(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
pA(){var s,r,q,p,o,n,m=B.ac()
m=A.cc(B.ad,A.cc(B.ae,A.cc(B.T,A.cc(B.T,A.cc(B.af,A.cc(B.ag,A.cc(B.ah(B.S),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.kC=new A.hJ(p)
$.ku=new A.hK(o)
$.l9=new A.hL(n)},
cc(a,b){return a(b)||b},
mK(a,b){var s,r
for(s=0;s<a.length;++s){r=a[s]
if(!(s<b.length))return A.a(b,s)
if(!J.V(r,b[s]))return!1}return!0},
oX(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
mh(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.d(A.dF("Illegal RegExp pattern ("+String(o)+")",a))},
p2(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
la(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
N(a,b,c){var s=A.qS(a,b,c)
return s},
qS(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.la(b),"g"),A.p2(c))},
l:function l(a,b){this.a=a
this.b=b},
d1:function d1(a,b){this.a=a
this.b=b},
d2:function d2(a,b){this.a=a
this.b=b},
d3:function d3(a,b){this.a=a
this.b=b},
d4:function d4(a,b){this.a=a
this.b=b},
af:function af(a,b){this.a=a
this.b=b},
d5:function d5(a,b){this.a=a
this.b=b},
c4:function c4(a,b){this.a=a
this.b=b},
d6:function d6(a,b){this.a=a
this.b=b},
d7:function d7(a,b){this.a=a
this.b=b},
d8:function d8(a,b){this.a=a
this.b=b},
ac:function ac(a,b,c){this.a=a
this.b=b
this.c=c},
d9:function d9(a,b,c){this.a=a
this.b=b
this.c=c},
b4:function b4(a,b,c){this.a=a
this.b=b
this.c=c},
U:function U(a,b,c){this.a=a
this.b=b
this.c=c},
da:function da(a){this.a=a},
db:function db(a){this.a=a},
b5:function b5(a){this.a=a},
b6:function b6(a){this.a=a},
c5:function c5(a){this.a=a},
b7:function b7(a){this.a=a},
cg:function cg(a,b){this.a=a
this.$ti=b},
bS:function bS(){},
ap:function ap(a,b,c){this.a=a
this.b=b
this.$ti=c},
bI:function bI(a,b){this.a=a
this.$ti=b},
bJ:function bJ(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cn:function cn(a,b){this.a=a
this.$ti=b},
ch:function ch(){},
bb:function bb(a,b,c){this.a=a
this.b=b
this.$ti=c},
dG:function dG(){},
bc:function bc(a,b){this.a=a
this.$ti=b},
cM:function cM(){},
f2:function f2(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
cK:function cK(){},
dL:function dL(a,b,c){this.a=a
this.b=b
this.c=c},
dZ:function dZ(a){this.a=a},
eJ:function eJ(a){this.a=a},
ah:function ah(){},
dy:function dy(){},
dz:function dz(){},
dX:function dX(){},
dW:function dW(){},
bR:function bR(a,b){this.a=a
this.b=b},
dU:function dU(a){this.a=a},
ax:function ax(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
eC:function eC(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
ab:function ab(a,b){this.a=a
this.$ti=b},
cz:function cz(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aL:function aL(a,b){this.a=a
this.$ti=b},
cA:function cA(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bw:function bw(a,b){this.a=a
this.$ti=b},
bx:function bx(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
cv:function cv(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
cu:function cu(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
hJ:function hJ(a){this.a=a},
hK:function hK(a){this.a=a},
hL:function hL(a){this.a=a},
H:function H(){},
ae:function ae(){},
b3:function b3(){},
aH:function aH(){},
dK:function dK(a,b){var _=this
_.a=a
_.b=b
_.e=_.c=null},
f9:function f9(a){this.b=a},
nf(a){return a},
fs(a,b,c){},
ca(a){return a},
mp(a,b,c){A.fs(a,b,c)
return new Int32Array(a,b,c)},
mq(a,b,c){var s
A.fs(a,b,c)
s=new Uint8Array(a,b,c)
return s},
fr(a,b,c){if(a>>>0!==a||a>=c)throw A.d(A.hB(b,a))},
bC:function bC(){},
cI:function cI(){},
fi:function fi(a){this.a=a},
cE:function cE(){},
c1:function c1(){},
cH:function cH(){},
cF:function cF(){},
cG:function cG(){},
dQ:function dQ(){},
d_:function d_(){},
d0:function d0(){},
ix(a,b){var s=b.c
return s==null?b.c=A.de(a,"jo",[b.x]):s},
jD(a){var s=a.w
if(s===6||s===7)return A.jD(a.x)
return s===11||s===12},
mx(a){return a.as},
dn(a,b){var s,r=b.length
for(s=0;s<r;++s)if(!a[s].b(b[s]))return!1
return!0},
a8(a){return A.fh(v.typeUniverse,a,!1)},
pE(a,b){var s,r,q,p,o
if(a==null)return null
s=b.y
r=a.Q
if(r==null)r=a.Q=new Map()
q=b.as
p=r.get(q)
if(p!=null)return p
o=A.bm(v.typeUniverse,a.x,s,0)
r.set(q,o)
return o},
bm(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.bm(a1,s,a3,a4)
if(r===s)return a2
return A.jV(a1,r,!0)
case 7:s=a2.x
r=A.bm(a1,s,a3,a4)
if(r===s)return a2
return A.jU(a1,r,!0)
case 8:q=a2.y
p=A.cb(a1,q,a3,a4)
if(p===q)return a2
return A.de(a1,a2.x,p)
case 9:o=a2.x
n=A.bm(a1,o,a3,a4)
m=a2.y
l=A.cb(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.iC(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.cb(a1,j,a3,a4)
if(i===j)return a2
return A.jW(a1,k,i)
case 11:h=a2.x
g=A.bm(a1,h,a3,a4)
f=a2.y
e=A.or(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.jT(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.cb(a1,d,a3,a4)
o=a2.x
n=A.bm(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.iD(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.d(A.dx("Attempted to substitute unexpected RTI kind "+a0))}},
cb(a,b,c,d){var s,r,q,p,o=b.length,n=A.fj(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.bm(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
os(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.fj(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.bm(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
or(a,b,c,d){var s,r=b.a,q=A.cb(a,r,c,d),p=b.b,o=A.cb(a,p,c,d),n=b.c,m=A.os(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.e1()
s.a=q
s.b=o
s.c=m
return s},
c(a,b){a[v.arrayRti]=b
return a},
hA(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.pt(s)
return a.$S()}return null},
pD(a,b){var s
if(A.jD(b))if(a instanceof A.ah){s=A.hA(a)
if(s!=null)return s}return A.an(a)},
an(a){if(a instanceof A.v)return A.m(a)
if(Array.isArray(a))return A.q(a)
return A.iI(J.b9(a))},
q(a){var s=a[v.arrayRti],r=t.q
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
m(a){var s=a.$ti
return s!=null?s:A.iI(a)},
iI(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.nM(a,s)},
nM(a,b){var s=a instanceof A.ah?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.mV(v.typeUniverse,s.name)
b.$ccache=r
return r},
pt(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.fh(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
ps(a){return A.b8(A.m(a))},
iQ(a){var s=A.hA(a)
return A.b8(s==null?A.an(a):s)},
iL(a){var s
if(a instanceof A.H)return A.p3(a.$r,a.aB())
s=a instanceof A.ah?A.hA(a):null
if(s!=null)return s
if(t.dm.b(a))return J.m_(a).a
if(Array.isArray(a))return A.q(a)
return A.an(a)},
b8(a){var s=a.r
return s==null?a.r=new A.e6(a):s},
p3(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.a(q,0)
s=A.dg(v.typeUniverse,A.iL(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.a(q,r)
s=A.jY(v.typeUniverse,s,A.iL(q[r]))}return A.dg(v.typeUniverse,s,a)},
dr(a){return A.b8(A.fh(v.typeUniverse,a,!1))},
nL(a){var s=this
s.b=A.om(s)
return s.b(a)},
om(a){var s,r,q,p,o
if(a===t.K)return A.nV
if(A.bM(a))return A.nZ
s=a.w
if(s===6)return A.nx
if(s===1)return A.kg
if(s===7)return A.nQ
r=A.ok(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.bM)){a.f="$i"+q
if(q==="h")return A.nT
if(a===t.m)return A.nS
return A.nY}}else if(s===10){p=A.oX(a.x,a.y)
o=p==null?A.kg:p
return o==null?A.k2(o):o}return A.nv},
ok(a){if(a.w===8){if(a===t.S)return A.bl
if(a===t.i||a===t.o)return A.nU
if(a===t.N)return A.nX
if(a===t.y)return A.iJ}return null},
nK(a){var s=this,r=A.nu
if(A.bM(s))r=A.n3
else if(s===t.K)r=A.k2
else if(A.cd(s)){r=A.nw
if(s===t.I)r=A.fk
else if(s===t.dk)r=A.iE
else if(s===t.fQ)r=A.mZ
else if(s===t.cg)r=A.k1
else if(s===t.cD)r=A.n0
else if(s===t.an)r=A.n2}else if(s===t.S)r=A.j
else if(s===t.N)r=A.aa
else if(s===t.y)r=A.e8
else if(s===t.o)r=A.e9
else if(s===t.i)r=A.n_
else if(s===t.m)r=A.n1
s.a=r
return s.a(a)},
nv(a){var s=this
if(a==null)return A.cd(s)
return A.kH(v.typeUniverse,A.pD(a,s),s)},
nx(a){if(a==null)return!0
return this.x.b(a)},
nY(a){var s,r=this
if(a==null)return A.cd(r)
s=r.f
if(a instanceof A.v)return!!a[s]
return!!J.b9(a)[s]},
nT(a){var s,r=this
if(a==null)return A.cd(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.v)return!!a[s]
return!!J.b9(a)[s]},
nS(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.v)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
kf(a){if(typeof a=="object"){if(a instanceof A.v)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
nu(a){var s=this
if(a==null){if(A.cd(s))return a}else if(s.b(a))return a
throw A.a1(A.k7(a,s),new Error())},
nw(a){var s=this
if(a==null||s.b(a))return a
throw A.a1(A.k7(a,s),new Error())},
k7(a,b){return new A.c8("TypeError: "+A.jM(a,A.aj(b,null)))},
kx(a,b,c,d){if(A.kH(v.typeUniverse,a,b))return a
throw A.a1(A.mN("The type argument '"+A.aj(a,null)+"' is not a subtype of the type variable bound '"+A.aj(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
jM(a,b){return A.dE(a)+": type '"+A.aj(A.iL(a),null)+"' is not a subtype of type '"+b+"'"},
mN(a){return new A.c8("TypeError: "+a)},
aA(a,b){return new A.c8("TypeError: "+A.jM(a,b))},
nQ(a){var s=this
return s.x.b(a)||A.ix(v.typeUniverse,s).b(a)},
nV(a){return a!=null},
k2(a){if(a!=null)return a
throw A.a1(A.aA(a,"Object"),new Error())},
nZ(a){return!0},
n3(a){return a},
kg(a){return!1},
iJ(a){return!0===a||!1===a},
e8(a){if(!0===a)return!0
if(!1===a)return!1
throw A.a1(A.aA(a,"bool"),new Error())},
mZ(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.a1(A.aA(a,"bool?"),new Error())},
n_(a){if(typeof a=="number")return a
throw A.a1(A.aA(a,"double"),new Error())},
n0(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a1(A.aA(a,"double?"),new Error())},
bl(a){return typeof a=="number"&&Math.floor(a)===a},
j(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.a1(A.aA(a,"int"),new Error())},
fk(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.a1(A.aA(a,"int?"),new Error())},
nU(a){return typeof a=="number"},
e9(a){if(typeof a=="number")return a
throw A.a1(A.aA(a,"num"),new Error())},
k1(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a1(A.aA(a,"num?"),new Error())},
nX(a){return typeof a=="string"},
aa(a){if(typeof a=="string")return a
throw A.a1(A.aA(a,"String"),new Error())},
iE(a){if(typeof a=="string")return a
if(a==null)return a
throw A.a1(A.aA(a,"String?"),new Error())},
n1(a){if(A.kf(a))return a
throw A.a1(A.aA(a,"JSObject"),new Error())},
n2(a){if(a==null)return a
if(A.kf(a))return a
throw A.a1(A.aA(a,"JSObject?"),new Error())},
kl(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.aj(a[q],b)
return s},
og(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.kl(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.aj(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
ka(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.c([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.a.k(a4,"T"+(r+q))
for(p=t.X,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.a(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.aj(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.aj(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.aj(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.aj(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.aj(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
aj(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.aj(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.aj(a.x,b)+">"
if(l===8){p=A.ox(a.x)
o=a.y
return o.length>0?p+("<"+A.kl(o,b)+">"):p}if(l===10)return A.og(a,b)
if(l===11)return A.ka(a,b,null)
if(l===12)return A.ka(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.a(b,n)
return b[n]}return"?"},
ox(a){var s=A.lu(a)
if(s!=null)return s
return"minified:"+a},
mW(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
mV(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.fh(a,b,!1)
else if(typeof m=="number"){s=m
r=A.df(a,5,"#")
q=A.fj(s)
for(p=0;p<s;++p)q[p]=r
o=A.de(a,b,q)
n[b]=o
return o}else return m},
mU(a,b){return A.k_(a.tR,b)},
mT(a,b){return A.k_(a.eT,b)},
fh(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.jX(a,null,b,!1)
r.set(b,s)
return s},
dg(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.jX(a,b,c,!0)
q.set(c,r)
return r},
jY(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.iC(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
jX(a,b,c,d){return A.mI(A.mC(a,b,c,d))},
bk(a,b){b.a=A.nK
b.b=A.nL
return b},
df(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.aF(null,null)
s.w=b
s.as=c
r=A.bk(a,s)
a.eC.set(c,r)
return r},
jV(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.mR(a,b,r,c)
a.eC.set(r,s)
return s},
mR(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.bM(b))if(!(b===t.P||b===t.u))if(s!==6)r=s===7&&A.cd(b.x)
if(r)return b
else if(s===1)return t.P}q=new A.aF(null,null)
q.w=6
q.x=b
q.as=c
return A.bk(a,q)},
jU(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.mP(a,b,r,c)
a.eC.set(r,s)
return s},
mP(a,b,c,d){var s,r
if(d){s=b.w
if(A.bM(b)||b===t.K)return b
else if(s===1)return A.de(a,"jo",[b])
else if(b===t.P||b===t.u)return t.eH}r=new A.aF(null,null)
r.w=7
r.x=b
r.as=c
return A.bk(a,r)},
mS(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.aF(null,null)
s.w=13
s.x=b
s.as=q
r=A.bk(a,s)
a.eC.set(q,r)
return r},
dd(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
mO(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
de(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.dd(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.aF(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.bk(a,r)
a.eC.set(p,q)
return q},
iC(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.dd(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.aF(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.bk(a,o)
a.eC.set(q,n)
return n},
jW(a,b,c){var s,r,q="+"+(b+"("+A.dd(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.aF(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.bk(a,s)
a.eC.set(q,r)
return r},
jT(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.dd(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.dd(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.mO(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.aF(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.bk(a,p)
a.eC.set(r,o)
return o},
iD(a,b,c,d){var s,r=b.as+("<"+A.dd(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.mQ(a,b,c,r,d)
a.eC.set(r,s)
return s},
mQ(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.fj(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.bm(a,b,r,0)
m=A.cb(a,c,r,0)
return A.iD(a,n,m,c!==m)}}l=new A.aF(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.bk(a,l)},
mC(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
mI(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.mE(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.jO(a,r,l,k,!1)
else if(q===46)r=A.jO(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.bK(a.u,a.e,k.pop()))
break
case 94:k.push(A.mS(a.u,k.pop()))
break
case 35:k.push(A.df(a.u,5,"#"))
break
case 64:k.push(A.df(a.u,2,"@"))
break
case 126:k.push(A.df(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.mG(a,k)
break
case 38:A.mF(a,k)
break
case 63:p=a.u
k.push(A.jV(p,A.bK(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.jU(p,A.bK(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.mD(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.jP(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.mJ(a.u,a.e,o)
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
return A.bK(a.u,a.e,m)},
mE(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
jO(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.mW(s,o.x)[p]
if(n==null)A.t('No "'+p+'" in "'+A.mx(o)+'"')
d.push(A.dg(s,o,n))}else d.push(p)
return m},
mG(a,b){var s,r=a.u,q=A.jN(a,b),p=b.pop()
if(typeof p=="string")b.push(A.de(r,p,q))
else{s=A.bK(r,a.e,p)
switch(s.w){case 11:b.push(A.iD(r,s,q,a.n))
break
default:b.push(A.iC(r,s,q))
break}}},
mD(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.jN(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.bK(p,a.e,o)
q=new A.e1()
q.a=s
q.b=n
q.c=m
b.push(A.jT(p,r,q))
return
case-4:b.push(A.jW(p,b.pop(),s))
return
default:throw A.d(A.dx("Unexpected state under `()`: "+A.e(o)))}},
mF(a,b){var s=b.pop()
if(0===s){b.push(A.df(a.u,1,"0&"))
return}if(1===s){b.push(A.df(a.u,4,"1&"))
return}throw A.d(A.dx("Unexpected extended operation "+A.e(s)))},
jN(a,b){var s=b.splice(a.p)
A.jP(a.u,a.e,s)
a.p=b.pop()
return s},
bK(a,b,c){if(typeof c=="string")return A.de(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.mH(a,b,c)}else return c},
jP(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.bK(a,b,c[s])},
mJ(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.bK(a,b,c[s])},
mH(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.d(A.dx("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.d(A.dx("Bad index "+c+" for "+b.t(0)))},
kH(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.a0(a,b,null,c,null)
r.set(c,s)}return s},
a0(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.bM(d))return!0
s=b.w
if(s===4)return!0
if(A.bM(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.a0(a,c[b.x],c,d,e))return!0
q=d.w
p=t.P
if(b===p||b===t.u){if(q===7)return A.a0(a,b,c,d.x,e)
return d===p||d===t.u||q===6}if(d===t.K){if(s===7)return A.a0(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.a0(a,b.x,c,d,e))return!1
return A.a0(a,A.ix(a,b),c,d,e)}if(s===6)return A.a0(a,p,c,d,e)&&A.a0(a,b.x,c,d,e)
if(q===7){if(A.a0(a,b,c,d.x,e))return!0
return A.a0(a,b,c,A.ix(a,d),e)}if(q===6)return A.a0(a,b,c,p,e)||A.a0(a,b,c,d.x,e)
if(r)return!1
p=s!==11
if((!p||s===12)&&d===t.Z)return!0
o=s===10
if(o&&d===t.gT)return!0
if(q===12){if(b===t.cj)return!0
if(s!==12)return!1
n=b.y
m=d.y
l=n.length
if(l!==m.length)return!1
c=c==null?n:n.concat(c)
e=e==null?m:m.concat(e)
for(k=0;k<l;++k){j=n[k]
i=m[k]
if(!A.a0(a,j,c,i,e)||!A.a0(a,i,e,j,c))return!1}return A.ke(a,b.x,c,d.x,e)}if(q===11){if(b===t.cj)return!0
if(p)return!1
return A.ke(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.nR(a,b,c,d,e)}if(o&&q===10)return A.nW(a,b,c,d,e)
return!1},
ke(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.a0(a3,a4.x,a5,a6.x,a7))return!1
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
if(!A.a0(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.a0(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.a0(a3,k[h],a7,g,a5))return!1}f=s.c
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
if(!A.a0(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
nR(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.dg(a,b,r[o])
return A.k0(a,p,null,c,d.y,e)}return A.k0(a,b.y,null,c,d.y,e)},
k0(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.a0(a,b[s],d,e[s],f))return!1
return!0},
nW(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.a0(a,r[s],c,q[s],e))return!1
return!0},
cd(a){var s=a.w,r=!0
if(!(a===t.P||a===t.u))if(!A.bM(a))if(s!==6)r=s===7&&A.cd(a.x)
return r},
bM(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
k_(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
fj(a){return a>0?new Array(a):v.typeUniverse.sEA},
aF:function aF(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
e1:function e1(){this.c=this.b=this.a=null},
e6:function e6(a){this.a=a},
e0:function e0(){},
c8:function c8(a){this.a=a},
jS(a,b,c){return 0},
aI:function aI(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
bj:function bj(a,b){this.a=a
this.$ti=b},
mn(a,b){return new A.ax(a.h("@<0>").O(b).h("ax<1,2>"))},
x(a,b,c){return b.h("@<0>").O(c).h("eB<1,2>").a(A.kA(a,new A.ax(b.h("@<0>").O(c).h("ax<1,2>"))))},
a3(a,b){return new A.ax(a.h("@<0>").O(b).h("ax<1,2>"))},
cB(a){return new A.az(a.h("az<0>"))},
F(a){return new A.az(a.h("az<0>"))},
ai(a,b){return b.h("ju<0>").a(A.p4(a,new A.az(b.h("az<0>"))))},
iB(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
iA(a,b,c){var s=new A.P(a,b,c.h("P<0>"))
s.c=a.e
return s},
S(a,b,c){var s=A.mn(b,c)
a.Z(0,new A.eD(s,b,c))
return s},
iv(a,b){var s,r,q=A.cB(b)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.k)(a),++r)q.k(0,b.a(a[r]))
return q},
jv(a,b){var s=A.cB(b)
s.M(0,a)
return s},
eE(a){var s,r
if(A.iU(a))return"{...}"
s=new A.a6("")
try{r={}
B.a.k($.au,a)
s.a+="{"
r.a=!0
a.Z(0,new A.eF(r,s))
s.a+="}"}finally{if(0>=$.au.length)return A.a($.au,-1)
$.au.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
jZ(){throw A.d(A.aQ("Cannot change an unmodifiable set"))},
az:function az(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
e5:function e5(a){this.a=a
this.c=this.b=null},
P:function P(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
eD:function eD(a,b,c){this.a=a
this.b=b
this.c=c},
T:function T(){},
a5:function a5(){},
eF:function eF(a,b){this.a=a
this.b=b},
dh:function dh(){},
c_:function c_(){},
cT:function cT(){},
b_:function b_(){},
dc:function dc(){},
e7:function e7(){},
cU:function cU(a,b){this.a=a
this.$ti=b},
c9:function c9(){},
di:function di(){},
o6(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.j2(r)
q=A.dF(String(s),null)
throw A.d(q)}q=A.fx(p)
return q},
fx(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.e3(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.fx(a[s])
return a},
jr(a,b,c){return new A.cw(a,b)},
nr(a){return a.aM()},
mA(a,b){return new A.f6(a,[],A.oV())},
mB(a,b,c){var s,r=new A.a6(""),q=A.mA(r,b)
q.aO(a)
s=r.a
return s.charCodeAt(0)==0?s:s},
e3:function e3(a,b){this.a=a
this.b=b
this.c=null},
e4:function e4(a){this.a=a},
dA:function dA(){},
dD:function dD(){},
cw:function cw(a,b){this.a=a
this.b=b},
dM:function dM(a,b){this.a=a
this.b=b},
eo:function eo(){},
eq:function eq(a){this.b=a},
ep:function ep(a){this.a=a},
f7:function f7(){},
f8:function f8(a,b){this.a=a
this.b=b},
f6:function f6(a,b,c){this.c=a
this.a=b
this.b=c},
ea(a){var s=A.eN(a,null)
if(s!=null)return s
throw A.d(A.dF(a,null))},
K(a,b,c,d){var s,r=c?J.is(a,d):J.jq(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
aD(a,b,c){var s,r=A.c([],c.h("p<0>"))
for(s=J.n(a);s.j();)B.a.k(r,c.a(s.gl()))
if(b)return r
r.$flags=1
return r},
u(a,b){var s,r
if(Array.isArray(a))return A.c(a.slice(0),b.h("p<0>"))
s=A.c([],b.h("p<0>"))
for(r=J.n(a);r.j();)B.a.k(s,r.gl())
return s},
jw(a,b,c){var s,r=J.is(a,c)
for(s=0;s<a;++s)B.a.n(r,s,b.$1(s))
return r},
jx(a,b){return A.a4(t.Y.a(a),b)},
a4(a,b){var s=A.aD(a,!1,b)
s.$flags=3
return s},
mw(a){return new A.dK(a,A.mh(a,!1,!0,!1,!1,""))},
iy(a,b,c){var s=J.n(b)
if(!s.j())return a
if(c.length===0){do a+=A.e(s.gl())
while(s.j())}else{a+=A.e(s.gl())
while(s.j())a=a+c+A.e(s.gl())}return a},
jm(a,b,c){var s,r
for(s=0;s<4;++s){r=a[s]
if(r.b===b)return r}throw A.d(A.y(b,"name","No enum value with that name"))},
dE(a){if(typeof a=="number"||A.iJ(a)||a==null)return J.ba(a)
if(typeof a=="string")return JSON.stringify(a)
return A.jz(a)},
dx(a){return new A.dw(a)},
bP(a){return new A.aR(!1,null,null,a)},
y(a,b,c){return new A.aR(!0,a,b,c)},
j7(a,b,c){return a},
jA(a){var s=null
return new A.c2(s,s,!1,s,s,a)},
ms(a,b){return new A.c2(null,null,!0,a,b,"Value not in range")},
ay(a,b,c,d,e){return new A.c2(b,c,!0,a,d,"Invalid value")},
eO(a,b,c){if(0>a||a>c)throw A.d(A.ay(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.d(A.ay(b,a,c,"end",null))
return b}return c},
aO(a,b){if(a<0)throw A.d(A.ay(a,0,null,b,null))
return a},
em(a,b,c,d){return new A.co(b,!0,a,d,"Index out of range")},
aQ(a){return new A.cV(a)},
jL(a){return new A.dY(a)},
b0(a){return new A.c3(a)},
R(a){return new A.dC(a)},
dF(a,b){return new A.ak(a,b)},
me(a,b,c){var s,r
if(A.iU(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.c([],t.s)
B.a.k($.au,a)
try{A.o_(a,s)}finally{if(0>=$.au.length)return A.a($.au,-1)
$.au.pop()}r=A.iy(b,t.Y.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
ir(a,b,c){var s,r
if(A.iU(a))return b+"..."+c
s=new A.a6(b)
B.a.k($.au,a)
try{r=s
r.a=A.iy(r.a,a,", ")}finally{if(0>=$.au.length)return A.a($.au,-1)
$.au.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
o_(a,b){var s,r,q,p,o,n,m,l=a.gv(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.j())return
s=A.e(l.gl())
B.a.k(b,s)
k+=s.length+2;++j}if(!l.j()){if(j<=5)return
if(0>=b.length)return A.a(b,-1)
r=b.pop()
if(0>=b.length)return A.a(b,-1)
q=b.pop()}else{p=l.gl();++j
if(!l.j()){if(j<=4){B.a.k(b,A.e(p))
return}r=A.e(p)
if(0>=b.length)return A.a(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gl();++j
for(;l.j();p=o,o=n){n=l.gl();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2;--j}B.a.k(b,"...")
return}}q=A.e(p)
r=A.e(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.a.k(b,m)
B.a.k(b,q)
B.a.k(b,r)},
eK(a,b,c,d){var s
if(B.j===c)return A.jG(J.ao(a),J.ao(b),$.ec())
if(B.j===d){s=J.ao(a)
b=J.ao(b)
c=J.ao(c)
return A.f0(A.b1(A.b1(A.b1($.ec(),s),b),c))}s=J.ao(a)
b=J.ao(b)
c=J.ao(c)
d=J.ao(d)
d=A.f0(A.b1(A.b1(A.b1(A.b1($.ec(),s),b),c),d))
return d},
mr(a){var s,r,q=$.ec()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.k)(a),++r)q=A.b1(q,J.ao(a[r]))
return A.f0(q)},
jE(a,b){return new A.cU(A.jv(a,b),b.h("cU<0>"))},
e_:function e_(){},
O:function O(){},
dw:function dw(a){this.a=a},
cS:function cS(){},
aR:function aR(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
c2:function c2(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
co:function co(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
cV:function cV(a){this.a=a},
dY:function dY(a){this.a=a},
c3:function c3(a){this.a=a},
dC:function dC(a){this.a=a},
dR:function dR(){},
cP:function cP(){},
f4:function f4(a){this.a=a},
ak:function ak(a,b){this.a=a
this.b=b},
i:function i(){},
Y:function Y(a,b,c){this.a=a
this.b=b
this.$ti=c},
cJ:function cJ(){},
v:function v(){},
a6:function a6(a){this.a=a},
kN(a,b,c){A.kx(c,t.o,"T","min")
return Math.min(c.a(a),c.a(b))},
kL(a,b,c){A.kx(c,t.o,"T","max")
return Math.max(c.a(a),c.a(b))},
M:function M(){this.b=this.a=0},
e2:function e2(a){this.a=a},
r:function r(a,b,c){this.a=a
this.b=b
this.$ti=c},
j8(a,b,c){var s,r,q,p=A.F(t.N)
for(s=c.length,r=0;r<c.length;c.length===s||(0,A.k)(c),++r){q=B.a.a6(c[r])
B.a.E(q)
p.k(0,B.a.B(q,","))}return new A.bQ(b,c,a,p)},
j9(a){var s,r,q,p,o,n=a.i(0,"attribute_count"),m=a.i(0,"cards"),l=J.b9(n),k=!0
if(!(!l.N(n,3)&&!l.N(n,4)))if(t.j.b(m)){k=J.E(m)
k=k.gm(m)<3||k.gm(m)>21}if(k)throw A.d(B.ap)
s=A.c([],t.h)
for(k=J.n(m),r=t.j;k.j();){q=k.gl()
p=!0
if(r.b(q)){o=J.E(q)
if(o.gm(q)===4)if(!o.X(q,new A.ef()))p=l.N(n,3)&&!J.V(o.i(q,2),0)}if(p)throw A.d(B.ao)
p=J.E(q)
B.a.k(s,new A.bq(A.j(p.i(q,0)),A.j(p.i(q,1)),A.j(p.i(q,2)),A.j(p.i(q,3))))}l=A.a4(s,t.F)
A.j(n)
return A.j8(n,l,A.k9(s,n))},
oz(a,b,c){return $.lO().aL(a,b,new A.hl(a,b,c),c)},
ou(a){var s
A:{if("\ucd08\uae09"===a){s=B.bB
break A}if("\ubcf4\ud1b5"===a){s=B.bp
break A}if("\ub3c4\uc804"===a){s=B.bq
break A}if("\uace0\uae09"===a){s=B.br
break A}if("\ud5ec"===a){s=B.bs
break A}s=A.t(A.y(a,"difficulty",null))}return s},
nA(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=A.ou(a),d=e.a,c=e.b,b=new A.M()
b.I((e.c^a0*73244475^a1*668265263)&2147483647)
s=A.c([],t.h)
for(r=c===4,q=0;q<3;++q)for(p=0;p<3;++p){o=0
for(;;){if(!(o<(r?3:1)))break
for(n=0;n<3;++n)s.push(new A.bq(q,p,o,n));++o}}m=a1===0?A.oA(a,a0):new A.c4(12,1)
for(r=m.b,l=t.F,k=t.c6,j=m.a,i=0;i<2e4;++i){B.a.F(s,b)
h=new A.a_(s,0,d,k)
h.aa(s,0,d,l)
g=h.aN(0,!1)
f=A.k9(g,c)
h=f.length
if(h>=r&&h<=j)return A.j8(c,g,f)}throw A.d(A.b0("Could not generate a solvable attribute set board."))},
oA(a,b){var s
A:{if("\ucd08\uae09"===a){s=B.a9
break A}if("\ubcf4\ud1b5"===a){s=B.bc
break A}if("\ub3c4\uc804"===a){s=B.bd
break A}if("\uace0\uae09"===a){s=B.bf
break A}if("\ud5ec"===a){s=B.bi
break A}s=A.t(A.y(a,"difficulty",null))}s=s.a+Math.min(s.b,B.c.D(Math.max(b,1)-1,15))
return new A.c4(s+1,s)},
k9(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=A.c([],t.p)
for(s=t.t,r=0;q=a.length,r<q-2;r=p)for(p=r+1,o=p;o<q-1;o=n)for(n=o+1,m=n;q=a.length,m<q;++m){k=0
for(;;){if(!(k<b)){l=!0
break}A:{if(!(r<a.length))return A.a(a,r)
j=a[r].b8(k,b)
if(!(o<a.length))return A.a(a,o)
i=a[o].b8(k,b)
if(!(m<a.length))return A.a(a,m)
h=a[m].b8(k,b)
q=j===i
g=q&&i===h
f=!q&&j!==h&&i!==h
if(g||f)break A
l=!1
break}++k}if(l)B.a.k(e,A.c([r,o,m],s))}return e},
bq:function bq(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bQ:function bQ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ef:function ef(){},
hl:function hl(a,b,c){this.a=a
this.b=b
this.c=c},
ki(a,b,c,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=b.length
if(a0&&a.au()<0.16){s=a.u(Math.min(3,d)-1)
r=t.S
q=J.a2(d,r)
for(p=0;p<d;++p)q[p]=p
B.a.F(q,a)
o=A.at(q,0,A.bL(2+s,"count",r),A.q(q).c).a6(0)
B.a.E(o)
return new A.a9(o,B.i,B.a.aq(o,0,new A.hb(b),r),0)}n=a.au()<0.45
s=t.t
m=0
for(;;){if(!(m<(n?40:1)))break
A:{r=A.c(new Array(d),s)
for(p=0;p<d;++p)r[p]=p
B.a.F(r,a)
l=1+a.u(c)
k=1+a.u(c)
if(l+k>d)break A
q=A.q(r)
j=q.c
q=q.h("a_<1>")
i=new A.a_(r,0,l,q)
i.aa(r,0,l,j)
h=i.a6(0)
B.a.E(h)
q=new A.a_(r,l,e,q)
q.aa(r,l,e,j)
g=q.bC(0,k).a6(0)
B.a.E(g)
q=new A.a9(h,g,e,0).bv(b)
if(q>0)f=1
else f=q<0?-1:q
if(n&&f!==0)break A
return new A.a9(h,g,e,f)}++m}return e},
o3(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=a.a,b=A.u(c,t.S)
B.a.M(b,a.b)
s=new Int32Array(A.ca(b))
r=c.length
q=a.c
if(q==null)q=0
p=a.d
c=a1.length
o=new Int32Array(c)
for(b=s.length,n=a0.length,m=-q,l=0,k=0;k<c;++k){j=a1[k]
for(i=m,h=0;h<r;++h){if(!(h<b))return A.a(s,h)
g=j+s[h]
if(!(g>=0&&g<n))return A.a(a0,g)
i+=a0[g]}for(h=r;h<b;++h){g=j+s[h]
if(!(g>=0&&g<n))return A.a(a0,g)
i-=a0[g]}if(i>0)g=1
else g=i<0?-1:i
if(g===p){f=l+1
if(!(l<c))return A.a(o,l)
o[l]=j
l=f}}e=o.BYTES_PER_ELEMENT
d=A.eO(0,l,B.b.C(o.byteLength,e))*e
if(B.b.p(d,4)!==0)A.t(A.bP("The number of bytes to view must be a multiple of 4"))
return J.lU(B.z.gbt(o),o.byteOffset+0*e,B.b.D(d,4))},
oG(a,b,c){if(c===0&&B.bV.q(0,a))return A.np(a,b)
return $.lN().aL(a,b,new A.hp(a,b,c),c)},
np(a,b){var s,r,q,p,o,n,m=$.nq.a9(a,new A.fz())
for(s=m.a,r=J.E(s),q=m.b;r.gm(s)<b;){p=A.iH(a,r.gm(s)+1,0,q)
o=A.kv(p.c,p.e)
q.ah(0,o)
q.k(0,o)
n=B.aM.i(0,a)
if(n!=null&&q.gm(q)>n)q.ah(0,q.gA(q))
r.k(s,p)}return r.i(s,b-1)},
kv(a,b){var s,r,q=A.c([],t.s)
for(s=b.length,r=0;r<b.length;b.length===s||(0,A.k)(b),++r)q.push(b[r].gac())
B.a.E(q)
return""+a+":"+B.a.B(q,";")},
oj(a){var s
A:{if("\ucd08\uae09"===a){s=4
break A}if("\ubcf4\ud1b5"===a||"\ub3c4\uc804"===a){s=2
break A}s=1
break A}return s},
iH(a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=1073741824
if(a2>=1e5)return A.nE(a0,a1,a2)
s=A.kw(a0,a1)
r=A.oF(a0,a1)
q=r.a
p=r.b
o=new A.M()
o.I(A.eb(a0,a1,a2))
n=s.a
m=s.c
l=A.iN(n,m)
k=A.oj(a0)
for(j=a,i=null,h=0;h<80;++h){g=A.nc(o,s,l,k)
if(g==null)continue
f=g.a
if(a3.q(0,A.kv(m,f)))continue
e=A.iO(f,n,m,a).a
if(e<q)d=q-e
else d=e>p?e-p:0
if(d>=j)continue
i=new A.aw(m,g.b,f,null)
if(d===0){j=d
break}j=d}if(j===0||a3.gH(a3)){i.toString
return i}c=A.iH(a0,a1,a2,B.D)
if(i==null)return c
e=A.iO(c.e,n,m,a).a
if(e<q)b=q-e
else b=e>p?e-p:0
return b<j?c:i},
nc(a8,a9,b0,b1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=a9.a,a5=a9.c,a6=t.S,a7=J.a2(a5,a6)
for(s=0;s<a5;s=r){r=s+1
a7[s]=r}B.a.F(a7,a8)
q=A.at(a7,0,A.bL(a4,"count",a6),A.q(a7).c).a6(0)
p=A.c([],t.J)
o=A.F(t.N)
n=$.lI().a9(b0,new A.fm(a4,b0))
a7=a9.b
m=t.gq
l=t.C
k=0
for(;;){j=n.length
if(!(j>1&&p.length<14&&k<60))break
A:{for(i=new A.L(p,m.a(new A.fn()),l).gm(0)<1,h=a3,g=h,f=0;f<b1;++f){e=A.ki(a8,q,a7,i)
d=!0
if(e!=null)if(!o.q(0,e.gac()))d=o.q(0,e.c!=null?e.gac():B.a.B(e.b,",")+"|"+B.a.B(e.a,","))
if(d)continue
c=A.o3(e,b0,n)
d=c.length
if(d>=j)continue
if(h==null||d<h.length){h=c
g=e}}if(g==null){++k
break A}B.a.k(p,g)
o.k(0,g.gac())
h.toString
n=h}}if(j!==1)return a3
b=p.length
a6=J.a2(b,a6)
for(s=0;s<b;++s)a6[s]=s
B.a.F(a6,a8)
a=A.u(p,t.bV)
for(a7=a6.length,m=t.gf,l=m.h("i.E"),a0=0;a0<a6.length;a6.length===a7||(0,A.k)(a6),++a0){s=a6[a0]
if(!(s>=0&&s<a.length))return A.a(a,s)
a1=a[s]
B.a.n(a,s,a3)
a2=A.u(new A.aG(a,m),l)
if(A.iO(a2,a4,a5,2).b!==1){if(!(s<a.length))return A.a(a,s)
a[s]=a1}}a6=A.u(new A.aG(a,m),l)
B.a.U(a6,new A.fo())
return new A.d2(a6,q)},
nE(b9,c0,c1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6=null,b7=A.kw(b9,c0),b8=new A.M()
b8.I(A.eb(b9,c0,c1))
s=b7.a
r=b7.c
q=A.iN(s,r)
for(p=t.t,o=b7.b,n=t.gq,m=t.C,l=q.length,k=t.J,j=t.N,i=0;;++i){h=A.c(new Array(r),p)
for(g=0;g<r;g=f){f=g+1
h[g]=f}B.a.F(h,b8)
e=A.q(h)
d=new A.a_(h,0,s,e.h("a_<1>"))
d.aa(h,0,s,e.c)
c=d.a6(0)
b=i<30?1:2
a=A.c([],k)
a0=A.F(j)
h=A.c([],p)
for(a1=0;a1<l;a1+=s)h.push(a1)
a2=h
a3=0
for(;;){h=a2.length
if(!(h>1&&a.length<14&&a3<60))break
A:{for(h=new A.L(a,n.a(new A.fH()),m).gm(0)<b,a4=b6,a5=a4,a6=0;a6<4;++a6){a7=A.ki(b8,c,o,h)
e=!0
if(a7!=null)if(!a0.q(0,a7.gac()))e=a0.q(0,a7.c!=null?a7.gac():B.a.B(a7.b,",")+"|"+B.a.B(a7.a,","))
if(e)continue
a8=A.jj(a7,s)
e=A.c([],p)
for(d=a2.length,a9=0;b0=a2.length,a9<b0;a2.length===d||(0,A.k)(a2),++a9){a1=a2[a9]
if(a8.bx(q,a1))e.push(a1)}d=e.length
if(d>=b0)continue
if(a4==null||d<a4.length){a4=e
a5=a7}}if(a5==null){++a3
break A}B.a.k(a,a5)
a0.k(0,a5.gac())
a4.toString
a2=a4}}if(h!==1)continue
b1=a.length
p=A.c(new Array(b1),p)
for(g=0;g<b1;++g)p[g]=g
B.a.F(p,b8)
b2=A.u(a,t.bV)
for(o=p.length,n=t.gf,m=n.h("i.E"),a9=0;a9<p.length;p.length===o||(0,A.k)(p),++a9){g=p[a9]
if(!(g>=0&&g<b2.length))return A.a(b2,g)
b3=b2[g]
B.a.n(b2,g,b6)
b4=A.u(new A.aG(b2,n),m)
if(A.oH(b4,s,r,2)!==1){if(!(g<b2.length))return A.a(b2,g)
b2[g]=b3}}b5=A.u(new A.aG(b2,n),m)
B.a.U(b5,new A.fI())
return new A.aw(r,c,b5,b6)}},
hb:function hb(a){this.a=a},
hp:function hp(a,b,c){this.a=a
this.b=b
this.c=c},
fz:function fz(){},
fm:function fm(a,b){this.a=a
this.b=b},
fn:function fn(){},
fo:function fo(){},
fH:function fH(){},
fI:function fI(){},
m3(a){var s,r,q=t.t,p=A.c([],q)
for(s=t.j,r=J.n(s.a(a.i(0,"left")));r.j();)p.push(A.j(r.gl()))
q=A.c([],q)
for(s=J.n(s.a(a.i(0,"right")));s.j();)q.push(A.j(s.gl()))
s=A.j(a.i(0,"tilt"))
return new A.a9(p,q,A.fk(a.i(0,"constant")),s)},
ja(a,b){var s,r,q,p,o=A.j(a.i(0,"count")),n=A.j(a.i(0,"max_weight")),m=A.c([],t.J)
for(s=J.n(t.j.a(a.i(0,"clues"))),r=t.H,q=t.N,p=t.z;s.j();)m.push(A.m3(A.S(r.a(s.gl()),q,p)))
if(!(o>=1&&n>=o&&m.length!==0&&B.a.S(m,new A.ei(o))))throw A.d(B.ar)
return new A.aw(n,B.i,m,o)},
oE(a){return A.Z(65+A.j(a))},
kw(a,b){var s
A:{if("\ucd08\uae09"===a){s=new A.b4(3,2,b>15?6:5)
break A}if("\ubcf4\ud1b5"===a){s=new A.b4(4,2,b>15?7:6)
break A}if("\ub3c4\uc804"===a){s=b>20?9:8
s=new A.b4(5,b>10?3:2,s)
break A}if("\uace0\uae09"===a){s=new A.b4(6,b>10?3:2,9)
break A}if("\ud5ec"===a){s=new A.b4(7,3,9)
break A}s=A.t(A.y(a,"difficulty",null))}return s},
oF(a,b){var s,r=new A.ho((B.b.a1(b,1,30)-1)/29)
A:{if("\ucd08\uae09"===a){s=r.$4(1,3,3,5)
break A}if("\ubcf4\ud1b5"===a){s=r.$4(6,9,9,13)
break A}if("\ub3c4\uc804"===a){s=r.$4(14,20,20,28)
break A}if("\uace0\uae09"===a){s=r.$4(30,45,45,70)
break A}if("\ud5ec"===a){s=r.$4(90,130,130,200)
break A}s=A.t(A.y(a,"difficulty",null))}return s},
a9:function a9(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
eg:function eg(){},
aw:function aw(a,b,c,d){var _=this
_.c=a
_.d=b
_.e=c
_.f=d},
ei:function ei(a){this.a=a},
eh:function eh(a){this.a=a},
ho:function ho(a){this.a=a},
iN(a,b){return $.n4.a9(a*100+b,new A.hm(a,b))},
jj(a,b){var s=new Int8Array(b),r=a.c
if(r==null)r=0
r=new A.bs(s,r,a.d)
r.bM(a,b)
return r},
oH(a,b,c,d){var s,r,q,p,o=A.iN(b,c),n=A.c([],t.gy)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.k)(a),++r)n.push(A.jj(a[r],b))
for(s=o.length,q=0,p=0;p<s;p+=b)if(B.a.S(n,new A.hw(o,p))){++q
if(q>=d)return q}return q},
iO(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h={},g=A.c([],t.bL)
for(s=a.length,r=t.t,q=t.S,p=0;p<a.length;a.length===s||(0,A.k)(a),++p){o=a[p]
n=o.a
m=A.u(n,q)
l=o.b
B.a.M(m,l)
k=A.c([],r)
for(j=n.length,i=0;i<n.length;n.length===j||(0,A.k)(n),++i)k.push(1)
for(n=l.length,i=0;i<l.length;l.length===n||(0,A.k)(l),++i)k.push(-1)
n=o.c
if(n==null)n=0
l=o.d
if(l===1)j=1
else j=l===0?0:-1048576
if(l===-1)l=-1
else l=l===0?0:1048576
g.push(new A.db([n,l,m,j,k]))}s=B.b.aE(1,c)
h.a=h.b=0
new A.hv(h,new A.hu(g,new A.ht(),new A.hs(),new A.hq(c),b),b,new A.hr(),c,d).$1(A.K(b,s-1<<1>>>0,!1,q))
q=h.a
return new A.d6(h.b,q)},
hm:function hm(a,b){this.a=a
this.b=b},
hn:function hn(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
bs:function bs(a,b,c){this.a=a
this.b=b
this.c=c},
hw:function hw(a,b){this.a=a
this.b=b},
ht:function ht(){},
hs:function hs(){},
hq:function hq(a){this.a=a},
hu:function hu(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
hr:function hr(){},
hv:function hv(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
mb(a){var s,r,q,p,o=A.c([],t.p)
for(s=a.length,r=t.S,q=0;q<a.length;a.length===s||(0,A.k)(a),++q){p=A.u(a[q],r)
o.push(p)}return A.x(["paths",o],t.N,t.X)},
ji(a,b){var s,r,q,p,o,n,m,l,k=B.c.V(A.e9(a.i(0,"size"))),j=A.c([],t.p)
for(s=t.j,r=J.n(s.a(a.i(0,"pairs"))),q=t.t;r.j();){p=r.gl()
o=A.c([],q)
for(n=J.n(s.a(p));n.j();)o.push(B.c.V(A.e9(n.gl())))
j.push(o)}if(k<2||k>10||j.length===0)throw A.d(B.E)
m=A.F(t.S)
for(s=j.length,r=k*k,l=0;l<j.length;j.length===s||(0,A.k)(j),++l){p=j[l]
if(p.length!==2)throw A.d(B.E)
for(q=B.a.gv(p);q.j();){o=q.gl()
if(o<0||o>=r||!m.k(0,o))throw A.d(B.E)}}return new A.dB(k,A.a4(new A.z(j,t.fu.a(B.aa),t.ck),t.L))},
of(a,b){var s
A:{if("\ucd08\uae09"===a){s=B.bx
break A}if("\ubcf4\ud1b5"===a){s=B.by
break A}if("\ub3c4\uc804"===a){s=B.bz
break A}if("\uace0\uae09"===a){s=B.bA
break A}s=A.t(A.y(a,"difficulty",null))}return new A.l(s.a,Math.max(s.c,s.b-B.b.D(b-1,10)))},
on(a,b,c){var s,r,q,p,o,n
for(s=0;;++s){r=A.oe(a,c)
for(q=s<=60,p=0;p<40;++p){o=A.nn(r,a,b,c)
if(o!=null)n=!q||A.nO(o,a)
else n=!1
if(n)return o}}},
oe(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f={},e=t.t,d=A.c([],e)
for(s=a-1,r=0;r<a;++r)for(q=(r&1)===0,p=r*a,o=0;o<a;++o)d.push(p+(q?o:s-o))
f.a=d
d=a*a
q=t.S
n=A.K(d,0,!1,q)
m=new A.hc(f,n)
m.$0()
l=30*a*a
for(k=0;k<l;++k){if(b.b6()){p=f.a
j=A.q(p).h("aZ<1>")
i=A.u(new A.aZ(p,j),j.h("D.E"))
f.a=i
m.$0()}p=B.a.gA(f.a)
r=B.b.C(p,a)
h=B.b.p(p,a)
j=A.c([],e)
if(r>0)j.push(p-a)
if(r<s)j.push(p+a)
if(h>0)j.push(p-1)
if(h<s)j.push(p+1)
p=b.u(j.length)
if(!(p>=0&&p<j.length))return A.a(j,p)
g=j[p]
if(!(g>=0&&g<d))return A.a(n,g)
o=n[g]
if(o<=1)continue
p=B.a.aQ(f.a,0,o)
p=A.u(new A.aZ(p,A.q(p).h("aZ<1>")),q)
B.a.M(p,B.a.bK(f.a,o))
f.a=p
m.$0()}return f.a},
nn(a,b,c,d){var s,r,q,p,o,n,m,l,k=a.length,j=A.K(c,3,!1,t.S)
for(s=k-3*c;s>0;--s){r=d.u(c)
if(!(r>=0&&r<c))return A.a(j,r)
B.a.n(j,r,j[r]+1)}q=A.c([],t.p)
for(p=0,o=0;o<c;++o,p=n){n=p+j[o]
m=B.a.aQ(a,p,n)
r=B.a.gA(m)
l=B.a.gP(m)
if(Math.abs(B.b.C(r,b)-B.b.C(l,b))+Math.abs(B.b.p(r,b)-B.b.p(l,b))===1)return null
B.a.k(q,m)}return q},
nO(a,b){var s,r,q,p,o,n,m,l
for(s=a.length,r=b*b*0.4,q=t.S,p=0,o=0;o<a.length;a.length===s||(0,A.k)(a),++o){n=a[o]
m=B.a.bz(n,new A.fP(b),q).ai(0)
l=B.a.bz(n,new A.fQ(b),q).ai(0)
if(m.a===1||l.a===1)++p
if(n.length>r)return!1}return p<=1},
dB:function dB(a,b){this.a=a
this.c=b},
hc:function hc(a,b){this.a=a
this.b=b},
fP:function fP(a){this.a=a},
fQ:function fQ(a){this.a=a},
eA(a){return new A.dP(A.a3(t.N,a),a.h("dP<0>"))},
dP:function dP(a,b){this.b=a
this.$ti=b},
hD(a,b){var s,r,q,p,o,n,m=J.E(a),l=m.i(a,0)
for(s=J.E(b),r=0,q=1,p=0;p<s.gm(b);p=o){o=p+1
n=m.i(a,o)
switch(s.i(b,p).a){case 0:r+=q*l
l=n
q=1
break
case 1:r+=q*l
l=n
q=-1
break
case 2:l*=n
break
case 3:if(n===0||B.b.p(l,n)!==0)return null
l=B.b.C(l,n)
break}}return r+q*l},
oY(a,b){var s,r,q,p,o=J.E(a),n=o.i(a,0)
for(s=J.E(b),r=0;r<s.gm(b);r=q){q=r+1
p=o.i(a,q)
switch(s.i(b,r).a){case 0:case 1:n=p
break
case 2:n*=p
break
case 3:if(p===0||B.b.p(n,p)!==0)return r
n=B.b.C(n,p)
break}}return null},
k6(a,b){return $.nj.a9(new A.l(a,b),new A.fv(a,b))},
kz(a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=A.k6(a1,J.W(a0)-1),a=A.c([],t.bN)
for(s=J.ad(b),r=s.gv(b);r.j();)a.push(A.hD(a0,r.gl()))
r=s.gm(b)
q=A.K(r,!0,!1,t.y)
for(p=0,o=0;o<s.gm(b);++o){if(!(o<r))return A.a(q,o)
if(!q[o])continue;++p
if(!(o<a.length))return A.a(a,o)
n=a[o]
if(n===a2)return p
B.a.n(q,o,!1)
if(n==null){m=s.i(b,o)
l=A.oY(a0,m)
l.toString
k=J.E(m)
j=l
for(;;){i=j>0
if(i){h=j-1
h=k.i(m,h)===B.d||k.i(m,h)===B.e}else h=!1
if(!h)break;--j}g=i?j-1:0
for(f=0;f<s.gm(b);++f){if(!(f<r))return A.a(q,f)
if(!q[f])continue
d=g
for(;;){if(!(d<=l)){e=!0
break}if(J.bo(s.i(b,f),d)!==k.i(m,d)){e=!1
break}++d}if(e)B.a.n(q,f,!1)}continue}for(l=n>a2,f=0;f<s.gm(b);++f){if(!(f<r))return A.a(q,f)
if(!q[f])continue
if(!(f<a.length))return A.a(a,f)
c=a[f]
if(c==null)continue
if(l?c>=n:c<=n)B.a.n(q,f,!1)}}return p},
jn(a,b){var s,r,q,p=A.c([],t.t)
for(s=t.j,r=J.n(s.a(a.i(0,"numbers")));r.j();)p.push(A.j(r.gl()))
r=A.c([],t.T)
for(s=J.n(s.a(a.i(0,"ops"))),q=t.G;s.j();)r.push(A.jm(B.a1,A.aa(s.gl()),q))
s=p.length
if(s<3||s>6||r.length===0)throw A.d(B.an)
return new A.bt(A.a4(p,t.S),B.aH,A.j(a.i(0,"target")),A.a4(r,q))},
mc(a){var s,r=A.c([],t.s)
for(s=J.n(a);s.j();)r.push(s.gl().b)
return A.x(["ops",r],t.N,t.X)},
ov(a){var s
A:{if("\ucd08\uae09"===a){s=new A.b6([3,9,A.c([B.n,B.k],t.T),A.F(t.G),15,1])
break A}if("\ubcf4\ud1b5"===a){s=new A.b6([4,9,A.c([B.n,B.k,B.d],t.T),A.ai([B.d],t.G),30,1])
break A}if("\ub3c4\uc804"===a){s=new A.b6([4,9,A.c([B.n,B.k,B.d,B.e],t.T),A.ai([B.e],t.G),40,1])
break A}if("\uace0\uae09"===a){s=new A.b6([5,9,A.c([B.n,B.k,B.d,B.e],t.T),A.ai([B.e],t.G),60,1])
break A}if("\ud5ec"===a){s=new A.b6([6,12,A.c([B.n,B.k,B.d,B.e],t.T),A.ai([B.d,B.e],t.G),120,1])
break A}s=A.t(A.y(a,"difficulty",null))}return s},
n6(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=null
A:{s="\ubcf4\ud1b5"===a
r=s
q=f
if(r){q=B.q===b
r=q
p=b
o=!0
n=!0}else{p=f
o=!1
n=!1
r=!1}if(r){r=new A.af(4,4)
break A}m=f
if(s){if(n)r=p
else{r=b
p=r
n=!0}m=B.o===r
r=m
l=!0}else{l=!1
r=!1}if(r){r=new A.af(6,5)
break A}k=f
if(s){if(n)r=p
else{r=b
p=r
n=!0}k=B.r===r
r=k
j=!0}else{j=!1
r=!1}if(r){r=new A.af(9,7)
break A}i="\ub3c4\uc804"===a
r=i
if(r)if(o)r=q
else{if(n)r=p
else{r=b
p=r
n=!0}q=B.q===r
r=q
o=!0}else r=!1
if(r){r=new A.af(7,5)
break A}if(i)if(l)r=m
else{if(n)r=p
else{r=b
p=r
n=!0}m=B.o===r
r=m
l=!0}else r=!1
if(r){r=new A.af(10,8)
break A}if(i)if(j)r=k
else{if(n)r=p
else{r=b
p=r
n=!0}k=B.r===r
r=k
j=!0}else r=!1
if(r){r=new A.af(16,11)
break A}h="\uace0\uae09"===a
r=h
if(r)if(o)r=q
else{if(n)r=p
else{r=b
p=r
n=!0}q=B.q===r
r=q
o=!0}else r=!1
if(r){r=new A.af(13,10)
break A}if(h)if(l)r=m
else{if(n)r=p
else{r=b
p=r
n=!0}m=B.o===r
r=m
l=!0}else r=!1
if(r){r=new A.af(16,14)
break A}if(h)if(j)r=k
else{if(n)r=p
else{r=b
p=r
n=!0}k=B.r===r
r=k
j=!0}else r=!1
if(r){r=new A.af(24,17)
break A}g="\ud5ec"===a
r=g
if(r)if(o)r=q
else{if(n)r=p
else{r=b
p=r
n=!0}q=B.q===r
r=q}else r=!1
if(r){r=new A.af(22,18)
break A}if(g)if(l)r=m
else{if(n)r=p
else{r=b
p=r
n=!0}m=B.o===r
r=m}else r=!1
if(r){r=new A.af(27,23)
break A}if(g)if(j)r=k
else{k=B.r===(n?p:b)
r=k}else r=!1
if(r){r=new A.af(36,28)
break A}r=A.t(A.y(a,"difficulty",f))}return r},
o2(a,b,c){var s=new A.fV(c)
switch(a){case"\ubcf4\ud1b5":if(b<=5&&!J.V(s.$1(B.d),1))return!1
if((b&1)===0&&J.V(s.$1(B.k),0))return!1
break
case"\ub3c4\uc804":if(b<=5&&!J.V(s.$1(B.e),1))return!1
break}return!0},
n5(a){var s
A:{if("\ubcf4\ud1b5"===a){s=2e4
break A}if("\ub3c4\uc804"===a){s=6e4
break A}if("\uace0\uae09"===a){s=12e4
break A}if("\ud5ec"===a){s=3e5
break A}s=400
break A}return s},
mX(a,b,c){var s,r,q,p
for(s=J.n(A.k6(b,a.length-1)),r=0,q=0;s.j();){p=A.hD(a,s.gl())
if(p==null)continue;++q
if(p===c)++r}return new A.d4(r,q)},
ks(a,b){var s,r,q,p
for(s=A.iA(b,b.r,A.m(b).c),r=J.E(a),q=s.$ti.c;s.j();){p=s.d
if(!r.q(a,p==null?q.a(p):p))return!1}return!0},
kc(a7,a8,a9,b0,b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3={},a4=a9.a,a5=a4[0]-1,a6=A.n6(a7,b1)
a3.a=B.b.p(b2,2147483646)+1
s=new A.fM(a3)
for(r=0;r<3;++r)s.$1(2)
q=new A.fK(a7,a8,a9)
p=A.n5(a7)
for(o=a6.a,n=a6.b,m=t.T,l=a5<0,k=t.t,j="Length must be a non-negative integer: "+a5,i=null,h=0;h<p;++h){g=a4[0]
f=A.c(new Array(g),k)
for(e=0;e<g;++e){d=s.$1(a4[1])
if(typeof d!=="number")return A.aB(d)
f[e]=1+d}if(l)A.t(A.bP(j))
c=A.c(new Array(a5),m)
for(b=0;b<a5;++b){d=a4[2]
c[b]=B.a.i(d,s.$1(d.length))}if(!A.ks(c,a4[3]))continue
if(!A.o2(a7,a8,c))continue
a=A.hD(f,c)
if(a==null||a<a4[5]||a>a4[4])continue
if(b0.q(0,B.a.B(f,",")+"="+A.e(a)))continue
a0=A.mX(f,a4[2],a)
d=a0.a
if(d!==1){if(i==null)i=new A.c5([0,d,1073741824,f,c,a,a0.b])
continue}a1=A.kz(f,a4[2],a)
if(a1<n)a2=n-a1
else a2=a1>o?a1-o:0
if(a2===0)return q.$7$cost$exact$fallback$numbers$solution$target$valid(a1,1,!1,f,c,a,a0.b)
if(i==null||a2<i.a[2])i=new A.c5([a1,1,a2,f,c,a,a0.b])}if(i==null)return A.kc(a7,a8,a9,B.D,b1,b2,b3)
a4=i.a
o=a4[3]
n=a4[4]
m=a4[5]
l=a4[1]
k=a4[6]
return q.$7$cost$exact$fallback$numbers$solution$target$valid(a4[0],l,!0,o,n,m,k)},
ob(a,b){return $.oc.a9(a,new A.ha(b))},
oZ(a,b){var s,r,q,p,o,n
if(!B.a.q(B.h,a))throw A.d(A.y(a,"difficulty",null))
s=A.ov(a)
if(a==="\ucd08\uae09"){r=A.ob(a,s)
q=J.E(r)
q=q.i(r,B.b.p(B.b.p((B.b.p((625341585^b&2147483647)&2147483647,2147483646)+1)*48271,2147483647),q.gm(r))).a
p=q[0]
o=q[1]
q=q[2]
n=s.a[2]
A.kz(p,n,q)
return new A.bt(p,o,q,n)}return A.kc(a,21,s,B.D,B.o,(625341585^b&2147483647)&2147483647,0)},
C:function C(a,b,c){this.c=a
this.a=b
this.b=c},
fv:function fv(a,b){this.a=a
this.b=b},
fu:function fu(a,b){this.a=a
this.b=b},
bt:function bt(a,b,c,d){var _=this
_.c=a
_.d=b
_.e=c
_.f=d},
bT:function bT(a,b){this.a=a
this.b=b},
fV:function fV(a){this.a=a},
fW:function fW(a){this.a=a},
fM:function fM(a){this.a=a},
fK:function fK(a,b,c){this.a=a
this.b=b
this.c=c},
ha:function ha(a){this.a=a},
h8:function h8(a,b){this.a=a
this.b=b},
h9:function h9(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
kD(a){var s,r,q,p=A.c([],t.n)
for(s=-a,r=s;r<=a;++r)for(q=s;q<=a;++q)if(Math.abs(q+r)<=a)p.push(new A.l(q,r))
return p},
iF(a,b,c){var s,r,q
for(s=a.length,r=0;r<s;++r){q=a[r]
if(q.a===b&&q.b===c)return r}return null},
kG(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=A.c([],t.p)
for(s=t.t,r=0;r<3;++r){q=B.aJ[r]
p=q.a
o=q.b
for(q=a.length,n=2*p,m=2*o,l=0;l<a.length;a.length===q||(0,A.k)(a),++l){k=a[l]
j=k.a
i=k.b
h=A.iF(a,j+p,i+o)
g=A.iF(a,j+n,i+m)
if(h==null||g==null)continue
k=A.iF(a,j,i)
k.toString
k=A.c([k,h,g],s)
B.a.E(k)
B.a.k(f,k)}}return f},
jp(a){var s,r,q=a.i(0,"values"),p=a.i(0,"target"),o=a.i(0,"memorize_seconds")
if(t.j.b(q)){s=J.E(q)
s=s.gm(q)!==$.bO().length||s.X(q,new A.ek())||!A.bl(p)||!A.bl(o)||o<0||o>60}else s=!0
if(s)throw A.d(B.aq)
s=t.S
r=A.a4(J.lW(q,s),s)
return new A.aW(r,p,A.a4(A.pw(r,p),t.L),o)},
pw(a,b){var s,r=A.c([],t.p),q=a.length===37?$.j3():$.ds(),p=q.length,o=t.S,n=0
for(;n<q.length;q.length===p||(0,A.k)(q),++n){s=q[n]
if(B.a.aq(s,0,new A.hI(a),o)===b)r.push(s)}return r},
pv(a,b,c){return $.lL().aL(a,b,new A.hH(a,b,c),c)},
kE(a,b){var s
A:{if("\ucd08\uae09"===a){s=new A.l(3,b<10?3:4)
break A}if("\ubcf4\ud1b5"===a){s=new A.l(4,b<6?4:5)
break A}if("\ub3c4\uc804"===a){s=new A.l(5,b<8?5:6)
break A}if("\uace0\uae09"===a){s=new A.l(6,b<10?6:7)
break A}if("\ud5ec"===a){s=new A.l(8,b<10?9:10)
break A}s=A.t(A.y(a,"difficulty",null))}return s},
iS(a,b){var s
A:{if("\ucd08\uae09"===a){s=B.b3
break A}if("\ubcf4\ud1b5"===a){s=new A.l(3,b<10?4:5)
break A}if("\ub3c4\uc804"===a){s=new A.l(b<10?4:5,6)
break A}if("\uace0\uae09"===a){s=new A.l(b<10?6:7,12)
break A}if("\ud5ec"===a){s=B.bk
break A}s=A.t(A.y(a,"difficulty",null))}return s},
o0(a,b){var s
A:{if("\ucd08\uae09"===a){s=new A.l(3,b<6?3:4)
break A}if("\ubcf4\ud1b5"===a){s=new A.l(4,b<6?4:5)
break A}if("\ub3c4\uc804"===a){s=new A.l(4,b<8?5:6)
break A}if("\uace0\uae09"===a){s=new A.l(b<10?5:6,7)
break A}s=A.t(A.y(a,"difficulty",null))}return s},
kF(a,b){var s,r,q
A:{if("\ucd08\uae09"===a||"\ubcf4\ud1b5"===a){s=0
break A}if("\ub3c4\uc804"===a){s=Math.max(12,15-B.b.D(b-1,5))
s+=B.b.p(b,5)===0?2:0
break A}if("\uace0\uae09"===a){s=Math.max(16,20-B.b.D(b-1,5))
s+=B.b.p(b,5)===0?2:0
break A}if("\ud5ec"===a){s=A.iR(a,b)
r=Math.max(18,24-B.b.D(b-1,5))
q=B.b.p(b,5)===0?2:0
q=Math.max(2*s,r+q)
s=q
break A}s=A.t(A.y(a,"difficulty",null))}return s},
iR(a,b){var s
A:{if("\ub3c4\uc804"===a){s=B.b.p(b,5)===0?4:3
break A}if("\uace0\uae09"===a){s=B.b.p(b,5)===0?5:4
break A}if("\ud5ec"===a){if(b<=10)s=6
else s=b<=20?7:8
s=Math.min(9,s+(B.b.p(b,5)===0?1:0))
break A}s=0
break A}return s},
nz(b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
if(b4>=65536)return A.nD(b2,b3,b4)
if(b2==="\uace0\uae09"||b2==="\ud5ec")return A.nC(b2,b3,b4)
s=new A.M()
s.I(A.eb(b2,b3,b4))
r=A.kE(b2,b3)
q=r.a
p=q+s.u(r.b-q+1)
o=A.iS(b2,b3)
n=o.a
m=o.b
l=$.bO().length
k=t.S
j=A.K(l,0,!1,k)
i=$.ds().length
h=A.K(i,0,!1,k)
g=A.K(64,0,!1,k)
for(f=b2==="\ub3c4\uc804",e=t.p,d=t.t,c=0;;++c)for(b=n-c,a=m+c,a0=0;a0<5000;++a0){for(a1=0;a1<l;++a1)B.a.n(j,a1,1+s.u(9))
B.a.ag(g,0,64,0)
for(a2=0;a3=$.ds(),a2<a3.length;++a2){a4=a3[a2]
a3=a4.length
if(0>=a3)return A.a(a4,0)
a5=a4[0]
if(!(a5>=0&&a5<l))return A.a(j,a5)
a5=j[a5]
if(1>=a3)return A.a(a4,1)
a6=a4[1]
if(!(a6>=0&&a6<l))return A.a(j,a6)
a6=j[a6]
if(2>=a3)return A.a(a4,2)
a3=a4[2]
if(!(a3>=0&&a3<l))return A.a(j,a3)
a7=a5+a6+j[a3]
B.a.n(h,a2,a7)
if(!(a7>=0&&a7<64))return A.a(g,a7)
B.a.n(g,a7,g[a7]+1)}a3=A.c([],d)
for(a7=6;a7<63;++a7){if(g[a7]===p){a5=g[a7-1]+g[a7+1]
a5=a5>=b&&a5<=a}else a5=!1
if(a5)a3.push(a7)}a5=a3.length
if(a5===0)continue
a5=s.u(a5)
if(!(a5>=0&&a5<a3.length))return A.a(a3,a5)
a8=a3[a5]
a9=A.aD(j,!1,k)
a9.$flags=3
b0=a9
a5=A.c([],e)
for(a2=0;a3=$.ds(),a2<a3.length;++a2){if(!(a2<i))return A.a(h,a2)
if(h[a2]===a8)a5.push(a3[a2])}b1=f?A.kh(s,l,a5,A.iR(b2,b3)):A.F(k)
if(b1==null)continue
a9=A.aD(a5,!1,t.L)
a9.$flags=3
l=A.kF(b2,b3)
A.cB(k).M(0,b1)
return new A.aW(b0,a8,a9,l)}},
nC(a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=null,a7=new A.M()
a7.I(A.eb(a8,a9,b0))
s=$.j3()
r=A.kE(a8,a9)
q=r.a
p=r.b
for(o=t.t,n=t.S,m=t.M,l=0;l<1e5;++l){k=A.c(new Array(37),o)
for(j=0;j<37;++j)k[j]=1+a7.u(9)
i=A.a3(n,m)
for(h=s.length,g=0;g<s.length;s.length===h||(0,A.k)(s),++g){f=s[g]
e=f.length
if(0>=e)return A.a(f,0)
d=f[0]
c=k.length
if(!(d>=0&&d<c))return A.a(k,d)
d=k[d]
if(1>=e)return A.a(f,1)
b=f[1]
if(!(b>=0&&b<c))return A.a(k,b)
b=k[b]
if(2>=e)return A.a(f,2)
e=f[2]
if(!(e>=0&&e<c))return A.a(k,e)
J.ip(i.a9(d+b+k[e],new A.fC()),f)}h=A.c([],o)
for(e=new A.bx(i,i.r,i.e,i.$ti.h("bx<1,2>"));e.j();){a=e.d
d=a.b
c=J.E(d)
b=!1
if(c.gm(d)>=q)if(c.gm(d)<=p){d=a.a
c=d-1
a0=i.i(0,c)
a0=a0==null?a6:J.W(a0)
if(a0==null)a0=0;++d
a1=i.i(0,d)
a1=a1==null?a6:J.W(a1)
if(a1==null)a1=0
if(a0+a1>=A.iS(a8,a9).a){c=i.i(0,c)
c=c==null?a6:J.W(c)
if(c==null)c=0
d=i.i(0,d)
d=d==null?a6:J.W(d)
if(d==null)d=0
d=c+d<=A.iS(a8,a9).b}else d=b}else d=b
else d=b
if(d)h.push(a.a)}e=h.length
if(e===0)continue
e=a7.u(e)
if(!(e>=0&&e<h.length))return A.a(h,e)
a2=h[e]
e=i.i(0,a2)
e.toString
a3=A.kh(a7,k.length,e,A.iR(a8,a9))
if(a3==null)continue
a4=A.aD(k,!1,n)
a4.$flags=3
a5=A.aD(e,!1,t.L)
a5.$flags=3
o=A.kF(a8,a9)
A.cB(n).M(0,a3)
return new A.aW(a4,a2,a5,o)}throw A.d(A.b0("No large hexagon board for "+a8+" "+a9))},
kh(a,b,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=t.S,c=A.F(d)
for(s=J.ad(a0),r=t.h9,q=r.h("ar<D.E>"),p=r.h("D.E"),o=t.t;s.X(a0,new A.fY(c));){n=A.c([],o)
for(m=0;m<b;++m)if(!c.q(0,m)&&s.S(a0,new A.fZ(m,c)))n.push(m)
if(n.length===0)return e
B.a.F(n,a)
l=new A.h0(a0,c)
k=B.a.gA(n)
for(j=new A.a_(n,1,e,r),j.aa(n,1,e,d),j=new A.ar(j,j.gm(0),q);j.j();){n=j.d
i=n==null?p.a(n):n
n=l.$1(i)
h=l.$1(k)
if(typeof n!=="number")return n.bG()
if(typeof h!=="number")return A.aB(h)
if(n>h)k=i}c.k(0,k)
if(c.a>a1)return e}d=A.c([],o)
for(g=0;g<b;++g)if(!c.q(0,g))d.push(g)
B.a.F(d,a)
for(r=d.length,f=0;f<d.length;d.length===r||(0,A.k)(d),++f){m=d[f]
if(c.a>=a1)break
if(s.S(a0,new A.h_(m,c)))c.k(0,m)}return c},
nD(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=new A.M()
a2.I(A.eb(a3,a4,a5))
s=A.o0(a3,a4)
r=s.a
q=r+a2.u(s.b-r+1)
p=new A.fJ(a3==="\uace0\uae09",a2)
for(o=t.S,n=t.M,m=t.t,l=q;l>=1;--l)for(k=0;k<4000;++k){j=$.bO().length
i=A.c(new Array(j),m)
for(h=0;h<j;++h)i[h]=p.$0()
g=A.a3(o,n)
for(f=$.ds(),e=f.length,d=0;d<f.length;f.length===e||(0,A.k)(f),++d){c=f[d]
J.ip(g.a9(B.a.aq(c,0,new A.fD(i),o),new A.fE()),c)}f=g.$ti.h("bw<1,2>")
e=f.h("by<i.E,b>")
b=A.u(new A.by(new A.L(new A.bw(g,f),f.h("o(i.E)").a(new A.fF(l)),f.h("L<i.E>")),f.h("b(i.E)").a(new A.fG()),e),e.h("i.E"))
B.a.E(b)
f=b.length
if(f===0)continue
n=a2.u(f)
if(!(n>=0&&n<b.length))return A.a(b,n)
a=b[n]
a0=A.aD(i,!1,o)
a0.$flags=3
n=g.i(0,a)
n.toString
a1=A.aD(n,!1,t.L)
a1.$flags=3
A:{if("\uace0\uae09"===a3){o=Math.max(7,10-B.b.D(a4-1,5))
break A}if("\ub3c4\uc804"===a3){o=Math.max(12,15-B.b.D(a4-1,5))
break A}o=0
break A}return new A.aW(a0,a,a1,o)}throw A.d(A.b0("No hexagon board for "+a3+" "+a4))},
aW:function aW(a,b,c,d){var _=this
_.c=a
_.d=b
_.e=c
_.f=d},
ek:function ek(){},
el:function el(){},
hI:function hI(a){this.a=a},
hH:function hH(a,b,c){this.a=a
this.b=b
this.c=c},
fC:function fC(){},
fY:function fY(a){this.a=a},
fX:function fX(a){this.a=a},
fZ:function fZ(a,b){this.a=a
this.b=b},
h0:function h0(a,b){this.a=a
this.b=b},
h2:function h2(a,b){this.a=a
this.b=b},
h1:function h1(a){this.a=a},
h_:function h_(a,b){this.a=a
this.b=b},
fJ:function fJ(a,b){this.a=a
this.b=b},
fD:function fD(a){this.a=a},
fE:function fE(){},
fF:function fF(a){this.a=a},
fG:function fG(){},
iV(a,b){var s,r,q,p,o=B.b.C(b,a),n=B.b.p(b,a),m=A.c([],t.t)
for(s=0;s<8;++s){r=B.aE[s]
q=r.b
r=o+r.a
p=!1
if(r>=0)if(r<a){p=n+q
p=p>=0&&p<a}if(p)m.push(r*a+n+q)}return m},
mj(a,b,c,d,e){var s,r,q=A.iv(e,A.q(e).c),p=B.a.gA(e),o=t.S
o=A.a3(o,o)
for(s=a.gap(),s=s.gv(s);s.j();){r=s.gl()
o.n(0,r.b,r.a)}return new A.dN(d,e,a,o,q,p)},
mk(a,b,c,d,e){var s,r,q=t.S
q=A.a3(q,q)
for(s=a.gap(),s=s.gv(s);s.j();){r=s.gl()
q.n(0,r.b,r.a)}return new A.dN(d,B.i,a,q,c,e)},
js(a,b){var s,r,q,p,o,n,m=new A.er(),l=m.$1(a.i(0,"size")),k=m.$1(a.i(0,"start")),j=t.S,i=A.F(j)
for(s=t.j,r=J.n(s.a(a.i(0,"open")));r.j();)i.k(0,m.$1(r.gl()))
r=A.a3(j,j)
for(q=J.n(s.a(a.i(0,"checkpoints")));q.j();){p=s.a(q.gl())
o=J.E(p)
r.n(0,m.$1(o.i(p,0)),m.$1(o.i(p,1)))}n=!0
if(!(l<3))if(!(l>10)){if(!i.X(0,new A.es(l)))if(i.q(0,k)){s=r.$ti
if(!new A.ab(r,s.h("ab<1>")).X(0,new A.et(k,i))){s=s.h("aL<2>")
s=new A.aL(r,s).X(0,new A.eu(i))||A.jv(new A.aL(r,s),s.h("i.E")).a!==r.a}else s=n}else s=n
else s=n
n=s}if(n)throw A.d(B.aj)
i=A.jE(i,j)
return A.mk(A.jk(r,j,j),b,i,l,k)},
hj(a){var s
A:{if("\ucd08\uae09"===a){s=new A.b5([0,0.56,5,0,0.8])
break A}if("\ubcf4\ud1b5"===a){s=new A.b5([0,0.62,6,0,0.9])
break A}if("\ub3c4\uc804"===a){s=new A.b5([2,0.68,7,3,0.94])
break A}if("\uace0\uae09"===a){s=new A.b5([3,0.75,8,4,1])
break A}if("\ud5ec"===a){s=new A.b5([5,0.94,8,6,1])
break A}s=A.t(A.y(a,"difficulty",null))}return s},
kI(a,b){var s=A.hj(a),r=Math.min(1,(b-1)/40),q=s.a,p=q[2],o=p*p
p=q[1]
return B.b.V(B.b.a1(B.c.b4(o*(p+(q[4]-p)*r)),4,o))},
pp(a,b,c,d){var s
if(a==="\ud5ec")return A.nB(b,d)
s=A.kd(a,b,d,null)
return s},
nB(a,b){var s,r,q,p,o,n,m,l,k,j=A.hj("\ud5ec").a[2]*A.hj("\ud5ec").a[2],i=A.kI("\ud5ec",a),h=Math.min(j,i+Math.max(2,B.c.K(j*0.08))),g=new A.M()
g.I(b^625341585)
s=i+g.u(h-i+1)
r=new A.fB()
for(q=null,p=-1,o=0;o<32;++o){n=A.kd("\ud5ec",a,o===0?b:(b^o*2246822507)&2147483647,s)
g=n.r
if(g.gm(g)!==s&&q!=null)continue
m=A.pI(n,40001)
l=!0
if(q!=null){k=q.r
if(k.gm(k)===s){l=r.$1(m)
k=r.$1(p)
if(typeof l!=="number")return l.cA()
if(typeof k!=="number")return A.aB(k)
k=l<k
l=k}}if(l){p=m
q=n}if(J.V(r.$1(m),0)&&g.gm(g)===s)break}q.toString
return q},
kd(a,b,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=A.hj(a).a,e=f[2],d=e*e,c=new A.M()
c.I(a0)
s=Math.min(1,(b-1)/40)
r=A.kI(a,b)
q=r+c.u(Math.min(d,r+Math.max(2,B.c.K(d*0.08)))-r+1)
if(a1==null)a1=q
p=A.c([],t.t)
for(o=0;o<400;++o){n=new A.M()
n.I((a0^o*2654435761)&2147483647)
m=A.kt(e,a1,n)
if(m.length>p.length)p=m
if(p.length>=a1)break}if(p.length<r){o=400
for(;;){if(!(o<4000&&p.length<r))break
n=new A.M()
n.I((a0^o*2654435761)&2147483647)
m=A.kt(e,r,n)
if(m.length>p.length)p=m;++o}}n=f[0]
l=n+B.b.V(B.b.a1(B.c.b4((f[3]-n+1)*s),0,f[3]-f[0]))
f=t.S
k=A.a3(f,f)
if(l>0){j=p.length-3+1
for(i=0;i<l;){h=3+B.b.C(j*i,l);++i
g=h+c.u(Math.max(1,3+B.b.C(j*i,l)-1-h+1))
n=g-1
if(!(n>=0&&n<p.length))return A.a(p,n)
k.n(0,p[n],g)}}n=A.a4(p,f)
return A.mj(A.jk(k,f,f),a,b,e,n)},
kt(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=a*a,g=A.K(h,!1,!1,t.y),f=c.u(h),e=t.t,d=A.c([f],e)
B.a.n(g,f,!0)
while(d.length<b){s=A.c([],e)
for(r=A.iV(a,f),q=r.length,p=0;p<r.length;r.length===q||(0,A.k)(r),++p){o=r[p]
if(!(o>=0&&o<h))return A.a(g,o)
if(!g[o])s.push(o)}if(s.length===0)break
n=A.c([],e)
for(r=s.length,m=99,p=0;p<s.length;s.length===r||(0,A.k)(s),++p){o=s[p]
for(q=A.iV(a,o),l=q.length,k=0,j=0;j<l;++j){i=q[j]
if(!(i>=0&&i<h))return A.a(g,i)
if(!g[i])++k}if(k===0&&d.length+1<b&&s.length>1)k=50
if(k<m){B.a.bu(n)
B.a.k(n,o)
m=k}else if(k===m)B.a.k(n,o)}s=c.u(n.length)
if(!(s>=0&&s<n.length))return A.a(n,s)
f=n[s]
B.a.n(g,f,!0)
B.a.k(d,f)}return d},
dN:function dN(a,b,c,d,e,f){var _=this
_.c=a
_.d=b
_.e=c
_.f=d
_.r=e
_.w=f},
ev:function ev(){},
er:function er(){},
es:function es(a){this.a=a},
et:function et(a,b){this.a=a
this.b=b},
eu:function eu(a){this.a=a},
fB:function fB(){},
pH(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g={},f=a.c,e=f*f,d=new A.M()
d.I(c)
s=new Uint8Array(e)
for(r=a.r,q=r.gv(r),p=q.$ti.c;q.j();){o=q.d
if(o==null)o=p.a(o)
if(o>>>0!==o||o>=e)return A.a(s,o)
s[o]=1}n=new Uint8Array(e)
q=A.c([],t.p)
for(m=0;m<e;++m)q.push(A.iV(f,m))
p=a.e.gbD()
l=A.u(p,A.m(p).h("i.E"))
B.a.E(l)
k=A.u(r,A.m(r).c)
j=new Int32Array(e)
i=new Int32Array(e)
h=r.gm(r)
g.a=0
r=new A.hN(s,n)
p=a.w
if(!(p>=0&&p<e))return A.a(n,p)
n[p]=1
new A.hQ(g,h,b,new A.hO(k,n,q,r,l,a,j,e,i),a,q,r,d,new A.hP(q,r),n).$2(p,1)
return Math.min(g.a,b)},
pI(a,b){var s=b,r=0
for(;;){if(!(r<3&&s>0))break
s=Math.min(s,A.pH(a,b,r));++r}return s},
hN:function hN(a,b){this.a=a
this.b=b},
hO:function hO(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
hP:function hP(a,b){this.a=a
this.b=b},
hQ:function hQ(a,b,c,d,e,f,g,h,i,j){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j},
hR:function hR(a){this.a=a},
pP(a){var s
A:{if("\ucd08\uae09"===a){s=B.ax
break A}if("\ubcf4\ud1b5"===a){s=B.ay
break A}if("\ub3c4\uc804"===a){s=B.az
break A}if("\uace0\uae09"===a){s=B.aA
break A}if("\ud5ec"===a){s=B.aB
break A}s=A.t(A.y(a,"difficulty",null))}return s},
o9(a,b){var s=A.K(a,-1,!1,t.S)
return new A.h5(a,b,A.K(a,!1,!1,t.y),s).$1(0)?s:null},
nH(a,b,c){var s,r,q,p,o,n=a*a,m=A.K(n,-1,!1,t.S),l=A.c([],t.n),k=new A.fO(a,m,l)
for(s=b.length,r=0;r<a;++r){if(!(r<s))return A.a(b,r)
B.a.n(m,r*a+b[r],r)}for(r=0;r<a;++r){if(!(r<s))return A.a(b,r)
k.$1(r*a+b[r])}while(s=l.length,s!==0){q=c.u(s)
if(!(q>=0&&q<l.length))return A.a(l,q)
p=l[q]
o=p.a
B.a.n(l,q,B.a.gP(l))
if(0>=l.length)return A.a(l,-1)
l.pop()
if(!(o>=0&&o<n))return A.a(m,o)
if(m[o]!==-1)continue
B.a.n(m,o,p.b)
k.$1(o)}return m},
op(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g=t.t,f=A.c([],g)
for(s=a*a,r=b.length,q=0;q<s;++q){if(!(q<r))return A.a(b,q)
if(b[q]===c&&q!==d)f.push(q)}if(f.length===0)return!1
p=A.ai([B.a.gA(f)],t.S)
o=A.c([B.a.gA(f)],g)
while(g=o.length,g!==0){if(0>=g)return A.a(o,-1)
n=o.pop()
m=B.b.C(n,a)
l=B.b.p(n,a)
for(k=0;k<4;++k){g=B.I[k]
j=m+g.a
i=l+g.b
if(j<0||i<0||j>=a||i>=a)continue
h=j*a+i
if(h!==d){if(!(h>=0&&h<r))return A.a(b,h)
g=b[h]!==c}else g=!0
if(g)continue
if(p.k(0,h))B.a.k(o,h)}}return p.a===f.length},
pN(a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=null,a5=new A.M()
a5.I(a7)
s=A.o9(a6,a5)
if(s==null)return a4
r=A.nH(a6,s,a5)
for(q=r.length,p=t.S,o=s.length,n=t.t,m=0;m<=80;++m){l=A.pM(a6,r,s)
if(l==null)return new A.d8(r,s)
if(m===80)return a4
k=A.c([],n)
for(j=l.length,i=0;i<a6;++i){if(!(i<j))return A.a(l,i)
h=l[i]
if(!(i<o))return A.a(s,i)
if(h!==s[i])k.push(i*a6+h)}B.a.F(k,a5)
j=k.length
f=0
for(;;){if(!(f<k.length)){g=!1
break}A:{e=k[f]
if(!(e>=0&&e<q))return A.a(r,e)
d=r[e]
i=B.b.C(e,a6)
c=B.b.p(e,a6)
b=A.F(p)
for(a=0;a<4;++a){h=B.I[a]
a0=i+h.a
a1=c+h.b
if(a0<0||a1<0||a0>=a6||a1>=a6)continue
h=a0*a6+a1
if(!(h>=0&&h<q))return A.a(r,h)
a2=r[h]
if(a2!==d)b.k(0,a2)}if(b.a===0||!A.op(a6,r,d,e))break A
a3=A.u(b,b.$ti.c)
B.a.E(a3)
k=a5.u(a3.length)
if(!(k>=0&&k<a3.length))return A.a(a3,k)
B.a.n(r,e,a3[k])
g=!0
break}k.length===j||(0,A.k)(k);++f}if(!g)return a4}return a4},
pO(a,b){var s,r,q,p,o,n,m,l,k,j,i,h
if(!B.a.q(B.h,a))throw A.d(A.y(a,"difficulty",null))
s=A.pP(a)
r=(1013904242^b&2147483647)&2147483647
for(q=s.d,p=s.b,o=s.a,n=s.c,m=null,l=0;l<4000;++l){k=A.pN(o,B.b.p(r+l*104729,2147483647))
if(k==null)continue
j=k.a
i=A.pQ(o,j)
if(!i.a)continue
if(m==null)m=k
h=i.b
if(h<p||h>n)continue
if(i.c<q)continue
return new A.cx(o,j,k.b)}if(m==null)throw A.d(A.b0("No \ub4f1\ubd88 \ub193\uae30 board for "+a+" seed "+b))
return A.o1(a,0,0,o,m)},
o1(a,b,c,d,e){return new A.cx(d,e.a,e.b)},
bv:function bv(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
h5:function h5(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
fO:function fO(a,b,c){this.a=a
this.b=b
this.c=c},
jt(a,b){var s,r,q,p=A.j(a.i(0,"size")),o=A.c([],t.t)
for(s=J.n(t.j.a(a.i(0,"regions")));s.j();)o.push(A.j(s.gl()))
if(p<4||p>10||o.length!==p*p)throw A.d(B.al)
for(s=o.length,r=0;r<s;++r){q=o[r]
if(q<0||q>=p)throw A.d(B.am)}return new A.cx(p,A.a4(o,t.S),B.i)},
cx:function cx(a,b,c){this.d=a
this.e=b
this.f=c},
iW(a){var s
A:{if(B.V===a){s=1
break A}if(B.F===a||B.W===a){s=2
break A}if(B.G===a){s=3
break A}if(B.X===a){s=4
break A}s=null}return s},
kK(a,b){var s,r,q=A.ol(a)
if(q!=null)return q
if(b<2)return null
s=A.nk(a)
if(s==null)s=A.n9(a)
if(s!=null)return s
if(b<3)return null
r=A.oq(a)
if(r!=null)return r
if(b<4)return null
return A.nl(a)},
kJ(a,b){var s,r,q,p,o=b.b
if(o!=null)a.bA(o)
for(s=b.c,r=s.length,q=a.c,p=0;p<s.length;s.length===r||(0,A.k)(s),++p)B.a.n(q,s[p],!1)},
ol(a){var s,r,q,p,o
for(s=a.ga3(),r=s.length,q=0;q<s.length;s.length===r||(0,A.k)(s),++q){p=s[q]
if(a.ae(p))continue
o=a.ab(p)
if(o.length===1)return new A.aY(B.V,B.a.gA(o),B.i)}return null},
nk(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=a.a
for(s=2*b,r=a.b,q=r.length,p=t.t,o=0;o<2;++o)for(n=B.Y[o]*b,m=0;m<b;++m){l=a.ga3()
k=n+m
if(!(k<l.length))return A.a(l,k)
j=l[k]
if(a.ae(j))continue
i=a.ab(j)
if(i.length===0)continue
for(l=B.a.gaf(j),h=0;h<b;++h){k=a.ga3()
g=s+h
if(!(g<k.length))return A.a(k,g)
f=k[g]
if(a.ae(f))continue
e=a.ab(f)
if(e.length===0)continue
if(B.a.S(e,l)){k=A.c([],p)
for(g=i.length,d=0;d<i.length;i.length===g||(0,A.k)(i),++d){c=i[d]
if(!(c>=0&&c<q))return A.a(r,c)
if(r[c]!==h)k.push(c)}if(k.length!==0)return new A.aY(B.F,null,k)}if(B.a.S(i,new A.fw(a,h))){k=A.c([],p)
for(g=e.length,d=0;d<e.length;e.length===g||(0,A.k)(e),++d){c=e[d]
if(!B.a.q(j,c))k.push(c)}if(k.length!==0)return new A.aY(B.F,null,k)}}}return null},
n9(a){var s,r,q,p,o,n,m,l,k,j
for(s=a.a,s*=s,r=t.S,q=a.c,p=0;p<s;++p){if(!(p<q.length))return A.a(q,p)
if(!q[p])continue
o=a.gbc()
if(!(p<o.length))return A.a(o,p)
o=o[p]
n=A.cB(r)
n.M(0,o)
n.k(0,p)
for(o=a.ga3(),m=o.length,l=0;l<o.length;o.length===m||(0,A.k)(o),++l){k=o[l]
if(a.ae(k)||B.a.q(k,p))continue
j=a.ab(k)
if(j.length!==0&&B.a.S(j,n.gaf(n)))return new A.aY(B.W,null,A.c([p],t.t))}}return null},
ft(a,b,c){return new A.bj(A.ni(a,b,c),t.aM)},
ni(a,b,c){return function(){var s=a,r=b,q=c
var p=0,o=2,n=[],m,l,k,j,i,h,g,f,e
return function $async$ft(d,a0,a1){if(a0===1){n.push(a1)
p=o}for(;;)switch(p){case 0:p=r===0?3:4
break
case 3:p=5
return d.b=B.i,1
case 5:p=1
break
case 4:m=s-r,l=r-1,k=t.t,j=q
case 6:if(!(j<=m)){p=8
break}i=j+1,h=A.ft(s,l,i),g=h.$ti,h=new A.aI(h.a(),g.h("aI<1>")),g=g.c
case 9:if(!h.j()){p=10
break}f=h.b
if(f==null)f=g.a(f)
e=A.c([j],k)
B.a.M(e,f)
p=11
return d.b=e,1
case 11:p=9
break
case 10:case 7:j=i
p=6
break
case 8:case 1:return 0
case 2:return d.c=n.at(-1),3}}}},
oq(a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=a9.a,a7=t.t,a8=A.c([],a7)
for(s=2*a6,r=0;r<a6;++r){q=a9.ga3()
p=s+r
if(!(p<q.length))return A.a(q,p)
if(!a9.ae(q[p]))a8.push(r)}for(q=a9.b,p=q.length,o=t.S,n=0;n<2;++n){m=B.Y[n]
l=new A.hi(m,a6)
k=A.c([],a7)
for(j=m*a6,i=0;i<a6;++i){h=a9.ga3()
g=j+i
if(!(g<h.length))return A.a(h,g)
if(!a9.ae(h[g]))k.push(i)}for(f=2;h=a8.length,f<h;++f){for(h=A.ft(h,f,0),g=h.$ti,h=new A.aI(h.a(),g.h("aI<1>")),g=g.c;h.j();){e=h.b
if(e==null)e=g.a(e)
d=A.F(o)
for(e=J.n(e);e.j();){c=e.gl()
if(c>>>0!==c||c>=a8.length)return A.a(a8,c)
d.k(0,a8[c])}b=A.F(o)
a=A.c([],a7)
for(e=d.$ti,c=new A.P(d,d.r,e.h("P<1>")),c.c=d.e,e=e.c;c.j();){a0=c.d
if(a0==null)a0=e.a(a0)
a1=a9.ga3()
a0=s+a0
if(!(a0>=0&&a0<a1.length))return A.a(a1,a0)
a0=a9.ab(a1[a0])
a1=a0.length
a2=0
for(;a2<a0.length;a0.length===a1||(0,A.k)(a0),++a2){a3=a0[a2]
b.k(0,l.$1(a3))
B.a.k(a,a3)}}if(b.a!==f)continue
e=A.c([],a7)
for(c=b.$ti,a0=new A.P(b,b.r,c.h("P<1>")),a0.c=b.e,c=c.c;a0.j();){a1=a0.d
if(a1==null)a1=c.a(a1)
a4=a9.ga3()
a1=j+a1
if(!(a1>=0&&a1<a4.length))return A.a(a4,a1)
a1=a9.ab(a4[a1])
a4=a1.length
a2=0
for(;a2<a1.length;a1.length===a4||(0,A.k)(a1),++a2){a3=a1[a2]
if(!(a3>=0&&a3<p))return A.a(q,a3)
if(!d.q(0,q[a3]))e.push(a3)}}if(e.length!==0)return new A.aY(B.G,null,e)}for(h=A.ft(k.length,f,0),g=h.$ti,h=new A.aI(h.a(),g.h("aI<1>")),g=g.c;h.j();){e=h.b
if(e==null)e=g.a(e)
d=A.F(o)
for(e=J.n(e);e.j();){c=e.gl()
if(c>>>0!==c||c>=k.length)return A.a(k,c)
d.k(0,k[c])}a5=A.F(o)
a=A.c([],a7)
for(e=d.$ti,c=new A.P(d,d.r,e.h("P<1>")),c.c=d.e,e=e.c;c.j();){a0=c.d
if(a0==null)a0=e.a(a0)
a1=a9.ga3()
a0=j+a0
if(!(a0>=0&&a0<a1.length))return A.a(a1,a0)
a0=a9.ab(a1[a0])
a1=a0.length
a2=0
for(;a2<a0.length;a0.length===a1||(0,A.k)(a0),++a2){a3=a0[a2]
if(!(a3>=0&&a3<p))return A.a(q,a3)
a5.k(0,q[a3])
B.a.k(a,a3)}}if(a5.a!==f)continue
e=A.c([],a7)
for(c=a5.$ti,a0=new A.P(a5,a5.r,c.h("P<1>")),a0.c=a5.e,c=c.c;a0.j();){a1=a0.d
if(a1==null)a1=c.a(a1)
a4=a9.ga3()
a1=s+a1
if(!(a1>=0&&a1<a4.length))return A.a(a4,a1)
a1=a9.ab(a4[a1])
a4=a1.length
a2=0
for(;a2<a1.length;a1.length===a4||(0,A.k)(a1),++a2){a3=a1[a2]
if(!d.q(0,l.$1(a3)))e.push(a3)}}if(e.length!==0)return new A.aY(B.G,null,e)}}}return null},
nl(a){var s,r,q,p,o,n,m,l,k,j,i
for(s=a.a,r=s*s,q=a.d,p=t.y,o=a.b,n=a.c,m=0;m<r;++m){if(!(m<n.length))return A.a(n,m)
if(!n[m])continue
l=A.u(n,p)
k=A.u(q,p)
j=new A.dO(s,o,l,k,a.e,a.f)
j.bA(m)
for(;;){if(!(!j.gb_()&&j.gby()!==s))break
i=A.kK(j,2)
if(i==null)break
A.kJ(j,i)}if(j.gb_())return new A.aY(B.X,null,A.c([m],t.t))}return null},
pQ(a,b){var s,r,q,p=a*a,o=t.y,n=new A.dO(a,b,A.K(p,!0,!1,o),A.K(p,!1,!1,o),null,null)
for(s=0,r=0;n.gby()!==a;){if(n.gb_())return new A.cy(!1,s,r)
q=A.kK(n,4)
if(q==null)return new A.cy(!1,s,r)
p=q.a
if(A.iW(p)>s)s=A.iW(p)
if(A.iW(p)>=3)++r
A.kJ(n,q)}return new A.cy(!0,s,r)},
pM(a,b,c){var s=t.y,r=A.K(a,!1,!1,s),q=A.K(a,!1,!1,s),p=A.K(a,-1,!1,t.S)
return new A.hS(a,p,c,r,b,q).$1(0)?p:null},
bd:function bd(a,b){this.a=a
this.b=b},
aY:function aY(a,b,c){this.a=a
this.b=b
this.c=c},
dO:function dO(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
ez:function ez(a){this.a=a},
ey:function ey(){},
ex:function ex(a){this.a=a},
ew:function ew(a){this.a=a},
fw:function fw(a,b){this.a=a
this.b=b},
hi:function hi(a,b){this.a=a
this.b=b},
cy:function cy(a,b,c){this.a=a
this.b=b
this.c=c},
hS:function hS(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
q4(a){var s
A:{if("\ucd08\uae09"===a){s=B.aS
break A}if("\ubcf4\ud1b5"===a){s=B.aR
break A}if("\ub3c4\uc804"===a){s=B.aP
break A}if("\uace0\uae09"===a){s=B.aT
break A}if("\ud5ec"===a){s=B.aQ
break A}s=A.t(A.y(a,"difficulty",null))}return s},
kj(a){var s,r=B.b.p(a,4)
A:{if(1===r||3===r){s=2
break A}if(2===r){s=1
break A}s=0
break A}return s},
oO(a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=a8.a,b=c.a,a=A.qg(a7,b),a0=t.c,a1=A.c([],a0),a2=t.cP,a3=A.c([],a2),a4=A.F(t.N),a5=1+a7.u(a8.b),a6=A.c([1,2,3],t.t)
B.a.F(a6,a7)
if(a8.f)B.a.U(a6,new A.hz())
for(s=0;s<a5;++s){if(!(s<a6.length))return A.a(a6,s)
r=A.qj(a,a6[s])
if(a4.k(0,A.dl(r))){B.a.k(a1,r)
B.a.k(a3,B.J)}}q=c.b
p=q-a1.length
o=a8.c
n=Math.min(o,p)
if(c.d>0){m=a8.d
l=B.b.a1(o+(m>o?a7.u(m-o+1):0),n,p)}else l=0
k=A.c([],a0)
j=A.i_(a)
for(s=0;s<4;++s){B.a.k(k,A.aJ(j))
j=A.ce(j)}B.a.F(k,a7)
i=0
s=0
for(;;){o=k.length
if(!(s<o&&i<l))break
if(!(s<o))return A.a(k,s)
if(a4.k(0,A.dl(k[s]))){if(!(s<k.length))return A.a(k,s)
B.a.k(a1,k[s])
B.a.k(a3,B.a5);++i}++s}h=a8.e
for(g=0;o=a1.length,o<q;){++g
if(g>4000)break
if(g%600===0&&h>0)--h
f=A.kP(a7,b)
o=A.iY(f)
o=A.u(o,A.m(o).c)
B.a.E(o)
o=B.a.gA(o)
m=A.iY(a)
m=A.u(m,A.m(m).c)
B.a.E(m)
if(o===B.a.gA(m))continue
e=a7.u(4)
for(j=f,s=0;s<e;++s)j=A.ce(j)
r=A.aJ(a7.b6()?A.i_(j):j)
if(h>0&&A.qh(r,a)<h)continue
if(a4.k(0,A.dl(r))){B.a.k(a1,r)
B.a.k(a3,B.a6)}}b=t.S
q=J.a2(o,b)
for(s=0;s<o;++s)q[s]=s
B.a.F(q,a7)
a0=A.c([],a0)
for(o=q.length,d=0;d<q.length;q.length===o||(0,A.k)(q),++d){s=q[d]
if(!(s>=0&&s<a1.length))return A.a(a1,s)
a0.push(a1[s])}a2=A.c([],a2)
for(o=q.length,d=0;d<q.length;q.length===o||(0,A.k)(q),++d){s=q[d]
if(!(s>=0&&s<a3.length))return A.a(a3,s)
a2.push(a3[s])}b=A.F(b)
for(s=0;s<a0.length;++s){a2=A.dm(a0[s])
B.a.E(a2)
a2=B.a.gA(a2)
q=A.dm(a)
B.a.E(q)
if(a2===B.a.gA(q))b.k(0,s)}return new A.c0(a,a0,b)},
q2(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!B.a.q(B.h,a))throw A.d(A.y(a,"difficulty",null))
s=A.q4(a)
r=B.c.a1(1.4,0,1)
q=B.b.a1(1,0,1)
p=B.c.a1(1.1666666666666667,0,1)
o=s.c
n=B.c.K(o+r*(s.d-o))
m=Math.min(s.e,s.b-1)
l=B.b.a1(B.c.K(1+p*(m-1)),1,m)
k=Math.max(1,B.c.K(q*(s.a/2|0)))
j=new A.eI(s,l,o,Math.max(o,n),k,B.c.a1(1.75,0,1)>0.4)
o=A.c([],t.eb)
for(i=(1597463007^b&2147483647)&2147483647,h=0;h<6;){++h
g=new A.M()
g.I(B.b.p(i+h*104729,2147483647))
o.push(A.oO(g,j))}return o},
bB:function bB(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
eI:function eI(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
hz:function hz(){},
aJ(a){var s,r,q,p,o,n,m,l=1073741824
for(s=J.ad(a),r=s.gv(a),q=l,p=q;r.j();){o=r.gl()
n=o.a
m=o.b
if(n<p)p=n
if(m<q)q=m}r=A.c([],t.n)
for(s=s.gv(a);s.j();){o=s.gl()
r.push(new A.l(o.a-p,o.b-q))}B.a.U(r,new A.hZ())
return r},
dl(a){var s=A.aJ(a),r=A.q(s)
return new A.z(s,r.h("f(1)").a(new A.hY()),r.h("z<1,f>")).B(0,";")},
ce(a){var s,r,q,p=A.c([],t.n)
for(s=J.n(a);s.j();){r=s.gl()
q=r.a
p.push(new A.l(r.b,-q))}return p},
i_(a){var s,r,q,p=A.c([],t.n)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.k)(a),++r){q=a[r]
p.push(new A.l(q.a,-q.b))}return p},
qj(a,b){var s,r,q
for(s=B.b.p(b,4),r=a,q=0;q<s;++q)r=A.ce(r)
return A.aJ(r)},
dm(a){var s,r,q=A.c([],t.s)
for(s=a,r=0;r<4;++r){B.a.k(q,A.dl(s))
s=A.ce(s)}return q},
iY(a){var s,r,q=A.F(t.N)
for(s=a,r=0;r<4;++r){q.k(0,A.dl(s))
s=A.ce(s)}s=A.i_(a)
for(r=0;r<4;++r){q.k(0,A.dl(s))
s=A.ce(s)}return q},
qf(a){var s=A.dm(a)
B.a.E(s)
return B.a.gA(s)},
qe(a){var s,r,q,p,o,n,m,l=A.aJ(a)
for(s=l.length,r=0,q=0,p=0;p<s;++p){o=l[p]
n=o.a
m=o.b
if(n>r)r=n
if(m>q)q=m}return new A.l(r+1,q+1)},
qi(a,b){var s,r,q,p=A.aJ(a),o=A.iv(p,A.q(p).c)
for(p=A.aJ(b),p=A.iv(p,A.q(p).c),p=A.iA(p,p.r,A.m(p).c),s=p.$ti.c,r=0;p.j();){q=p.d
if(o.q(0,q==null?s.a(q):q))++r}return r},
qh(a,b){var s,r,q,p
for(s=a,r=0,q=0;q<4;++q){p=A.qi(A.aJ(s),b)
if(p>r)r=p
s=A.ce(s)}return r},
kP(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=t.R,f=A.ai([B.O],g)
for(s=f.$ti,r=s.h("P<1>"),q=s.c;f.a<b;){p=A.F(g)
for(o=new A.P(f,f.r,r),o.c=f.e;o.j();){n=o.d
if(n==null)n=q.a(n)
m=n.a
l=n.b
for(k=0;k<4;++k){j=B.aD[k]
i=new A.l(m+j.a,l+j.b)
if(!f.q(0,i))p.k(0,i)}}h=A.u(p,p.$ti.c)
B.a.U(h,new A.hX())
o=a.u(h.length)
if(!(o>=0&&o<h.length))return A.a(h,o)
f.k(0,h[o])}g=A.u(f,s.c)
return A.aJ(g)},
qg(a,b){var s,r
for(s=0;s<1e4;++s){r=A.kP(a,b)
if(A.iY(r).a===8)return r}throw A.d(A.b0("fully asymmetric polyomino not found (n="+b+")"))},
hZ:function hZ(){},
hY:function hY(){},
hX:function hX(){},
kn(a){var s,r,q,p,o,n=A.c([],t.p)
for(s=A.aJ(a),r=s.length,q=t.t,p=0;p<s.length;s.length===r||(0,A.k)(s),++p){o=s[p]
n.push(A.c([o.a,o.b],q))}return n},
km(a){var s,r,q,p,o=A.c([],t.n)
a.toString
s=t.j
r=J.n(s.a(a))
while(r.j()){q=s.a(r.gl())
p=J.E(q)
o.push(new A.l(A.j(p.i(q,0)),A.j(p.i(q,1))))}return A.aJ(o)},
q1(a){var s,r,q,p,o,n,m,l,k,j,i,h=A.c([],t.aB)
for(s=a.length,r=t.N,q=t.bz,p=t.A,o=0;o<a.length;a.length===s||(0,A.k)(a),++o){n=a[o]
m=A.kn(n.a)
l=A.c([],p)
for(k=n.b,j=k.length,i=0;i<k.length;k.length===j||(0,A.k)(k),++i)l.push(A.kn(k[i]))
h.push(A.x(["reference",m,"candidates",l],r,q))}return A.x(["rounds",h],r,t.X)},
kM(a){var s,r,q,p,o=A.c([],t.eb)
for(s=J.n(t.j.a(a.i(0,"rounds"))),r=t.H,q=t.N,p=t.z;s.j();)o.push(A.oi(A.S(r.a(s.gl()),q,p)))
return o},
oi(a){var s,r,q,p,o,n,m,l,k=A.km(a.i(0,"reference")),j=A.c([],t.c)
for(s=J.n(t.j.a(a.i(0,"candidates")));s.j();)j.push(A.km(s.gl()))
r=A.qf(A.i_(k))
s=A.c([],t.cP)
for(q=j.length,p=0;p<j.length;j.length===q||(0,A.k)(j),++p){o=j[p]
n=A.dm(o)
B.a.E(n)
n=B.a.gA(n)
m=A.dm(k)
B.a.E(m)
if(n===B.a.gA(m))n=B.J
else{n=A.dm(o)
B.a.E(n)
n=B.a.gA(n)===r?B.a5:B.a6}s.push(n)}q=A.F(t.S)
for(l=0;l<s.length;++l)if(s[l]===B.J)q.k(0,l)
return new A.c0(k,j,q)},
q3(a){var s,r,q,p,o=A.c([],t.p)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.k)(a),++r){q=a[r]
p=A.u(q,A.m(q).c)
B.a.E(p)
o.push(p)}return A.x(["rounds",o],t.N,t.X)},
bA:function bA(a,b){this.a=a
this.b=b},
c0:function c0(a,b,c){this.a=a
this.b=b
this.c=c},
mo(a){var s=new A.aM(A.a4(a,t.S))
s.aR(a)
return s},
aM:function aM(a){this.a=a},
eG:function eG(){},
qa(a,b){var s,r,q,p=null,o=Math.max(0,b-1),n=Math.min(4,B.b.D(o,6))
A:{if("\ucd08\uae09"===a){s=new A.bz(14+n,1,4+Math.min(2,B.b.D(o,10)),4,p,0,p,3)
break A}if("\ubcf4\ud1b5"===a){s=new A.bz(20+n,1,6+Math.min(2,B.b.D(o,10)),3,p,0,p,3)
break A}if("\ub3c4\uc804"===a){s=new A.bz(26+n,2,8+Math.min(3,B.b.D(o,8)),3,2,0.35+Math.min(0.15,o*0.01),p,3)
break A}if("\uace0\uae09"===a){s=Math.min(4,B.b.D(o,8))
r=o<6?3:2
q=o<3?2:1
q=new A.bz(32+n,3,12+s,r,q,0.45+Math.min(0.15,o*0.01),Math.max(4500,7500-o*150),4)
s=q
break A}if("\ud5ec"===a){s=new A.bz(40+n,4,18+Math.min(4,B.b.D(o,8)),1,1,0.65+Math.min(0.15,o*0.01),Math.max(3500,4500-o*50),5)
break A}s=A.t(A.y(a,"difficulty",p))}return s},
ow(a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=null,a=a6.a,a0=B.c.K(a*0.4),a1=A.c([],t.bv),a2=t.t,a3=A.c([],a2),a4=A.c([],a2),a5=A.c([],t.fG)
for(s=a6.e,r=a6.b,q=a6.c,p=a6.f,o=a6.d,n=0,m=0;m<a;++m){l=a0-n
k=a-m
j=A.c([],a2)
for(i=0;i<a1.length;++i){if(!(i<a3.length))return A.a(a3,i)
h=m-a3[i]
g=!1
if(h>=r)if(h<=q){if(!(i<a4.length))return A.a(a4,i)
h=a4[i]<3}else h=g
else h=g
if(h)j.push(i)}f=!1
if(l>0)if(j.length!==0){h=l>=k||a7.au()<1.25*l/k
f=h}if(f){B.a.U(j,new A.hk(a3))
h=a7.u(Math.min(2,j.length))
if(!(h>=0&&h<j.length))return A.a(j,h)
i=j[h]
if(!(i<a1.length))return A.a(a1,i)
h=a1[i]
if(!(i<a3.length))return A.a(a3,i)
B.a.k(a5,new A.cD(h,a3[i]))
B.a.n(a3,i,m)
if(!(i<a4.length))return A.a(a4,i)
B.a.n(a4,i,a4[i]+1);++n
continue}if(s!=null&&a1.length!==0&&a7.au()<p){i=a7.u(a1.length)
if(!(i>=0&&i<a1.length))return A.a(a1,i)
e=A.no(a1[i],s,a1,a7)
if(e!=null)if(!(i<a3.length))return A.a(a3,i)}else e=b
if(e==null)e=A.nt(a1,o,a7)
if(e==null)return b
B.a.k(a5,new A.cD(e,b))
B.a.k(a1,e)
B.a.k(a3,m)
B.a.k(a4,1)}d=B.c.ao(a*0.34)
c=B.c.b4(a*0.46)
if(n<d||n>c)return b
return a5},
od(a){var s,r=A.c([],t.t)
for(s=0;s<5;++s)r.push(a.u(B.H[s]))
return A.mo(r)},
nt(a,b,c){var s,r,q
for(s=b;s>=1;--s)for(r=0;r<300;++r){q=A.od(c)
if(B.a.S(a,new A.fA(q,s)))return q}return null},
no(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g
for(s=t.S,r=a.a,q=t.t,p=0;p<40;++p){o=A.c(new Array(5),q)
for(n=0;n<5;++n)o[n]=n
B.a.F(o,d)
m=A.u(r,s)
l=A.q(o)
k=l.h("a_<1>")
j=new A.a_(o,0,b,k)
j.aa(o,0,b,l.c)
j=new A.ar(j,j.gm(0),k.h("ar<D.E>"))
k=k.h("D.E")
while(j.j()){o=j.d
if(o==null)o=k.a(o)
if(o>>>0!==o||o>=5)return A.a(B.H,o)
i=B.H[o]
if(o>>>0!==o||o>=m.length)return A.a(m,o)
B.a.n(m,o,B.b.p(m[o]+1+d.u(i-1),i))}h=A.aD(m,!1,s)
h.$flags=3
g=new A.aM(h)
g.aR(m)
if(B.a.S(c,new A.fy(g,b)))return g}return null},
q8(a,b){var s,r,q,p
if(!B.a.q(B.h,a))throw A.d(A.y(a,"difficulty",null))
s=A.qa(a,10)
r=new A.M()
r.I((189141413^b&2147483647)&2147483647)
q=null
p=0
for(;;){if(!(p<500&&q==null))break
q=A.ow(s,r);++p}q.toString
return new A.eH(q,s)},
q9(a){var s,r,q,p=A.c([],t.p)
for(s=a.c,r=s.length,q=0;q<s.length;s.length===r||(0,A.k)(s),++q)p.push(s[q].a.a)
s=a.d
return A.x(["faces",p,"lives",s.w,"timer_ms",s.r],t.N,t.X)},
kO(a){var s,r,q,p,o=A.c([],t.f7)
for(s=A.q(a),r=s.c,s=s.h("a_<1>"),q=0;q<a.length;++q){p=new A.a_(a,0,q,s)
p.aa(a,0,q,r)
if(!(q<a.length))return A.a(a,q)
o.push(p.q(0,a[q]))}return o},
cD:function cD(a,b){this.a=a
this.b=b},
eH:function eH(a,b){this.c=a
this.d=b},
bz:function bz(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
hk:function hk(a){this.a=a},
fA:function fA(a,b){this.a=a
this.b=b},
fy:function fy(a,b){this.a=a
this.b=b},
pG(a){var s,r,q
for(s=a.length-1,r=0;r<s;r=q){q=r+1
if(a[r]!==q)return!1}return B.a.gP(a)===0},
lc(a,b){var s,r=A.c([],t.t),q=B.b.C(a,b)
if(q>0)r.push(a-b)
s=b-1
if(q<s)r.push(a+b)
q=B.b.p(a,b)
if(q>0)r.push(a-1)
if(q<s)r.push(a+1)
return r},
lb(a,b){var s,r,q,p,o
for(s=a.length,r=0,q=0;q<s;++q){p=a[q]
if(p===0)continue
o=p-1
r+=Math.abs(B.b.C(q,b)-B.b.C(o,b))+Math.abs(B.b.p(q,b)-B.b.p(o,b))}return r},
kr(a){var s
A:{if("\ucd08\uae09"===a){s=0
break A}if("\ubcf4\ud1b5"===a){s=1
break A}if("\ub3c4\uc804"===a){s=2
break A}if("\uace0\uae09"===a){s=3
break A}if("\ud5ec"===a){s=4
break A}s=A.t(A.y(a,"difficulty",null))}return s},
qn(a){var s,r
t.r.a(a)
s=B.a.B(a.a,",")
r=A.u(a.b,t.S)
B.a.E(r)
return s+"|"+B.a.B(r,",")},
iG(a,b,c){var s,r=A.c([],c.h("p<0>")),q=A.F(t.N)
while(r.length<6){s=a.$0()
if(q.k(0,b.$1(s)))B.a.k(r,s)}return r},
oa(a,b){var s,r,q,p,o,n,m,l,k,j,i=t.S,h=J.a2(10,i)
for(s=0;s<10;++s)h[s]=s
B.a.F(h,a)
r=[2,3]
if(!(b<2))return A.a(r,b)
q=r[b]
p=A.at(h,0,A.bL(q,"count",i),A.q(h).c).a6(0)
o=q*2+a.u(q)
n=J.a2(o,i)
for(r=p.length,m=0;m<o;++m){l=B.b.p(m,q)
if(!(l<r))return A.a(p,l)
n[m]=p[l]}l=B.b.p(o,q)
if(!(l<r))return A.a(p,l)
k=p[l]
l=A.q(p)
r=l.h("L<1>")
j=A.u(new A.L(p,l.h("o(1)").a(new A.h6(k)),r),r.h("i.E"))
B.a.F(j,a)
if(j.length<2)B.a.k(j,B.a.ck(h,new A.h7(p)))
h=A.c([k],t.t)
B.a.M(h,A.at(j,0,A.bL(2,"count",i),A.q(j).c))
B.a.F(h,a)
return new A.aE(n,h,k)},
mY(a,b,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=b.length,e=B.a.T(b,B.p),d=t.S,c=J.a2(10,d)
for(s=0;s<10;++s)c[s]=s
B.a.F(c,a)
r=A.at(c,0,A.bL(e+1,"count",d),A.q(c).c).a6(0)
e=t.t
c=A.c([],e)
for(q=0;q<f;++q){p=b[q]
if(!(p<r.length))return A.a(r,p)
c.push(r[p])}o=A.c([],e)
for(p=0;p<f;++p)if(b[p]===0)o.push(p)
n=a0?a.u(f):0
e=A.c([],e)
for(m=f*2,l=f*3;m<l;++m)if(m<=14&&B.a.q(o,B.b.p(n+m-1,f)))e.push(m)
l=a.u(e.length)
if(!(l>=0&&l<e.length))return A.a(e,l)
m=e[l]
k=J.a2(m,d)
for(e=c.length,j=0;j<m;++j){l=B.b.p(n+j,f)
if(!(l<e))return A.a(c,l)
k[j]=c[l]}l=B.b.p(n+m,f)
if(!(l<e))return A.a(c,l)
i=c[l]
l=A.F(d)
for(e=o.length,q=0;q<o.length;o.length===e||(0,A.k)(o),++q){h=(o[q]+1)%f
if(!(h<c.length))return A.a(c,h)
l.k(0,c[h])}e=A.ai([i],d)
e.M(0,l)
for(d=c.length,q=0;q<c.length;c.length===d||(0,A.k)(c),++q){g=c[q]
if(e.a>=3)break
e.k(0,g)}e=A.jH(e,3,e.$ti.c)
e=A.u(e,A.m(e).h("i.E"))
B.a.F(e,a)
return new A.aE(k,e,i)},
ko(a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=t.S,a=J.a2(9,b)
for(s=0;s<9;++s)a[s]=s===8?0:s+1
r=t.dZ
q=A.c([new A.bE(3,a,B.i)],r)
p=A.ai([B.a.B(a,",")],t.N)
o=A.c([],r)
for(r=t.t,n=0;n<q.length;++n){m=q[n]
l=m.c
if(l.length>=a0)B.a.k(o,m)
if(l.length===a1)continue
k=m.b
j=B.a.aG(k,0)
for(i=A.lc(j,3),h=i.length,g=0;g<i.length;i.length===h||(0,A.k)(i),++g){f=i[g]
e=A.u(k,b)
d=e.length
if(!(f>=0&&f<d))return A.a(e,f)
c=e[f]
if(!(j>=0&&j<d))return A.a(e,j)
e[j]=c
B.a.n(e,f,0)
if(!p.k(0,B.a.B(e,",")))continue
d=A.c([c],r)
B.a.M(d,l)
B.a.k(q,new A.bE(3,e,d))}}b=new A.M()
b.I(a2)
B.a.F(o,b)
return o},
kp(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
for(s=t.t,r=b*b,q=r-1,p=0;p<200;++p){o={}
n=A.c(new Array(r),s)
for(m=0;m<r;++m)n[m]=m===q?0:m+1
l=A.c([],s)
k=n.length-1
o.a=-1
for(j=0;j<c;++j,k=e){i=A.lc(k,b)
h=A.q(i)
g=h.h("L<1>")
f=A.u(new A.L(i,h.h("o(1)").a(new A.hf(o)),g),g.h("i.E"))
i=a.u(f.length)
if(!(i>=0&&i<f.length))return A.a(f,i)
e=f[i]
if(!(e>=0&&e<n.length))return A.a(n,e)
B.a.k(l,n[e])
i=n.length
if(!(e<i))return A.a(n,e)
h=n[e]
if(!(k>=0&&k<i))return A.a(n,k)
n[k]=h
B.a.n(n,e,0)
o.a=k}if(!A.pG(n)&&A.lb(n,b)>=d){s=t.c5
s=A.u(new A.aZ(l,s),s.h("D.E"))
return new A.bE(b,n,s)}}throw A.d(A.b0("Could not generate sliding puzzle"))},
n8(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=[6,15,50,200,200]
if(!(b<5))return A.a(e,b)
s=e[b]
r=[9,30,99,999,999][b]
q=b+2
p=[5,10,15,30,12][b]
o=s+a.u(r-s+1)
e=t.S
n=A.ai([o],e)
while(n.a<q){m=o-a.u(p)-1
if(m>1)n.k(0,m)}l=J.a2(q,e)
for(k=0;k<q;++k)l[k]=k
B.a.F(l,a)
j=A.c([],t.ec)
for(e=A.aq(n,0,e),i=J.n(e.a),h=e.b,e=new A.A(i,h,A.m(e).h("A<1>"));e.j();){g=e.c
g=g>=0?new A.l(h+g,i.gl()):A.t(A.B())
f=g.a
if(!(f>=0&&f<l.length))return A.a(l,f)
j.push(A.o5(g.b,b,l[f],a))}B.a.F(j,a)
return new A.aK(j,B.a.cl(j,new A.fl(o)))},
o5(a,b,c,d){var s,r,q,p
if(b===0)return new A.am(""+a,a)
if(b===1){s=1+d.u(a-1)
return new A.am(""+s+" + "+(a-s),a)}if(b===2){if((c&1)===0){s=1+d.u(a-1)
return new A.am(""+s+" + "+(a-s),a)}r=1+d.u(20)
return new A.am(""+(a+r)+" \u2212 "+r,a)}if(b===3){q=2+d.u(7)
return new A.am(""+q+" \xd7 "+B.b.C(a,q)+" + "+B.b.p(a,q),a)}q=3+d.u(7)
if((c&1)===0)return new A.am(""+q+" \xd7 "+B.b.C(a,q)+" + "+B.b.p(a,q),a)
p=B.b.C(a,q)+1
return new A.am(""+q+" \xd7 "+p+" \u2212 "+(q*p-a),a)},
qL(a,b){var s,r=(461845907^b&2147483647)&2147483647
A:{if("\ucd08\uae09"===a){s=$.lK()
s=s[B.b.p(r,s.length)]
break A}if("\ubcf4\ud1b5"===a){s=$.lP()
s=s[B.b.p(r,s.length)]
break A}if("\ub3c4\uc804"===a){s=new A.M()
s.I(r)
s=A.kp(s,4,24,12)
break A}if("\uace0\uae09"===a){s=new A.M()
s.I(r)
s=A.kp(s,5,60,24)
break A}s=A.t(A.y(a,"difficulty",null))}return s},
oN(a,b){var s,r
if(!B.a.q(B.h,a))throw A.d(A.y(a,"difficulty",null))
s=A.kr(a)
r=new A.M()
r.I((739982445^b&2147483647)&2147483647)
return A.iG(new A.hx(r,s),new A.hy(),t.k)},
oM(a){var s,r,q,p,o,n,m,l,k,j,i=A.c([],t.fy)
for(s=a.length,r=t.N,q=t.dy,p=t.s,o=0;o<a.length;a.length===s||(0,A.k)(a),++o){n=a[o]
m=A.c([],p)
for(l=n.a,k=l.length,j=0;j<l.length;l.length===k||(0,A.k)(l),++j)m.push(l[j].a)
i.push(A.x(["cards",m],r,q))}return A.x(["rounds",i],r,t.X)},
n7(a){var s,r,q,p,o,n,m,l,k,j=A.c([],t.ec)
for(s=J.n(t.j.a(a.i(0,"cards")));s.j();){r=A.aa(s.gl())
q=$.lJ().cj(r)
if(q==null)A.t(A.dF("not a card",r))
p=q.b
if(1>=p.length)return A.a(p,1)
o=p[1]
o.toString
n=A.ea(o)
if(2>=p.length)return A.a(p,2)
o=p[2]
if(o!=null){o=o
o.toString
n*=A.ea(o)}o=p.length
if(3>=o)return A.a(p,3)
if(p[3]!=null){if(4>=o)return A.a(p,4)
o=p[4]
o.toString
m=A.ea(o)
if(3>=p.length)return A.a(p,3)
n=p[3]==="+"?n+m:n-m}j.push(new A.am(r,n))}for(s=j.length,l=0,k=1;k<s;++k){r=j[k]
if(!(l>=0&&l<s))return A.a(j,l)
if(r.b>j[l].b)l=k}return new A.aK(j,l)},
qm(a,b){var s,r
if(!B.a.q(B.h,a))throw A.d(A.y(a,"difficulty",null))
s=A.kr(a)
r=new A.M()
r.I((1759714724^b&2147483647)&2147483647)
return A.iG(new A.i0(r,s),A.qC(),t.r)},
qk(a){var s,r,q,p,o,n
for(s=a.length,r=1;r*2<=s;++r){q=r
p=!0
for(;;){if(!(q<s&&p))break
if(!(q<s))return A.a(a,q)
o=a[q]
n=q-r
if(!(n>=0))return A.a(a,n)
p=o===a[n];++q}if(p){o=s-r
if(!(o>=0))return A.a(a,o)
return a[o]}}return null},
ql(a){var s,r,q,p,o,n=A.c([],t.E)
for(s=a.length,r=t.N,q=t.L,p=0;p<a.length;a.length===s||(0,A.k)(a),++p){o=a[p]
n.push(A.x(["sequence",o.a,"options",o.b],r,q))}return A.x(["rounds",n],r,t.X)},
o4(a){var s,r,q,p=t.t,o=A.c([],p)
for(s=t.j,r=J.n(s.a(a.i(0,"sequence")));r.j();)o.push(A.j(r.gl()))
p=A.c([],p)
for(s=J.n(s.a(a.i(0,"options")));s.j();)p.push(A.j(s.gl()))
q=A.qk(o)
if(q==null)throw A.d(A.dF("no repeating row",A.e(o)))
return new A.aE(o,p,q)},
qx(a,b){var s,r,q,p,o,n,m
A:{if("\ucd08\uae09"===a){s=3
break A}if("\ubcf4\ud1b5"===a){s=4
break A}if("\ub3c4\uc804"===a){s=6
break A}if("\uace0\uae09"===a){s=8
break A}s=A.t(A.y(a,"difficulty",null))}r=new A.M()
r.I((1013904242^b&2147483647)&2147483647)
q=t.S
p=J.a2(10,q)
for(o=0;o<10;++o)p[o]=o
B.a.F(p,r)
n=t.t
m=A.c([],n)
for(s=A.at(p,0,A.bL(s,"count",q),A.q(p).c),q=s.$ti,s=new A.ar(s,s.gm(0),q.h("ar<D.E>")),q=q.h("D.E");s.j();){p=s.d
if(p==null)p=q.a(p)
B.a.M(m,A.c([p,p],n))}B.a.F(m,r)
return new A.eM(m)},
qs(a,b){var s,r,q,p=B.aK.i(0,a)
if(p==null)throw A.d(A.y(a,"difficulty",null))
s=new A.M()
s.I((506952121^b&2147483647)&2147483647)
r=A.iG(new A.i1(p,s),new A.i2(),t.gm)
q=B.aL.i(0,a)
q.toString
return new A.d7(q,r)},
qt(a,b){var s,r,q,p,o=A.c([],t.E)
for(s=a.length,r=t.N,q=t.L,p=0;p<a.length;a.length===s||(0,A.k)(a),++p)o.push(A.x(["numbers",a[p].a],r,q))
return A.x(["preview_seconds",b,"rounds",o],r,t.X)},
qr(a){var s,r,q=A.c([],t.t)
for(s=a.a,r=1;r<=s.length;++r)q.push(B.a.aG(s,r))
return q},
dp(a,b){var s,r,q,p,o,n,m,l,k=null,j="rounds"
A:{if(B.M===a){s=A.j(b.i(0,"side"))
r=A.c([],t.t)
for(q=J.n(t.j.a(b.i(0,"tiles")));q.j();)r.push(A.j(q.gl()))
s=new A.bD(B.v,new A.bE(s,r,B.i),B.w)
break A}if(B.N===a){s=A.c([],t.a)
for(r=J.n(t.j.a(b.i(0,j))),q=t.H,p=t.N,o=t.z;r.j();)s.push(A.n7(A.S(q.a(r.gl()),p,o)))
s=new A.bD(B.v,k,s)
break A}if(B.L===a){s=A.c([],t.d)
for(r=J.n(t.j.a(b.i(0,j))),q=t.H,p=t.N,o=t.z;r.j();)s.push(A.o4(A.S(q.a(r.gl()),p,o)))
s=new A.bD(s,k,B.w)
break A}if(B.b2===a){A.j(b.i(0,"preview_seconds"))
s=A.c([],t.ax)
for(r=t.j,q=J.n(r.a(b.i(0,j))),p=t.H,o=t.t;q.j();){n=q.gl()
m=A.c([],o)
for(l=J.n(r.a(p.a(n).i(0,"numbers")));l.j();)m.push(A.j(l.gl()))
s.push(new A.aN(m))}s=new A.bD(B.v,k,B.w)
break A}if(B.b1===a){s=A.c([],t.t)
for(r=J.n(t.j.a(b.i(0,"cards")));r.j();)s.push(A.j(r.gl()))
s=new A.bD(B.v,k,B.w)
break A}s=A.t(A.y(a,"kind","no server boards"))}return s},
bf:function bf(a,b){this.a=a
this.b=b},
eM:function eM(a){this.a=a},
aE:function aE(a,b,c){this.a=a
this.b=b
this.c=c},
bE:function bE(a,b,c){this.a=a
this.b=b
this.c=c},
aK:function aK(a,b){this.a=a
this.b=b},
am:function am(a,b){this.a=a
this.b=b},
aN:function aN(a){this.a=a},
bD:function bD(a,b,c){this.c=a
this.f=b
this.r=c},
h6:function h6(a){this.a=a},
h7:function h7(a){this.a=a},
hf:function hf(a){this.a=a},
fl:function fl(a){this.a=a},
hx:function hx(a,b){this.a=a
this.b=b},
hy:function hy(){},
i0:function i0(a,b){this.a=a
this.b=b},
i1:function i1(a,b){this.a=a
this.b=b},
i2:function i2(){},
jB(a,b,c,d){var s=A.mu(c,a,d)
A.mt(s,c,a)
return new A.eP(c,a,d,s)},
jC(a,b){var s=A.j(a.i(0,"rows")),r=A.j(a.i(0,"columns"))
if(s<1||s>12)throw A.d(A.y(s,"rows",null))
if(r<1||r>12)throw A.d(A.y(r,"columns",null))
return A.jB(r,b,s,A.e8(a.i(0,"squares_only")))},
mu(a,b,c){var s,r,q
if(!c)return B.b.D(a*(a+1),2)*B.b.D(b*(b+1),2)
for(s=Math.min(a,b),r=0,q=1;q<=s;++q)r+=(a-q+1)*(b-q+1)
return r},
mt(a,b,c){var s,r,q,p,o,n=[b,c,b*c+1,b+c+2],m=A.ai([a],t.S)
for(s=0;s<4;++s){r=n[s]
m.k(0,a+r)
m.k(0,Math.max(1,a-r))
if(m.a>=4)break}q=a+1
for(;m.a<4;q=p){p=q+1
m.k(0,q)}o=A.jH(m,4,m.$ti.c)
o=A.u(o,A.m(o).h("i.E"))
B.a.E(o)
return o},
qD(a){var s
A:{if("\ucd08\uae09"===a){s=B.b9
break A}if("\ubcf4\ud1b5"===a){s=B.be
break A}if("\ub3c4\uc804"===a){s=B.bg
break A}if("\uace0\uae09"===a){s=B.bj
break A}s=A.t(A.y(a,"difficulty",null))}return s},
eP:function eP(a,b,c,d){var _=this
_.a=a
_.b=b
_.d=c
_.e=d},
pu(a,b,c,d){return A.jR(A.jQ(a),b).b9(!1,5e4,d)},
jQ(a){return $.mM.a9(a,new A.ff(a))},
jR(a,b){var s,r,q,p,o,n,m,l,k=A.c([],t.t)
for(s=b.length,r=0;r<b.length;b.length===s||(0,A.k)(b),++r){q=b[r]
k.push(q==null?-1:q)}k=new Int8Array(A.ca(k))
s=a.e
p=a.d+s
o=new Int32Array(p+1)
p=new Uint8Array(p)
n=new Int32Array(s)
m=new Int32Array(s)
l=new Int32Array(s)
return new A.fg(a,k,o,p,n,m,l,new Int32Array(s))},
bg:function bg(a,b){this.a=a
this.b=b},
c7:function c7(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.z=_.y=_.x=_.w=_.r=_.f=$},
ff:function ff(a){this.a=a},
fg:function fg(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.f=_.e=0
_.r=e
_.w=f
_.x=g
_.y=h
_.Q=_.z=0},
my(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=A.q(a1),b=t.N,a=A.F(b),a0=new A.eT(new A.z(a1,c.h("f(1)").a(new A.eS()),c.h("z<1,f>")).ai(0))
for(c=a1.length,s=0;s<a1.length;a1.length===c||(0,A.k)(a1),++s){r=a1[s]
q=r.a
p=r.b
if(!a0.$2(q-1,p))a.k(0,"h-"+q+"-"+p)
r=q+1
if(!a0.$2(r,p))a.k(0,"h-"+r+"-"+p)
if(!a0.$2(q,p-1))a.k(0,"v-"+q+"-"+p)
r=p+1
if(!a0.$2(q,r))a.k(0,"v-"+q+"-"+r)}c=t.I
o=A.K(a4*a4,null,!1,c)
for(r=t.s,n=a.gaf(a),m=t.aN,l=t.cc,q=0;q<a4;q=i)for(k=""+q,j="h-"+k+"-",i=q+1,h="h-"+i+"-",k="v-"+k+"-",g=q*a4,p=0;p<a4;p=e){f=""+p
e=p+1
d=new A.L(A.c([j+f,h+f,k+f,k+e],r),m.a(n),l).gm(0)
if(a3.au()<=a2)B.a.n(o,g+p,d)}return new A.dV(a4,A.a4(o,c),A.jE(a,b))},
dV:function dV(a,b,c){this.a=a
this.b=b
this.c=c},
eS:function eS(){},
eT:function eT(a){this.a=a},
eR:function eR(a){this.d=a},
ld(a,b){var s,r,q,p,o
A:{if("\ucd08\uae09"===a){s=B.O
break A}if("\ubcf4\ud1b5"===a){s=B.b6
break A}if("\ub3c4\uc804"===a){s=B.bh
break A}if("\uace0\uae09"===a){s=B.b4
break A}if("\ud5ec"===a){s=B.bb
break A}s=A.t(A.y(a,"difficulty",null))}r=s.a
q=s.b
if(q===0)return B.O
p=q-r
o=r+B.c.K(p*(Math.min(b-1,20)/20)*0.6)
return new A.l(o,Math.min(q,o+B.c.ao(p*0.4)))},
nI(a,b,c,d){var s,r,q,p,o,n,m,l=b-1,k=B.b.p(l,6)
A:{if("\ucd08\uae09"===a){s=5
break A}if("\ubcf4\ud1b5"===a){s=9
break A}if("\ub3c4\uc804"===a){s=15
break A}if("\ud5ec"===a){s=32
break A}s=22
break A}r=a==="\ucd08\uae09"?4+Math.min(B.b.D(l,3),8):s+k+Math.min(b/7|0,3)
q=A.ld(a,b).b
for(l=q+1,p=0;p<200;++p){o=A.nG(c,r,d)
n=A.my(o,1,d,c)
m=A.jR(A.jQ(c),n.b).b9(!1,5e4,l)
if(m.a===1&&m.b<=q)return new A.d9(o,n,c)}throw A.d(A.b0("No "+a+" loop for "+b))},
nJ(a,b,c,d){var s,r,q=c.c,p=a==="\ucd08\uae09",o=p?12+Math.min(B.b.D(b-1,6),4):0,n=A.ld(a,b),m=n.a,l=n.b,k=a==="\ud5ec",j=c.b,i=j.b,h=t.I,g=null,f=0
for(;;){if(!(f<(k?32:8)))break
s=A.u(i,h)
r=A.oh(o,s,l,m,d,q,p)
if(g==null||r.b>g.b)g=r
s=k?38:m
if(r.b>=s)break;++f}return new A.eR(new A.dV(q,A.a4(g.a,h),j.c))},
oh(a,b,c,d,e,f,g){var s,r,q,p,o,n=new A.he(f,b,c),m=n.$0(),l=d+e.u(c-d+1),k=new A.aG(b,t.gn).gm(0),j=b.length,i=J.a2(j,t.S)
for(s=0;s<j;++s)i[s]=s
B.a.F(i,e)
if(g)B.a.U(i,new A.hd(b))
for(r=i.length,q=0;q<i.length;i.length===r||(0,A.k)(i),++q){s=i[q]
if(!(s>=0&&s<b.length))return A.a(b,s)
p=b[s]
if(p==null)continue
if(m.b>=l&&p!==0&&k<=a)break
B.a.n(b,s,null)
o=n.$0()
if(o.a===1&&o.b<=c){--k
m=o}else B.a.n(b,s,p)}return new A.d1(b,m.b)},
nb(a,b){var s
A:{if("\ucd08\uae09"===a){s=5
break A}if("\ubcf4\ud1b5"===a){s=b<=3?6:7
break A}if("\ub3c4\uc804"===a){s=b<=5?8:9
break A}if("\uace0\uae09"===a){s=10
break A}if("\ud5ec"===a){s=12
break A}s=A.t(A.y(a,"difficulty",null))}return s},
nG(a9,b0,b1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=a9/2|0,a6=t.R,a7=A.ai([new A.l(a5,a5)],a6),a8=b1.b6()
for(a5=t.cZ,s=t.gc,r=t.f7,q=t.n,p=a7.$ti,o=p.h("P<1>"),n=p.c;a7.a<b0;){m=A.F(a6)
for(l=new A.P(a7,a7.r,o),l.c=a7.e;l.j();){k=l.d
if(k==null)k=n.a(k)
j=k.a
i=k.b
for(h=0;h<4;++h){k=B.u[h]
g=j+k.a
f=i+k.b
if(g>=0&&g<a9&&f>=0&&f<a9&&!a7.q(0,new A.l(g,f)))m.k(0,new A.l(g,f))}}e=A.c([],q)
for(l=m.$ti,k=new A.P(m,m.r,l.h("P<1>")),k.c=m.e,l=l.c;k.j();){d=k.d
if(d==null)d=l.a(d)
g=d.a
f=d.b
d=A.c([],r)
for(h=0;h<4;++h){c=B.u[h]
d.push(a7.q(0,new A.l(g+c.a,f+c.b)))}b=new A.L(d,a5.a(new A.fN()),s).gm(0)
if(b===4)continue
for(a=!0,a0=0;a0<4;a0=a1){a1=a0+1
a2=a1%4
c=B.u[a0]
a3=B.u[a2]
a4=a7.q(0,new A.l(g+c.a+a3.a,f+c.b+a3.b))
c=d.length
if(!(a0<c))return A.a(d,a0)
if(!d[a0]){if(!(a2<c))return A.a(d,a2)
c=!d[a2]&&a4}else c=!1
if(c)a=!1}if(b===2){c=d.length
if(0>=c)return A.a(d,0)
a3=d[0]
if(2>=c)return A.a(d,2)
d=a3===d[2]}else d=!1
if(!(d?!1:a))continue
B.a.k(e,new A.l(g,f))
if(a8===b>1)B.a.M(e,A.K(3,new A.l(g,f),!1,a6))}l=e.length
if(l===0)break
l=b1.u(l)
if(!(l>=0&&l<e.length))return A.a(e,l)
a7.k(0,e[l])}a5=A.u(a7,p.c)
return a5},
he:function he(a,b,c){this.a=a
this.b=b
this.c=c},
hd:function hd(a){this.a=a},
fN:function fN(){},
iz(a,b){var s=A.q(a),r=s.h("b(1)")
s=s.h("z<1,b>")
return new A.bF(b,a,new A.z(a,r.a(new A.eV()),s).T(0,B.p)+1,new A.z(a,r.a(new A.eW()),s).T(0,B.p)+1)},
qU(a,b,c,d){return $.lM().aL(a,b,new A.il(d,a,b,c),c+d*1000)},
oo(a){var s
A:{if("\ucd08\uae09"===a){s=new A.b7([8,9,30,12,2,3,12,110])
break A}if("\ubcf4\ud1b5"===a){s=new A.b7([9,14,130,30,3,4,18,330])
break A}if("\ub3c4\uc804"===a){s=new A.b7([10,20,380,24,3,4,24,900])
break A}if("\uace0\uae09"===a){s=new A.b7([10,26,1000,40,4,5,30,3200])
break A}if("\ud5ec"===a){s=new A.b7([10,32,3600,40,5,5,36,12e3])
break A}s=A.t(A.y(a,"difficulty",null))}return s},
qX(a,b,c){var s,r,q=A.mL(a,b,c,12e4)
q.cs()
s=q.Q.a
r=q.at
if(q.ax||s===0)return null
return r/s},
nF(a,b,c){var s,r,q,p,o,n,m,l,k=A.oo(a),j=Math.min(1,(b-1)/40),i=k.a,h=Math.log(i[2]),g=Math.log(i[7])-h,f=Math.exp(h+g*0.4*j),e=Math.exp(h+g*(0.6+0.4*j)),d=(b*3+c)*7919+i[0]*104729+A.ky(a)
for(s=null,r=1/0,q=0;q<60;++q){p=new A.c6(!1,d+q*1013904242&2147483647)
o=A.kq(p,k)
if(o==null)continue
n=A.iK(o,i[0],p)
m=A.qX(n.b,i[0],i[3])
if(m==null)continue
if(m>=f&&m<=e)return n
l=m<f?f/m:m/e
if(l<r){r=l
s=n}}if(s!=null)return s
for(q=60;;++q){p=new A.c6(!1,d+q*1013904242&2147483647)
o=A.kq(p,k)
if(o!=null)return A.iK(o,i[0],p)}},
kq(b7,b8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7=b8.a,a8=a7[0],a9=a8/2|0,b0=t.D,b1=new A.r(a9,a9,b0),b2=a8-1,b3=A.ai([b1,new A.r(a9,b2-a9,b0)],b0),b4=A.ai([b1],b0),b5=a7[1],b6=b5+b7.u(a7[6]-b5+1)
for(b5=b4.$ti,s=b5.h("P<1>"),b5=b5.c,r=t.U;b3.a<b6;){q=A.c([],r)
for(p=new A.P(b4,b4.r,s),p.c=b4.e;p.j();){o=p.d
if(o==null)o=b5.a(o)
for(n=o.a,o=o.b,m=0;m<4;++m){l=B.x[m]
k=n+l.a
j=o+l.b
i=new A.r(k,j,b0)
if(k<1||k>=b2||j<1||j>a9||b4.q(0,i)||B.a.q(q,i))continue
B.a.k(q,i)}}p=q.length
if(p===0)break
p=b7.u(p)
if(!(p>=0&&p<q.length))return A.a(q,p)
h=q[p]
b4.k(0,h)
b3.k(0,h)
b3.k(0,new A.r(h.a,b2-h.b,b0))}g=A.u(b3,b3.$ti.c)
B.a.U(g,new A.hg())
b7.ak(0,g,b0)
f=a7[5]
e=J.a2(f,t.e)
for(d=0;d<f;++d)e[d]=A.F(b0)
c=A.a3(b0,t.S)
for(b=0;b<a7[5];++b){if(!(b<e.length))return A.a(e,b)
b2=e[b]
if(!(b<g.length))return A.a(g,b)
b2.k(0,g[b])
if(!(b<g.length))return A.a(g,b)
c.n(0,g[b],b)}for(a7=t.bC;c.a<g.length;){a=A.c([],a7)
a0=g.length
for(a1=a0,m=0;m<g.length;g.length===a0||(0,A.k)(g),++m){a2=g[m]
if(c.R(a2))continue
for(b2=a2.a,b5=a2.b,a3=0;a3<4;++a3){l=B.x[a3]
a4=c.i(0,new A.r(b2+l.a,b5+l.b,b0))
if(a4==null)continue
if(a4>>>0!==a4||a4>=e.length)return A.a(e,a4)
a5=e[a4].a
if(a5<a1){B.a.bu(a)
a1=a5}if(a5===a1)B.a.k(a,new A.l(a2,a4))}}b2=b7.u(a.length)
if(!(b2>=0&&b2<a.length))return A.a(a,b2)
a6=a[b2]
b2=a6.a
b5=a6.b
c.n(0,b2,b5)
if(!(b5<e.length))return A.a(e,b5)
e[b5].k(0,b2)}if(B.a.X(e,new A.hh(b8)))return null
return e},
ny(b5,b6,b7,b8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
A:{if("\ucd08\uae09"===b5){s=B.bt
break A}if("\ubcf4\ud1b5"===b5){s=B.bv
break A}if("\ub3c4\uc804"===b5){s=B.bu
break A}if("\uace0\uae09"===b5){s=B.bw
break A}s=A.t(A.y(b5,"difficulty",null))}r=s.a
q=s.b
p=(b6*3+b7)*7919+q*104729+s.c
o=b8===0?new A.c6(!1,p&2147483647):new A.c6(!0,(p^b8*39083849+1799596469)&2147483647)
n=q/2|0
s=t.D
m=A.ai([new A.r(n,n,s)],s)
l=A.ai([new A.r(n,n,s)],s)
k=r*3+o.u(r+2)
for(j=q-1,i=l.$ti,h=i.h("P<1>"),i=i.c;m.a<k;){g=A.F(s)
for(f=new A.P(l,l.r,h),f.c=l.e;f.j();){e=f.d
if(e==null)e=i.a(e)
for(d=e.a,e=e.b,c=0;c<4;++c){b=B.x[c]
a=d+b.a
a0=e+b.b
a1=new A.r(a,a0,s)
if(a<1||a>=j||a0<1||a0>n||l.q(0,a1))continue
g.k(0,a1)}}if(g.a===0)break
a2=A.u(g,g.$ti.c)
o.ak(0,a2,s)
a3=B.a.gA(a2)
l.k(0,a3)
m.k(0,a3)
m.k(0,new A.r(a3.a,j-a3.b,s))}m.k(0,new A.r(n,j-n,s))
a4=A.u(m,m.$ti.c)
B.a.U(a4,new A.fL())
o.ak(0,a4,s)
j=t.S
a5=A.at(a4,0,A.bL(r,"count",j),A.q(a4).c).a6(0)
a6=J.a2(r,t.e)
for(a7=0;a7<r;++a7)a6[a7]=A.F(s)
a8=A.a3(s,j)
for(a9=0;a9<a5.length;++a9){if(!(a9<a6.length))return A.a(a6,a9)
a6[a9].k(0,a5[a9])
if(!(a9<a5.length))return A.a(a5,a9)
a8.n(0,a5[a9],a9)}for(j=t.bt,i=t.bC;a8.a<a4.length;){b0=A.c([],i)
for(h=a4.length,c=0;c<a4.length;a4.length===h||(0,A.k)(a4),++c){b1=a4[c]
if(a8.R(b1))continue
for(f=b1.a,e=b1.b,b2=0;b2<4;++b2){b=B.x[b2]
b3=a8.i(0,new A.r(f+b.a,e+b.b,s))
if(b3!=null)B.a.k(b0,new A.l(b1,b3))}}o.ak(0,b0,j)
b4=B.a.gA(b0)
h=b4.a
f=b4.b
a8.n(0,h,f)
if(!(f>=0&&f<a6.length))return A.a(a6,f)
a6[f].k(0,h)}return A.iK(a6,q,o)},
iK(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=A.c([],t.g1),g=A.a3(t.S,t.gr)
for(s=b-1,r=t.D,q=0;q<a.length;++q){p=a[q]
o=A.m(p)
n=o.h("b(1)")
m=o.h("aU<1,b>")
l=new A.aU(p,n.a(new A.fR()),m).T(0,B.l)
k=new A.aU(p,n.a(new A.fS()),m).T(0,B.l)
j=new A.aU(p,n.a(new A.fT()),m).T(0,B.p)
m=o.h("aU<1,r<b>>")
o=A.u(new A.aU(p,o.h("r<b>(1)").a(new A.fU(l,k)),m),m.h("i.E"))
i=A.iz(o,q)
B.a.k(h,i)
g.n(0,q,new A.cQ(i.bB(),new A.r(s-j,l,r)))}c.ak(0,h,t.b3)
return new A.aP(b,h,g)},
k4(a){var s,r,q=A.c(a.slice(0),A.q(a))
B.a.U(q,new A.fp())
s=A.q(q)
r=s.h("z<1,h<b>>")
q=A.u(new A.z(q,s.h("h<b>(1)").a(new A.fq()),r),r.h("D.E"))
return q},
qW(a){var s,r,q,p,o,n,m,l,k=B.a.gA(a),j=A.c([],t.l)
for(s=a.length,r=t.A,q=0;q<a.length;a.length===s||(0,A.k)(a),++q){p=a[q]
o=A.c([],r)
for(n=p.b,m=n.length,l=0;l<n.length;n.length===m||(0,A.k)(n),++l)o.push(A.k4(n[l].b))
j.push(o)}return A.x(["size",k.a,"sets",j],t.N,t.X)},
qV(a){var s,r,q,p,o,n,m,l,k,j,i=A.c([],t.l)
for(s=a.length,r=t.A,q=0;q<a.length;a.length===s||(0,A.k)(a),++q){p=a[q]
o=A.c([],r)
for(n=p.b,m=n.length,l=p.c,k=0;k<n.length;n.length===m||(0,A.k)(n),++k){j=l.i(0,n[k].a)
o.push(A.k4(j.a.cc(j.b)))}i.push(o)}return A.x(["sets",i],t.N,t.X)},
lt(a){var s,r,q,p,o,n,m,l,k,j,i=A.j(a.i(0,"size")),h=t.j,g=h.a(a.i(0,"sets"))
if(i<2||i>16||J.ed(g))throw A.d(B.ak)
s=A.c([],t.cm)
for(r=J.n(g),q=t.z,p=t.g1;r.j();){o=r.gl()
n=A.c([],p)
for(m=A.aq(h.a(o),0,q),l=J.n(m.a),k=m.b,m=new A.A(l,k,A.m(m).h("A<1>"));m.j();){j=m.c
j=j>=0?new A.l(k+j,l.gl()):A.t(A.B())
n.push(A.o8(j.a,h.a(j.b),i))}s.push(new A.aP(i,n,B.aO))}return s},
o8(a,b,c){var s,r,q,p,o,n,m,l,k,j,i=t.U,h=A.c([],i)
for(s=J.n(b),r=t.j,q=t.D;s.j();){p=r.a(s.gl())
o=J.E(p)
h.push(new A.r(A.j(o.i(p,0)),A.j(o.i(p,1)),q))}if(h.length===0)throw A.d(B.U)
s=t.fR
r=t.cr
n=new A.z(h,s.a(new A.h3()),r).T(0,B.l)
m=new A.z(h,s.a(new A.h4()),r).T(0,B.l)
i=A.c([],i)
for(s=h.length,l=0;l<h.length;h.length===s||(0,A.k)(h),++l){k=h[l]
i.push(new A.r(k.a-n,k.b-m,q))}j=A.iz(i,a)
if(j.c>c||j.d>c)throw A.d(B.U)
return j},
bF:function bF(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
eV:function eV(){},
eW:function eW(){},
eX:function eX(a){this.a=a},
eZ:function eZ(){},
f_:function f_(){},
eY:function eY(a,b){this.a=a
this.b=b},
eU:function eU(a){this.a=a},
cQ:function cQ(a,b){this.a=a
this.b=b},
aP:function aP(a,b,c){this.a=a
this.b=b
this.c=c},
c6:function c6(a,b){this.a=a
this.b=b},
il:function il(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hg:function hg(){},
hh:function hh(a){this.a=a},
fL:function fL(){},
fR:function fR(){},
fS:function fS(){},
fT:function fT(){},
fU:function fU(a,b){this.a=a
this.b=b},
fp:function fp(){},
fq:function fq(){},
h3:function h3(){},
h4:function h4(){},
mL(a,b,c,d){var s,r,q,p,o,n,m=t.A,l=A.c([],m)
m=A.c([],m)
s=t.t
r=A.c([],s)
q=b*b
p=t.y
o=A.K(q,!1,!1,p)
p=A.K(q,!1,!1,p)
s=A.c([],s)
for(n=0;n<q;++n)s.push(B.b.C(n,b)*b+b-1-B.b.p(n,b))
m=new A.fb(a,b,q,c,d,o,p,s,l,m,r,A.F(t.N))
m.bO(a,b,c,d)
return m},
fb:function fb(a,b,c,d,e,f,g,h,i,j,k,l){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.Q=l
_.at=_.as=0
_.ax=!1
_.ch=_.ay=0},
fc:function fc(a){this.a=a},
fe:function fe(){},
fd:function fd(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jI(a,b,c){var s=A.nm(b,a,c),r=A.a4(a,t.S)
A.ng(s)
return new A.f1(b,r,c,s)},
jJ(a){var s,r,q=A.j(a.i(0,"size"))
if(q<1||q>8)throw A.d(A.y(q,"size",null))
s=A.c([],t.t)
for(r=J.n(t.j.a(a.i(0,"cells")));r.j();)s.push(A.j(r.gl()))
r=s.length
if(r!==q*q)throw A.d(A.y(r,"cells",null))
return A.jI(s,q,A.j(a.i(0,"target")))},
r0(a){var s
A:{if("\ucd08\uae09"===a){s=3
break A}if("\ubcf4\ud1b5"===a){s=4
break A}if("\ub3c4\uc804"===a){s=5
break A}if("\uace0\uae09"===a){s=6
break A}s=A.t(A.y(a,"difficulty",null))}return s},
nm(a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=a0+1,b=c*c,a=A.K(b,0,!1,t.S)
for(s=0;s<a0;s=r)for(r=s+1,q=r*c,p=s*a0,o=s*c,n=0;n<a0;++n){m=q+n
l=p+n
if(!(l>=0&&l<a1.length))return A.a(a1,l)
l=a1[l]
k=o+n
j=k+1
if(!(j>=0&&j<b))return A.a(a,j)
j=a[j]
if(!(m>=0&&m<b))return A.a(a,m)
i=a[m]
if(!(k>=0&&k<b))return A.a(a,k)
B.a.n(a,m+1,l+j+i-a[k])}for(h=0,g=0;g<a0;++g)for(q=g*c,f=0;f<a0;++f)for(p=q+f,e=g;e<a0;)for(++e,o=e*c,m=o+f,d=f;d<a0;++d){l=o+d+1
if(!(l>=0&&l<b))return A.a(a,l)
l=a[l]
k=q+d+1
if(!(k>=0&&k<b))return A.a(a,k)
k=a[k]
if(!(m>=0&&m<b))return A.a(a,m)
j=a[m]
if(!(p>=0&&p<b))return A.a(a,p)
if(l-k-j+a[p]===a2)++h}return h},
ng(a){var s,r,q=A.ai([a],t.S)
for(s=1;q.a<4;++s)q.k(0,Math.max(0,a+((s&1)===0?B.b.D(s,2):-B.b.D(s+1,2))))
r=A.u(q,q.$ti.c)
B.a.E(r)
return r},
r1(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d={}
d.a=B.b.p(b,2147483646)+1
s=new A.im(d)
for(r=0;r<3;++r)s.$1(2)
q=A.r0(a)
p=s.$1(2)
if(typeof p!=="number")return A.aB(p)
o=q+p
n=o*o
m=J.a2(n,t.S)
for(l=0;l<n;++l){q=s.$1(5)
if(typeof q!=="number")return A.aB(q)
m[l]=1+q}k=s.$1(o)
j=s.$1(o)
q=s.$1(o-k)
if(typeof q!=="number")return A.aB(q)
i=k+q
q=s.$1(o-j)
if(typeof q!=="number")return A.aB(q)
h=j+q
for(g=k,f=0;g<=i;++g)for(q=g*o,e=j;e<=h;++e)f+=B.a.i(m,q+e)
return A.jI(m,o,f)},
f1:function f1(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
im:function im(a){this.a=a},
p5(a,b){var s,r=A.oz(a,10,65536+B.b.p(Math.abs(b),458752)),q=r.ad(),p=r.d.ai(0)
p=A.u(p,A.m(p).c)
B.a.E(p)
s=A.x(["sets",p],t.N,t.X)
return new A.Q(q,s,A.ll(q),A.l0(q,s))},
ll(a){var s=A.j9(A.S(t.f.a(a),t.N,t.z))
return"\uce74\ub4dc "+s.a.length+"\uc7a5 \xb7 \uc18d\uc131 "+s.c+"\uac1c \xb7 \uc138\ud2b8 "+s.b.length+"\uac1c"},
l0(a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5
t.f.a(a6)
t.b.a(a7)
s=t.N
r=A.j9(A.S(a6,s,t.z))
q=r.a
p=B.c.ao(q.length/3)
o=t.s
n=A.c([],o)
if(a7!=null&&t.j.b(a7.i(0,"sets"))){m=a7.i(0,"sets")
m.toString
m=J.n(t.j.a(m))
while(m.j())n.push(A.e(m.gl()))}l=12+p*68
o=A.c([],o)
for(m=t.gv,k=0;j=n.length,k<j;k+=4){j=new A.a_(n,k,null,m)
j.aa(n,k,null,s)
j=j.bC(0,4)
i=j.$ti
o.push(new A.z(j,i.h("f(D.E)").a(new A.i6()),i.h("z<D.E,f>")).B(0,"   "))}s=o.length
h=l+(s===0?4:10+s*18)
g=new A.a6("")
s=""+h
m='<svg xmlns="http://www.w3.org/2000/svg" width="352" height="'+B.b.K(h)+'" viewBox="0 0 352 '+s+'" font-family="sans-serif">'
g.a=m
g.a=m+('<rect width="352" height="'+s+'" fill="#F6F7F2"/>')
s=A.F(t.I)
for(f=0;f<n.length;n.length===j||(0,A.k)(n),++f)for(m=n[f].split(","),i=m.length,e=0;e<i;++e)s.k(0,A.eN(m[e],null))
for(n=r.c===4,k=0;k<q.length;){d=q[k]
c=12+B.b.p(k,3)*112
b=12+B.b.D(k,3)*68
m=s.q(0,k)?"#3E8E5E":"#D9DED6"
j=s.q(0,k)?2:1
j='<rect x="'+c+'" y="'+b+'" width="104" height="60" rx="8" fill="#FFFFFF" stroke="'+m+'" stroke-width="'+j+'"/>'
j=g.a+=j;++k
m=A.N(""+k,"&","&amp;")
m=A.N(m,"<","&lt;")
m=g.a=j+('<text x="'+(c+6)+'" y="'+(b+13)+'" font-size="10" fill="#8A9188">'+A.N(m,">","&gt;")+"</text>")
a=d.d+1
a0=c+52-(a-1)*22/2
a1=b+30+3
for(j=d.a,i=d.b,a2=d.c,a3=0;a3<a;++a3,m=a5){if(!(i>=0&&i<3))return A.a(B.a2,i)
a4=B.a2[i]
a5=n?a2:0
a5=m+A.ot(j,a0+a3*22,a1,16,a4,a5)
g.a=a5}}for(s=l+14,k=0;k<o.length;++k){q=o[k]
q=A.N(q,"&","&amp;")
q=A.N(q,"<","&lt;")
q='<text x="12" y="'+(s+k*18)+'" font-size="13" fill="#1F2A22">'+A.N(q,">","&gt;")+"</text>"
g.a+=q}s=g.a+="</svg>"
return s.charCodeAt(0)==0?s:s},
ot(a,b,c,d,e,f){var s,r,q,p='<polygon points="',o=d/2
A:{if(0===f){s='fill="'+e+'"'
break A}if(1===f){s='fill="none" stroke="'+e+'" stroke-width="2"'
break A}s='fill="'+e+'" fill-opacity="0.3" stroke="'+e+'" stroke-width="1"'
break A}B:{if(0===a){s='<circle cx="'+A.e(b)+'" cy="'+c+'" r="'+A.e(o)+'" '+s+"/>"
break B}if(1===a){r=A.e(b)
q=""+c
s=p+r+","+A.e(c-o)+" "+A.e(b+o)+","+q+" "+r+","+A.e(c+o)+" "+A.e(b-o)+","+q+'" '+s+"/>"
break B}r=A.e(c+o)
s=p+A.e(b)+","+A.e(c-o)+" "+A.e(b+o)+","+r+" "+A.e(b-o)+","+r+'" '+s+"/>"
break B}return s},
i6:function i6(){},
i4:function i4(){},
pY(){var s,r,q,p=A.c([],t.s)
for(s=B.y.ga2(),s=s.gv(s);s.j();)p.push(s.gl())
s=A.kb(new A.hT())
r=new A.hU()
if(typeof r=="function")A.t(A.bP("Attempting to rewrap a JS function."))
q=function(a,b){return function(c,d){return a(b,c,d,arguments.length)}}(A.nd,r)
q[$.io()]=r
v.G.ChallengeGen={games:p,generate:s,summary:q,preview:A.kb(new A.hV())}},
hT:function hT(){},
hU:function hU(){},
hV:function hV(){},
p6(a,b){var s,r,q=A.of(a,15),p=q.a,o=new A.M()
o.I((739982445^b)&2147483647)
o=A.on(p,q.b,o)
s=new A.dB(p,o).c3()
r=A.mb(o)
return new A.Q(s,r,A.lj(s),A.kZ(s,r))},
lj(a){var s=A.ji(t.f.a(a),"\ucd08\uae09"),r=""+s.a
return r+"\xd7"+r+" \xb7 \uc30d "+s.c.length+"\uac1c"},
kZ(a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4
t.f.a(a5)
t.b.a(a6)
s=A.ji(a5,"\ucd08\uae09")
r=s.a
q=320/r
p=new A.id(r,q)
o=new A.ie(r,q)
n=new A.a6("")
n.a=u.I
m=n.a=u.s
for(l=r*r,k=q-3,j=q*0.18,i=0;i<l;++i){m+='<rect x="'+B.c.J(10+B.b.p(i,r)*q+1.5,1)+'" y="'+B.c.J(10+B.b.C(i,r)*q+1.5,1)+'" width="'+B.c.J(k,1)+'" height="'+B.c.J(k,1)+'" rx="'+B.c.J(j,1)+'" fill="#ffffff" stroke="#e1e4da"/>'
n.a=m}h=a6==null?null:a6.i(0,"paths")
m=t.j
if(m.b(h))for(l=J.E(h),k=q*0.3,j=t.s,g=0;g<l.gm(h);++g){f=l.i(h,g)
if(!m.b(f)||J.W(f)<2)continue
e=A.c([],j)
for(d=J.n(f);d.j();){c=d.gl()
if(typeof c=="number"){b=B.c.V(c)
e.push(A.e(p.$1(b))+","+A.e(o.$1(b)))}}e='<polyline points="'+B.a.B(e," ")+'" fill="none" stroke="'+B.a0[B.b.p(g,10)]+'" stroke-width="'+B.c.J(k,1)+'" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>'
n.a+=e}for(m=s.c,l=q*0.34,k=q*0.36,g=0;g<m.length;++g){a=J.du(m[g])
if(!(g<m.length))return A.a(m,g)
for(j=[a,J.dv(m[g])],e=65+g,a0=0;a0<2;++a0){a1=j[a0]
d='<circle cx="'+A.e(p.$1(a1))+'" cy="'+A.e(o.$1(a1))+'" r="'+B.c.J(l,1)+'" fill="'+B.a0[B.b.p(g,10)]+'" stroke="#1f2a1f" stroke-width="1.5"/>'
d=n.a+=d
b=A.e(p.$1(a1))
a2=A.e(o.$1(a1))
a3=B.c.J(k,1)
a4=A.Z(e)
a4=A.N(a4,"&","&amp;")
a4=A.N(a4,"<","&lt;")
n.a=d+('<text x="'+b+'" y="'+a2+u.p+a3+'" font-weight="700" fill="#ffffff">'+A.N(a4,">","&gt;")+"</text>")}}m=n.a+="</svg>"
return m.charCodeAt(0)==0?m:m},
id:function id(a,b){this.a=a
this.b=b},
ie:function ie(a,b){this.a=a
this.b=b},
bn(a){var s=A.N(a,"&","&amp;")
s=A.N(s,"<","&lt;")
return A.N(s,">","&gt;")},
Q:function Q(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
p7(a,b){var s=A.oZ(a,b),r=s.ad(),q=A.mc(s.d)
return new A.Q(r,q,A.j0(r),A.kY(r,q))},
j0(a){var s=A.jn(t.f.a(a),""),r=s.f,q=A.q(r),p=new A.z(r,q.h("f(1)").a(new A.ik()),q.h("z<1,f>")).B(0," ")
return"\uc218 "+J.W(s.c)+"\uac1c \xb7 "+p+" \xb7 \ubaa9\ud45c "+s.e},
kY(a,b){var s,r,q,p,o,n,m,l,k
t.f.a(a)
t.b.a(b)
s=A.jn(a,"")
r=t.s
q=A.c([],r)
p=b==null?null:b.i(0,"ops")
t.B.a(p)
p=J.n(p==null?B.a3:p)
o=t.G
while(p.j())q.push(A.jm(B.a1,A.e(p.gl()),o).c)
p=s.c
o=J.ad(p)
n=A.c([A.e(o.gA(p))],r)
for(m=1;m<o.gm(p);++m){l=m-1
B.a.k(n,l<q.length?q[l]:"\u25a1")
B.a.k(n,""+o.i(p,m))}B.a.M(n,A.c(["=",""+s.e],r))
k=n.length>11?22:28
r=A.bn(A.j0(a))
q=q.length===0?"#1f2a1f":"#2e7d32"
return'<svg xmlns="http://www.w3.org/2000/svg" width="340" height="150" viewBox="0 0 340 150"><rect width="340" height="150" fill="#f7f8f4"/><text x="170" y="34" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="700" fill="#1f2a1f">'+r+'</text><text x="170" y="100" text-anchor="middle" font-family="sans-serif" font-size="'+k+'" font-weight="800" fill="'+q+'">'+A.bn(B.a.B(n," "))+"</text></svg>"},
ik:function ik(){},
pg(a,b){var s=A.pv(a,10,65536+B.b.p(Math.abs(b),458752)),r=A.x(["values",s.c,"target",s.d,"memorize_seconds",s.f],t.N,t.X),q=s.cr()
return new A.Q(r,q,A.j_(r),A.kX(r,q))},
j_(a){var s=A.jp(A.S(t.f.a(a),t.N,t.z)),r=s.f,q=r>0?" \xb7 \uae30\uc5b5 "+r+"\ucd08":""
return"\ubaa9\ud45c "+s.d+" \xb7 \uc904 "+s.e.length+"\uac1c"+q},
kX(a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7='<svg xmlns="http://www.w3.org/2000/svg" width="340" height="340" viewBox="0 0 340 340" font-family="sans-serif"><rect width="340" height="340" fill="#F6F7F2"/>'
t.f.a(a8)
t.b.a(a9)
s=A.jp(A.S(a8,t.N,t.z))
r=new A.i5(170,187)
q=new A.ia()
p=A.c([],t.p)
if(a9!=null&&t.j.b(a9.i(0,"lines"))){o=a9.i(0,"lines")
o.toString
o=J.n(t.j.a(o))
n=t.t
while(o.j()){m=o.gl()
l=A.c([],n)
for(k=A.e(m).split(","),j=k.length,i=0;i<j;++i)l.push(A.ea(k[i]))
p.push(l)}}o=A.F(t.S)
for(n=p.length,i=0;i<p.length;p.length===n||(0,A.k)(p),++i)for(l=B.a.gv(p[i]);l.j();)o.k(0,A.j(l.gl()))
h=new A.a6("")
h.a='<svg xmlns="http://www.w3.org/2000/svg" width="340" height="340" viewBox="0 0 340 340" font-family="sans-serif">'
h.a=a7
h.a=a7+('<text x="12" y="22" font-size="15" font-weight="bold" fill="#1F2A22">'+A.bn(A.j_(a8))+"</text>")
for(n=t.s,g=0;g<$.bO().length;++g){f=r.$1(g)
e=f.a
d=f.b
l=A.c([],n)
for(c=0;c<6;++c){k=0.017453292519943295*(60*c-30)
l.push(A.e(q.$1(e+Math.cos(k)*34*0.95))+","+A.e(q.$1(d+Math.sin(k)*34*0.95)))}b=B.a.B(l," ")
l=o.q(0,g)?"#E4F2C8":"#FFFFFF"
l='<polygon points="'+b+'" fill="'+l+'" stroke="#C9D0C6" stroke-width="1.5"/>'
h.a+=l}for(o=p.length,i=0;i<p.length;p.length===o||(0,A.k)(p),++i){a=p[i]
if(a.length!==3)continue
a0=r.$1(B.a.gA(a))
a1=a0.a
a2=a0.b
a3=r.$1(B.a.gP(a))
a4=a3.a
a5=a3.b
n='<line x1="'+A.e(q.$1(a1))+'" y1="'+A.e(q.$1(a2))+'" x2="'+A.e(q.$1(a4))+'" y2="'+A.e(q.$1(a5))+'" stroke="#3E8E5E" stroke-width="5" stroke-linecap="round" stroke-opacity="0.55"/>'
h.a+=n}for(p=s.c,o=p.length,g=0;g<$.bO().length;++g){a6=r.$1(g)
e=a6.a
d=a6.b
n=A.e(q.$1(e))
l=A.e(q.$1(d+6))
if(!(g<o))return A.a(p,g)
k=p[g]
k=A.N(""+k,"&","&amp;")
k=A.N(k,"<","&lt;")
n='<text x="'+n+'" y="'+l+'" font-size="18" font-weight="bold" text-anchor="middle" fill="#1F2A22">'+A.N(k,">","&gt;")+"</text>"
h.a+=n}p=h.a+="</svg>"
return p.charCodeAt(0)==0?p:p},
i5:function i5(a,b){this.a=a
this.b=b},
ia:function ia(){},
ph(a,b){var s=A.pp(a,20,0,(1779033703^b)&2147483647),r=s.ad(),q=A.u(s.d,t.S),p=A.x(["path",q],t.N,t.X)
return new A.Q(r,p,A.li(r),A.kW(r,p))},
li(a){var s,r=A.js(t.f.a(a),"\ucd08\uae09"),q=r.e,p=q.gH(q)?"":" \xb7 \uccb4\ud06c\ud3ec\uc778\ud2b8 "+q.gm(q)+"\uac1c"
q=""+r.c
s=r.r
return q+"\xd7"+q+" \xb7 "+s.gm(s)+"\uce78"+p},
kW(b0,b1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
t.f.a(b0)
t.b.a(b1)
s=A.js(b0,"\ucd08\uae09")
r=s.c
q=320/r
p=new A.i9()
o=new A.i7(r,q)
n=new A.i8(r,q)
m=t.S
l=A.a3(m,m)
k=b1==null?null:b1.i(0,"path")
m=t.j.b(k)
if(m)for(j=J.E(k),i=0;i<j.gm(k);++i){h=j.i(k,i)
if(typeof h=="number")l.n(0,B.c.V(h),i+1)}g=new A.a6("")
g.a=u.I
j=g.a=u.s
for(f=r*r,e=q-3,d=q*0.16,c=s.w,b=s.e,a=s.r,a0=0;a0<f;++a0){a1=a.q(0,a0)
a2=B.b.C(a0,r)
a3=B.b.p(a0,r)
if(!a1)a4="#4a5148"
else if(b.R(a0))a4="#f6e3a1"
else{if(a0===c)a5="#d9f27a"
else a5=(a2+a3&1)===0?"#ffffff":"#eef0e8"
a4=a5}j+='<rect x="'+A.e(p.$1(10+a3*q+1.5))+'" y="'+A.e(p.$1(10+a2*q+1.5))+'" width="'+A.e(p.$1(e))+'" height="'+A.e(p.$1(e))+'" rx="'+A.e(p.$1(d))+'" fill="'+a4+'"/>'
g.a=j}if(m&&J.W(k)>1){m=A.c([],t.s)
for(j=J.n(k);j.j();){h=j.gl()
if(typeof h=="number"){e=B.c.V(h)
m.push(A.e(p.$1(o.$1(e)))+","+A.e(p.$1(n.$1(e))))}}m='<polyline points="'+B.a.B(m," ")+'" fill="none" stroke="#2e9e5b" stroke-width="2" stroke-linejoin="round" opacity=".55"/>'
g.a+=m}for(a0=0;a0<f;++a0){if(!a.q(0,a0))continue
a6=b.i(0,a0)
a7=l.i(0,a0)
m=a0===c
if(m){a8="\u265e"
a9="#1f2a1f"}else if(a7!=null){a8=A.e(a7)
a9=a6!=null?"#c2410c":"#1f6b3d"}else{if(a6!=null)a8=A.e(a6)
else continue
a9="#c2410c"}j=A.e(p.$1(o.$1(a0)))
e=A.e(p.$1(n.$1(a0)))
d=A.e(p.$1(q*(m?0.55:0.34)))
m=A.N(a8,"&","&amp;")
m=A.N(m,"<","&lt;")
m='<text x="'+j+'" y="'+e+u.p+d+'" font-weight="700" fill="'+a9+'">'+A.N(m,">","&gt;")+"</text>"
g.a+=m}m=g.a+="</svg>"
return m.charCodeAt(0)==0?m:m},
i9:function i9(){},
i7:function i7(a,b){this.a=a
this.b=b},
i8:function i8(a,b){this.a=a
this.b=b},
pi(a,b){var s,r,q,p=A.q2(a,b),o=A.q1(p),n=A.c([],t.eK)
for(s=p.length,r=0;r<p.length;p.length===s||(0,A.k)(p),++r)n.push(p[r].c)
q=A.q3(n)
return new A.Q(o,q,A.ls(o),A.l8(o,q))},
ls(a){var s,r,q,p=A.kM(A.S(t.f.a(a),t.N,t.z)),o=B.a.gA(p),n=A.c([],t.t)
for(s=p.length,r=0;q=p.length,r<q;p.length===s||(0,A.k)(p),++r)n.push(p[r].c.a)
return""+q+"\ub77c\uc6b4\ub4dc \xb7 "+o.a.length+"\uce78 \uc870\uac01 \xb7 \ubcf4\uae30 "+o.b.length+"\uac1c \xb7 \uc815\ub2f5 "+B.a.B(n,"/")},
l8(a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5
t.f.a(a6)
t.b.a(a7)
s=A.kM(A.S(a6,t.N,t.z))
r=A.c([],t.eK)
if(a7!=null&&t.j.b(a7.i(0,"rounds"))){q=a7.i(0,"rounds")
q.toString
p=t.j
q=J.n(p.a(q))
o=t.S
while(q.j()){n=A.F(o)
for(m=J.n(p.a(q.gl()));m.j();)n.k(0,A.j(m.gl()))
r.push(n)}}for(q=s.length,l=0,k=0;k<q;++k){j=s[k].b.length
if(j>l)l=j}i=20+(l+1)*58+6
h=20+q*58-6
g=new A.a6("")
q=""+i
p=""+h
o=u.b+B.b.K(i)+'" height="'+B.b.K(h)+'" viewBox="0 0 '+q+" "+p+'" font-family="sans-serif">'
g.a=o
g.a=o+('<rect width="'+q+'" height="'+p+'" fill="#F6F7F2"/>')
f=new A.ic(g)
for(q=A.aq(s,0,t.cn),p=J.n(q.a),o=q.b,q=new A.A(p,o,A.m(q).h("A<1>")),n=t.bj;q.j();){m=q.c
m=m>=0?new A.l(o+m,p.gl()):A.t(A.B())
e=m.a
d=m.b
c=10+e*58
f.$5(d.a,10,c,"#7C5CBF","#7C5CBF")
m=r.length
if(e<m){if(!(e>=0))return A.a(r,e)
b=r[e]}else b=B.bW
for(m=A.aq(d.b,0,n),a=J.n(m.a),a0=m.b,m=new A.A(a,a0,A.m(m).h("A<1>"));m.j();){a1=m.c
a1=a1>=0?new A.l(a0+a1,a.gl()):A.t(A.B())
a2=a1.a
a3=b.q(0,a2)
a4=a3?"#3E8E5E":"#8A8F98"
a5=a3?"#3E8E5E":"#D5D8DD"
f.$5(a1.b,10+(a2+1)*58+6,c,a4,a5)}}r=g.a+="</svg>"
return r.charCodeAt(0)==0?r:r},
ic:function ic(a){this.a=a},
pj(a,b){var s,r,q,p,o=A.q8(a,b),n=A.q9(o),m=A.c([],t.bk)
for(s=o.c,r=s.length,q=0;q<s.length;s.length===r||(0,A.k)(s),++q)m.push(s[q].b!=null)
p=A.x(["answers",m],t.N,t.X)
return new A.Q(n,p,A.lr(n),A.l7(n,p))},
k8(a){var s,r,q,p,o,n,m,l=A.c([],t.bv),k=a.i(0,"faces")
k.toString
s=t.j
k=J.n(s.a(k))
r=t.S
q=t.t
while(k.j()){p=k.gl()
o=A.c([],q)
for(n=J.n(s.a(p));n.j();)o.push(A.j(n.gl()))
m=A.aD(o,!1,r)
m.$flags=3
n=new A.aM(m)
n.aR(o)
l.push(n)}return l},
lr(a){var s,r,q,p,o,n
t.f.a(a)
s=A.k8(a)
r=A.kO(s)
q=A.q(r)
p=new A.L(r,q.h("o(1)").a(new A.ij()),q.h("L<1>")).gm(0)
o=A.fk(a.i(0,"timer_ms"))
q=s.length
r=A.e(a.i(0,"lives"))
n=o==null?"\uc2dc\uac04 \uc81c\ud55c \uc5c6\uc74c":"\uce74\ub4dc\ub2f9 "+A.e(o/1000)+"\ucd08"
return"\uce74\ub4dc "+q+"\uc7a5 \xb7 \ub2e4\uc2dc \ub098\uc634 "+p+"\uc7a5 \xb7 \ubaa9\uc228 "+r+" \xb7 "+n},
l7(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
t.f.a(a)
t.b.a(b)
s=A.k8(a)
r=A.kO(s)
q=20+B.c.ao(s.length/6)*26
p=""+q
p='<svg xmlns="http://www.w3.org/2000/svg" width="368" height="'+B.b.K(q)+'" viewBox="0 0 368 '+p+'" font-family="monospace">'+('<rect width="368" height="'+p+'" fill="#F6F7F2"/>')
for(o=A.aq(s,0,t.w),n=J.n(o.a),m=o.b,o=new A.A(n,m,A.m(o).h("A<1>")),l=b!=null;o.j();){k=o.c
k=k>=0?new A.l(m+k,n.gl()):A.t(A.B())
j=k.a
i=10+B.b.p(j,6)*58
h=10+B.b.D(j,6)*26
if(l){if(!(j>=0&&j<r.length))return A.a(r,j)
g=r[j]}else g=!1
f=g?"#B0DDBF":"#E3E6DD"
p=p+('<rect x="'+(i+1)+'" y="'+(h+1)+'" width="56" height="24" rx="5" fill="'+f+'"/>')+('<text x="'+(i+29)+'" y="'+(h+13+5)+'" text-anchor="middle" font-size="12" fill="#2B2D33">'+B.a.aK(k.b.a)+"</text>")}p+="</svg>"
return p.charCodeAt(0)==0?p:p},
ij:function ij(){},
pk(a,b){var s,r,q,p=A.qm(a,b),o=A.ql(p),n=A.c([],t.t)
for(s=p.length,r=0;r<p.length;p.length===s||(0,A.k)(p),++r)n.push(p[r].c)
q=A.x(["rounds",n],t.N,t.X)
return new A.Q(o,q,A.lq(o),A.l6(o,q))},
lq(a){var s,r,q,p=A.dp(B.L,A.S(t.f.a(a),t.N,t.z)).c,o=A.c([],t.t)
for(s=p.length,r=0;q=p.length,r<q;p.length===s||(0,A.k)(p),++r)o.push(p[r].a.length)
return""+q+"\ub77c\uc6b4\ub4dc \xb7 \uc904 "+B.a.T(o,new A.ih())+"~"+B.a.T(o,new A.ii())+"\uce78 \xb7 \ubcf4\uae30 3\uac1c"},
l6(a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3
t.f.a(a4)
t.b.a(a5)
s=A.dp(B.L,A.S(a4,t.N,t.z)).c
for(r=s.length,q=0,p=0;p<r;++p){o=s[p].a.length
if(o>q)q=o}n=20+(q+1+1+3)*26
m=20+r*32-6
l=new A.a6("")
r=""+n
k=""+m
j=u.b+B.b.K(n)+'" height="'+B.b.K(m)+'" viewBox="0 0 '+r+" "+k+'" font-family="sans-serif">'
l.a=j
l.a=j+('<rect width="'+r+'" height="'+k+'" fill="#F6F7F2"/>')
i=new A.ib(l)
for(r=A.aq(s,0,t.r),k=J.n(r.a),j=r.b,r=new A.A(k,j,A.m(r).h("A<1>")),h=t.S,g=a5!=null,f=10+(q+2)*26;r.j();){e=r.c
e=e>=0?new A.l(j+e,k.gl()):A.t(A.B())
d=e.b
c=10+e.a*32
for(e=d.a,b=A.aq(e,0,h),a=J.n(b.a),a0=b.b,b=new A.A(a,a0,A.m(b).h("A<1>"));b.j();){a1=b.c
a1=a1>=0?new A.l(a0+a1,a.gl()):A.t(A.B())
i.$3(a1.b,10+a1.a*26,c)}l.a+='<text x="'+(10+e.length*26+13)+'" y="'+(c+13+6)+'" text-anchor="middle" font-size="17" fill="#8A8F98">?</text>'
for(e=A.aq(d.b,0,h),b=J.n(e.a),a=e.b,e=new A.A(b,a,A.m(e).h("A<1>")),a0=d.c;e.j();){a1=e.c
a1=a1>=0?new A.l(a+a1,b.gl()):A.t(A.B())
a2=a1.b
a3=g&&a2===a0?"#B0DDBF":null
i.$4$fill(a2,f+a1.a*26,c,a3)}}r=l.a+="</svg>"
return r.charCodeAt(0)==0?r:r},
ih:function ih(){},
ii:function ii(){},
ib:function ib(a){this.a=a},
pl(a,b){var s,r,q,p,o,n,m,l,k={},j=A.qD(a),i=j.a
k.a=B.b.p(b,2147483646)+1
s=new A.hE(k)
for(r=0;r<3;++r)s.$1(2)
q=j.b-i+1
p=s.$1(q)
if(typeof p!=="number")return A.aB(p)
o=s.$1(q)
if(typeof o!=="number")return A.aB(o)
n=A.jB(i+o,a,i+p,J.V(s.$1(2),1))
p=t.N
o=t.X
m=A.x(["rows",n.a,"columns",n.b,"squares_only",n.d],p,o)
l=A.x(["answer",n.e],p,o)
return new A.Q(m,l,A.ln(m),A.l3(m,l))},
ln(a){var s=A.jC(t.f.a(a),"\ucd08\uae09"),r=s.d?"\uc815\uc0ac\uac01\ud615\ub9cc":"\ubaa8\ub4e0 \uc0ac\uac01\ud615"
return""+s.a+"\xd7"+s.b+" \xb7 "+r+" \xb7 \uc815\ub2f5 "+s.e+"\uac1c"},
l3(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b='" stroke="#1f2a1f" stroke-width="1.2"/>'
t.f.a(a)
t.b.a(a0)
s=A.jC(a,"\ucd08\uae09")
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
h=A.e(j)
g=A.e(m)
h=u.y+B.c.V(j)+'" viewBox="0 0 340 '+h+'">'+('<rect width="340" height="'+h+'" fill="#f7f8f4"/>')+(u.g+A.bn(""+r+"\xd7"+q+" \xb7 "+i)+"</text>")+('<rect x="'+g+'" y="46" width="'+A.e(o)+'" height="'+A.e(n)+'" fill="#ffffff" stroke="#1f2a1f" stroke-width="2"/>')
for(g='<line x1="'+g+'" y1="',f=A.e(m+o),e=1;e<r;++e,h=d){d=A.e(46+e*p)
d=h+(g+d+'" x2="'+f+'" y2="'+d+b)}for(r=A.e(l),c=1;c<q;++c,h=g){g=A.e(m+c*p)
g=h+('<line x1="'+g+'" y1="46" x2="'+g+'" y2="'+r+b)}r=(!k?h+('<text x="170" y="'+A.e(l+34)+'" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="800" fill="#2e7d32">'+A.bn("\uc815\ub2f5 "+A.e(a0.i(0,"answer"))+"\uac1c")+"</text>"):h)+"</svg>"
return r.charCodeAt(0)==0?r:r},
hE:function hE(a){this.a=a},
pm(a,b){var s,r,q,p=1+B.b.p(b,999983),o=A.c([],t.cm)
for(s=1;s<=3;++s)o.push(A.qU(a,10,s,p))
r=A.qW(o)
q=A.qV(o)
return new A.Q(r,q,A.lf(r),A.kS(r,q))},
lf(a){var s=A.lt(A.S(t.f.a(a),t.N,t.z)),r=B.a.gA(s),q=A.q(s),p=new A.z(s,q.h("b(1)").a(new A.ig()),q.h("z<1,b>")).B(0,"\xb7")
r=""+r.a
return r+"\xd7"+r+" \xb7 \ubaa8\uc591 "+s.length+"\uac1c \xb7 \uc870\uac01 "+p+"\uac1c"},
kS(b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0='" stroke="#ffffff" stroke-width="0.6"/>'
t.f.a(b1)
t.b.a(b2)
s=A.lt(A.S(b1,t.N,t.z))
r=B.a.gA(s)
q=b2==null?null:t.W.a(b2.i(0,"sets"))
p=120/r.a
o=10+s.length*130
n=new A.a6("")
for(r=t.W,m=q==null,l=0,k=0;k<s.length;k=h){j=10+k*130
n.a+='<rect x="'+j+'" y="10" width="120" height="120" fill="#ffffff" stroke="#c9cec4"/>'
i=""+(j+60)
h=k+1
g=A.N("\ubaa8\uc591 "+h,"&","&amp;")
g=A.N(g,"<","&lt;")
g='<text x="'+i+'" y="146" font-size="12" text-anchor="middle" fill="#55605a">'+A.N(g,">","&gt;")+"</text>"
n.a+=g
f=m?null:r.a(J.bo(q,k))
if(f!=null)for(g=J.E(f),e=0;e<g.gm(f);++e)for(d=J.n(r.a(g.i(f,e)));d.j();){c=r.a(d.gl())
b=J.E(c)
b='<rect x="'+B.c.J(j+A.j(b.i(c,0))*p,1)+'" y="'+B.c.J(10+A.j(b.i(c,1))*p,1)+'" width="'+B.c.J(p,1)+'" height="'+B.c.J(p,1)+'" fill="'+B.a4[B.b.p(e,8)]+b0
n.a+=b}n.a+='<line x1="'+i+'" y1="10" x2="'+i+'" y2="130" stroke="#2e7d4f" stroke-opacity="0.5" stroke-dasharray="3 3"/>'
if(!(k<s.length))return A.a(s,k)
a=s[k].b
for(i=j+120,a0=j,a1=154,a2=0,e=0;e<a.length;++e){a3=a[e]
a4=a3.c*7
a5=a3.d*7
if(a0+a4>i&&a0>j){a1+=a2+6
a0=j
a2=0}for(g=a3.b,d=g.length,a6=0;a6<g.length;g.length===d||(0,A.k)(g),++a6){a7=g[a6]
b='<rect x="'+B.b.J(a0+a7.a*7,1)+'" y="'+B.b.J(a1+a7.b*7,1)+'" width="7" height="7" fill="'+B.a4[B.b.p(e,8)]+b0
n.a+=b}a0+=a4+6
if(a5>a2)a2=a5}a8=a1+a2-154
if(a8>l)l=a8}a9=154+l+10
return'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+B.b.J(o,0)+" "+B.b.J(a9,0)+'" width="'+B.b.J(o,0)+'" height="'+B.b.J(a9,0)+'" font-family="sans-serif"><rect width="100%" height="100%" fill="#f7f7f2"/>'+n.t(0)+"</svg>"},
ig:function ig(){},
lu(a){return v.mangledGlobalNames[a]},
r5(a){throw A.a1(new A.bZ("Field '"+a+"' has been assigned during initialization."),new Error())},
av(){throw A.a1(A.mm(""),new Error())},
dq(){throw A.a1(A.ml(""),new Error())},
kb(a){var s
if(typeof a=="function")throw A.d(A.bP("Attempting to rewrap a JS function."))
s=function(b,c){return function(d,e,f){return b(c,d,e,f,arguments.length)}}(A.ne,a)
s[$.io()]=a
return s},
nd(a,b,c,d){t.Z.a(a)
A.j(d)
if(d>=2)return a.$2(b,c)
if(d===1)return a.$1(b)
return a.$0()},
ne(a,b,c,d,e){t.Z.a(a)
A.j(e)
if(e>=3)return a.$3(b,c,d)
if(e===2)return a.$2(b,c)
if(e===1)return a.$1(b)
return a.$0()},
ky(a){var s
A:{if("\ucd08\uae09"===a){s=461845907
break A}if("\ubcf4\ud1b5"===a){s=2246822507
break A}if("\ub3c4\uc804"===a){s=3266489909
break A}if("\uace0\uae09"===a){s=668265263
break A}if("\ud5ec"===a){s=1831565813
break A}s=A.t(A.y(a,"difficulty",null))}return s},
eb(a,b,c){return(1597463007^b*73244475^c*668265263^A.ky(a))&2147483647},
nh(a){var s
A:{if("\ucd08\uae09"===a){s=3
break A}if("\ubcf4\ud1b5"===a){s=4
break A}if("\ub3c4\uc804"===a){s=5
break A}if("\uace0\uae09"===a){s=6
break A}if("\ud5ec"===a){s=7
break A}s=A.t(A.y(a,"difficulty",null))}return s},
qH(a,b){var s,r,q,p
if(!B.a.q(B.h,a))throw A.d(A.y(a,"difficulty",null))
s=t.S
r=J.a2(10,s)
for(q=0;q<10;++q)r[q]=q
p=new A.M()
p.I((625341585^b&2147483647)&2147483647)
B.a.F(r,p)
return A.at(r,0,A.bL(A.nh(a),"count",s),A.q(r).c).aK(0)},
pn(a,b){var s=A.oG(a,12,1e5+Math.abs(B.b.p(b,9e5))),r=s.ad(),q=A.u(s.d,t.S),p=A.x(["weights",q],t.N,t.X)
return new A.Q(r,p,A.lk(r),A.l_(r,p))},
lk(a){var s=A.ja(A.S(t.f.a(a),t.N,t.z),"\ubcf4\ud1b5")
return"\ubb3c\uac74 "+s.gb7()+"\uac1c \xb7 \ubb34\uac8c 1~"+s.c+" \xb7 \uc800\uc6b8 "+s.e.length+"\uac1c"},
l_(a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
t.f.a(a3)
t.b.a(a4)
s=A.ja(A.S(a3,t.N,t.z),"\ubcf4\ud1b5")
if(a4==null)r=null
else{q=A.c([],t.t)
for(p=J.n(t.W.a(a4.i(0,"weights")));p.j();)q.push(A.j(p.gl()))
r=q}q=s.e
p=""+(64+q.length*28+16)
p='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 '+p+'" width="360" height="'+p+'" font-family="sans-serif">'+('<rect width="360" height="'+p+'" fill="#f7f7f2"/>')
o=336/s.gb7()
n=s.f
m=o/2
l=r==null
k=o-6
j=n==null
i=s.d
h=0
for(;;){if(!(h<(j?i.length:n)))break
g=12+o*h
f=A.Z(65+h)
if(l)e="?"
else{if(!(h<r.length))return A.a(r,h)
e=r[h]}e=A.e(e)
d=B.c.J(g+3,1)
c=B.c.J(k,1)
b=l?"#ffffff":"#e3f1d9"
a=B.c.J(g+m,1)
f=A.N(f+" = "+e,"&","&amp;")
f=A.N(f,"<","&lt;")
p=p+('<rect x="'+d+'" y="10" width="'+c+'" height="36" rx="8" fill="'+b+'" stroke="#9aa39a"/>')+('<text x="'+a+'" y="33" font-size="15" font-weight="700" text-anchor="middle" fill="#1f2a1f">'+A.N(f,">","&gt;")+"</text>");++h}for(n=!l,m=t.L,h=0;h<q.length;p=j,h=a2){a0=q[h]
if(n){k=a0.bv(m.a(r))
if(k>0)k=1
else if(k<0)k=-1
a1=k===a0.d}else a1=!1
a2=h+1
k=a0.ci()
k=A.N(""+a2+". "+k,"&","&amp;")
k=A.N(k,"<","&lt;")
k=A.N(k,">","&gt;")
if(l)j=""
else j=a1?" \u2713":" \u2717"
j=p+('<text x="20" y="'+(64+h*28+18)+'" font-size="16" fill="#1f2a1f">'+k+j+"</text>")}q=p+"</svg>"
return q.charCodeAt(0)==0?q:q},
p8(a,b){var s,r=A.pO(a,b),q=t.N,p=t.X,o=A.x(["size",r.d,"regions",r.e],q,p),n=r.gcb()
n=A.u(n,A.m(n).c)
B.a.E(n)
s=A.x(["lamps",n],q,p)
return new A.Q(o,s,A.iZ(o),A.kV(o,s))},
iZ(a){var s=""+A.jt(t.f.a(a),"").d
return s+"\xd7"+s+" \xb7 \uad6c\uc5ed "+s+"\uac1c"},
kV(a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1='" stroke="#1f2a1f" stroke-width="3"/>',a2=u.k
t.f.a(a3)
t.b.a(a4)
s=A.jt(a3,"")
r=s.d
q=280/r
p=new A.a6("")
p.a=u.D
p.a=a2
p.a=a2+(u.S+A.bn(A.iZ(a3))+"</text>")
for(o=s.e,n=o.length,m=A.e(q),l=0;l<r;++l)for(k=l*r,j=A.e(50+l*q),i=0;i<r;++i){h=k+i
if(!(h>=0&&h<n))return A.a(o,h)
p.a+='<rect x="'+A.e(30+i*q)+'" y="'+j+'" width="'+m+'" height="'+m+'" fill="'+B.aF[B.b.p(o[h],10)]+'" stroke="#ffffff" stroke-width="1"/>'}for(l=0;l<r;l=g)for(g=l+1,m=g<r,k=l*r,f=50+l*q,j=A.e(f),h=A.e(f+q),e=g*r,i=0;i<r;i=a){d=k+i
if(!(d>=0&&d<n))return A.a(o,d)
c=o[d]
b=30+i*q
a=i+1
if(a<r){++d
if(!(d<n))return A.a(o,d)
d=o[d]!==c}else d=!1
if(d){d=A.e(b+q)
p.a+='<line x1="'+d+'" y1="'+j+'" x2="'+d+'" y2="'+h+a1}if(m){d=e+i
if(!(d>=0&&d<n))return A.a(o,d)
d=o[d]!==c}else d=!1
if(d)p.a+='<line x1="'+A.e(b)+'" y1="'+h+'" x2="'+A.e(b+q)+'" y2="'+h+a1}p.a+='<rect x="30" y="50" width="280" height="280" fill="none" stroke="#1f2a1f" stroke-width="3"/>'
o=a4==null?null:a4.i(0,"lamps")
t.B.a(o)
o=J.n(o==null?B.a3:o)
n=A.e(q*0.28)
m=r*r
while(o.j()){a0=o.gl()
if(!A.bl(a0)||a0<0||a0>=m)continue
p.a+='<circle cx="'+A.e(30+(B.b.p(a0,r)+0.5)*q)+'" cy="'+A.e(50+(B.b.C(a0,r)+0.5)*q)+'" r="'+n+'" fill="#f5b301" stroke="#1f2a1f" stroke-width="2"/>'}o=p.a+="</svg>"
return o.charCodeAt(0)==0?o:o},
p9(a,b){var s,r,q,p=A.oN(a,b),o=A.oM(p),n=A.c([],t.t)
for(s=p.length,r=0;r<p.length;p.length===s||(0,A.k)(p),++r)n.push(p[r].b)
q=A.x(["rounds",n],t.N,t.X)
return new A.Q(o,q,A.lh(o),A.kU(o,q))},
lh(a){var s=A.dp(B.N,A.S(t.f.a(a),t.N,t.z)).r
return""+s.length+"\ub77c\uc6b4\ub4dc \xb7 \uce74\ub4dc "+B.a.gA(s).a.length+"\uc7a5 \xb7 \uc608: "+B.a.gA(B.a.gA(s).a).a},
kU(a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8
t.f.a(a9)
t.b.a(b0)
s=A.dp(B.N,A.S(a9,t.N,t.z)).r
r=b0==null?null:b0.i(0,"rounds")
for(q=s.length,p=0,o=0;o<q;++o){n=s[o].a.length
if(n>p)p=n}m=20+p*102-6
l=20+q*40-6
k=new A.a6("")
q=""+m
j=""+l
i=u.b+B.b.K(m)+'" height="'+B.b.K(l)+'" viewBox="0 0 '+q+" "+j+'" font-family="sans-serif">'
k.a=i
k.a=i+('<rect width="'+q+'" height="'+j+'" fill="#F6F7F2"/>')
for(q=A.aq(s,0,t.k),j=J.n(q.a),i=q.b,q=new A.A(j,i,A.m(q).h("A<1>")),h=t.e0,g=t.j.b(r);q.j();){f=q.c
f=f>=0?new A.l(i+f,j.gl()):A.t(A.B())
e=f.a
d=10+e*40
c=g&&e<J.W(r)?J.bo(r,e):null
for(f=A.aq(f.b.a,0,h),b=J.n(f.a),a=f.b,f=new A.A(b,a,A.m(f).h("A<1>")),a0=d+17+5,a1=J.b9(c),a2=d;f.j();){a3=f.c
a3=a3>=0?new A.l(a+a3,b.gl()):A.t(A.B())
a4=a3.a
a5=10+a4*102
a6=a1.N(c,a4)
a7=a6?"#B0DDBF":"#FFFFFF"
a8=a6?"#3E8E5E":"#D5D8DD"
a8='<rect x="'+a5+'" y="'+a2+'" width="96" height="34" rx="6" fill="'+a7+'" stroke="'+a8+'" stroke-width="2"/>'
a8=k.a+=a8
a3=A.N(a3.b.a,"&","&amp;")
k.a=a8+('<text x="'+(a5+48)+'" y="'+a0+'" text-anchor="middle" font-size="13" font-weight="700" fill="#2B2D33">'+A.N(a3,"<","&lt;")+"</text>")}}q=k.a+="</svg>"
return q.charCodeAt(0)==0?q:q},
pa(a,b){var s,r,q,p=A.qs(a,b),o=p.b,n=A.qt(o,p.a),m=A.c([],t.p)
for(s=o.length,r=0;r<o.length;o.length===s||(0,A.k)(o),++r)m.push(A.qr(o[r]))
q=A.x(["rounds",m],t.N,t.X)
return new A.Q(n,q,A.lp(n),A.l5(n,q))},
kk(a){var s,r,q,p,o,n,m=A.c([],t.p),l=a.i(0,"rounds")
l.toString
s=t.j
l=J.n(s.a(l))
r=t.H
q=t.t
while(l.j()){p=l.gl()
o=A.c([],q)
for(n=J.n(s.a(r.a(p).i(0,"numbers")));n.j();)o.push(A.j(n.gl()))
m.push(o)}return m},
lp(a){var s
t.f.a(a)
s=A.kk(a)
return""+s.length+"\ub77c\uc6b4\ub4dc \xb7 \uc22b\uc790 "+B.a.gA(s).length+"\uac1c \xb7 \ubbf8\ub9ac \ubcf4\uae30 "+A.e(a.i(0,"preview_seconds"))+"\ucd08"},
l5(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c
t.f.a(a)
t.b.a(b)
s=A.kk(a)
r=20+B.a.gA(s).length*24
q=20+s.length*30-6
p=new A.a6("")
o=""+r
n=""+q
m=u.b+B.b.K(r)+'" height="'+B.b.K(q)+'" viewBox="0 0 '+o+" "+n+'" font-family="sans-serif">'
p.a=m
p.a=m+('<rect width="'+o+'" height="'+n+'" fill="#F6F7F2"/>')
for(o=A.aq(s,0,t.L),n=J.n(o.a),m=o.b,o=new A.A(n,m,A.m(o).h("A<1>")),l=t.S;o.j();){k=o.c
k=k>=0?new A.l(m+k,n.gl()):A.t(A.B())
j=10+k.a*30
for(k=A.aq(k.b,0,l),i=J.n(k.a),h=k.b,k=new A.A(i,h,A.m(k).h("A<1>")),g=j+12+5,f=j+1;k.j();){e=k.c
e=e>=0?new A.l(h+e,i.gl()):A.t(A.B())
d=e.b
c=10+e.a*24
e=d===1?"#B0DDBF":"#E3E6DD"
e='<rect x="'+(c+1)+'" y="'+f+'" width="22" height="22" rx="5" fill="'+e+'"/>'
p.a=(p.a+=e)+('<text x="'+(c+12)+'" y="'+g+'" text-anchor="middle" font-size="14" fill="#2B2D33">'+d+"</text>")}}o=p.a+="</svg>"
return o.charCodeAt(0)==0?o:o},
pb(a,b){var s=A.qx(a,b).a,r=t.N,q=t.X,p=A.x(["cards",s],r,q),o=A.x(["flips",A.o7(s)],r,q)
return new A.Q(p,o,A.lo(p),A.l4(p,o))},
o7(a){var s,r,q=t.t,p=A.c([],q),o=A.F(t.S)
for(s=0;s<a.length;++s){if(o.q(0,s))continue
if(!(s<a.length))return A.a(a,s)
r=B.a.aH(a,a[s],s+1)
B.a.M(p,A.c([s,r],q))
o.M(0,A.c([s,r],q))}return p},
k3(a){var s=A.c([],t.t),r=a.i(0,"cards")
r.toString
r=J.n(t.j.a(r))
while(r.j())s.push(A.j(r.gl()))
return s},
lo(a){var s=A.k3(t.f.a(a)).length
return"\uce74\ub4dc "+s+"\uc7a5 \xb7 \uc9dd "+(s/2|0)+"\uac1c"},
l4(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g
t.f.a(a)
t.b.a(b)
s=A.k3(a)
r=s.length
q=r<=8?r/2|0:4
p=20+q*34
o=20+B.c.ao(r/q)*34
r=""+p
n=""+o
n=u.b+B.b.K(p)+'" height="'+B.b.K(o)+'" viewBox="0 0 '+r+" "+n+'" font-family="sans-serif">'+('<rect width="'+r+'" height="'+n+'" fill="#F6F7F2"/>')
for(r=A.aq(s,0,t.S),m=J.n(r.a),l=r.b,r=new A.A(m,l,A.m(r).h("A<1>"));r.j();){k=r.c
k=k>=0?new A.l(l+k,m.gl()):A.t(A.B())
j=k.a
i=k.b
h=10+B.b.p(j,q)*34
g=10+B.b.C(j,q)*34
if(!(i>=0&&i<10))return A.a(B.t,i)
n=n+('<rect x="'+(h+2)+'" y="'+(g+2)+'" width="30" height="30" rx="6" fill="#E3E6DD"/>')+('<text x="'+(h+17)+'" y="'+(g+17+6)+'" text-anchor="middle" font-size="18" fill="#2B2D33">'+B.t[i]+"</text>")}r=n+"</svg>"
return r.charCodeAt(0)==0?r:r},
po(a,b,c){var s,r,q,p=B.y.i(0,a)
if(p==null){r=t.N
return B.m.b3(A.x(["error","unknown game "+a],r,r),null)}try{r=B.m.b3(p.a.$2(b,c).aM(),null)
return r}catch(q){s=A.j2(q)
r=t.N
r=B.m.b3(A.x(["error",A.e(s)],r,r),null)
return r}},
qT(a,b){var s,r
try{s=B.y.i(0,a)
s=s==null?null:s.c.$1(A.S(t.H.a(B.m.b2(b,null)),t.N,t.X))
if(s==null)s=""
return s}catch(r){return""}},
qB(a,b,c){var s,r,q,p,o,n,m=null
try{s=B.y.i(0,a)
if(s==null)s=m
else{s=s.b
r=t.H
q=t.N
p=t.X
o=A.S(r.a(B.m.b2(b,m)),q,p)
s=s.$2(o,c==null?m:A.S(r.a(B.m.b2(c,m)),q,p))}if(s==null)s=""
return s}catch(n){return""}},
na(){var s,r=A.c([],t.s)
for(s=0;s<4;++s)r.push(B.f.cq(B.b.ct($.lR().u(65536),16),4,"0"))
return B.a.aK(r)},
pc(a,b){var s=A.qH(a,b),r=t.N,q=t.X,p=A.x(["length",s.length,"max_attempts",10,"board",A.na()],r,q),o=A.x(["guesses",A.c([s],t.s)],r,q)
return new A.Q(p,o,A.lm(p),A.l2(p,o))},
lm(a){t.f.a(a)
return"\uc22b\uc790 "+A.e(a.i(0,"length"))+"\uc790\ub9ac \xb7 \uae30\ud68c "+A.e(a.i(0,"max_attempts"))+"\ubc88"},
l2(a,b){var s,r,q,p,o,n,m,l
t.f.a(a)
t.b.a(b)
s=a.i(0,"length")
s.toString
A.j(s)
if(b==null)r=null
else{q=b.i(0,"guesses")
q.toString
r=A.aa(J.dv(t.j.a(q)))}p=20+s*30
q=""+p
q=u.b+B.b.K(p)+'" height="50" viewBox="0 0 '+q+' 50" font-family="sans-serif">'+('<rect width="'+q+'" height="50" fill="#F6F7F2"/>')
for(o=r==null,n=0;n<s;++n,q=l){m=10+n*30
if(o)l="\xb7"
else{if(!(n<r.length))return A.a(r,n)
l=r[n]}l=q+('<rect x="'+(m+2)+'" y="12" width="26" height="26" rx="6" fill="#E3E6DD"/>')+('<text x="'+(m+15)+'" y="31" text-anchor="middle" font-size="17" fill="#2B2D33">'+l+"</text>")}s=q+"</svg>"
return s.charCodeAt(0)==0?s:s},
pd(a,b){var s=A.qL(a,b),r=t.N,q=t.X,p=A.x(["side",s.a,"tiles",s.b],r,q),o=A.x(["moves",s.c],r,q)
return new A.Q(p,o,A.lg(p),A.kT(p,o))},
lg(a){var s=A.dp(B.M,A.S(t.f.a(a),t.N,t.z)).f,r=s.a,q=""+r
return q+"\xd7"+q+" \xb7 \uac70\ub9ac "+A.lb(s.b,r)},
kT(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
t.f.a(a)
t.b.a(b)
s=A.dp(B.M,A.S(a,t.N,t.z)).f
r=s.a
q=b==null?null:b.i(0,"moves")
p=r*40
o=24+p
n=t.j.b(q)
m=o+(n?22:0)
l=new A.a6("")
k=""+o
j=""+m
i=u.b+B.b.K(o)+'" height="'+B.b.K(m)+'" viewBox="0 0 '+k+" "+j+'" font-family="sans-serif">'
l.a=i
l.a=i+('<rect width="'+k+'" height="'+j+'" fill="#F6F7F2"/>')
for(k=A.aq(s.b,0,t.S),j=J.n(k.a),i=k.b,k=new A.A(j,i,A.m(k).h("A<1>"));k.j();){h=k.c
h=h>=0?new A.l(i+h,j.gl()):A.t(A.B())
g=h.a
f=h.b
if(f===0)continue
e=12+B.b.p(g,r)*40
d=12+B.b.C(g,r)*40
h=f===g+1?"#B0DDBF":"#CFCFF7"
h='<rect x="'+(e+2)+'" y="'+(d+2)+'" width="36" height="36" rx="6" fill="'+h+'"/>'
l.a=(l.a+=h)+('<text x="'+(e+20)+'" y="'+(d+20+6)+'" text-anchor="middle" font-size="17" font-weight="700" fill="#2B2D33">'+f+"</text>")}if(n){n='<text x="12" y="'+(12+p+16)+'" font-size="12" fill="#5A5F69">\uc815\ub2f5 '+J.W(q)+"\uc218</text>"
l.a+=n}n=l.a+="</svg>"
return n.charCodeAt(0)==0?n:n},
pe(a,b){var s,r,q,p,o,n
if(!B.a.q(B.h,a))A.t(A.y(a,"difficulty",null))
s=A.nb(a,11)
r=new A.M()
r.I((495397697^b)&2147483647)
q=A.nI(a,11,s,r)
s=new A.M()
s.I((1799596469^b)&2147483647)
s=A.nJ(a,11,q,s).d
r=t.N
p=t.X
o=A.x(["size",s.a,"clues",s.b],r,p)
s=s.c
s=A.u(s,s.$ti.c)
B.a.E(s)
n=A.x(["solution_edges",s],r,p)
return new A.Q(o,n,A.j1(o),A.l1(o,n))},
k5(a){var s=A.c([],t.bN),r=a.i(0,"clues")
r.toString
r=J.n(t.W.a(r))
while(r.j())s.push(A.fk(r.gl()))
return s},
j1(a){var s
t.f.a(a)
s=a.i(0,"size")
s.toString
s=""+A.j(s)
return s+"\xd7"+s+" \xb7 \ub2e8\uc11c "+new A.aG(A.k5(a),t.gn).gm(0)+"\uac1c"},
l1(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=u.k
t.f.a(a)
t.b.a(b)
s=a.i(0,"size")
s.toString
A.j(s)
r=A.k5(a)
q=280/s
p=new A.a6("")
p.a=u.D
p.a=c
p.a=c+(u.S+A.bn(A.j1(a))+"</text>")
o=A.c([],t.s)
n=b==null?null:b.i(0,"solution_edges")
t.B.a(n)
n=J.n(n==null?[]:n)
while(n.j())o.push(A.e(n.gl()))
for(n=o.length,m=0;m<o.length;o.length===n||(0,A.k)(o),++m){l=o[m].split("-")
k=l.length
if(k!==3)continue
if(1>=k)return A.a(l,1)
j=A.eN(l[1],null)
if(2>=k)return A.a(l,2)
i=A.eN(l[2],null)
if(j==null||i==null)continue
h=30+i*q
g=50+j*q
f=l[0]==="h"?new A.l(h+q,g):new A.l(h,g+q)
p.a+='<line x1="'+A.e(h)+'" y1="'+A.e(g)+'" x2="'+A.e(f.a)+'" y2="'+A.e(f.b)+'" stroke="#2e7d32" stroke-width="4" stroke-linecap="round"/>'}for(j=0;j<=s;++j)for(o=A.e(50+j*q),i=0;i<=s;++i)p.a+='<circle cx="'+A.e(30+i*q)+'" cy="'+o+'" r="2.5" fill="#1f2a1f"/>'
for(o=A.e(B.c.a1(q*0.5,10,26)),j=0;j<s;++j)for(n=A.e(50+(j+0.5)*q),k=j*s,i=0;i<s;++i){e=k+i
if(!(e>=0&&e<r.length))return A.a(r,e)
d=r[e]
if(d==null)continue
e='<text x="'+A.e(30+(i+0.5)*q)+'" y="'+n+u.q+o+'" font-weight="800" fill="#1f2a1f">'+A.e(d)+"</text>"
p.a+=e}s=p.a+="</svg>"
return s.charCodeAt(0)==0?s:s},
pf(a,b){var s=A.r1(a,b),r=t.N,q=t.X,p=A.x(["size",s.a,"cells",s.b,"target",s.c],r,q),o=A.x(["answer",s.d],r,q)
return new A.Q(p,o,A.le(p),A.kR(p,o))},
le(a){var s=A.jJ(t.f.a(a)),r=""+s.a
return r+"\xd7"+r+" \xb7 \ubaa9\ud45c \ud569 "+s.c+" \xb7 \uc815\ub2f5 "+s.d+"\uac1c"},
kR(a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0
t.f.a(a1)
t.b.a(a2)
s=A.jJ(a1)
r=s.a
q=280/r
p=a2==null
o=326+(p?20:50)
n=new A.a6("")
m=""+o
l=u.y+B.b.V(o)+'" viewBox="0 0 340 '+m+'">'
n.a=l
m=l+('<rect width="340" height="'+m+'" fill="#f7f8f4"/>')
n.a=m
l=""+r
n.a=m+(u.g+A.bn(l+"\xd7"+l+" \xb7 \ubaa9\ud45c \ud569 "+s.c)+"</text>")
for(m=A.e(q-4),l=q/2,k=A.e(B.c.a1(q*0.42,10,30)),j=s.b,i=j.length,h=0;h<r;++h)for(g=46+h*q,f=A.e(g+2),e=A.e(g+l),d=h*r,c=0;c<r;++c){b=30+c*q
a=n.a+='<rect x="'+A.e(b+2)+'" y="'+f+'" width="'+m+'" height="'+m+'" rx="6" fill="#ffffff" stroke="#d5dbcf"/>'
a0=d+c
if(!(a0>=0&&a0<i))return A.a(j,a0)
n.a=a+('<text x="'+A.e(b+l)+'" y="'+e+u.q+k+'" font-weight="800" fill="#1f2a1f">'+j[a0]+"</text>")}if(!p){p='<text x="170" y="360" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="800" fill="#2e7d32">'+A.bn("\uc815\ub2f5 "+A.e(a2.i(0,"answer"))+"\uac1c")+"</text>"
n.a+=p}p=n.a+="</svg>"
return p.charCodeAt(0)==0?p:p}},B={}
var w=[A,J,B]
var $={}
A.it.prototype={}
J.dH.prototype={
N(a,b){return a===b},
gL(a){return A.cL(a)},
t(a){return"Instance of '"+A.dT(a)+"'"},
ga_(a){return A.b8(A.iI(this))}}
J.dJ.prototype={
t(a){return String(a)},
gL(a){return a?519018:218159},
ga_(a){return A.b8(t.y)},
$ia7:1,
$io:1}
J.cr.prototype={
N(a,b){return null==b},
t(a){return"null"},
gL(a){return 0},
$ia7:1}
J.ct.prototype={$ial:1}
J.be.prototype={
gL(a){return 0},
t(a){return String(a)}}
J.dS.prototype={}
J.bH.prototype={}
J.aX.prototype={
t(a){var s=a[$.lw()]
if(s==null)s=a[$.io()]
if(s==null)return this.bL(a)
return"JavaScript function for "+J.ba(s)},
$iaV:1}
J.bW.prototype={
gL(a){return 0},
t(a){return String(a)}}
J.bY.prototype={
gL(a){return 0},
t(a){return String(a)}}
J.p.prototype={
aF(a,b){return new A.aS(a,A.q(a).h("@<1>").O(b).h("aS<1,2>"))},
k(a,b){A.q(a).c.a(b)
a.$flags&1&&A.J(a,29)
a.push(b)},
av(a,b){var s=A.q(a)
return new A.L(a,s.h("o(1)").a(b),s.h("L<1>"))},
M(a,b){var s
A.q(a).h("i<1>").a(b)
a.$flags&1&&A.J(a,"addAll",2)
if(Array.isArray(b)){this.bR(a,b)
return}for(s=J.n(b);s.j();)a.push(s.gl())},
bR(a,b){var s,r
t.q.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.d(A.R(a))
for(r=0;r<s;++r)a.push(b[r])},
bu(a){a.$flags&1&&A.J(a,"clear","clear")
a.length=0},
bz(a,b,c){var s=A.q(a)
return new A.z(a,s.O(c).h("1(2)").a(b),s.h("@<1>").O(c).h("z<1,2>"))},
B(a,b){var s,r=A.K(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.n(r,s,A.e(a[s]))
return r.join(b)},
aK(a){return this.B(a,"")},
W(a,b){return A.at(a,b,null,A.q(a).c)},
T(a,b){var s,r,q
A.q(a).h("1(1,1)").a(b)
s=a.length
if(s===0)throw A.d(A.B())
if(0>=s)return A.a(a,0)
r=a[0]
for(q=1;q<s;++q){r=b.$2(r,a[q])
if(s!==a.length)throw A.d(A.R(a))}return r},
aq(a,b,c,d){var s,r,q
d.a(b)
A.q(a).O(d).h("1(1,2)").a(c)
s=a.length
for(r=b,q=0;q<s;++q){r=c.$2(r,a[q])
if(a.length!==s)throw A.d(A.R(a))}return r},
ck(a,b){var s,r,q
A.q(a).h("o(1)").a(b)
s=a.length
for(r=0;r<s;++r){q=a[r]
if(b.$1(q))return q
if(a.length!==s)throw A.d(A.R(a))}throw A.d(A.B())},
G(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
aQ(a,b,c){if(b<0||b>a.length)throw A.d(A.ay(b,0,a.length,"start",null))
if(c==null)c=a.length
else if(c<b||c>a.length)throw A.d(A.ay(c,b,a.length,"end",null))
if(b===c)return A.c([],A.q(a))
return A.c(a.slice(b,c),A.q(a))},
bK(a,b){return this.aQ(a,b,null)},
gA(a){if(a.length>0)return a[0]
throw A.d(A.B())},
gP(a){var s=a.length
if(s>0)return a[s-1]
throw A.d(A.B())},
gbJ(a){var s=a.length
if(s===1){if(0>=s)return A.a(a,0)
return a[0]}if(s===0)throw A.d(A.B())
throw A.d(A.md())},
ag(a,b,c,d){var s
A.q(a).h("1?").a(d)
a.$flags&2&&A.J(a,"fillRange")
A.eO(b,c,a.length)
for(s=b;s<c;++s)a[s]=d},
X(a,b){var s,r
A.q(a).h("o(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.d(A.R(a))}return!1},
S(a,b){var s,r
A.q(a).h("o(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.d(A.R(a))}return!0},
U(a,b){var s,r,q,p,o,n=A.q(a)
n.h("b(1,1)?").a(b)
a.$flags&2&&A.J(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.nN()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.bG()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.oT(b,2))
if(p>0)this.c6(a,p)},
E(a){return this.U(a,null)},
c6(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
F(a,b){var s,r,q,p
a.$flags&2&&A.J(a,"shuffle")
s=a.length
while(s>1){r=b.u(s);--s
q=a.length
if(!(s<q))return A.a(a,s)
p=a[s]
if(!(r>=0&&r<q))return A.a(a,r)
a[s]=a[r]
a[r]=p}},
aH(a,b,c){var s,r=a.length
if(c>=r)return-1
for(s=c;s<r;++s){if(!(s<a.length))return A.a(a,s)
if(J.V(a[s],b))return s}return-1},
aG(a,b){return this.aH(a,b,0)},
q(a,b){var s
for(s=0;s<a.length;++s)if(J.V(a[s],b))return!0
return!1},
gH(a){return a.length===0},
ga4(a){return a.length!==0},
t(a){return A.ir(a,"[","]")},
aN(a,b){var s=A.c(a.slice(0),A.q(a))
return s},
a6(a){return this.aN(a,!0)},
gv(a){return new J.bp(a,a.length,A.q(a).h("bp<1>"))},
gL(a){return A.cL(a)},
gm(a){return a.length},
sm(a,b){a.$flags&1&&A.J(a,"set length","change the length of")
if(b<0)throw A.d(A.ay(b,0,null,"newLength",null))
if(b>a.length)A.q(a).c.a(null)
a.length=b},
i(a,b){if(!(b>=0&&b<a.length))throw A.d(A.hB(a,b))
return a[b]},
n(a,b,c){A.q(a).c.a(c)
a.$flags&2&&A.J(a)
if(!(b>=0&&b<a.length))throw A.d(A.hB(a,b))
a[b]=c},
cl(a,b){var s
A.q(a).h("o(1)").a(b)
if(0>=a.length)return-1
for(s=0;s<a.length;++s)if(b.$1(a[s]))return s
return-1},
$iw:1,
$ii:1,
$ih:1}
J.dI.prototype={
cu(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.dT(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.en.prototype={}
J.bp.prototype={
gl(){var s=this.d
return s==null?this.$ti.c.a(s):s},
j(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.k(q)
throw A.d(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iG:1}
J.bV.prototype={
Y(a,b){var s
A.e9(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gaJ(b)
if(this.gaJ(a)===s)return 0
if(this.gaJ(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gaJ(a){return a===0?1/a<0:a<0},
V(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.d(A.aQ(""+a+".toInt()"))},
ao(a){var s,r
if(a>=0){if(a<=2147483647){s=a|0
return a===s?s:s+1}}else if(a>=-2147483648)return a|0
r=Math.ceil(a)
if(isFinite(r))return r
throw A.d(A.aQ(""+a+".ceil()"))},
b4(a){var s,r
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){s=a|0
return a===s?s:s-1}r=Math.floor(a)
if(isFinite(r))return r
throw A.d(A.aQ(""+a+".floor()"))},
K(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.d(A.aQ(""+a+".round()"))},
a1(a,b,c){if(B.b.Y(b,c)>0)throw A.d(A.iM(b))
if(this.Y(a,b)<0)return b
if(this.Y(a,c)>0)return c
return a},
J(a,b){var s
if(b>20)throw A.d(A.ay(b,0,20,"fractionDigits",null))
s=a.toFixed(b)
if(a===0&&this.gaJ(a))return"-"+s
return s},
ct(a,b){var s,r,q,p,o
if(b<2||b>36)throw A.d(A.ay(b,2,36,"radix",null))
s=a.toString(b)
r=s.length
q=r-1
if(!(q>=0))return A.a(s,q)
if(s.charCodeAt(q)!==41)return s
p=/^([\da-z]+)(?:\.([\da-z]+))?\(e\+(\d+)\)$/.exec(s)
if(p==null)A.t(A.aQ("Unexpected toString result: "+s))
r=p.length
if(1>=r)return A.a(p,1)
s=p[1]
if(3>=r)return A.a(p,3)
o=+p[3]
r=p[2]
if(r!=null){s+=r
o-=r.length}return s+B.f.ba("0",o)},
t(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gL(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
aj(a,b){return a+b},
aP(a,b){return a-b},
p(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
if(b<0)return s-b
else return s+b},
C(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.bo(a,b)},
D(a,b){return(a|0)===a?a/b|0:this.bo(a,b)},
bo(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.d(A.aQ("Result of truncating division is "+A.e(s)+": "+A.e(a)+" ~/ "+b))},
aw(a,b){if(b<0)throw A.d(A.iM(b))
return b>31?0:a<<b>>>0},
aE(a,b){return b>31?0:a<<b>>>0},
bn(a,b){var s
if(a>0)s=this.c8(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
c8(a,b){return b>31?0:a>>>b},
ga_(a){return A.b8(t.o)},
$iaT:1,
$iX:1,
$iag:1}
J.bU.prototype={
gbI(a){var s
if(a>0)s=1
else s=a<0?-1:a
return s},
bH(a){return-a},
gbs(a){var s,r=a<0?-a-1:a,q=r
for(s=32;q>=4294967296;){q=this.D(q,4294967296)
s+=32}return s-Math.clz32(q)},
ga_(a){return A.b8(t.S)},
$ia7:1,
$ib:1}
J.cs.prototype={
ga_(a){return A.b8(t.i)},
$ia7:1}
J.bu.prototype={
al(a,b,c){return a.substring(b,A.eO(b,c,a.length))},
ba(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.d(B.ai)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
cq(a,b,c){var s=b-a.length
if(s<=0)return a
return this.ba(c,s)+a},
Y(a,b){var s
A.aa(b)
if(a===b)s=0
else s=a<b?-1:1
return s},
t(a){return a},
gL(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
ga_(a){return A.b8(t.N)},
gm(a){return a.length},
$ia7:1,
$iaT:1,
$ieL:1,
$if:1}
A.bi.prototype={
gv(a){return new A.cf(J.n(this.ga0()),A.m(this).h("cf<1,2>"))},
gm(a){return J.W(this.ga0())},
gH(a){return J.ed(this.ga0())},
ga4(a){return J.j6(this.ga0())},
W(a,b){var s=A.m(this)
return A.jg(J.ee(this.ga0(),b),s.c,s.y[1])},
G(a,b){return A.m(this).y[1].a(J.dt(this.ga0(),b))},
gA(a){return A.m(this).y[1].a(J.du(this.ga0()))},
gP(a){return A.m(this).y[1].a(J.dv(this.ga0()))},
q(a,b){return J.lY(this.ga0(),b)},
t(a){return J.ba(this.ga0())}}
A.cf.prototype={
j(){return this.a.j()},
gl(){return this.$ti.y[1].a(this.a.gl())},
$iG:1}
A.br.prototype={
ga0(){return this.a}}
A.cZ.prototype={$iw:1}
A.cY.prototype={
i(a,b){return this.$ti.y[1].a(J.bo(this.a,b))},
n(a,b,c){var s=this.$ti
J.lT(this.a,b,s.c.a(s.y[1].a(c)))},
sm(a,b){J.m1(this.a,b)},
k(a,b){var s=this.$ti
J.ip(this.a,s.c.a(s.y[1].a(b)))},
$iw:1,
$ih:1}
A.aS.prototype={
aF(a,b){return new A.aS(this.a,this.$ti.h("@<1>").O(b).h("aS<1,2>"))},
ga0(){return this.a}}
A.bZ.prototype={
t(a){return"LateInitializationError: "+this.a}}
A.eQ.prototype={}
A.w.prototype={}
A.D.prototype={
gv(a){var s=this
return new A.ar(s,s.gm(s),A.m(s).h("ar<D.E>"))},
gH(a){return this.gm(this)===0},
gA(a){if(this.gm(this)===0)throw A.d(A.B())
return this.G(0,0)},
gP(a){var s=this
if(s.gm(s)===0)throw A.d(A.B())
return s.G(0,s.gm(s)-1)},
q(a,b){var s,r=this,q=r.gm(r)
for(s=0;s<q;++s){if(J.V(r.G(0,s),b))return!0
if(q!==r.gm(r))throw A.d(A.R(r))}return!1},
B(a,b){var s,r,q,p=this,o=p.gm(p)
if(b.length!==0){if(o===0)return""
s=A.e(p.G(0,0))
if(o!==p.gm(p))throw A.d(A.R(p))
for(r=s,q=1;q<o;++q){r=r+b+A.e(p.G(0,q))
if(o!==p.gm(p))throw A.d(A.R(p))}return r.charCodeAt(0)==0?r:r}else{for(q=0,r="";q<o;++q){r+=A.e(p.G(0,q))
if(o!==p.gm(p))throw A.d(A.R(p))}return r.charCodeAt(0)==0?r:r}},
aK(a){return this.B(0,"")},
T(a,b){var s,r,q,p=this
A.m(p).h("D.E(D.E,D.E)").a(b)
s=p.gm(p)
if(s===0)throw A.d(A.B())
r=p.G(0,0)
for(q=1;q<s;++q){r=b.$2(r,p.G(0,q))
if(s!==p.gm(p))throw A.d(A.R(p))}return r},
W(a,b){return A.at(this,b,null,A.m(this).h("D.E"))},
ai(a){var s,r=this,q=A.cB(A.m(r).h("D.E"))
for(s=0;s<r.gm(r);++s)q.k(0,r.G(0,s))
return q}}
A.a_.prototype={
aa(a,b,c,d){var s,r=this.b
A.aO(r,"start")
s=this.c
if(s!=null){A.aO(s,"end")
if(r>s)throw A.d(A.ay(r,0,s,"start",null))}},
gbV(){var s=J.W(this.a),r=this.c
if(r==null||r>s)return s
return r},
gc9(){var s=J.W(this.a),r=this.b
if(r>s)return s
return r},
gm(a){var s,r=J.W(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
G(a,b){var s=this,r=s.gc9()+b
if(b<0||r>=s.gbV())throw A.d(A.em(b,s.gm(0),s,"index"))
return J.dt(s.a,r)},
W(a,b){var s,r,q=this
A.aO(b,"count")
s=B.b.aj(q.b,b)
r=q.c
if(r!=null&&s>=r)return new A.ck(q.$ti.h("ck<1>"))
return A.at(q.a,s,r,q.$ti.c)},
bC(a,b){var s,r,q,p=this
A.aO(b,"count")
s=p.c
r=p.b
q=r+b
if(s==null)return A.at(p.a,r,q,p.$ti.c)
else{if(s<q)return p
return A.at(p.a,r,q,p.$ti.c)}},
aN(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.E(n),l=m.gm(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=p.$ti.c
return b?J.is(0,n):J.jq(0,n)}r=A.K(s,m.G(n,o),b,p.$ti.c)
for(q=1;q<s;++q){B.a.n(r,q,m.G(n,o+q))
if(m.gm(n)<l)throw A.d(A.R(p))}return r},
a6(a){return this.aN(0,!0)}}
A.ar.prototype={
gl(){var s=this.d
return s==null?this.$ti.c.a(s):s},
j(){var s,r=this,q=r.a,p=J.E(q),o=p.gm(q)
if(r.b!==o)throw A.d(A.R(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.G(q,s);++r.c
return!0},
$iG:1}
A.by.prototype={
gv(a){return new A.cC(J.n(this.a),this.b,A.m(this).h("cC<1,2>"))},
gm(a){return J.W(this.a)},
gH(a){return J.ed(this.a)},
gA(a){return this.b.$1(J.du(this.a))},
gP(a){return this.b.$1(J.dv(this.a))},
G(a,b){return this.b.$1(J.dt(this.a,b))}}
A.aU.prototype={$iw:1}
A.cC.prototype={
j(){var s=this,r=s.b
if(r.j()){s.a=s.c.$1(r.gl())
return!0}s.a=null
return!1},
gl(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iG:1}
A.z.prototype={
gm(a){return J.W(this.a)},
G(a,b){return this.b.$1(J.dt(this.a,b))}}
A.L.prototype={
gv(a){return new A.cW(J.n(this.a),this.b,this.$ti.h("cW<1>"))}}
A.cW.prototype={
j(){var s,r
for(s=this.a,r=this.b;s.j();)if(r.$1(s.gl()))return!0
return!1},
gl(){return this.a.gl()},
$iG:1}
A.bG.prototype={
gv(a){var s=this.a
return new A.cR(s.gv(s),this.b,A.m(this).h("cR<1>"))}}
A.cj.prototype={
gm(a){var s=this.a,r=s.gm(s)
s=this.b
if(r>s)return s
return r},
$iw:1}
A.cR.prototype={
j(){if(--this.b>=0)return this.a.j()
this.b=-1
return!1},
gl(){if(this.b<0){this.$ti.c.a(null)
return null}return this.a.gl()},
$iG:1}
A.cN.prototype={
W(a,b){this.b.aj(0,A.dk(b))
return void 1},
gv(a){var s=this.a
return new A.cO(s.gv(s),this.b,A.m(this).h("cO<1>"))}}
A.ej.prototype={
gm(a){var s=this.a,r=B.b.aP(s.gm(s),this.b)
if(r>=0)return r
return 0},
W(a,b){this.b.aj(0,A.dk(b))
return void 1},
$iw:1}
A.cO.prototype={
j(){var s,r
for(s=this.a,r=0;r<this.b;++r)s.j()
this.b=0
return s.j()},
gl(){return this.a.gl()},
$iG:1}
A.ck.prototype={
gv(a){return B.ab},
gH(a){return!0},
gm(a){return 0},
gA(a){throw A.d(A.B())},
gP(a){throw A.d(A.B())},
G(a,b){throw A.d(A.ay(b,0,0,"index",null))},
q(a,b){return!1},
W(a,b){A.aO(b,"count")
return this}}
A.cl.prototype={
j(){return!1},
gl(){throw A.d(A.B())},
$iG:1}
A.aG.prototype={
gv(a){return new A.cX(J.n(this.a),this.$ti.h("cX<1>"))}}
A.cX.prototype={
j(){var s,r
for(s=this.a,r=this.$ti.c;s.j();)if(r.b(s.gl()))return!0
return!1},
gl(){return this.$ti.c.a(this.a.gl())},
$iG:1}
A.cp.prototype={
gm(a){return J.W(this.a)},
gH(a){return J.ed(this.a)},
ga4(a){return J.j6(this.a)},
gA(a){return new A.l(this.b,J.du(this.a))},
G(a,b){return new A.l(b+this.b,J.dt(this.a,b))},
q(a,b){var s,r,q=null,p=null,o=!1,n=b.a
if(A.bl(n)){A.j(n)
s=b.b
o=n>=this.b
p=s
q=n}if(o){if(typeof q!=="number")return q.aP()
o=J.ee(this.a,q-this.b)
r=o.gv(o)
return r.j()&&J.V(r.gl(),p)}return!1},
W(a,b){J.ee(this.a,A.dk(b))
b.aj(0,this.b)
return void 1},
gv(a){return new A.A(J.n(this.a),this.b,A.m(this).h("A<1>"))}}
A.ci.prototype={
gP(a){var s,r=this.a,q=J.E(r),p=q.gm(r)
if(p<=0)throw A.d(A.B())
s=q.gP(r)
if(p!==q.gm(r))throw A.d(A.R(this))
return new A.l(p-1+this.b,s)},
q(a,b){var s,r,q,p=null,o=null,n=!1,m=b.a
if(A.bl(m)){A.j(m)
s=b.b
n=m>=this.b
o=s
p=m}if(n){if(typeof p!=="number")return p.aP()
r=p-this.b
n=this.a
q=J.E(n)
return r<q.gm(n)&&J.V(q.G(n,r),o)}return!1},
W(a,b){J.ee(this.a,A.dk(b))
B.b.aj(this.b,b)
return void 1},
$iw:1}
A.A.prototype={
j(){if(++this.c>=0&&this.a.j())return!0
this.c=-2
return!1},
gl(){var s=this.c
return s>=0?new A.l(this.b+s,this.a.gl()):A.t(A.B())},
$iG:1}
A.aC.prototype={
sm(a,b){throw A.d(A.aQ("Cannot change the length of a fixed-length list"))},
k(a,b){A.an(a).h("aC.E").a(b)
throw A.d(A.aQ("Cannot add to a fixed-length list"))}}
A.aZ.prototype={
gm(a){return J.W(this.a)},
G(a,b){var s=this.a,r=J.E(s)
return r.G(s,r.gm(s)-1-b)}}
A.dj.prototype={}
A.l.prototype={$r:"+(1,2)",$s:1}
A.d1.prototype={$r:"+clues,trials(1,2)",$s:2}
A.d2.prototype={$r:"+clues,weights(1,2)",$s:3}
A.d3.prototype={$r:"+count,ops(1,2)",$s:4}
A.d4.prototype={$r:"+exact,valid(1,2)",$s:5}
A.af.prototype={$r:"+hi,lo(1,2)",$s:6}
A.d5.prototype={$r:"+levels,used(1,2)",$s:7}
A.c4.prototype={$r:"+max,min(1,2)",$s:8}
A.d6.prototype={$r:"+nodes,solutions(1,2)",$s:9}
A.d7.prototype={$r:"+previewSeconds,rounds(1,2)",$s:10}
A.d8.prototype={$r:"+regions,solution(1,2)",$s:11}
A.ac.prototype={$r:"+(1,2,3)",$s:12}
A.d9.prototype={$r:"+cells,full,size(1,2,3)",$s:13}
A.b4.prototype={$r:"+count,maxPan,maxWeight(1,2,3)",$s:14}
A.U.prototype={$r:"+generate,preview,summary(1,2,3)",$s:15}
A.da.prototype={$r:"+numbers,solution,target,valid(1,2,3,4)",$s:16}
A.db.prototype={$r:"+constant,high,indices,low,signs(1,2,3,4,5)",$s:17}
A.b5.prototype={$r:"+fromMarks,fromShare,size,toMarks,toShare(1,2,3,4,5)",$s:18}
A.b6.prototype={$r:"+count,numMax,ops,requireOps,targetMax,targetMin(1,2,3,4,5,6)",$s:19}
A.c5.prototype={$r:"+cost,exact,miss,numbers,solution,target,valid(1,2,3,4,5,6,7)",$s:20}
A.b7.prototype={$r:"+board,fromCells,fromEffort,maxShapes,minPiece,pieces,toCells,toEffort(1,2,3,4,5,6,7,8)",$s:21}
A.cg.prototype={}
A.bS.prototype={
gH(a){return this.gm(this)===0},
t(a){return A.eE(this)},
gap(){return new A.bj(this.cg(),A.m(this).h("bj<Y<1,2>>"))},
cg(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$gap(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.ga2(),o=o.gv(o),n=A.m(s),m=n.y[1],n=n.h("Y<1,2>")
case 2:if(!o.j()){r=3
break}l=o.gl()
k=s.i(0,l)
r=4
return a.b=new A.Y(l,k==null?m.a(k):k,n),1
case 4:r=2
break
case 3:return 0
case 1:return a.c=p.at(-1),3}}}},
$iI:1}
A.ap.prototype={
gm(a){return this.b.length},
gbk(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
R(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
i(a,b){if(!this.R(b))return null
return this.b[this.a[b]]},
Z(a,b){var s,r,q,p
this.$ti.h("~(1,2)").a(b)
s=this.gbk()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
ga2(){return new A.bI(this.gbk(),this.$ti.h("bI<1>"))},
gbD(){return new A.bI(this.b,this.$ti.h("bI<2>"))}}
A.bI.prototype={
gm(a){return this.a.length},
gH(a){return 0===this.a.length},
ga4(a){return 0!==this.a.length},
gv(a){var s=this.a
return new A.bJ(s,s.length,this.$ti.h("bJ<1>"))}}
A.bJ.prototype={
gl(){var s=this.d
return s==null?this.$ti.c.a(s):s},
j(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iG:1}
A.cn.prototype={
aC(){var s=this,r=s.$map
if(r==null){r=new A.cu(s.$ti.h("cu<1,2>"))
A.kA(s.a,r)
s.$map=r}return r},
i(a,b){return this.aC().i(0,b)},
Z(a,b){this.$ti.h("~(1,2)").a(b)
this.aC().Z(0,b)},
ga2(){var s=this.aC()
return new A.ab(s,A.m(s).h("ab<1>"))},
gm(a){return this.aC().a}}
A.ch.prototype={
k(a,b){A.m(this).c.a(b)
A.jl()},
ah(a,b){A.jl()}}
A.bb.prototype={
gm(a){return this.b},
gH(a){return this.b===0},
ga4(a){return this.b!==0},
gv(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.bJ(s,s.length,r.$ti.h("bJ<1>"))},
q(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.dG.prototype={
N(a,b){if(b==null)return!1
return b instanceof A.bc&&this.a.N(0,b.a)&&A.iQ(this)===A.iQ(b)},
gL(a){return A.eK(this.a,A.iQ(this),B.j,B.j)},
t(a){var s=B.a.B([A.b8(this.$ti.c)],", ")
return this.a.t(0)+" with "+("<"+s+">")}}
A.bc.prototype={
$1(a){return this.a.$1$1(a,this.$ti.y[0])},
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$S(){return A.pE(A.hA(this.a),this.$ti)}}
A.cM.prototype={}
A.f2.prototype={
a5(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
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
A.cK.prototype={
t(a){return"Null check operator used on a null value"}}
A.dL.prototype={
t(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.dZ.prototype={
t(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.eJ.prototype={
t(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.ah.prototype={
t(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.lv(r==null?"unknown":r)+"'"},
$iaV:1,
gcz(){return this},
$C:"$1",
$R:1,
$D:null}
A.dy.prototype={$C:"$0",$R:0}
A.dz.prototype={$C:"$2",$R:2}
A.dX.prototype={}
A.dW.prototype={
t(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.lv(s)+"'"}}
A.bR.prototype={
N(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.bR))return!1
return this.$_target===b.$_target&&this.a===b.a},
gL(a){return(A.i3(this.a)^A.cL(this.$_target))>>>0},
t(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.dT(this.a)+"'")}}
A.dU.prototype={
t(a){return"RuntimeError: "+this.a}}
A.ax.prototype={
gm(a){return this.a},
gH(a){return this.a===0},
ga2(){return new A.ab(this,A.m(this).h("ab<1>"))},
R(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.cm(a)},
cm(a){var s=this.d
if(s==null)return!1
return this.ar(this.bj(s,a),a)>=0},
i(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.cn(b)},
cn(a){var s,r,q=this.d
if(q==null)return null
s=this.bj(q,a)
r=this.ar(s,a)
if(r<0)return null
return s[r].b},
n(a,b,c){var s,r,q=this,p=A.m(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.bd(s==null?q.b=q.aY():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.bd(r==null?q.c=q.aY():r,b,c)}else q.co(b,c)},
co(a,b){var s,r,q,p,o=this,n=A.m(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.aY()
r=o.aI(a)
q=s[r]
if(q==null)s[r]=[o.aS(a,b)]
else{p=o.ar(q,a)
if(p>=0)q[p].b=b
else q.push(o.aS(a,b))}},
a9(a,b){var s,r,q=this,p=A.m(q)
p.c.a(a)
p.h("2()").a(b)
if(q.R(a)){s=q.i(0,a)
return s==null?p.y[1].a(s):s}r=b.$0()
q.n(0,a,r)
return r},
ah(a,b){var s=this.c5(this.b,b)
return s},
Z(a,b){var s,r,q=this
A.m(q).h("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.d(A.R(q))
s=s.c}},
bd(a,b,c){var s,r=A.m(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.aS(b,c)
else s.b=c},
c5(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.ca(s)
delete a[b]
return s.b},
be(){this.r=this.r+1&1073741823},
aS(a,b){var s=this,r=A.m(s),q=new A.eC(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.be()
return q},
ca(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.be()},
aI(a){return J.ao(a)&1073741823},
bj(a,b){return a[this.aI(b)]},
ar(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.V(a[r].a,b))return r
return-1},
t(a){return A.eE(this)},
aY(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$ieB:1}
A.eC.prototype={}
A.ab.prototype={
gm(a){return this.a.a},
gH(a){return this.a.a===0},
gv(a){var s=this.a
return new A.cz(s,s.r,s.e,this.$ti.h("cz<1>"))},
q(a,b){return this.a.R(b)}}
A.cz.prototype={
gl(){return this.d},
j(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.d(A.R(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iG:1}
A.aL.prototype={
gm(a){return this.a.a},
gH(a){return this.a.a===0},
gv(a){var s=this.a
return new A.cA(s,s.r,s.e,this.$ti.h("cA<1>"))}}
A.cA.prototype={
gl(){return this.d},
j(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.d(A.R(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iG:1}
A.bw.prototype={
gm(a){return this.a.a},
gH(a){return this.a.a===0},
gv(a){var s=this.a
return new A.bx(s,s.r,s.e,this.$ti.h("bx<1,2>"))}}
A.bx.prototype={
gl(){var s=this.d
s.toString
return s},
j(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.d(A.R(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.Y(s.a,s.b,r.$ti.h("Y<1,2>"))
r.c=s.c
return!0}},
$iG:1}
A.cv.prototype={
aI(a){return A.i3(a)&1073741823},
ar(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;++r){q=a[r].a
if(q==null?b==null:q===b)return r}return-1}}
A.cu.prototype={
aI(a){return A.oS(a)&1073741823},
ar(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.V(a[r].a,b))return r
return-1}}
A.hJ.prototype={
$1(a){return this.a(a)},
$S:15}
A.hK.prototype={
$2(a,b){return this.a(a,b)},
$S:59}
A.hL.prototype={
$1(a){return this.a(A.aa(a))},
$S:63}
A.H.prototype={
t(a){return this.bp(!1)},
bp(a){var s,r,q,p,o,n=this.bW(),m=this.aB(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.a(m,q)
o=m[q]
l=a?l+A.jz(o):l+A.e(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
bW(){var s,r=this.$s
while($.fa.length<=r)B.a.k($.fa,null)
s=$.fa[r]
if(s==null){s=this.bT()
B.a.n($.fa,r,s)}return s},
bT(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=t.K,j=J.a2(l,k)
for(s=0;s<l;++s)j[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.a.n(j,q,r[s])}}return A.a4(j,k)}}
A.ae.prototype={
aB(){return[this.a,this.b]},
N(a,b){if(b==null)return!1
return b instanceof A.ae&&this.$s===b.$s&&J.V(this.a,b.a)&&J.V(this.b,b.b)},
gL(a){return A.eK(this.$s,this.a,this.b,B.j)}}
A.b3.prototype={
aB(){return[this.a,this.b,this.c]},
N(a,b){var s=this
if(b==null)return!1
return b instanceof A.b3&&s.$s===b.$s&&J.V(s.a,b.a)&&J.V(s.b,b.b)&&J.V(s.c,b.c)},
gL(a){var s=this
return A.eK(s.$s,s.a,s.b,s.c)}}
A.aH.prototype={
aB(){return this.a},
N(a,b){if(b==null)return!1
return b instanceof A.aH&&this.$s===b.$s&&A.mK(this.a,b.a)},
gL(a){return A.eK(this.$s,A.mr(this.a),B.j,B.j)}}
A.dK.prototype={
t(a){return"RegExp/"+this.a+"/"+this.b.flags},
cj(a){var s=this.b.exec(a)
if(s==null)return null
return new A.f9(s)},
$ieL:1,
$imv:1}
A.f9.prototype={}
A.bC.prototype={
ga_(a){return B.bY},
br(a,b,c){var s
A.fs(a,b,c)
s=new Uint8Array(a,b,c)
return s},
bq(a,b,c){A.fs(a,b,c)
return new Int32Array(a,b,c)},
$ia7:1,
$ibC:1}
A.cI.prototype={
gbt(a){if(((a.$flags|0)&2)!==0)return new A.fi(a.buffer)
else return a.buffer}}
A.fi.prototype={
br(a,b,c){var s=A.mq(this.a,b,c)
s.$flags=3
return s},
bq(a,b,c){var s=A.mp(this.a,b,c)
s.$flags=3
return s}}
A.cE.prototype={
ga_(a){return B.bZ},
$ia7:1,
$ijf:1}
A.c1.prototype={
gm(a){return a.length},
$ibX:1}
A.cH.prototype={
n(a,b,c){A.j(c)
a.$flags&2&&A.J(a)
A.fr(b,a,a.length)
a[b]=c},
$iw:1,
$ii:1,
$ih:1}
A.cF.prototype={
ga_(a){return B.c_},
i(a,b){A.fr(b,a,a.length)
return a[b]},
$ia7:1,
$icq:1}
A.cG.prototype={
ga_(a){return B.c0},
i(a,b){A.fr(b,a,a.length)
return a[b]},
$ia7:1,
$iiq:1}
A.dQ.prototype={
ga_(a){return B.c2},
gm(a){return a.length},
i(a,b){A.fr(b,a,a.length)
return a[b]},
$ia7:1,
$ibh:1}
A.d_.prototype={}
A.d0.prototype={}
A.aF.prototype={
h(a){return A.dg(v.typeUniverse,this,a)},
O(a){return A.jY(v.typeUniverse,this,a)}}
A.e1.prototype={}
A.e6.prototype={
t(a){return A.aj(this.a,null)}}
A.e0.prototype={
t(a){return this.a}}
A.c8.prototype={}
A.aI.prototype={
gl(){var s=this.b
return s==null?this.$ti.c.a(s):s},
c7(a,b){var s,r,q
a=A.j(a)
b=b
s=this.a
for(;;)try{r=s(this,a,b)
return r}catch(q){b=q
a=1}},
j(){var s,r,q,p,o=this,n=null,m=0
for(;;){s=o.d
if(s!=null)try{if(s.j()){o.b=s.gl()
return!0}else o.d=null}catch(r){n=r
m=1
o.d=null}q=o.c7(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.jS
return!1}if(0>=p.length)return A.a(p,-1)
o.a=p.pop()
m=0
n=null
continue}if(2===q){m=0
n=null
continue}if(3===q){n=o.c
o.c=null
p=o.e
if(p==null||p.length===0){o.b=null
o.a=A.jS
throw n
return!1}if(0>=p.length)return A.a(p,-1)
o.a=p.pop()
m=1
continue}throw A.d(A.b0("sync*"))}return!1},
cB(a){var s,r,q=this
if(a instanceof A.bj){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.a.k(r,q.a)
q.a=s
return 2}else{q.d=J.n(a)
return 2}},
$iG:1}
A.bj.prototype={
gv(a){return new A.aI(this.a(),this.$ti.h("aI<1>"))}}
A.az.prototype={
c0(){return new A.az(A.m(this).h("az<1>"))},
gv(a){var s=this,r=new A.P(s,s.r,A.m(s).h("P<1>"))
r.c=s.e
return r},
gm(a){return this.a},
gH(a){return this.a===0},
ga4(a){return this.a!==0},
q(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.g.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.g.a(r[b])!=null}else return this.bU(b)},
bU(a){var s=this.d
if(s==null)return!1
return this.aX(s[this.aU(a)],a)>=0},
gA(a){var s=this.e
if(s==null)throw A.d(A.b0("No elements"))
return A.m(this).c.a(s.a)},
gP(a){var s=this.f
if(s==null)throw A.d(A.b0("No elements"))
return A.m(this).c.a(s.a)},
k(a,b){var s,r,q=this
A.m(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.bf(s==null?q.b=A.iB():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.bf(r==null?q.c=A.iB():r,b)}else return q.bQ(b)},
bQ(a){var s,r,q,p=this
A.m(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.iB()
r=p.aU(a)
q=s[r]
if(q==null)s[r]=[p.aZ(a)]
else{if(p.aX(q,a)>=0)return!1
q.push(p.aZ(a))}return!0},
ah(a,b){var s
if(b!=="__proto__")return this.bS(this.b,b)
else{s=this.c4(b)
return s}},
c4(a){var s,r,q,p,o=this,n=o.d
if(n==null)return!1
s=o.aU(a)
r=n[s]
q=o.aX(r,a)
if(q<0)return!1
p=r.splice(q,1)[0]
if(0===r.length)delete n[s]
o.bh(p)
return!0},
bf(a,b){A.m(this).c.a(b)
if(t.g.a(a[b])!=null)return!1
a[b]=this.aZ(b)
return!0},
bS(a,b){var s
if(a==null)return!1
s=t.g.a(a[b])
if(s==null)return!1
this.bh(s)
delete a[b]
return!0},
bl(){this.r=this.r+1&1073741823},
aZ(a){var s,r=this,q=new A.e5(A.m(r).c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.bl()
return q},
bh(a){var s=this,r=a.c,q=a.b
if(r==null)s.e=q
else r.b=q
if(q==null)s.f=r
else q.c=r;--s.a
s.bl()},
aU(a){return J.ao(a)&1073741823},
aX(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.V(a[r].a,b))return r
return-1},
$iju:1}
A.e5.prototype={}
A.P.prototype={
gl(){var s=this.d
return s==null?this.$ti.c.a(s):s},
j(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.d(A.R(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.h("1?").a(r.a)
s.c=r.b
return!0}},
$iG:1}
A.eD.prototype={
$2(a,b){this.a.n(0,this.b.a(a),this.c.a(b))},
$S:34}
A.T.prototype={
gv(a){return new A.ar(a,this.gm(a),A.an(a).h("ar<T.E>"))},
G(a,b){return this.i(a,b)},
gH(a){return this.gm(a)===0},
ga4(a){return!this.gH(a)},
gA(a){if(this.gm(a)===0)throw A.d(A.B())
return this.i(a,0)},
gP(a){if(this.gm(a)===0)throw A.d(A.B())
return this.i(a,this.gm(a)-1)},
q(a,b){var s,r=this.gm(a)
for(s=0;s<r;++s){if(J.V(this.i(a,s),b))return!0
if(r!==this.gm(a))throw A.d(A.R(a))}return!1},
S(a,b){var s,r
A.an(a).h("o(T.E)").a(b)
s=this.gm(a)
for(r=0;r<s;++r){if(!b.$1(this.i(a,r)))return!1
if(s!==this.gm(a))throw A.d(A.R(a))}return!0},
X(a,b){var s,r
A.an(a).h("o(T.E)").a(b)
s=this.gm(a)
for(r=0;r<s;++r){if(b.$1(this.i(a,r)))return!0
if(s!==this.gm(a))throw A.d(A.R(a))}return!1},
B(a,b){var s
if(this.gm(a)===0)return""
s=A.iy("",a,b)
return s.charCodeAt(0)==0?s:s},
av(a,b){var s=A.an(a)
return new A.L(a,s.h("o(T.E)").a(b),s.h("L<T.E>"))},
W(a,b){return A.at(a,b,null,A.an(a).h("T.E"))},
k(a,b){var s
A.an(a).h("T.E").a(b)
s=this.gm(a)
this.sm(a,s+1)
this.n(a,s,b)},
aF(a,b){return new A.aS(a,A.an(a).h("@<T.E>").O(b).h("aS<1,2>"))},
ag(a,b,c,d){var s
A.an(a).h("T.E?").a(d)
A.eO(b,c,this.gm(a))
for(s=b;s<c;++s)this.n(a,s,d)},
aH(a,b,c){var s
for(s=c;s<this.gm(a);++s)if(J.V(this.i(a,s),b))return s
return-1},
aG(a,b){return this.aH(a,b,0)},
t(a){return A.ir(a,"[","]")}}
A.a5.prototype={
Z(a,b){var s,r,q,p=A.m(this)
p.h("~(a5.K,a5.V)").a(b)
for(s=this.ga2(),s=s.gv(s),p=p.h("a5.V");s.j();){r=s.gl()
q=this.i(0,r)
b.$2(r,q==null?p.a(q):q)}},
gm(a){var s=this.ga2()
return s.gm(s)},
gH(a){var s=this.ga2()
return s.gH(s)},
t(a){return A.eE(this)},
$iI:1}
A.eF.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.e(a)
r.a=(r.a+=s)+": "
s=A.e(b)
r.a+=s},
$S:16}
A.dh.prototype={}
A.c_.prototype={
i(a,b){return this.a.i(0,b)},
R(a){return this.a.R(a)},
Z(a,b){this.a.Z(0,this.$ti.h("~(1,2)").a(b))},
gH(a){return this.a.a===0},
gm(a){return this.a.a},
ga2(){var s=this.a
return new A.ab(s,A.m(s).h("ab<1>"))},
t(a){return A.eE(this.a)},
gbD(){var s=this.a
return new A.aL(s,A.m(s).h("aL<2>"))},
gap(){var s=this.a
return new A.bw(s,A.m(s).h("bw<1,2>"))},
$iI:1}
A.cT.prototype={}
A.b_.prototype={
gH(a){return this.gm(this)===0},
ga4(a){return this.gm(this)!==0},
M(a,b){var s
for(s=J.n(A.m(this).h("i<1>").a(b));s.j();)this.k(0,s.gl())},
t(a){return A.ir(this,"{","}")},
X(a,b){var s
A.m(this).h("o(1)").a(b)
for(s=this.gv(this);s.j();)if(b.$1(s.gl()))return!0
return!1},
W(a,b){return A.jF(this,b,A.m(this).c)},
gA(a){var s=this.gv(this)
if(!s.j())throw A.d(A.B())
return s.gl()},
gP(a){var s,r=this.gv(this)
if(!r.j())throw A.d(A.B())
do s=r.gl()
while(r.j())
return s},
G(a,b){var s,r
A.aO(b,"index")
s=this.gv(this)
for(r=b;s.j();){if(r===0)return s.gl();--r}throw A.d(A.em(b,b-r,this,"index"))},
$iw:1,
$ii:1,
$ias:1}
A.dc.prototype={
ai(a){var s=this.c0()
s.M(0,this)
return s}}
A.e7.prototype={
k(a,b){this.$ti.c.a(b)
return A.jZ()},
ah(a,b){return A.jZ()}}
A.cU.prototype={
q(a,b){return this.a.q(0,b)},
gm(a){return this.a.a},
gv(a){var s=this.a
return A.iA(s,s.r,A.m(s).c)}}
A.c9.prototype={}
A.di.prototype={}
A.e3.prototype={
i(a,b){var s,r=this.b
if(r==null)return this.c.i(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.c1(b):s}},
gm(a){return this.b==null?this.c.a:this.az().length},
gH(a){return this.gm(0)===0},
ga2(){if(this.b==null){var s=this.c
return new A.ab(s,A.m(s).h("ab<1>"))}return new A.e4(this)},
R(a){if(this.b==null)return this.c.R(a)
return Object.prototype.hasOwnProperty.call(this.a,a)},
Z(a,b){var s,r,q,p,o=this
t.cA.a(b)
if(o.b==null)return o.c.Z(0,b)
s=o.az()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.fx(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.d(A.R(o))}},
az(){var s=t.bM.a(this.c)
if(s==null)s=this.c=A.c(Object.keys(this.a),t.s)
return s},
c1(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.fx(this.a[a])
return this.b[a]=s}}
A.e4.prototype={
gm(a){return this.a.gm(0)},
G(a,b){var s=this.a
if(s.b==null)s=s.ga2().G(0,b)
else{s=s.az()
if(!(b>=0&&b<s.length))return A.a(s,b)
s=s[b]}return s},
gv(a){var s=this.a
if(s.b==null){s=s.ga2()
s=s.gv(s)}else{s=s.az()
s=new J.bp(s,s.length,A.q(s).h("bp<1>"))}return s},
q(a,b){return this.a.R(b)}}
A.dA.prototype={}
A.dD.prototype={}
A.cw.prototype={
t(a){var s=A.dE(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+s}}
A.dM.prototype={
t(a){return"Cyclic error in JSON stringify"}}
A.eo.prototype={
b2(a,b){var s=A.o6(a,this.gce().a)
return s},
b3(a,b){var s=A.mB(a,this.gcf().b,null)
return s},
gcf(){return B.aw},
gce(){return B.av}}
A.eq.prototype={}
A.ep.prototype={}
A.f7.prototype={
bF(a){var s,r,q,p,o,n,m=a.length
for(s=this.c,r=0,q=0;q<m;++q){p=a.charCodeAt(q)
if(p>92){if(p>=55296){o=p&64512
if(o===55296){n=q+1
n=!(n<m&&(a.charCodeAt(n)&64512)===56320)}else n=!1
if(!n)if(o===56320){o=q-1
o=!(o>=0&&(a.charCodeAt(o)&64512)===55296)}else o=!1
else o=!0
if(o){if(q>r)s.a+=B.f.al(a,r,q)
r=q+1
o=A.Z(92)
s.a+=o
o=A.Z(117)
s.a+=o
o=A.Z(100)
s.a+=o
o=p>>>8&15
o=A.Z(o<10?48+o:87+o)
s.a+=o
o=p>>>4&15
o=A.Z(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.Z(o<10?48+o:87+o)
s.a+=o}}continue}if(p<32){if(q>r)s.a+=B.f.al(a,r,q)
r=q+1
o=A.Z(92)
s.a+=o
switch(p){case 8:o=A.Z(98)
s.a+=o
break
case 9:o=A.Z(116)
s.a+=o
break
case 10:o=A.Z(110)
s.a+=o
break
case 12:o=A.Z(102)
s.a+=o
break
case 13:o=A.Z(114)
s.a+=o
break
default:o=A.Z(117)
s.a+=o
o=A.Z(48)
s.a=(s.a+=o)+o
o=p>>>4&15
o=A.Z(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.Z(o<10?48+o:87+o)
s.a+=o
break}}else if(p===34||p===92){if(q>r)s.a+=B.f.al(a,r,q)
r=q+1
o=A.Z(92)
s.a+=o
o=A.Z(p)
s.a+=o}}if(r===0)s.a+=a
else if(r<m)s.a+=B.f.al(a,r,m)},
aT(a){var s,r,q,p
for(s=this.a,r=s.length,q=0;q<r;++q){p=s[q]
if(a==null?p==null:a===p)throw A.d(new A.dM(a,null))}B.a.k(s,a)},
aO(a){var s,r,q,p,o=this
if(o.bE(a))return
o.aT(a)
try{s=o.b.$1(a)
if(!o.bE(s)){q=A.jr(a,null,o.gbm())
throw A.d(q)}q=o.a
if(0>=q.length)return A.a(q,-1)
q.pop()}catch(p){r=A.j2(p)
q=A.jr(a,r,o.gbm())
throw A.d(q)}},
bE(a){var s,r,q=this
if(typeof a=="number"){if(!isFinite(a))return!1
q.c.a+=B.c.t(a)
return!0}else if(a===!0){q.c.a+="true"
return!0}else if(a===!1){q.c.a+="false"
return!0}else if(a==null){q.c.a+="null"
return!0}else if(typeof a=="string"){s=q.c
s.a+='"'
q.bF(a)
s.a+='"'
return!0}else if(t.j.b(a)){q.aT(a)
q.cv(a)
s=q.a
if(0>=s.length)return A.a(s,-1)
s.pop()
return!0}else if(t.H.b(a)){q.aT(a)
r=q.cw(a)
s=q.a
if(0>=s.length)return A.a(s,-1)
s.pop()
return r}else return!1},
cv(a){var s,r,q=this.c
q.a+="["
s=J.ad(a)
if(s.ga4(a)){this.aO(s.i(a,0))
for(r=1;r<s.gm(a);++r){q.a+=","
this.aO(s.i(a,r))}}q.a+="]"},
cw(a){var s,r,q,p,o,n,m=this,l={}
if(a.gH(a)){m.c.a+="{}"
return!0}s=a.gm(a)*2
r=A.K(s,null,!1,t.X)
q=l.a=0
l.b=!0
a.Z(0,new A.f8(l,r))
if(!l.b)return!1
p=m.c
p.a+="{"
for(o='"';q<s;q+=2,o=',"'){p.a+=o
m.bF(A.aa(r[q]))
p.a+='":'
n=q+1
if(!(n<s))return A.a(r,n)
m.aO(r[n])}p.a+="}"
return!0}}
A.f8.prototype={
$2(a,b){var s,r
if(typeof a!="string")this.a.b=!1
s=this.b
r=this.a
B.a.n(s,r.a++,a)
B.a.n(s,r.a++,b)},
$S:16}
A.f6.prototype={
gbm(){var s=this.c.a
return s.charCodeAt(0)==0?s:s}}
A.e_.prototype={
t(a){return this.am()},
$icm:1}
A.O.prototype={}
A.dw.prototype={
t(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.dE(s)
return"Assertion failed"}}
A.cS.prototype={}
A.aR.prototype={
gaW(){return"Invalid argument"+(!this.a?"(s)":"")},
gaV(){return""},
t(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+p,n=s.gaW()+q+o
if(!s.a)return n
return n+s.gaV()+": "+A.dE(s.gb5())},
gb5(){return this.b}}
A.c2.prototype={
gb5(){return A.k1(this.b)},
gaW(){return"RangeError"},
gaV(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.e(q):""
else if(q==null)s=": Not greater than or equal to "+A.e(r)
else if(q>r)s=": Not in inclusive range "+A.e(r)+".."+A.e(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.e(r)
return s}}
A.co.prototype={
gb5(){return A.j(this.b)},
gaW(){return"RangeError"},
gaV(){if(A.j(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gm(a){return this.f}}
A.cV.prototype={
t(a){return"Unsupported operation: "+this.a}}
A.dY.prototype={
t(a){return"UnimplementedError: "+this.a}}
A.c3.prototype={
t(a){return"Bad state: "+this.a}}
A.dC.prototype={
t(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.dE(s)+"."}}
A.dR.prototype={
t(a){return"Out of Memory"},
$iO:1}
A.cP.prototype={
t(a){return"Stack Overflow"},
$iO:1}
A.f4.prototype={
t(a){return"Exception: "+this.a}}
A.ak.prototype={
t(a){var s=this.a,r=""!==s?"FormatException: "+s:"FormatException",q=this.b
if(typeof q=="string"){if(q.length>78)q=B.f.al(q,0,75)+"..."
return r+"\n"+q}else return r}}
A.i.prototype={
aF(a,b){return A.jg(this,A.m(this).h("i.E"),b)},
av(a,b){var s=A.m(this)
return new A.L(this,s.h("o(i.E)").a(b),s.h("L<i.E>"))},
q(a,b){var s
for(s=this.gv(this);s.j();)if(J.V(s.gl(),b))return!0
return!1},
T(a,b){var s,r
A.m(this).h("i.E(i.E,i.E)").a(b)
s=this.gv(this)
if(!s.j())throw A.d(A.B())
r=s.gl()
while(s.j())r=b.$2(r,s.gl())
return r},
S(a,b){var s
A.m(this).h("o(i.E)").a(b)
for(s=this.gv(this);s.j();)if(!b.$1(s.gl()))return!1
return!0},
B(a,b){var s,r,q=this.gv(this)
if(!q.j())return""
s=J.ba(q.gl())
if(!q.j())return s
r=b.gH(b)
if(r){r=s
do r+=J.ba(q.gl())
while(q.j())}else{r=s
do r=r+A.e(b)+J.ba(q.gl())
while(q.j())}return r.charCodeAt(0)==0?r:r},
X(a,b){var s
A.m(this).h("o(i.E)").a(b)
for(s=this.gv(this);s.j();)if(b.$1(s.gl()))return!0
return!1},
gm(a){var s,r=this.gv(this)
for(s=0;r.j();)++s
return s},
gH(a){return!this.gv(this).j()},
ga4(a){return!this.gH(this)},
W(a,b){return A.jF(this,b,A.m(this).h("i.E"))},
gA(a){var s=this.gv(this)
if(!s.j())throw A.d(A.B())
return s.gl()},
gP(a){var s,r=this.gv(this)
if(!r.j())throw A.d(A.B())
do s=r.gl()
while(r.j())
return s},
G(a,b){var s,r
A.aO(b,"index")
s=this.gv(this)
for(r=b;s.j();){if(r===0)return s.gl();--r}throw A.d(A.em(b,b-r,this,"index"))},
t(a){return A.me(this,"(",")")}}
A.Y.prototype={
t(a){return"MapEntry("+A.e(this.a)+": "+A.e(this.b)+")"}}
A.cJ.prototype={
gL(a){return A.v.prototype.gL.call(this,0)},
t(a){return"null"}}
A.v.prototype={$iv:1,
N(a,b){return this===b},
gL(a){return A.cL(this)},
t(a){return"Instance of '"+A.dT(this)+"'"},
ga_(a){return A.ps(this)},
toString(){return this.t(this)}}
A.a6.prototype={
gm(a){return this.a.length},
t(a){var s=this.a
return s.charCodeAt(0)==0?s:s},
$imz:1}
A.M.prototype={
I(a){var s,r,q,p,o,n,m,l=this,k=4294967296
do{s=a>>>0
a=B.b.D(a-s,k)
r=a>>>0
a=B.b.D(a-r,k)
q=(~s>>>0)+(s<<21>>>0)
p=q>>>0
r=(~r>>>0)+((r<<21|s>>>11)>>>0)+B.b.D(q-p,k)>>>0
q=((p^(p>>>24|r<<8))>>>0)*265
s=q>>>0
r=((r^r>>>24)>>>0)*265+B.b.D(q-s,k)>>>0
q=((s^(s>>>14|r<<18))>>>0)*21
s=q>>>0
r=((r^r>>>14)>>>0)*21+B.b.D(q-s,k)>>>0
s=(s^(s>>>28|r<<4))>>>0
r=(r^r>>>28)>>>0
q=(s<<31>>>0)+s
p=q>>>0
o=B.b.D(q-p,k)
q=l.a*1037
n=l.a=q>>>0
m=l.b*1037+B.b.D(q-n,k)>>>0
l.b=m
n=(n^p)>>>0
l.a=n
o=(m^r+((r<<31|s>>>1)>>>0)+o>>>0)>>>0
l.b=o}while(a!==0)
if(o===0&&n===0)l.a=23063
l.a8()
l.a8()
l.a8()
l.a8()},
a8(){var s=this,r=s.a,q=4294901760*r,p=q>>>0,o=55905*r,n=o>>>0,m=n+p+s.b
r=m>>>0
s.a=r
s.b=B.b.D(o-n+(q-p)+(m-r),4294967296)>>>0},
u(a){var s,r,q,p=this
if(a<=0||a>4294967296)throw A.d(A.jA(u.E+a))
s=a-1
if((a&s)>>>0===0){p.a8()
return(p.a&s)>>>0}do{p.a8()
r=p.a
q=r%a}while(r-q+a>=4294967296)
return q},
au(){var s,r=this
r.a8()
s=r.a
r.a8()
return((s&67108863)*134217728+(r.a&134217727))/9007199254740992},
b6(){this.a8()
return(this.a&1)===0},
$iiw:1}
A.e2.prototype={
bN(){var s=self.crypto
if(s!=null)if(s.getRandomValues!=null)return
throw A.d(A.aQ("No source of cryptographically secure random numbers available."))},
u(a){var s,r,q,p,o,n,m,l
if(a<=0||a>4294967296)throw A.d(A.jA(u.E+a))
if(a>255)if(a>65535)s=a>16777215?4:3
else s=2
else s=1
r=this.a
r.$flags&2&&A.J(r,11)
r.setUint32(0,0,!1)
q=4-s
p=A.j(Math.pow(256,s))
for(o=a-1,n=(a&o)===0;;){crypto.getRandomValues(J.lV(B.aU.gbt(r),q,s))
m=r.getUint32(0,!1)
if(n)return(m&o)>>>0
l=m%a
if(m-l+a<p)return l}},
$iiw:1}
A.r.prototype={
t(a){return"Point("+this.a+", "+this.b+")"},
N(a,b){if(b==null)return!1
return b instanceof A.r&&this.a===b.a&&this.b===b.b},
gL(a){return A.jG(B.b.gL(this.a),B.b.gL(this.b),0)}}
A.bq.prototype={
b8(a,b){var s,r=this
A:{if(0===a){s=r.a
break A}if(1===a){s=r.b
break A}if(2===a){s=b===3?r.d:r.c
break A}if(3===a){s=r.d
break A}s=A.t(new A.co(4,!0,a,null,"Index out of range"))}return s}}
A.bQ.prototype={
ad(){var s,r,q,p,o,n=A.c([],t.p)
for(s=this.a,r=s.length,q=t.t,p=0;p<s.length;s.length===r||(0,A.k)(s),++p){o=s[p]
n.push(A.c([o.a,o.b,o.c,o.d],q))}return A.x(["attribute_count",this.c,"cards",n],t.N,t.X)}}
A.ef.prototype={
$1(a){return!A.bl(a)||a<0||a>2},
$S:17}
A.hl.prototype={
$0(){return A.nA(this.a,this.b,this.c)},
$S:33}
A.hb.prototype={
$2(a,b){var s
A.j(a)
A.j(b)
s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return a+s[b]},
$S:5}
A.hp.prototype={
$0(){return A.iH(this.a,this.b,this.c,B.D)},
$S:41}
A.fz.prototype={
$0(){return new A.d5(A.c([],t.fN),A.F(t.N))},
$S:43}
A.fm.prototype={
$0(){var s,r,q,p=A.c([],t.t)
for(s=this.b.length,r=this.a,q=0;q<s;q+=r)p.push(q)
return new Int32Array(A.ca(p))},
$S:52}
A.fn.prototype={
$1(a){return t.O.a(a).c!=null},
$S:9}
A.fo.prototype={
$2(a,b){var s=t.O
s.a(a)
s.a(b)
s=a.c!=null?1:0
return s-(b.c!=null?1:0)},
$S:18}
A.fH.prototype={
$1(a){return t.O.a(a).c!=null},
$S:9}
A.fI.prototype={
$2(a,b){var s=t.O
s.a(a)
s.a(b)
s=a.c!=null?1:0
return s-(b.c!=null?1:0)},
$S:18}
A.a9.prototype={
bv(a){var s,r,q,p,o,n
t.L.a(a)
s=this.c
r=-(s==null?0:s)
for(s=this.a,q=s.length,p=a.length,o=0;o<q;++o){n=s[o]
if(!(n>=0&&n<p))return A.a(a,n)
r+=a[n]}for(s=this.b,q=s.length,o=0;o<q;++o){n=s[o]
if(!(n>=0&&n<p))return A.a(a,n)
r-=a[n]}return r},
ci(){var s,r,q,p=this,o=new A.eg(),n=p.d
A:{if(1===n){s=">"
break A}if(-1===n){s="<"
break A}s="="
break A}r=p.c
q=r!=null?A.e(r):o.$1(p.b)
return A.e(o.$1(p.a))+" "+s+" "+q},
gac(){var s=B.a.B(this.a,","),r=this.c,q=r!=null?"#"+A.e(r):B.a.B(this.b,",")
return s+"|"+q},
aM(){var s,r=this,q=A.a3(t.N,t.X)
q.n(0,"left",r.a)
q.n(0,"right",r.b)
q.n(0,"tilt",r.d)
s=r.c
if(s!=null)q.n(0,"constant",s)
return q}}
A.eg.prototype={
$1(a){var s
t.L.a(a)
s=A.q(a)
return new A.z(a,s.h("f(1)").a(A.oL()),s.h("z<1,f>")).B(0," + ")},
$S:19}
A.aw.prototype={
gb7(){var s=this.f
return s==null?this.d.length:s},
ad(){var s,r,q,p=this.gb7(),o=A.c([],t.eO)
for(s=this.e,r=s.length,q=0;q<s.length;s.length===r||(0,A.k)(s),++q)o.push(s[q].aM())
return A.x(["count",p,"max_weight",this.c,"clues",o],t.N,t.X)}}
A.ei.prototype={
$1(a){var s,r
t.O.a(a)
s=a.d
r=!1
if(s>=-1)if(s<=1){s=A.u(a.a,t.S)
B.a.M(s,a.b)
s=B.a.S(s,new A.eh(this.a))}else s=r
else s=r
return s},
$S:9}
A.eh.prototype={
$1(a){A.j(a)
return a>=0&&a<this.a},
$S:3}
A.ho.prototype={
$4(a,b,c,d){var s=this.a
return new A.l(B.c.K(a+(b-a)*s),B.c.K(c+(d-c)*s))},
$S:39}
A.hm.prototype={
$0(){var s=A.c([],t.t),r=this.a,q=this.b
new A.hn(r,s,A.K(r,0,!1,t.S),q,A.K(q+1,!1,!1,t.y)).$1(0)
return new Uint8Array(A.ca(s))},
$S:40}
A.hn.prototype={
$1(a){var s,r,q,p,o,n,m=this
if(a===m.a){B.a.M(m.b,m.c)
return}for(s=m.d,r=m.e,q=m.c,p=a+1,o=r.length,n=1;n<=s;++n){if(!(n<o))return A.a(r,n)
if(r[n])continue
B.a.n(r,n,!0)
B.a.n(q,a,n)
m.$1(p)
B.a.n(r,n,!1)}},
$S:10}
A.bs.prototype={
bM(a,b){var s,r,q,p,o,n
for(s=a.a,r=s.length,q=this.a,p=q.$flags|0,o=0;o<r;++o){n=s[o]
p&2&&A.J(q)
if(!(n>=0&&n<q.length))return A.a(q,n)
q[n]=1}for(s=a.b,r=s.length,o=0;o<r;++o){n=s[o]
p&2&&A.J(q)
if(!(n>=0&&n<q.length))return A.a(q,n)
q[n]=-1}},
bx(a,b){var s,r,q,p,o,n,m=-this.b
for(s=this.a,r=s.length,q=a.length,p=0;p<r;++p){o=s[p]
n=b+p
if(!(n>=0&&n<q))return A.a(a,n)
m+=o*a[n]}return B.b.gbI(m)===this.c}}
A.hw.prototype={
$1(a){return t.aX.a(a).bx(this.a,this.b)},
$S:42}
A.ht.prototype={
$1(a){return B.b.gbs((a&-a)>>>0)-1},
$S:4}
A.hs.prototype={
$1(a){return B.b.gbs(a)-1},
$S:4}
A.hq.prototype={
$3(a,b,c){var s
if(b<1)b=1
s=this.a
if(c>s)c=s
if(b>c)return 0
return(a&(B.b.aw(1,c+1)-1^B.b.aw(1,b)-1))>>>0},
$S:51}
A.hu.prototype={
$1(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this
t.L.a(a5)
for(s=a4.e,r=a4.a,q=a4.d,p=a4.b,o=a4.c,n=!0;n;){for(m=r.length,n=!1,l=0;l<r.length;r.length===m||(0,A.k)(r),++l)for(k=r[l].a,j=0;j<2;++j,n=!0){i=-k[0]
for(h=i,g=0;g<J.W(k[2]);++g){f=J.bo(k[2],g)
if(!(f>=0&&f<a5.length))return A.a(a5,f)
e=a5[f]
if(J.bo(k[4],g)>0){f=p.$1(e)
if(typeof f!=="number")return A.aB(f)
i+=f
f=o.$1(e)
if(typeof f!=="number")return A.aB(f)
h+=f}else{f=o.$1(e)
if(typeof f!=="number")return A.aB(f)
i-=f
f=p.$1(e)
if(typeof f!=="number")return A.aB(f)
h-=f}}if(h<k[3]||i>k[1])return!1
for(d=!1,g=0;g<J.W(k[2]);++g){c=J.bo(k[2],g)
if(!(c>=0&&c<a5.length))return A.a(a5,c)
e=a5[c]
f=J.bo(k[4],g)>0
b=f?p.$1(e):J.j4(o.$1(e))
a=f?o.$1(e):J.j4(p.$1(e))
a0=k[3]-(h-a)
a1=k[1]-(i-b)
a2=f?q.$3(e,a0,a1):q.$3(e,-a1,-a0)
if(a2!==e){if(a2===0)return!1
B.a.n(a5,c,a2)
d=!0}}if(!d)break}for(c=0;c<s;++c){if(!(c<a5.length))return A.a(a5,c)
e=a5[c]
if((e&e-1)>>>0!==0)continue
for(m=~e,a3=0;a3<s;++a3){if(a3!==c){if(!(a3<a5.length))return A.a(a5,a3)
k=(a5[a3]&e)>>>0===0}else k=!0
if(k)continue
if(!(a3<a5.length))return A.a(a5,a3)
B.a.n(a5,a3,(a5[a3]&m)>>>0)
if(!(a3<a5.length))return A.a(a5,a3)
if(a5[a3]===0)return!1
n=!0}}}return!0},
$S:7}
A.hr.prototype={
$1(a){var s,r
for(s=a,r=0;s!==0;s=(s&s-1)>>>0)++r
return r},
$S:4}
A.hv.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=this
t.L.a(a)
s=h.a;++s.b
if(!h.b.$1(a))return
for(r=h.c,q=h.d,p=-1,o=1048576,n=0;n<r;++n){if(!(n<a.length))return A.a(a,n)
m=q.$1(a[n])
if(m>1&&m<o){o=m
p=n}}if(p<0){++s.a
return}r=t.S
q=h.e
l=h.f
k=1
for(;;){if(!(k<=q&&s.a<l))break
A:{if(!(p<a.length))return A.a(a,p)
j=a[p]
i=B.b.aE(1,k)
if((j&i)>>>0===0)break A
j=A.u(a,r)
B.a.n(j,p,i)
h.$1(j)}++k}},
$S:53}
A.dB.prototype={
c3(){var s,r,q,p,o=A.c([],t.p)
for(s=this.c,r=t.t,q=0;q<s.length;++q){p=J.du(s[q])
if(!(q<s.length))return A.a(s,q)
o.push(A.c([p,J.dv(s[q])],r))}return A.x(["size",this.a,"pairs",o],t.N,t.X)}}
A.hc.prototype={
$0(){var s,r,q,p
for(s=this.a,r=this.b,q=0;p=s.a,q<p.length;++q)B.a.n(r,p[q],q)},
$S:55}
A.fP.prototype={
$1(a){return B.b.C(A.j(a),this.a)},
$S:4}
A.fQ.prototype={
$1(a){return B.b.p(A.j(a),this.a)},
$S:4}
A.dP.prototype={
aL(a,b,c,d){var s,r,q,p=this.$ti
p.h("1()").a(c)
s=this.b
r=a+"|"+b+"|"+d
q=s.i(0,r)
if(q!=null)return q
p=p.c.a(c.$0())
if(!s.R(r)&&s.a>=256)s.ah(0,new A.ab(s,A.m(s).h("ab<1>")).gA(0))
s.n(0,r,p)
return p}}
A.C.prototype={
am(){return"EquationOp."+this.b}}
A.fv.prototype={
$0(){var s,r,q,p=this.a,o=this.b,n=B.c.V(Math.pow(p.length,o)),m=[]
for(s=t.G,r=0;r<n;++r){q=A.aD(A.jw(o,new A.fu(r,p),s),!1,s)
q.$flags=3
m.push(q)}return A.a4(m,t.eY)},
$S:31}
A.fu.prototype={
$1(a){var s,r,q,p=this.a
for(s=this.b,r=s.length,q=0;q<a;++q)p=B.b.C(p,r)
return s[B.b.p(p,r)]},
$S:21}
A.bt.prototype={
ad(){var s,r,q,p=A.c([],t.s)
for(s=this.f,r=s.length,q=0;q<s.length;s.length===r||(0,A.k)(s),++q)p.push(s[q].b)
return A.x(["numbers",this.c,"target",this.e,"ops",p],t.N,t.X)}}
A.bT.prototype={
am(){return"EquationFillGrade."+this.b}}
A.fV.prototype={
$1(a){var s=this.a,r=A.q(s)
return new A.L(s,r.h("o(1)").a(new A.fW(a)),r.h("L<1>")).gm(0)},
$S:66}
A.fW.prototype={
$1(a){return t.G.a(a)===this.a},
$S:67}
A.fM.prototype={
$1(a){var s=this.a,r=B.b.p(s.a*48271,2147483647)
s.a=r
return B.b.p(r,a)},
$S:4}
A.fK.prototype={
$7$cost$exact$fallback$numbers$solution$target$valid(a,b,c,d,e,f,g){t.L.a(d)
t.eY.a(e)
return new A.bt(A.a4(d,t.S),A.a4(e,t.G),f,this.c.a[2])},
$S:73}
A.ha.prototype={
$0(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=A.c([],t.aG),e=this.a,d=e.a,c=d[0],b=c-1,a=t.S,a0=A.K(c,1,!1,a),a1=B.c.V(Math.pow(d[2].length,b)),a2=B.c.V(Math.pow(d[1],d[0]))
for(c=t.G,s=t.a0,r=0;r<a2;++r){q={}
for(p=r,o=0;o<d[0];++o){B.a.n(a0,o,1+B.b.p(p,d[1]))
p=B.b.C(p,d[1])}n=A.a3(a,s)
q.a=0
for(m=0;m<a1;++m){l={}
l.a=m
k=A.jw(b,new A.h8(l,e),c)
j=A.hD(a0,k)
if(j==null)continue;++q.a
i=n.i(0,j)
h=i==null
g=h?null:i.a
if(g==null)g=0
h=h?null:i.b
if(h==null)h=k
n.n(0,j,new A.d3(g+1,h))}n.Z(0,new A.h9(q,e,f,a0))}return A.a4(f,t.bB)},
$S:75}
A.h8.prototype={
$1(a){var s=this.b.a[2],r=this.a,q=r.a,p=s.length,o=s[B.b.p(q,p)]
r.a=B.b.C(q,p)
return o},
$S:21}
A.h9.prototype={
$2(a,b){var s,r,q=this
A.j(a)
t.a0.a(b)
if(b.a!==1)return
s=q.b.a
if(a<s[5]||a>s[4])return
r=b.b
if(!A.ks(r,s[3]))return
B.a.k(q.c,new A.da([A.a4(q.d,t.S),A.a4(r,t.G),a,q.a.a]))},
$S:76}
A.aW.prototype={
cr(){var s=this.e,r=A.q(s)
r=new A.z(s,r.h("f(1)").a(new A.el()),r.h("z<1,f>")).ai(0)
s=A.u(r,A.m(r).c)
B.a.E(s)
return A.x(["lines",s],t.N,t.X)}}
A.ek.prototype={
$1(a){return!A.bl(a)||a<0||a>99},
$S:17}
A.el.prototype={
$1(a){return J.m0(t.L.a(a),",")},
$S:19}
A.hI.prototype={
$2(a,b){var s
A.j(a)
A.j(b)
s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return a+s[b]},
$S:5}
A.hH.prototype={
$0(){return A.nz(this.a,this.b,this.c)},
$S:32}
A.fC.prototype={
$0(){return A.c([],t.p)},
$S:22}
A.fY.prototype={
$1(a){return J.lZ(t.L.a(a),new A.fX(this.a))},
$S:7}
A.fX.prototype={
$1(a){return!this.a.q(0,A.j(a))},
$S:3}
A.fZ.prototype={
$1(a){var s,r
t.L.a(a)
s=J.E(a)
if(s.q(a,this.a)){r=this.b
r=s.av(a,r.gaf(r)).gm(0)<2
s=r}else s=!0
return s},
$S:7}
A.h0.prototype={
$1(a){return J.m2(this.a,new A.h2(a,this.b)).gm(0)},
$S:4}
A.h2.prototype={
$1(a){var s
t.L.a(a)
s=J.E(a)
return s.q(a,this.a)&&s.S(a,new A.h1(this.b))},
$S:7}
A.h1.prototype={
$1(a){return!this.a.q(0,A.j(a))},
$S:3}
A.h_.prototype={
$1(a){var s,r
t.L.a(a)
s=J.E(a)
if(s.q(a,this.a)){r=this.b
r=s.av(a,r.gaf(r)).gm(0)<2
s=r}else s=!0
return s},
$S:7}
A.fJ.prototype={
$0(){var s,r=this
if(r.a&&r.b.u(100)<14){s=r.b.u(4)
if(!(s>=0&&s<4))return A.a(B.Z,s)
return B.Z[s]}return 1+r.b.u(9)},
$S:23}
A.fD.prototype={
$2(a,b){var s
A.j(a)
A.j(b)
s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return a+s[b]},
$S:5}
A.fE.prototype={
$0(){return A.c([],t.p)},
$S:22}
A.fF.prototype={
$1(a){t._.a(a)
return J.W(a.b)===this.a&&a.a>=6},
$S:35}
A.fG.prototype={
$1(a){return t._.a(a).a},
$S:36}
A.dN.prototype={
ad(){var s,r,q,p,o,n,m=this,l=m.r
l=A.u(l,A.m(l).c)
B.a.E(l)
s=A.c([],t.p)
r=m.e.gap()
r=A.u(r,A.m(r).h("i.E"))
B.a.U(r,new A.ev())
q=r.length
p=t.t
o=0
for(;o<r.length;r.length===q||(0,A.k)(r),++o){n=r[o]
s.push(A.c([n.a,n.b],p))}return A.x(["size",m.c,"start",m.w,"open",l,"checkpoints",s],t.N,t.X)}}
A.ev.prototype={
$2(a,b){var s=t.gM
return B.b.Y(s.a(a).b,s.a(b).b)},
$S:37}
A.er.prototype={
$1(a){return B.c.V(A.e9(a))},
$S:38}
A.es.prototype={
$1(a){var s
A.j(a)
if(a>=0){s=this.a
s=a>=s*s}else s=!0
return s},
$S:3}
A.et.prototype={
$1(a){A.j(a)
return a===this.a||!this.b.q(0,a)},
$S:3}
A.eu.prototype={
$1(a){A.j(a)
return a<2||a>this.a.a},
$S:3}
A.fB.prototype={
$1(a){return a>4e4?1073741824:Math.max(0,2000-a)},
$S:4}
A.hN.prototype={
$1(a){var s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
if(s[a]===1){s=this.b
if(!(a<s.length))return A.a(s,a)
s=s[a]===0}else s=!1
return s},
$S:3}
A.hO.prototype={
$2(a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=this
for(s=a3.a,r=s.length,q=a3.c,p=a3.d,o=a3.b,n=o.length,m=0,l=0;l<s.length;s.length===r||(0,A.k)(s),++l){k=s[l]
if(!(k>=0&&k<n))return A.a(o,k)
if(o[k]===1)continue
if(!(k<q.length))return A.a(q,k)
j=q[k]
i=j.length
h=0
g=!1
f=0
for(;f<j.length;j.length===i||(0,A.k)(j),++f){e=j[f]
if(e===a4)g=!0
if(p.$1(e))++h}if(g)++h
if(h===0)return!0
j=!1
if(h===1)if(!g){++m
j=m>1}if(j)return!0}for(s=a3.e,r=s.length,l=0;l<r;++l){d=s[l]
if(d<=a5)continue
s=a3.f.f.i(0,d)
s.toString
c=d-a5
r=a3.r
B.z.ag(r,0,a3.w,-1)
r.$flags&2&&A.J(r)
o=r.length
if(!(a4>=0&&a4<o))return A.a(r,a4)
r[a4]=0
n=a3.x
n.$flags&2&&A.J(n)
j=n.length
if(0>=j)return A.a(n,0)
n[0]=a4
for(b=0,a=1;b<a;b=a0){a0=b+1
if(!(b<j))return A.a(n,b)
k=n[b]
if(!(k>=0&&k<o))return A.a(r,k)
if(r[k]>=c)continue
if(!(k<q.length))return A.a(q,k)
i=q[k]
a1=i.length
l=0
for(;l<i.length;i.length===a1||(0,A.k)(i),++l){e=i[l]
if(!(e>=0&&e<o))return A.a(r,e)
if(r[e]!==-1||!p.$1(e))continue
if(e===s)return!1
r[e]=r[k]+1
a2=a+1
if(!(a<j))return A.a(n,a)
n[a]=e
a=a2}}return!0}return!1},
$S:11}
A.hP.prototype={
$1(a){var s,r,q,p,o=this.a
if(!(a>=0&&a<o.length))return A.a(o,a)
o=o[a]
s=o.length
r=this.b
q=0
p=0
for(;p<o.length;o.length===s||(0,A.k)(o),++p)if(r.$1(o[p]))++q
return q},
$S:4}
A.hQ.prototype={
$2(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this
if(b===f.b)return!0
s=f.a
r=f.c
if(++s.a>=r||f.d.$2(a,b))return!1
q=f.e
p=b+1
o=q.f.i(0,p)
n=A.c([],t.t)
m=f.f
if(!(a>=0&&a<m.length))return A.a(m,a)
m=m[a]
l=m.length
k=f.r
j=o==null
q=q.e
i=0
for(;i<m.length;m.length===l||(0,A.k)(m),++i){h=m[i]
if(k.$1(h))g=j?!q.R(h):h===o
else g=!1
if(g)n.push(h)}B.a.F(n,f.w)
q=t.S
q=A.a3(q,q)
for(m=n.length,l=f.x,i=0;i<n.length;n.length===m||(0,A.k)(n),++i){h=n[i]
q.n(0,h,l.$1(h))}B.a.U(n,new A.hR(q))
for(q=n.length,m=f.y,l=m.$flags|0,i=0;i<n.length;n.length===q||(0,A.k)(n),++i){h=n[i]
l&2&&A.J(m)
if(!(h>=0&&h<m.length))return A.a(m,h)
m[h]=1
if(f.$2(h,p))return!0
m[h]=0
if(s.a>=r)return!1}return!1},
$S:11}
A.hR.prototype={
$2(a,b){var s,r
A.j(a)
A.j(b)
s=this.a
r=s.i(0,a)
r.toString
s=s.i(0,b)
s.toString
return r-s},
$S:5}
A.bv.prototype={}
A.h5.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.a
if(a===f)return!0
s=J.a2(f,t.S)
for(r=0;r<f;++r)s[r]=r
B.a.F(s,g.b)
for(f=s.length,q=g.c,p=a+1,o=g.d,n=q.length,m=a>0,l=a-1,k=o.length,j=0;j<s.length;s.length===f||(0,A.k)(s),++j){i=s[j]
if(!(i>=0&&i<n))return A.a(q,i)
if(!q[i])if(m){if(!(l>=0&&l<k))return A.a(o,l)
h=Math.abs(o[l]-i)<=1}else h=!1
else h=!0
if(h)continue
B.a.n(q,i,!0)
B.a.n(o,a,i)
if(g.$1(p))return!0
B.a.n(q,i,!1)}return!1},
$S:3}
A.fO.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=this.a,j=B.b.C(a,k),i=B.b.p(a,k)
for(s=this.b,r=s.length,q=this.c,p=0;p<4;++p){o=B.I[p]
n=j+o.a
m=i+o.b
if(n<0||m<0||n>=k||m>=k)continue
l=n*k+m
if(!(l>=0&&l<r))return A.a(s,l)
if(s[l]===-1){if(!(a>=0&&a<r))return A.a(s,a)
B.a.k(q,new A.l(l,s[a]))}}},
$S:10}
A.cx.prototype={
gcb(){var s,r,q,p,o=A.F(t.S)
for(s=this.d,r=this.f,q=r.length,p=0;p<s;++p){if(!(p<q))return A.a(r,p)
o.k(0,p*s+r[p])}return o}}
A.bd.prototype={
am(){return"LampStepKind."+this.b}}
A.aY.prototype={}
A.dO.prototype={
ga3(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.e
if(h==null){h=A.c([],t.p)
for(s=i.a,r=t.t,q=0;q<s;++q){p=A.c([],r)
for(o=q*s,n=0;n<s;++n)p.push(o+n)
h.push(p)}for(n=0;n<s;++n){p=A.c([],r)
for(q=0;q<s;++q)p.push(q*s+n)
h.push(p)}for(p=s*s,o=i.b,m=o.length,l=0;l<s;++l){k=A.c([],r)
for(j=0;j<p;++j){if(!(j<m))return A.a(o,j)
if(o[j]===l)k.push(j)}h.push(k)}i.e=h}return h},
gbc(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.f
if(d==null){d=A.c([],t.p)
for(s=e.a,r=s*s,q=e.b,p=q.length,o=t.t,n=0;n<r;++n){m=A.c([],o)
for(l=0;l<r;++l){if(l!==n){k=B.b.C(l,s)
j=B.b.C(n,s)
i=!0
if(k!==j){h=B.b.p(l,s)
g=B.b.p(n,s)
if(h!==g){if(!(l<p))return A.a(q,l)
f=q[l]
if(!(n<p))return A.a(q,n)
if(f!==q[n])k=Math.abs(k-j)<=1&&Math.abs(h-g)<=1
else k=i}else k=i}else k=i}else k=!1
if(k)m.push(l)}d.push(m)}e.f=d}return d},
ae(a){return J.j5(t.L.a(a),new A.ez(this))},
ab(a){var s,r,q,p
t.L.a(a)
s=A.c([],t.t)
for(r=J.n(a),q=this.c;r.j();){p=r.gl()
if(p>>>0!==p||p>=q.length)return A.a(q,p)
if(q[p])s.push(p)}return s},
bA(a){var s,r,q,p
B.a.n(this.d,a,!0)
s=this.c
B.a.n(s,a,!1)
r=this.gbc()
if(!(a>=0&&a<r.length))return A.a(r,a)
r=r[a]
q=r.length
p=0
for(;p<r.length;r.length===q||(0,A.k)(r),++p)B.a.n(s,r[p],!1)},
gby(){var s=this.d,r=A.q(s)
return new A.L(s,r.h("o(1)").a(new A.ey()),r.h("L<1>")).gm(0)},
gb_(){return B.a.X(this.ga3(),new A.ex(this))}}
A.ez.prototype={
$1(a){var s
A.j(a)
s=this.a.d
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]},
$S:3}
A.ey.prototype={
$1(a){return A.e8(a)},
$S:12}
A.ex.prototype={
$1(a){var s
t.L.a(a)
s=this.a
return!s.ae(a)&&!J.j5(a,new A.ew(s))},
$S:7}
A.ew.prototype={
$1(a){var s
A.j(a)
s=this.a.c
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]},
$S:3}
A.fw.prototype={
$1(a){var s
A.j(a)
s=this.a.b
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]===this.b},
$S:3}
A.hi.prototype={
$1(a){var s=this.b
return this.a===0?B.b.C(a,s):B.b.p(a,s)},
$S:4}
A.cy.prototype={}
A.hS.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=c.a
if(a===b){for(s=c.b,r=s.length,q=c.c,p=q.length,o=0;o<b;++o){if(!(o<r))return A.a(s,o)
n=s[o]
if(!(o<p))return A.a(q,o)
if(n!==q[o])return!0}return!1}for(s=c.d,r=c.f,q=a+1,p=c.b,n=r.length,m=c.e,l=a*b,k=m.length,j=s.length,i=a>0,h=a-1,g=p.length,f=0;f<b;++f){if(!(f<j))return A.a(s,f)
if(!s[f])if(i){if(!(h>=0&&h<g))return A.a(p,h)
e=Math.abs(f-p[h])<=1}else e=!1
else e=!0
if(e)continue
e=l+f
if(!(e<k))return A.a(m,e)
d=m[e]
if(!(d>=0&&d<n))return A.a(r,d)
if(r[d])continue
B.a.n(r,d,!0)
B.a.n(s,f,!0)
B.a.n(p,a,f)
if(c.$1(q))return!0
B.a.n(r,d,!1)
B.a.n(s,f,!1)}return!1},
$S:3}
A.bB.prototype={}
A.eI.prototype={}
A.hz.prototype={
$2(a,b){A.j(a)
return A.kj(A.j(b))-A.kj(a)},
$S:5}
A.hZ.prototype={
$2(a,b){var s,r=t.R
r.a(a)
r.a(b)
r=a.a
s=b.a
return r!==s?r-s:a.b-b.b},
$S:24}
A.hY.prototype={
$1(a){t.R.a(a)
return""+a.a+","+a.b},
$S:25}
A.hX.prototype={
$2(a,b){var s,r=t.R
r.a(a)
r.a(b)
r=a.a
s=b.a
return r!==s?r-s:a.b-b.b},
$S:24}
A.bA.prototype={
am(){return"MrCandidateKind."+this.b}}
A.c0.prototype={}
A.aM.prototype={
aR(a){var s,r
for(s=a.length,r=0;r<s;++r);},
gb0(){return B.a.aq(this.a,0,new A.eG(),t.S)},
bw(a){var s,r,q,p,o,n,m
for(s=this.a,r=s.length,q=a.a,p=q.length,o=0,n=0;n<r;++n){m=s[n]
if(!(n<p))return A.a(q,n)
if(m!==q[n])++o}return o},
N(a,b){if(b==null)return!1
return b instanceof A.aM&&b.gb0()===this.gb0()},
gL(a){return this.gb0()},
t(a){return"MontageFace("+B.a.B(this.a,",")+")"}}
A.eG.prototype={
$2(a,b){return A.j(a)*8+A.j(b)},
$S:5}
A.cD.prototype={}
A.eH.prototype={}
A.bz.prototype={
gm(a){return this.a}}
A.hk.prototype={
$2(a,b){var s,r,q
A.j(a)
A.j(b)
s=this.a
r=s.length
if(!(a>=0&&a<r))return A.a(s,a)
q=s[a]
if(!(b>=0&&b<r))return A.a(s,b)
return B.b.Y(q,s[b])},
$S:5}
A.fA.prototype={
$1(a){return this.a.bw(t.w.a(a))>=this.b},
$S:26}
A.fy.prototype={
$1(a){return this.a.bw(t.w.a(a))>=this.b},
$S:26}
A.bf.prototype={
am(){return"QuickGameKind."+this.b}}
A.eM.prototype={}
A.aE.prototype={}
A.bE.prototype={}
A.aK.prototype={}
A.am.prototype={}
A.aN.prototype={}
A.bD.prototype={}
A.h6.prototype={
$1(a){return A.j(a)!==this.a},
$S:3}
A.h7.prototype={
$1(a){return!B.a.q(this.a,A.j(a))},
$S:3}
A.hf.prototype={
$1(a){return A.j(a)!==this.a.a},
$S:3}
A.fl.prototype={
$1(a){return t.e0.a(a).b===this.a},
$S:44}
A.hx.prototype={
$0(){return A.n8(this.a,this.b)},
$S:45}
A.hy.prototype={
$1(a){var s,r,q,p
t.k.a(a)
s=A.c([],t.s)
for(r=a.a,q=r.length,p=0;p<r.length;r.length===q||(0,A.k)(r),++p)s.push(r[p].a)
B.a.E(s)
return B.a.B(s,"|")},
$S:46}
A.i0.prototype={
$0(){var s,r=this.a,q=this.b
if(q<2)r=A.oa(r,q)
else{s=B.aN.i(0,q)
s.toString
q=A.mY(r,s,q===4)
r=q}return r},
$S:47}
A.i1.prototype={
$0(){var s,r,q=this.a,p=J.a2(q,t.S)
for(s=0;s<q;s=r){r=s+1
p[s]=r}B.a.F(p,this.b)
return new A.aN(p)},
$S:48}
A.i2.prototype={
$1(a){return B.a.B(t.gm.a(a).a,",")},
$S:49}
A.eP.prototype={}
A.bg.prototype={}
A.c7.prototype={
bP(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this,a3=a2.c,a4=new Int32Array(a3)
a2.f!==$&&A.dq()
a2.f=a4
s=new Int32Array(a3)
a2.r!==$&&A.dq()
a2.r=s
r=new Int32Array(a3)
B.z.ag(r,0,a3,-1)
a2.w!==$&&A.dq()
a2.w=r
q=new Int32Array(a3)
B.z.ag(q,0,a3,-1)
a2.x!==$&&A.dq()
a2.x=q
p=a2.d*4
o=new Int32Array(p)
a2.y!==$&&A.dq()
a2.y=o
n=a2.e
m=J.a2(n,t.L)
for(l=t.t,k=0;k<n;++k)m[k]=A.c([],l)
t.M.a(m)
a2.z!==$&&A.dq()
a2.z=m
l=a2.a
j=l+1
for(i=0;i<=l;++i)for(h=i<l,g=i>0,f=i*l,e=i*j,d=(i-1)*l,c=0;c<l;++c){b=f+c
a=e+c
if(!(b<a3))return A.a(a4,b)
a4[b]=a
if(!(b<a3))return A.a(s,b)
s[b]=a+1
if(g){if(!(b<a3))return A.a(r,b)
r[b]=d+c}if(h){if(!(b<a3))return A.a(q,b)
q[b]=b}}for(h=a2.b,i=0;i<l;i=a0)for(g=i*j,f=h+g,a0=i+1,e=a0*j,d=i*l,c=0;c<=l;++c){b=f+c
if(!(b<a3))return A.a(a4,b)
a4[b]=g+c
if(!(b<a3))return A.a(s,b)
s[b]=e+c
if(c>0){if(!(b<a3))return A.a(r,b)
r[b]=d+c-1}if(c<l){if(!(b<a3))return A.a(q,b)
q[b]=d+c}}for(i=0;i<l;i=a0)for(r=i*l,a0=i+1,q=a0*l,g=h+i*j,c=0;c<l;++c){a1=r+c
f=a1*4
if(!(f<p))return A.a(o,f)
o[f]=a1
e=f+1
if(!(e<p))return A.a(o,e)
o[e]=q+c
e=f+2
d=g+c
if(!(e<p))return A.a(o,e)
o[e]=d
f+=3
if(!(f<p))return A.a(o,f)
o[f]=d+1}for(b=0;b<a3;++b){if(!(b<a3))return A.a(a4,b)
r=a4[b]
if(!(r>=0&&r<m.length))return A.a(m,r)
B.a.k(m[r],b)
if(!(b<a3))return A.a(s,b)
r=s[b]
if(!(r>=0&&r<m.length))return A.a(m,r)
B.a.k(m[r],b)}}}
A.ff.prototype={
$0(){var s=this.a,r=s+1
r=new A.c7(s,s*r,2*s*r,s*s,r*r)
r.bP(s)
return r},
$S:50}
A.fg.prototype={
an(a){var s,r,q=this,p=q.d
if(!(a>=0&&a<p.length))return A.a(p,a)
if(p[a]===1)return
p.$flags&2&&A.J(p)
p[a]=1
p=q.c
s=q.f
p.$flags&2&&A.J(p)
r=p.length
if(!(s<r))return A.a(p,s)
p[s]=a
q.f=(s+1)%r},
bg(){var s,r,q,p,o,n,m=this
for(s=m.d,r=m.c,q=r.length,p=s.$flags|0;o=m.e,o!==m.f;){if(!(o<q))return A.a(r,o)
n=r[o]
p&2&&A.J(s)
if(!(n>=0&&n<s.length))return A.a(s,n)
s[n]=0
m.e=(o+1)%q}},
a7(a,b,c){var s,r,q,p,o=this
if(!(b>=0&&b<a.length))return A.a(a,b)
s=a[b]
if(s===c)return!0
if(s!==-1)return!1
a.$flags&2&&A.J(a)
a[b]=c
r=o.a
q=r.w
q===$&&A.av()
if(!(b<q.length))return A.a(q,b)
q=q[b]
if(q>=0)o.an(q)
q=r.x
q===$&&A.av()
if(!(b<q.length))return A.a(q,b)
q=q[b]
if(q>=0)o.an(q)
q=r.d
p=r.f
p===$&&A.av()
if(!(b<p.length))return A.a(p,b)
o.an(q+p[b])
p=r.r
p===$&&A.av()
if(!(b<p.length))return A.a(p,b)
o.an(q+p[b])
return!0},
bX(a,b,c){var s,r,q,p
t.hb.a(b)
for(s=b.length,r=a.length,q=0;q<b.length;b.length===s||(0,A.k)(b),++q){p=b[q]
if(!(p<r))return A.a(a,p)
if(a[p]===-1&&!this.a7(a,p,c))return!1}return!0},
bZ(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=this,a4=a3.a
for(s=a5.length,r=a4.d,q=a3.c,p=q.length,o=a3.d,n=o.$flags|0,m=a3.b,l=m.length;k=a3.e,k!==a3.f;){if(!(k<p))return A.a(q,k)
j=q[k]
a3.e=(k+1)%p
n&2&&A.J(o)
if(!(j>=0&&j<o.length))return A.a(o,j)
o[j]=0
if(j<r){if(!(j<l))return A.a(m,j)
i=m[j]
if(i<0)continue
h=j*4
for(k=a4.y,g=0,f=0,e=0;e<4;++e){k===$&&A.av()
d=h+e
if(!(d>=0&&d<k.length))return A.a(k,d)
d=k[d]
if(!(d>=0&&d<s))return A.a(a5,d)
c=a5[d]
if(c===1)++g
else if(c===-1)++f}if(g>i||g+f<i)return!1
if(f===0)continue
k=g===i
if(k||g+f===i){b=k?0:1
for(e=0;e<4;++e){k=a4.y
k===$&&A.av()
d=h+e
if(!(d>=0&&d<k.length))return A.a(k,d)
a=k[d]
if(!(a>=0&&a<s))return A.a(a5,a)
if(a5[a]===-1&&!a3.a7(a5,a,b))return!1}}}else{k=a4.z
k===$&&A.av()
d=j-r
if(!(d>=0&&d<k.length))return A.a(k,d)
a0=k[d]
for(k=a0.length,g=0,f=0,a1=-1,a2=0;a2<k;++a2){a=a0[a2]
if(!(a<s))return A.a(a5,a)
c=a5[a]
if(c===1)++g
else if(c===-1){++f
a1=a}}if(g>2)return!1
if(f===0){if(g===1)return!1
continue}if(g===2){if(!a3.bX(a5,a0,0))return!1}else if(g===1&&f===1){if(!a3.a7(a5,a1,1))return!1}else if(g===0&&f===1)if(!a3.a7(a5,a1,0))return!1}}return!0},
aA(a){var s,r=this.r,q=r.length,p=r.$flags|0
for(;;){if(!(a>=0&&a<q))return A.a(r,a)
s=r[a]
if(!(s!==a))break
if(!(s>=0&&s<q))return A.a(r,s)
s=r[s]
p&2&&A.J(r)
r[a]=s
a=r[a]}return a},
c_(a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this,a7=a6.a
for(s=a7.e,r=a6.r,q=r.$flags|0,p=a6.w,o=p.$flags|0,n=a6.x,m=n.$flags|0,l=a6.y,k=l.$flags|0,j=0;j<s;++j){q&2&&A.J(r)
if(!(j<r.length))return A.a(r,j)
r[j]=j
o&2&&A.J(p)
if(!(j<p.length))return A.a(p,j)
p[j]=0
m&2&&A.J(n)
if(!(j<n.length))return A.a(n,j)
n[j]=1
k&2&&A.J(l)
if(!(j<l.length))return A.a(l,j)
l[j]=0}for(i=a7.c,h=p.length,g=n.length,f=l.length,e=a8.length,d=0,c=0;c<i;++c){if(!(c<e))return A.a(a8,c)
if(a8[c]!==1)continue;++d
b=a7.f
b===$&&A.av()
if(!(c<b.length))return A.a(b,c)
a=b[c]
b=a7.r
b===$&&A.av()
if(!(c<b.length))return A.a(b,c)
a0=b[c]
if(!(a>=0&&a<f))return A.a(l,a)
b=l[a]
k&2&&A.J(l)
l[a]=b+1
if(!(a0>=0&&a0<f))return A.a(l,a0)
l[a0]=l[a0]+1
a1=a6.aA(a)
a2=a6.aA(a0)
if(a1===a2){if(!(a1>=0&&a1<h))return A.a(p,a1)
b=p[a1]
o&2&&A.J(p)
p[a1]=b+1}else{q&2&&A.J(r)
if(!(a1>=0&&a1<r.length))return A.a(r,a1)
r[a1]=a2
if(!(a2>=0&&a2<h))return A.a(p,a2)
b=p[a2]
if(!(a1<h))return A.a(p,a1)
a3=p[a1]
o&2&&A.J(p)
p[a2]=b+(a3+1)
if(!(a2<g))return A.a(n,a2)
a3=n[a2]
if(!(a1<g))return A.a(n,a1)
b=n[a1]
m&2&&A.J(n)
n[a2]=a3+b}}if(d===0)return!1
for(q=r.length,j=0;j<s;++j){if(!(j<q))return A.a(r,j)
if(r[j]===j){if(!(j<h))return A.a(p,j)
o=p[j]===0}else o=!0
if(o)continue
if(!(j<h))return A.a(p,j)
o=p[j]
if(!(j<g))return A.a(n,j)
if(o===n[j]){if(o<d)return null
for(a4=!1,c=0;c<i;++c){if(!(c<e))return A.a(a8,c)
if(a8[c]===-1){if(!a6.a7(a8,c,0))return null
a4=!0}}return a4}}for(a4=!1,c=0;c<i;++c){if(!(c<e))return A.a(a8,c)
if(a8[c]!==-1)continue
s=a7.f
s===$&&A.av()
if(!(c<s.length))return A.a(s,c)
a=s[c]
s=a7.r
s===$&&A.av()
if(!(c<s.length))return A.a(s,c)
a0=s[c]
if(!(a>=0&&a<f))return A.a(l,a)
if(l[a]===1){if(!(a0>=0&&a0<f))return A.a(l,a0)
s=l[a0]!==1}else s=!0
if(s)continue
a5=a6.aA(a)
if(a5!==a6.aA(a0))continue
if(!(a5>=0&&a5<h))return A.a(p,a5)
if(p[a5]<d){if(!a6.a7(a8,c,0))return null
a4=!0}}return a4},
aD(a){var s,r=this
for(;;){if(!r.bZ(a)){r.bg()
return!1}s=r.c_(a)
if(s==null){r.bg()
return!1}if(!s)return!0}},
c2(a){var s,r
for(s=this.a,s=s.d+s.e,r=0;r<s;++r)this.an(r)
return this.aD(a)},
bY(a){var s,r,q
for(s=this.a.c,r=a.length,q=0;q<s;++q){if(!(q<r))return A.a(a,q)
if(a[q]===1)return!0}return!1},
bi(a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this
t.gX.a(a3)
s=a0.a
r=s.f
q=s.r
p=s.z
o=a1.length
n=s.c
m=-1
l=0
for(;;){if(!(l<n&&m<0))break
A:{if(!(l<o))return A.a(a1,l)
if(a1[l]!==-1)break A
r===$&&A.av()
if(!(l<r.length))return A.a(r,l)
k=r[l]
q===$&&A.av()
if(!(l<q.length))return A.a(q,l)
k=[k,q[l]]
j=0
for(;j<2;++j){i=k[j]
p===$&&A.av()
if(!(i>=0&&i<p.length))return A.a(p,i)
h=p[i]
g=h.length
f=0
e=0
for(;e<g;++e){d=h[e]
if(!(d<o))return A.a(a1,d)
if(a1[d]===1)++f}if(f===1)m=l}}++l}if(m<0)m=B.A.aG(a1,-1)
if(m<0){if(!a0.bY(a1))return 0
B.a.k(a3,new Uint8Array(A.ca(a1)))
return 1}if(++a0.z>a0.Q)return a2
for(c=0,j=0;j<2;++j){b=B.a_[j]
a=new Int8Array(A.ca(a1))
if(!a0.a7(a,m,b)||!a0.aD(a))continue
c+=a0.bi(a,a2-c,a3)
if(c>=a2)break}return c},
b9(a,b,c){var s,r,q,p,o,n,m,l,k,j=this,i=j.a.c,h=new Int8Array(i)
B.A.ag(h,0,i,-1)
if(!j.c2(h))return B.bX
s=0
r=!0
for(;;){if(!(r&&s<c&&B.A.q(h,-1)))break
r=!1
q=0
for(;;){if(!(q<i&&s<c))break
A:{if(!(q<i))return A.a(h,q)
if(h[q]!==-1)break A
for(p=0;p<2;++p){o=B.a_[p]
n=new Int8Array(A.ca(h))
if(j.a7(n,q,o)&&j.aD(n))continue
if(!j.a7(h,q,1-o)||!j.aD(h))return new A.bg(0,s);++s
r=!0
break}}++q}}m=B.A.q(h,-1)
if(m)return new A.bg(2,s)
j.z=0
j.Q=b
l=A.c([],t.gN)
k=j.bi(h,2,l)
if(k===1)B.a.gbJ(l)
return new A.bg(k,s)}}
A.dV.prototype={}
A.eS.prototype={
$1(a){t.R.a(a)
return""+a.a+","+a.b},
$S:25}
A.eT.prototype={
$2(a,b){return this.a.q(0,""+a+","+b)},
$S:11}
A.eR.prototype={}
A.he.prototype={
$0(){return A.pu(this.a,this.b,!1,this.c+1)},
$S:77}
A.hd.prototype={
$2(a,b){var s,r,q
A.j(a)
A.j(b)
s=this.a
r=s.length
if(!(a>=0&&a<r))return A.a(s,a)
q=s[a]===0?0:1
if(!(b>=0&&b<r))return A.a(s,b)
return q-(s[b]===0?0:1)},
$S:5}
A.fN.prototype={
$1(a){return A.e8(a)},
$S:12}
A.bF.prototype={
bB(){var s,r=this.b,q=A.q(r),p=q.h("z<1,r<b>>"),o=A.u(new A.z(r,q.h("r<b>(1)").a(new A.eX(this)),p),p.h("D.E"))
r=A.q(o)
q=r.h("b(1)")
p=r.h("z<1,b>")
s=r.h("z<1,r<b>>")
r=A.u(new A.z(o,r.h("r<b>(1)").a(new A.eY(new A.z(o,q.a(new A.eZ()),p).T(0,B.l),new A.z(o,q.a(new A.f_()),p).T(0,B.l))),s),s.h("D.E"))
return A.iz(r,this.a)},
cc(a){var s=this.b,r=A.q(s),q=r.h("z<1,r<b>>")
s=A.u(new A.z(s,r.h("r<b>(1)").a(new A.eU(t.D.a(a))),q),q.h("D.E"))
return s}}
A.eV.prototype={
$1(a){return t.D.a(a).a},
$S:6}
A.eW.prototype={
$1(a){return t.D.a(a).b},
$S:6}
A.eX.prototype={
$1(a){var s=t.D
s.a(a)
return new A.r(this.a.d-1-a.b,a.a,s)},
$S:8}
A.eZ.prototype={
$1(a){return t.D.a(a).a},
$S:6}
A.f_.prototype={
$1(a){return t.D.a(a).b},
$S:6}
A.eY.prototype={
$1(a){var s=t.D
s.a(a)
return new A.r(a.a-this.a,a.b-this.b,s)},
$S:8}
A.eU.prototype={
$1(a){var s,r=t.D
r.a(a)
s=this.a
return new A.r(s.a+a.a,s.b+a.b,r)},
$S:8}
A.cQ.prototype={}
A.aP.prototype={}
A.c6.prototype={
u(a){var s=this.b
s=this.a?s*20077+(s*16838&32767)*65536+12345&2147483647:s*1103515245+12345&2147483647
this.b=s
return B.b.p(s,a)},
ak(a,b,c){var s,r,q,p
c.h("h<0>").a(b)
for(s=b.length-1;s>0;--s){r=this.u(s+1)
q=b.length
if(!(s<q))return A.a(b,s)
p=b[s]
if(!(r>=0&&r<q))return A.a(b,r)
b[s]=b[r]
b[r]=p}}}
A.il.prototype={
$0(){var s=this,r=s.a,q=s.b,p=s.c,o=s.d
return r===0?A.nF(q,p,o):A.ny(q,p,o,r)},
$S:54}
A.hg.prototype={
$2(a,b){var s,r=t.D
r.a(a)
r.a(b)
r=a.b
s=b.b
return r===s?B.b.Y(a.a,b.a):B.b.Y(r,s)},
$S:13}
A.hh.prototype={
$1(a){t.e.a(a)
return a.gm(a)<this.a.a[4]},
$S:56}
A.fL.prototype={
$2(a,b){var s,r=t.D
r.a(a)
r.a(b)
r=a.b
s=b.b
return r===s?B.b.Y(a.a,b.a):B.b.Y(r,s)},
$S:13}
A.fR.prototype={
$1(a){return t.D.a(a).a},
$S:6}
A.fS.prototype={
$1(a){return t.D.a(a).b},
$S:6}
A.fT.prototype={
$1(a){return t.D.a(a).b},
$S:6}
A.fU.prototype={
$1(a){var s=t.D
s.a(a)
return new A.r(a.a-this.a,a.b-this.b,s)},
$S:8}
A.fp.prototype={
$2(a,b){var s,r=t.D
r.a(a)
r.a(b)
r=a.b
s=b.b
return r===s?a.a-b.a:r-s},
$S:13}
A.fq.prototype={
$1(a){t.D.a(a)
return A.c([a.a,a.b],t.t)},
$S:57}
A.h3.prototype={
$1(a){return t.D.a(a).a},
$S:6}
A.h4.prototype={
$1(a){return t.D.a(a).b},
$S:6}
A.fb.prototype={
bO(a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this,a3=A.a3(t.N,t.S)
for(s=a2.a,r=s.length,q=a2.x,p=a2.y,o=a2.z,n=t.t,m=t.s,l=t.p,k=0;k<s.length;s.length===r||(0,A.k)(s),++k){j=s[k]
i=A.c([],m)
h=A.c([],l)
g=A.c([],l)
for(f=j,e=0;e<4;++e){d=A.c([],n)
for(c=f.b,b=c.length,a=0;a<c.length;c.length===b||(0,A.k)(c),++a){a0=c[a]
d.push(a0.b*64+a0.a)}B.a.E(d)
a1=B.a.B(d,",")
if(!B.a.q(i,a1)){B.a.k(i,a1)
d=A.c([],n)
for(b=c.length,a=0;a<c.length;c.length===b||(0,A.k)(c),++a)d.push(c[a].a)
B.a.k(h,d)
d=A.c([],n)
for(b=c.length,a=0;a<c.length;c.length===b||(0,A.k)(c),++a)d.push(c[a].b)
B.a.k(g,d)}f=f.bB()}B.a.k(q,h)
B.a.k(p,g)
B.a.E(i)
B.a.k(o,a3.a9(B.a.gA(i),new A.fc(a3)))}},
cs(){var s,r=this,q=r.a,p=B.b.aE(1,q.length)-1,o=B.a.aq(q,0,new A.fe(),t.S)
q=r.ch=0
s=B.b.D(r.b-1,2)
for(;;){if(!(q<=s&&!r.ax))break;++r.at
r.b1(q,p,o)
q=++r.ch}},
b1(b8,b9,c0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this,b3=b2.b,b4=B.b.p(b8,b3),b5=B.b.C(b8,b3),b6=b2.c,b7=A.K(b6,0,!1,t.S)
for(s=b2.a,r=b2.w,q=b2.f,p=q.length,o=b3-1,n=b2.r,m=n.length,l=b2.z,k=b2.x,j=b2.y,i=0,h=0;h<s.length;++h){g=B.b.aE(1,h)
if((b9&g)>>>0!==0){if(!(h<l.length))return A.a(l,h)
f=(i&B.b.aw(1,l[h]))>>>0!==0}else f=!0
if(f)continue
if(!(h<l.length))return A.a(l,h)
i|=B.b.aw(1,l[h])
if(!(h<k.length))return A.a(k,h)
e=k[h]
if(!(h<j.length))return A.a(j,h)
d=j[h]
for(c=0;c<e.length;++c){b=e[c]
if(!(c<d.length))return A.a(d,c)
a=d[c]
a0=b.length
for(a1=a0-1,f=c0-a0,a2=0;a2<a0;++a2){if(!(a2<b.length))return A.a(b,a2)
a3=b4-b[a2]
if(!(a2<a.length))return A.a(a,a2)
a4=b5-a[a2]
a6=0
for(;;){a5=!1
if(!(a6<a0)){a5=!0
break}if(!(a6<b.length))return A.a(b,a6)
a7=a3+b[a6]
if(!(a6<a.length))return A.a(a,a6)
a8=a4+a[a6]
if(a7<0||a8<0||a7>=b3||a8>=b3)break
if(a8===0){a9=b2.ch
a9=a7<a9||a7>o-a9}else a9=!1
if(a9)break
b0=a8*b3+a7
if(!(b0>=0&&b0<p))return A.a(q,b0)
if(!q[b0]){if(!(b0<m))return A.a(n,b0)
a9=n[b0]}else a9=!0
if(a9)break
B.a.n(b7,a6,b0);++a6}if(!a5)continue
for(a6=0;a6<a0;++a6){if(!(a6<b6))return A.a(b7,a6)
a9=b7[a6]
B.a.n(q,a9,!0)
if(!(a9>=0&&a9<r.length))return A.a(r,a9)
b1=r[a9]
if(b1!==a9){a9=b2.ay
if(!(b1>=0&&b1<p))return A.a(q,b1)
b2.ay=a9+(q[b1]?-1:1)}}b2.bb((b9&~g)>>>0,f)
for(a6=a1;a6>=0;--a6){if(!(a6<b6))return A.a(b7,a6)
a9=b7[a6]
B.a.n(q,a9,!1)
if(!(a9>=0&&a9<r.length))return A.a(r,a9)
b1=r[a9]
if(b1!==a9){a9=b2.ay
if(!(b1>=0&&b1<p))return A.a(q,b1)
b2.ay=a9-(q[b1]?-1:1)}}if(b2.ax)return}}}},
bb(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
if(++e.at>e.e){e.ax=!0
return}s=e.ay
if(s>b)return
if(s>0)for(s=e.c,r=e.f,q=r.length,p=e.w,o=p.length,n=0;n<s;++n){if(!(n<q))return A.a(r,n)
if(!r[n]){if(!(n<o))return A.a(p,n)
m=p[n]
if(!(m>=0&&m<q))return A.a(r,m)
m=r[m]}else m=!1
if(m){s=e.r
if(!(n<s.length))return A.a(s,n)
if(!s[n])e.b1(n,a,b)
return}}if(a===0){if(e.cd()){++e.as
s=e.Q
s.k(0,e.cp())
if(s.a>e.d)e.ax=!0}return}s=e.b
r=e.f
q=r.length
p=e.c
o=e.r
m=o.length
l=s-1
k=-1
n=0
for(;;){if(!(n<p&&k<0))break
A:{if(!(n<q))return A.a(r,n)
if(!r[n]){if(!(n<m))return A.a(o,n)
j=o[n]}else j=!0
if(j)break A
i=B.b.p(n,s)
if(i>0){j=n-1
if(!(j>=0))return A.a(r,j)
j=r[j]}else j=!1
h=!0
if(!j){if(i<l){j=n+1
if(!(j<q))return A.a(r,j)
j=r[j]}else j=!1
if(!j){if(n>=s){j=n-s
if(!(j>=0))return A.a(r,j)
j=r[j]}else j=!1
if(!j){j=n+s
if(j<p){if(!(j<q))return A.a(r,j)
j=r[j]}else j=!1}else j=h}else j=h}else j=h
if(j)k=n}++n}if(k<0)return
e.b1(k,a,b)
if(e.ax)return
s=e.w
if(!(k<s.length))return A.a(s,k)
g=s[k]
if(!(g>=0&&g<m))return A.a(o,g)
f=o[g]
B.a.n(o,k,!0)
B.a.n(o,g,!0)
e.bb(a,b)
B.a.n(o,k,!1)
if(!(g>=0&&g<o.length))return A.a(o,g)
o[g]=f},
cd(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f={}
for(s=g.c,r=g.f,q=r.length,p=-1,o=0,n=0;n<s;++n){if(!(n<q))return A.a(r,n)
if(r[n]){if(p<0)p=n;++o}}m=A.K(s,!1,!1,t.y)
B.a.n(m,p,!0)
l=A.c([p],t.t)
f.a=1
k=new A.fd(f,g,m,l)
for(r=g.b,q=r-1;j=l.length,j!==0;){if(0>=j)return A.a(l,-1)
i=l.pop()
h=B.b.p(i,r)
if(h>0)k.$1(i-1)
if(h<q)k.$1(i+1)
if(i>=r)k.$1(i-r)
j=i+r
if(j<s)k.$1(j)}return f.a===o},
cp(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this.b
for(s=this.c,r=this.f,q=r.length,p=f,o=0,n=0;n<s;++n){if(!(n<q))return A.a(r,n)
if(!r[n])continue
m=B.b.C(n,f)
if(m<p)p=m
if(m>o)o=m}l=t.t
k=A.c([],l)
j=A.c([],l)
for(n=0;n<s;++n){if(!(n<q))return A.a(r,n)
if(!r[n])continue
m=B.b.C(n,f)
i=B.b.p(n,f)
B.a.k(k,(m-p)*f+i)
B.a.k(j,(o-m)*f+i)}B.a.E(k)
B.a.E(j)
h=B.a.B(k,",")
g=B.a.B(j,",")
return B.f.Y(h,g)<0?h:g}}
A.fc.prototype={
$0(){return this.a.a},
$S:23}
A.fe.prototype={
$2(a,b){return A.j(a)+t.b3.a(b).b.length},
$S:58}
A.fd.prototype={
$1(a){var s=this,r=s.b.f
if(!(a>=0&&a<r.length))return A.a(r,a)
if(r[a]){r=s.c
if(!(a<r.length))return A.a(r,a)
r=!r[a]}else r=!1
if(r){B.a.n(s.c,a,!0);++s.a.a
B.a.k(s.d,a)}},
$S:10}
A.f1.prototype={}
A.im.prototype={
$1(a){var s=this.a,r=B.b.p(s.a*48271,2147483647)
s.a=r
return B.b.p(r,a)},
$S:4}
A.i6.prototype={
$1(a){return new A.z(A.c(A.aa(a).split(","),t.s),t.dG.a(new A.i4()),t.dv).B(0,"-")},
$S:27}
A.i4.prototype={
$1(a){return""+(A.ea(A.aa(a))+1)},
$S:27}
A.hT.prototype={
$3(a,b,c){return A.po(A.aa(a),A.aa(b),A.j(c))},
$S:60}
A.hU.prototype={
$2(a,b){return A.qT(A.aa(a),A.aa(b))},
$S:61}
A.hV.prototype={
$3(a,b,c){return A.qB(A.aa(a),A.aa(b),A.iE(c))},
$S:62}
A.id.prototype={
$1(a){return B.c.J(10+(B.b.p(a,this.a)+0.5)*this.b,1)},
$S:14}
A.ie.prototype={
$1(a){return B.c.J(10+(B.b.C(a,this.a)+0.5)*this.b,1)},
$S:14}
A.Q.prototype={
aM(){var s=this
return A.x(["puzzle",s.a,"answer",s.b,"summary",s.c,"svg",s.d],t.N,t.X)}}
A.ik.prototype={
$1(a){return t.G.a(a).c},
$S:64}
A.i5.prototype={
$1(a){var s,r,q=$.bO()
if(!(a>=0&&a<q.length))return A.a(q,a)
s=q[a]
r=s.b
return new A.l(this.a+34*Math.sqrt(3)*(s.a+r/2),this.b+51*r)},
$S:65}
A.ia.prototype={
$1(a){return B.c.J(a,1)},
$S:28}
A.i9.prototype={
$1(a){return B.c.J(a,1)},
$S:28}
A.i7.prototype={
$1(a){return 10+(B.b.p(a,this.a)+0.5)*this.b},
$S:29}
A.i8.prototype={
$1(a){return 10+(B.b.C(a,this.a)+0.5)*this.b},
$S:29}
A.ic.prototype={
$5(a,b,c,d,e){var s,r,q,p,o,n,m,l
t.bj.a(a)
s=A.qe(a)
r=b+(52-s.b*8)/2
q=c+(52-s.a*8)/2
p=this.a
p.a+='<rect x="'+b+'" y="'+c+'" width="52" height="52" rx="6" fill="#FFFFFF" stroke="'+e+'" stroke-width="2"/>'
for(o=A.aJ(a),n=o.length,m=0;m<n;++m){l=o[m]
p.a+='<rect x="'+A.e(r+l.b*8)+'" y="'+A.e(q+l.a*8)+'" width="8" height="8" fill="'+d+'" stroke="#FFFFFF" stroke-width="1"/>'}},
$S:68}
A.ij.prototype={
$1(a){return A.e8(a)},
$S:12}
A.ih.prototype={
$2(a,b){A.j(a)
A.j(b)
return a<b?a:b},
$S:5}
A.ii.prototype={
$2(a,b){A.j(a)
A.j(b)
return a>b?a:b},
$S:5}
A.ib.prototype={
$4$fill(a,b,c,d){if(d!=null)this.a.a+='<rect x="'+b+'" y="'+c+'" width="26" height="26" rx="5" fill="'+d+'"/>'
if(!(a>=0&&a<10))return A.a(B.t,a)
this.a.a+='<text x="'+(b+13)+'" y="'+(c+13+6)+'" text-anchor="middle" font-size="17" fill="#2B2D33">'+B.t[a]+"</text>"},
$3(a,b,c){return this.$4$fill(a,b,c,null)},
$S:69}
A.hE.prototype={
$1(a){var s=this.a,r=B.b.p(s.a*48271,2147483647)
s.a=r
return B.b.p(r,a)},
$S:4}
A.ig.prototype={
$1(a){return t.gs.a(a).b.length},
$S:70};(function aliases(){var s=J.be.prototype
s.bL=s.t})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._instance_1i,q=hunkHelpers._static_1,p=hunkHelpers.installStaticTearOff
s(J,"nN","mg",71)
r(J.p.prototype,"gaf","q",20)
r(A.az.prototype,"gaf","q",20)
q(A,"oV","nr",15)
p(A,"oW",1,null,["$1$1","$1"],["jx",function(a){return A.jx(a,t.z)}],72,0)
p(A,"q0",2,null,["$1$2","$2"],["kN",function(a,b){return A.kN(a,b,t.o)}],30,0)
p(A,"q_",2,null,["$1$2","$2"],["kL",function(a,b){return A.kL(a,b,t.o)}],30,0)
q(A,"oL","oE",14)
q(A,"qC","qn",74)
s(A,"oB","p5",2)
q(A,"oD","ll",0)
s(A,"oC","l0",1)
s(A,"oP","p6",2)
q(A,"oR","lj",0)
s(A,"oQ","kZ",1)
s(A,"p_","p7",2)
q(A,"p1","j0",0)
s(A,"p0","kY",1)
s(A,"px","pg",2)
q(A,"pz","j_",0)
s(A,"py","kX",1)
s(A,"pJ","ph",2)
q(A,"pL","li",0)
s(A,"pK","kW",1)
s(A,"q5","pi",2)
q(A,"q7","ls",0)
s(A,"q6","l8",1)
s(A,"qb","pj",2)
q(A,"qd","lr",0)
s(A,"qc","l7",1)
s(A,"qo","pk",2)
q(A,"qq","lq",0)
s(A,"qp","l6",1)
s(A,"qE","pl",2)
q(A,"qG","ln",0)
s(A,"qF","l3",1)
s(A,"qY","pm",2)
q(A,"r_","lf",0)
s(A,"qZ","kS",1)
s(A,"oI","pn",2)
q(A,"oK","lk",0)
s(A,"oJ","l_",1)
s(A,"pR","p8",2)
q(A,"pT","iZ",0)
s(A,"pS","kV",1)
s(A,"pU","p9",2)
q(A,"pW","lh",0)
s(A,"pV","kU",1)
s(A,"qu","pa",2)
q(A,"qw","lp",0)
s(A,"qv","l5",1)
s(A,"qy","pb",2)
q(A,"qA","lo",0)
s(A,"qz","l4",1)
s(A,"qI","pc",2)
q(A,"qK","lm",0)
s(A,"qJ","l2",1)
s(A,"qM","pd",2)
q(A,"qO","lg",0)
s(A,"qN","kT",1)
s(A,"qP","pe",2)
q(A,"qR","j1",0)
s(A,"qQ","l1",1)
s(A,"r2","pf",2)
q(A,"r4","le",0)
s(A,"r3","kR",1)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.v,null)
q(A.v,[A.it,J.dH,A.cM,J.bp,A.i,A.cf,A.O,A.eQ,A.ar,A.cC,A.cW,A.cR,A.cO,A.cl,A.cX,A.A,A.aC,A.H,A.c_,A.bS,A.bJ,A.b_,A.ah,A.f2,A.eJ,A.a5,A.eC,A.cz,A.cA,A.bx,A.dK,A.f9,A.fi,A.aF,A.e1,A.e6,A.aI,A.e5,A.P,A.T,A.dh,A.e7,A.dA,A.dD,A.f7,A.e_,A.dR,A.cP,A.f4,A.ak,A.Y,A.cJ,A.a6,A.M,A.e2,A.r,A.bq,A.bQ,A.a9,A.aw,A.bs,A.dB,A.dP,A.bt,A.aW,A.dN,A.bv,A.cx,A.aY,A.dO,A.cy,A.bB,A.eI,A.c0,A.aM,A.cD,A.eH,A.bz,A.eM,A.aE,A.bE,A.aK,A.am,A.aN,A.bD,A.eP,A.bg,A.c7,A.fg,A.dV,A.eR,A.bF,A.cQ,A.aP,A.c6,A.fb,A.f1,A.Q])
q(J.dH,[J.dJ,J.cr,J.ct,J.bW,J.bY,J.bV,J.bu])
q(J.ct,[J.be,J.p,A.bC,A.cI])
q(J.be,[J.dS,J.bH,J.aX])
r(J.dI,A.cM)
r(J.en,J.p)
q(J.bV,[J.bU,J.cs])
q(A.i,[A.bi,A.w,A.by,A.L,A.bG,A.cN,A.aG,A.cp,A.bI,A.bj])
q(A.bi,[A.br,A.dj])
r(A.cZ,A.br)
r(A.cY,A.dj)
r(A.aS,A.cY)
q(A.O,[A.bZ,A.cS,A.dL,A.dZ,A.dU,A.e0,A.cw,A.dw,A.aR,A.cV,A.dY,A.c3,A.dC])
q(A.w,[A.D,A.ck,A.ab,A.aL,A.bw])
q(A.D,[A.a_,A.z,A.aZ,A.e4])
r(A.aU,A.by)
r(A.cj,A.bG)
r(A.ej,A.cN)
r(A.ci,A.cp)
q(A.H,[A.ae,A.b3,A.aH])
q(A.ae,[A.l,A.d1,A.d2,A.d3,A.d4,A.af,A.d5,A.c4,A.d6,A.d7,A.d8])
q(A.b3,[A.ac,A.d9,A.b4,A.U])
q(A.aH,[A.da,A.db,A.b5,A.b6,A.c5,A.b7])
r(A.c9,A.c_)
r(A.cT,A.c9)
r(A.cg,A.cT)
q(A.bS,[A.ap,A.cn])
q(A.b_,[A.ch,A.dc,A.di])
r(A.bb,A.ch)
q(A.ah,[A.dG,A.dy,A.dz,A.dX,A.hJ,A.hL,A.ef,A.fn,A.fH,A.eg,A.ei,A.eh,A.ho,A.hn,A.hw,A.ht,A.hs,A.hq,A.hu,A.hr,A.hv,A.fP,A.fQ,A.fu,A.fV,A.fW,A.fM,A.fK,A.h8,A.ek,A.el,A.fY,A.fX,A.fZ,A.h0,A.h2,A.h1,A.h_,A.fF,A.fG,A.er,A.es,A.et,A.eu,A.fB,A.hN,A.hP,A.h5,A.fO,A.ez,A.ey,A.ex,A.ew,A.fw,A.hi,A.hS,A.hY,A.fA,A.fy,A.h6,A.h7,A.hf,A.fl,A.hy,A.i2,A.eS,A.fN,A.eV,A.eW,A.eX,A.eZ,A.f_,A.eY,A.eU,A.hh,A.fR,A.fS,A.fT,A.fU,A.fq,A.h3,A.h4,A.fd,A.im,A.i6,A.i4,A.hT,A.hV,A.id,A.ie,A.ik,A.i5,A.ia,A.i9,A.i7,A.i8,A.ic,A.ij,A.ib,A.hE,A.ig])
r(A.bc,A.dG)
r(A.cK,A.cS)
q(A.dX,[A.dW,A.bR])
q(A.a5,[A.ax,A.e3])
q(A.ax,[A.cv,A.cu])
q(A.dz,[A.hK,A.eD,A.eF,A.f8,A.hb,A.fo,A.fI,A.h9,A.hI,A.fD,A.ev,A.hO,A.hQ,A.hR,A.hz,A.hZ,A.hX,A.eG,A.hk,A.eT,A.hd,A.hg,A.fL,A.fp,A.fe,A.hU,A.ih,A.ii])
q(A.cI,[A.cE,A.c1])
r(A.d_,A.c1)
r(A.d0,A.d_)
r(A.cH,A.d0)
q(A.cH,[A.cF,A.cG,A.dQ])
r(A.c8,A.e0)
r(A.az,A.dc)
r(A.cU,A.di)
r(A.dM,A.cw)
r(A.eo,A.dA)
q(A.dD,[A.eq,A.ep])
r(A.f6,A.f7)
q(A.aR,[A.c2,A.co])
q(A.dy,[A.hl,A.hp,A.fz,A.fm,A.hm,A.hc,A.fv,A.ha,A.hH,A.fC,A.fJ,A.fE,A.hx,A.i0,A.i1,A.ff,A.he,A.il,A.fc])
q(A.e_,[A.C,A.bT,A.bd,A.bA,A.bf])
s(A.dj,A.T)
s(A.d_,A.T)
s(A.d0,A.aC)
s(A.c9,A.dh)
s(A.di,A.e7)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{b:"int",X:"double",ag:"num",f:"String",o:"bool",cJ:"Null",h:"List",v:"Object",I:"Map",al:"JSObject"},mangledNames:{},types:["f(I<f,v?>)","f(I<f,v?>,I<f,v?>?)","Q(f,b)","o(b)","b(b)","b(b,b)","b(r<b>)","o(h<b>)","r<b>(r<b>)","o(a9)","~(b)","o(b,b)","o(o)","b(r<b>,r<b>)","f(b)","@(@)","~(v?,v?)","o(@)","b(a9,a9)","f(h<b>)","o(v?)","C(b)","h<h<b>>()","b()","b(+(b,b),+(b,b))","f(+(b,b))","o(aM)","f(f)","f(X)","X(b)","0^(0^,0^)<ag>","h<h<C>>()","aW()","bQ()","~(@,@)","o(Y<b,h<h<b>>>)","b(Y<b,h<h<b>>>)","b(Y<b,b>,Y<b,b>)","b(v?)","+(b,b)(b,b,b,b)","bh()","aw()","o(bs)","+levels,used(h<aw>,as<f>)()","o(am)","aK()","f(aK)","aE()","aN()","f(aN)","c7()","b(b,b,b)","cq()","~(h<b>)","aP()","~()","o(as<r<b>>)","h<b>(r<b>)","b(b,bF)","@(@,f)","f(f,f,b)","f(f,f)","f(f,f,f?)","@(f)","f(C)","+(X,X)(b)","b(C)","o(C)","~(h<+(b,b)>,X,X,f,f)","~(b,X,X{fill:f?})","b(aP)","b(@,@)","h<0^>(i<@>)<v?>","bt({cost!b,exact!b,fallback!o,numbers!h<b>,solution!h<C>,target!b,valid!b})","f(aE)","h<+numbers,solution,target,valid(h<b>,h<C>,b,b)>()","~(b,+count,ops(b,h<C>))","bg()"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.l&&a.b(c.a)&&b.b(c.b),"2;clues,trials":(a,b)=>c=>c instanceof A.d1&&a.b(c.a)&&b.b(c.b),"2;clues,weights":(a,b)=>c=>c instanceof A.d2&&a.b(c.a)&&b.b(c.b),"2;count,ops":(a,b)=>c=>c instanceof A.d3&&a.b(c.a)&&b.b(c.b),"2;exact,valid":(a,b)=>c=>c instanceof A.d4&&a.b(c.a)&&b.b(c.b),"2;hi,lo":(a,b)=>c=>c instanceof A.af&&a.b(c.a)&&b.b(c.b),"2;levels,used":(a,b)=>c=>c instanceof A.d5&&a.b(c.a)&&b.b(c.b),"2;max,min":(a,b)=>c=>c instanceof A.c4&&a.b(c.a)&&b.b(c.b),"2;nodes,solutions":(a,b)=>c=>c instanceof A.d6&&a.b(c.a)&&b.b(c.b),"2;previewSeconds,rounds":(a,b)=>c=>c instanceof A.d7&&a.b(c.a)&&b.b(c.b),"2;regions,solution":(a,b)=>c=>c instanceof A.d8&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.ac&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;cells,full,size":(a,b,c)=>d=>d instanceof A.d9&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;count,maxPan,maxWeight":(a,b,c)=>d=>d instanceof A.b4&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;generate,preview,summary":(a,b,c)=>d=>d instanceof A.U&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"4;numbers,solution,target,valid":a=>b=>b instanceof A.da&&A.dn(a,b.a),"5;constant,high,indices,low,signs":a=>b=>b instanceof A.db&&A.dn(a,b.a),"5;fromMarks,fromShare,size,toMarks,toShare":a=>b=>b instanceof A.b5&&A.dn(a,b.a),"6;count,numMax,ops,requireOps,targetMax,targetMin":a=>b=>b instanceof A.b6&&A.dn(a,b.a),"7;cost,exact,miss,numbers,solution,target,valid":a=>b=>b instanceof A.c5&&A.dn(a,b.a),"8;board,fromCells,fromEffort,maxShapes,minPiece,pieces,toCells,toEffort":a=>b=>b instanceof A.b7&&A.dn(a,b.a)}}
A.mU(v.typeUniverse,JSON.parse('{"dS":"be","bH":"be","aX":"be","ra":"bC","dJ":{"o":[],"a7":[]},"cr":{"a7":[]},"ct":{"al":[]},"be":{"al":[]},"p":{"h":["1"],"w":["1"],"al":[],"i":["1"]},"dI":{"cM":[]},"en":{"p":["1"],"h":["1"],"w":["1"],"al":[],"i":["1"]},"bp":{"G":["1"]},"bV":{"X":[],"ag":[],"aT":["ag"]},"bU":{"X":[],"b":[],"ag":[],"aT":["ag"],"a7":[]},"cs":{"X":[],"ag":[],"aT":["ag"],"a7":[]},"bu":{"f":[],"aT":["f"],"eL":[],"a7":[]},"bi":{"i":["2"]},"cf":{"G":["2"]},"br":{"bi":["1","2"],"i":["2"],"i.E":"2"},"cZ":{"br":["1","2"],"bi":["1","2"],"w":["2"],"i":["2"],"i.E":"2"},"cY":{"T":["2"],"h":["2"],"bi":["1","2"],"w":["2"],"i":["2"]},"aS":{"cY":["1","2"],"T":["2"],"h":["2"],"bi":["1","2"],"w":["2"],"i":["2"],"T.E":"2","i.E":"2"},"bZ":{"O":[]},"w":{"i":["1"]},"D":{"w":["1"],"i":["1"]},"a_":{"D":["1"],"w":["1"],"i":["1"],"D.E":"1","i.E":"1"},"ar":{"G":["1"]},"by":{"i":["2"],"i.E":"2"},"aU":{"by":["1","2"],"w":["2"],"i":["2"],"i.E":"2"},"cC":{"G":["2"]},"z":{"D":["2"],"w":["2"],"i":["2"],"D.E":"2","i.E":"2"},"L":{"i":["1"],"i.E":"1"},"cW":{"G":["1"]},"bG":{"i":["1"],"i.E":"1"},"cj":{"bG":["1"],"w":["1"],"i":["1"],"i.E":"1"},"cR":{"G":["1"]},"cN":{"i":["1"],"i.E":"1"},"ej":{"cN":["1"],"w":["1"],"i":["1"],"i.E":"1"},"cO":{"G":["1"]},"ck":{"w":["1"],"i":["1"],"i.E":"1"},"cl":{"G":["1"]},"aG":{"i":["1"],"i.E":"1"},"cX":{"G":["1"]},"cp":{"i":["+(b,1)"],"i.E":"+(b,1)"},"ci":{"cp":["1"],"w":["+(b,1)"],"i":["+(b,1)"],"i.E":"+(b,1)"},"A":{"G":["+(b,1)"]},"aZ":{"D":["1"],"w":["1"],"i":["1"],"D.E":"1","i.E":"1"},"l":{"ae":[],"H":[]},"d1":{"ae":[],"H":[]},"d2":{"ae":[],"H":[]},"d3":{"ae":[],"H":[]},"d4":{"ae":[],"H":[]},"af":{"ae":[],"H":[]},"d5":{"ae":[],"H":[]},"c4":{"ae":[],"H":[]},"d6":{"ae":[],"H":[]},"d7":{"ae":[],"H":[]},"d8":{"ae":[],"H":[]},"ac":{"b3":[],"H":[]},"d9":{"b3":[],"H":[]},"b4":{"b3":[],"H":[]},"U":{"b3":[],"H":[]},"da":{"aH":[],"H":[]},"db":{"aH":[],"H":[]},"b5":{"aH":[],"H":[]},"b6":{"aH":[],"H":[]},"c5":{"aH":[],"H":[]},"b7":{"aH":[],"H":[]},"cg":{"cT":["1","2"],"c9":["1","2"],"c_":["1","2"],"dh":["1","2"],"I":["1","2"]},"bS":{"I":["1","2"]},"ap":{"bS":["1","2"],"I":["1","2"]},"bI":{"i":["1"],"i.E":"1"},"bJ":{"G":["1"]},"cn":{"bS":["1","2"],"I":["1","2"]},"ch":{"b_":["1"],"as":["1"],"w":["1"],"i":["1"]},"bb":{"ch":["1"],"b_":["1"],"as":["1"],"w":["1"],"i":["1"]},"dG":{"ah":[],"aV":[]},"bc":{"ah":[],"aV":[]},"cK":{"O":[]},"dL":{"O":[]},"dZ":{"O":[]},"ah":{"aV":[]},"dy":{"ah":[],"aV":[]},"dz":{"ah":[],"aV":[]},"dX":{"ah":[],"aV":[]},"dW":{"ah":[],"aV":[]},"bR":{"ah":[],"aV":[]},"dU":{"O":[]},"ax":{"a5":["1","2"],"eB":["1","2"],"I":["1","2"],"a5.K":"1","a5.V":"2"},"ab":{"w":["1"],"i":["1"],"i.E":"1"},"cz":{"G":["1"]},"aL":{"w":["1"],"i":["1"],"i.E":"1"},"cA":{"G":["1"]},"bw":{"w":["Y<1,2>"],"i":["Y<1,2>"],"i.E":"Y<1,2>"},"bx":{"G":["Y<1,2>"]},"cv":{"ax":["1","2"],"a5":["1","2"],"eB":["1","2"],"I":["1","2"],"a5.K":"1","a5.V":"2"},"cu":{"ax":["1","2"],"a5":["1","2"],"eB":["1","2"],"I":["1","2"],"a5.K":"1","a5.V":"2"},"ae":{"H":[]},"b3":{"H":[]},"aH":{"H":[]},"dK":{"mv":[],"eL":[]},"bC":{"al":[],"a7":[]},"cI":{"al":[]},"cE":{"jf":[],"al":[],"a7":[]},"c1":{"bX":["1"],"al":[]},"cH":{"T":["b"],"h":["b"],"bX":["b"],"w":["b"],"al":[],"i":["b"],"aC":["b"]},"cF":{"cq":[],"T":["b"],"h":["b"],"bX":["b"],"w":["b"],"al":[],"i":["b"],"aC":["b"],"a7":[],"T.E":"b","aC.E":"b"},"cG":{"iq":[],"T":["b"],"h":["b"],"bX":["b"],"w":["b"],"al":[],"i":["b"],"aC":["b"],"a7":[],"T.E":"b","aC.E":"b"},"dQ":{"bh":[],"T":["b"],"h":["b"],"bX":["b"],"w":["b"],"al":[],"i":["b"],"aC":["b"],"a7":[],"T.E":"b","aC.E":"b"},"e0":{"O":[]},"c8":{"O":[]},"aI":{"G":["1"]},"bj":{"i":["1"],"i.E":"1"},"az":{"b_":["1"],"ju":["1"],"as":["1"],"w":["1"],"i":["1"]},"P":{"G":["1"]},"a5":{"I":["1","2"]},"c_":{"I":["1","2"]},"cT":{"c9":["1","2"],"c_":["1","2"],"dh":["1","2"],"I":["1","2"]},"b_":{"as":["1"],"w":["1"],"i":["1"]},"dc":{"b_":["1"],"as":["1"],"w":["1"],"i":["1"]},"cU":{"b_":["1"],"e7":["1"],"as":["1"],"w":["1"],"i":["1"]},"e3":{"a5":["f","@"],"I":["f","@"],"a5.K":"f","a5.V":"@"},"e4":{"D":["f"],"w":["f"],"i":["f"],"D.E":"f","i.E":"f"},"cw":{"O":[]},"dM":{"O":[]},"X":{"ag":[],"aT":["ag"]},"b":{"ag":[],"aT":["ag"]},"h":{"w":["1"],"i":["1"]},"ag":{"aT":["ag"]},"as":{"w":["1"],"i":["1"]},"f":{"aT":["f"],"eL":[]},"e_":{"cm":[]},"dw":{"O":[]},"cS":{"O":[]},"aR":{"O":[]},"c2":{"O":[]},"co":{"O":[]},"cV":{"O":[]},"dY":{"O":[]},"c3":{"O":[]},"dC":{"O":[]},"dR":{"O":[]},"cP":{"O":[]},"a6":{"mz":[]},"M":{"iw":[]},"e2":{"iw":[]},"C":{"cm":[]},"bT":{"cm":[]},"bd":{"cm":[]},"bA":{"cm":[]},"bf":{"cm":[]},"iq":{"h":["b"],"w":["b"],"i":["b"]},"bh":{"h":["b"],"w":["b"],"i":["b"]},"cq":{"h":["b"],"w":["b"],"i":["b"]}}'))
A.mT(v.typeUniverse,JSON.parse('{"dj":2,"c1":1,"dc":1,"di":1,"dA":2,"dD":2}'))
var u={p:'" dy=".35em" text-anchor="middle" font-family="sans-serif" font-size="',q:'" text-anchor="middle" dominant-baseline="central" font-family="sans-serif" font-size="',b:'<svg xmlns="http://www.w3.org/2000/svg" width="',y:'<svg xmlns="http://www.w3.org/2000/svg" width="340" height="',I:'<svg xmlns="http://www.w3.org/2000/svg" width="340" height="340" viewBox="0 0 340 340">',s:'<svg xmlns="http://www.w3.org/2000/svg" width="340" height="340" viewBox="0 0 340 340"><rect width="340" height="340" fill="#f7f8f4"/>',D:'<svg xmlns="http://www.w3.org/2000/svg" width="340" height="350" viewBox="0 0 340 350">',k:'<svg xmlns="http://www.w3.org/2000/svg" width="340" height="350" viewBox="0 0 340 350"><rect width="340" height="350" fill="#f7f8f4"/>',g:'<text x="170" y="28" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="700" fill="#1f2a1f">',S:'<text x="170" y="30" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="700" fill="#1f2a1f">',E:"max must be in range 0 < max \u2264 2^32, was "}
var t=(function rtii(){var s=A.a8
return{F:s("bq"),O:s("a9"),k:s("aK"),e8:s("aT<@>"),aX:s("bs"),x:s("ap<f,b>"),V:s("bb<f>"),Q:s("w<@>"),G:s("C"),bU:s("O"),Z:s("aV"),v:s("bc<b>"),Y:s("i<@>"),hb:s("i<b>"),h:s("p<bq>"),J:s("p<a9>"),fN:s("p<aw>"),a:s("p<aK>"),gy:s("p<bs>"),T:s("p<C>"),l:s("p<h<h<h<b>>>>"),A:s("p<h<h<b>>>"),c:s("p<h<+(b,b)>>"),p:s("p<h<b>>"),aB:s("p<I<f,h<h<v>>>>"),fy:s("p<I<f,h<f>>>"),E:s("p<I<f,h<b>>>"),eO:s("p<I<f,v?>>"),fG:s("p<cD>"),bv:s("p<aM>"),cP:s("p<bA>"),eb:s("p<c0>"),d:s("p<aE>"),ec:s("p<am>"),ax:s("p<aN>"),U:s("p<r<b>>"),bC:s("p<+(r<b>,b)>"),n:s("p<+(b,b)>"),aG:s("p<+numbers,solution,target,valid(h<b>,h<C>,b,b)>"),bL:s("p<+constant,high,indices,low,signs(b,b,h<b>,b,h<b>)>"),eK:s("p<as<b>>"),dZ:s("p<bE>"),s:s("p<f>"),cm:s("p<aP>"),g1:s("p<bF>"),gN:s("p<bh>"),f7:s("p<o>"),q:s("p<@>"),t:s("p<b>"),bk:s("p<o?>"),bN:s("p<b?>"),u:s("cr"),m:s("al"),cj:s("aX"),aU:s("bX<@>"),eY:s("h<C>"),bz:s("h<h<v>>"),M:s("h<h<b>>"),bj:s("h<+(b,b)>"),dy:s("h<f>"),gX:s("h<bh>"),j:s("h<@>"),L:s("h<b>"),W:s("h<v?>"),gM:s("Y<b,b>"),_:s("Y<b,h<h<b>>>"),H:s("I<@,@>"),f:s("I<f,v?>"),dv:s("z<f,f>"),ck:s("z<h<b>,@>"),cr:s("z<r<b>,b>"),w:s("aM"),cn:s("c0"),r:s("aE"),P:s("cJ"),e0:s("am"),gm:s("aN"),K:s("v"),D:s("r<b>"),gT:s("rc"),bQ:s("+()"),bt:s("+(r<b>,b)"),R:s("+(b,b)"),a0:s("+count,ops(b,h<C>)"),bB:s("+numbers,solution,target,valid(h<b>,h<C>,b,b)"),c5:s("aZ<b>"),e:s("as<r<b>>"),N:s("f"),dG:s("f(f)"),c6:s("a_<bq>"),gv:s("a_<f>"),h9:s("a_<b>"),gs:s("aP"),b3:s("bF"),gr:s("cQ"),dm:s("a7"),ak:s("bH"),C:s("L<a9>"),cc:s("L<f>"),gc:s("L<o>"),gf:s("aG<a9>"),gn:s("aG<b>"),aM:s("bj<h<b>>"),y:s("o"),gq:s("o(a9)"),aN:s("o(f)"),cZ:s("o(o)"),i:s("X"),z:s("@"),fu:s("@(h<b>)"),S:s("b"),fR:s("b(r<b>)"),bV:s("a9?"),eH:s("jo<cJ>?"),an:s("al?"),bM:s("h<@>?"),B:s("h<v?>?"),b:s("I<f,v?>?"),X:s("v?"),dk:s("f?"),g:s("e5?"),fQ:s("o?"),cD:s("X?"),I:s("b?"),cg:s("ag?"),o:s("ag"),cA:s("~(f,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.as=J.dH.prototype
B.a=J.p.prototype
B.b=J.bU.prototype
B.c=J.bV.prototype
B.f=J.bu.prototype
B.at=J.aX.prototype
B.au=J.ct.prototype
B.aU=A.cE.prototype
B.z=A.cF.prototype
B.A=A.cG.prototype
B.a8=J.dS.prototype
B.R=J.bH.prototype
B.aa=new A.bc(A.oW(),t.v)
B.p=new A.bc(A.q_(),t.v)
B.l=new A.bc(A.q0(),t.v)
B.ab=new A.cl(A.a8("cl<0&>"))
B.S=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.ac=function() {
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
B.ah=function(getTagFallback) {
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
B.ad=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.ag=function(hooks) {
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
B.af=function(hooks) {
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
B.ae=function(hooks) {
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
B.T=function(hooks) { return hooks; }

B.m=new A.eo()
B.ai=new A.dR()
B.j=new A.eQ()
B.q=new A.bT(0,"easy")
B.o=new A.bT(1,"medium")
B.r=new A.bT(2,"hard")
B.d=new A.C("\xd7",2,"mul")
B.e=new A.C("\xf7",3,"div")
B.n=new A.C("+",0,"add")
B.k=new A.C("\u2212",1,"sub")
B.aj=new A.ak("knight_tour puzzle_data",null)
B.ak=new A.ak("invalid symmetry_puzzle puzzle",null)
B.al=new A.ak("lamp_grid board",null)
B.am=new A.ak("lamp_grid region",null)
B.E=new A.ak("color_link puzzle_data",null)
B.an=new A.ak("equation_fill board",null)
B.ao=new A.ak("Invalid attribute set card",null)
B.ap=new A.ak("Invalid attribute set puzzle",null)
B.aq=new A.ak("Invalid hexagon sum puzzle",null)
B.ar=new A.ak("invalid balance_scale puzzle",null)
B.U=new A.ak("invalid symmetry_puzzle piece",null)
B.av=new A.ep(null)
B.aw=new A.eq(null)
B.ax=new A.bv(5,1,2,0)
B.ay=new A.bv(6,2,2,0)
B.az=new A.bv(7,3,3,1)
B.aA=new A.bv(8,3,4,2)
B.aB=new A.bv(9,4,4,3)
B.V=new A.bd(0,"single")
B.F=new A.bd(1,"confined")
B.W=new A.bd(2,"blocks")
B.G=new A.bd(3,"subset")
B.X=new A.bd(4,"contradiction")
B.Y=s([0,1],t.t)
B.Z=s([0,10,11,12],t.t)
B.C=new A.l(1,0)
B.Q=new A.l(-1,0)
B.B=new A.l(0,1)
B.P=new A.l(0,-1)
B.aD=s([B.C,B.Q,B.B,B.P],t.n)
B.a_=s([1,0],t.t)
B.a0=s(["#f26b3a","#3e7bd6","#2e9e5b","#e2b228","#8a5cd0","#e0609b","#2ba6a0","#9a6b45","#5b6b86","#d64545"],t.s)
B.h=s(["\ucd08\uae09","\ubcf4\ud1b5","\ub3c4\uc804","\uace0\uae09"],t.s)
B.H=s([4,5,4,4,4],t.t)
B.a1=s([B.n,B.k,B.d,B.e],t.T)
B.t=s(["\u25cf","\u25a0","\u25b2","\u25c6","\u2605","\u2665","\u2600","\u273f","\u2b1f","\u2726"],t.s)
B.a2=s(["#536BA2","#3E8E5E","#D77651"],t.s)
B.b5=new A.l(1,2)
B.a9=new A.l(2,1)
B.ba=new A.l(2,-1)
B.b8=new A.l(1,-2)
B.bm=new A.l(-1,-2)
B.bo=new A.l(-2,-1)
B.bn=new A.l(-2,1)
B.bl=new A.l(-1,2)
B.aE=s([B.b5,B.a9,B.ba,B.b8,B.bm,B.bo,B.bn,B.bl],t.n)
B.aF=s(["#a5daf4","#fbc7b2","#b0ddbf","#cfcff7","#ded2a7","#bcfdfc","#fbc4d5","#f0f8e3","#feeefc","#e3d5f2"],t.s)
B.u=s([B.Q,B.B,B.C,B.P],t.n)
B.w=s([],t.a)
B.aH=s([],t.T)
B.v=s([],t.d)
B.i=s([],t.t)
B.a3=s([],t.q)
B.b7=new A.l(1,-1)
B.aJ=s([B.C,B.B,B.b7],t.n)
B.b_=new A.r(1,0,t.D)
B.b0=new A.r(-1,0,t.D)
B.aY=new A.r(0,1,t.D)
B.aZ=new A.r(0,-1,t.D)
B.x=s([B.b_,B.b0,B.aY,B.aZ],t.U)
B.a4=s(["#7fb069","#e6aa68","#6c9bd2","#d67ab1","#c9b458","#8f7fd1","#5bb3a8","#d9705f"],t.s)
B.I=s([B.B,B.C,B.P,B.Q],t.n)
B.a7={"\ucd08\uae09":0,"\ubcf4\ud1b5":1,"\ub3c4\uc804":2,"\uace0\uae09":3}
B.aK=new A.ap(B.a7,[3,5,7,9],t.x)
B.aL=new A.ap(B.a7,[8,7,6,5],t.x)
B.aV={"\ucd08\uae09":0}
B.aM=new A.ap(B.aV,[250],t.x)
B.aC=s([0,1,0,2],t.t)
B.aG=s([0,1,0,2,3],t.t)
B.aI=s([0,1,0,2,0,3],t.t)
B.aN=new A.cn([2,B.aC,3,B.aG,4,B.aI],A.a8("cn<b,h<b>>"))
B.K={}
B.aO=new A.ap(B.K,[],A.a8("ap<b,cQ>"))
B.aW={attribute_set:0,balance_scale:1,color_link:2,equation_fill:3,hexagon_sum:4,knight_tour:5,lamp_grid:6,largest_value:7,mental_rotation:8,montage_memory:9,next_picture:10,number_memory:11,picture_pairs:12,rectangle_count:13,secret_code:14,slitherlink:15,sliding_tiles:16,symmetry_puzzle:17,target_sum_rectangles:18}
B.bC=new A.U(A.oB(),A.oC(),A.oD())
B.bD=new A.U(A.oI(),A.oJ(),A.oK())
B.bE=new A.U(A.oP(),A.oQ(),A.oR())
B.bN=new A.U(A.p_(),A.p0(),A.p1())
B.bO=new A.U(A.px(),A.py(),A.pz())
B.bP=new A.U(A.pJ(),A.pK(),A.pL())
B.bQ=new A.U(A.pR(),A.pS(),A.pT())
B.bR=new A.U(A.pU(),A.pV(),A.pW())
B.bS=new A.U(A.q5(),A.q6(),A.q7())
B.bT=new A.U(A.qb(),A.qc(),A.qd())
B.bU=new A.U(A.qo(),A.qp(),A.qq())
B.bF=new A.U(A.qu(),A.qv(),A.qw())
B.bG=new A.U(A.qy(),A.qz(),A.qA())
B.bH=new A.U(A.qE(),A.qF(),A.qG())
B.bI=new A.U(A.qI(),A.qJ(),A.qK())
B.bJ=new A.U(A.qP(),A.qQ(),A.qR())
B.bK=new A.U(A.qM(),A.qN(),A.qO())
B.bL=new A.U(A.qY(),A.qZ(),A.r_())
B.bM=new A.U(A.r2(),A.r3(),A.r4())
B.y=new A.ap(B.aW,[B.bC,B.bD,B.bE,B.bN,B.bO,B.bP,B.bQ,B.bR,B.bS,B.bT,B.bU,B.bF,B.bG,B.bH,B.bI,B.bJ,B.bK,B.bL,B.bM],A.a8("ap<f,+generate,preview,summary(Q(f,b),f(I<f,v?>,I<f,v?>?),f(I<f,v?>))>"))
B.J=new A.bA(0,"rotation")
B.a5=new A.bA(1,"mirror")
B.a6=new A.bA(2,"different")
B.aP=new A.bB(6,6,1,3,3)
B.aQ=new A.bB(8,8,2,4,3)
B.aR=new A.bB(5,5,1,2,2)
B.aS=new A.bB(5,4,0,0,2)
B.aT=new A.bB(7,7,2,3,3)
B.b1=new A.bf(0,"picturePairs")
B.L=new A.bf(1,"nextPicture")
B.M=new A.bf(3,"slidingTiles")
B.N=new A.bf(4,"biggerNumber")
B.b2=new A.bf(5,"numberOrder")
B.O=new A.l(0,0)
B.b3=new A.l(0,2)
B.b4=new A.l(16,30)
B.b6=new A.l(1,5)
B.b9=new A.l(2,3)
B.bb=new A.l(40,64)
B.bc=new A.l(4,2)
B.bd=new A.l(4,3)
B.be=new A.l(4,6)
B.bf=new A.l(5,4)
B.bg=new A.l(6,8)
B.bh=new A.l(7,14)
B.bi=new A.l(7,4)
B.bj=new A.l(8,12)
B.bk=new A.l(9,13)
B.bp=new A.ac(12,3,149131)
B.bq=new A.ac(12,4,223661)
B.br=new A.ac(15,4,297678)
B.bs=new A.ac(18,4,371949)
B.bt=new A.ac(3,8,13)
B.bu=new A.ac(4,10,47)
B.bv=new A.ac(4,9,29)
B.bw=new A.ac(5,11,71)
B.bx=new A.ac(5,5,4)
B.by=new A.ac(6,6,5)
B.bz=new A.ac(7,7,6)
B.bA=new A.ac(8,9,7)
B.bB=new A.ac(9,3,79225)
B.aX={"\ucd08\uae09":0,"\ubcf4\ud1b5":1}
B.bV=new A.bb(B.aX,2,t.V)
B.D=new A.bb(B.K,0,t.V)
B.bW=new A.bb(B.K,0,A.a8("bb<b>"))
B.bX=new A.bg(0,0)
B.bY=A.dr("r7")
B.bZ=A.dr("jf")
B.c_=A.dr("cq")
B.c0=A.dr("iq")
B.c1=A.dr("v")
B.c2=A.dr("bh")})();(function staticFields(){$.f5=null
$.au=A.c([],A.a8("p<v>"))
$.jy=null
$.jd=null
$.jc=null
$.kC=null
$.ku=null
$.l9=null
$.hC=null
$.hM=null
$.iT=null
$.fa=A.c([],A.a8("p<h<v>?>"))
$.nq=A.a3(t.N,A.a8("+levels,used(h<aw>,as<f>)"))
$.n4=A.a3(t.S,A.a8("bh"))
$.nj=A.a3(A.a8("+(h<C>,b)"),A.a8("h<h<C>>"))
$.oc=A.a3(t.N,A.a8("h<+numbers,solution,target,valid(h<b>,h<C>,b,b)>"))
$.mM=A.a3(t.S,A.a8("c7"))})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"r9","lw",()=>A.hF("_$dart_dartClosure"))
s($,"r8","io",()=>A.hF("_$dart_dartClosure_dartJSInterop"))
s($,"rw","lQ",()=>A.c([new J.dI()],A.a8("p<cM>")))
s($,"rd","ly",()=>A.b2(A.f3({
toString:function(){return"$receiver$"}})))
s($,"re","lz",()=>A.b2(A.f3({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"rf","lA",()=>A.b2(A.f3(null)))
s($,"rg","lB",()=>A.b2(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"rj","lE",()=>A.b2(A.f3(void 0)))
s($,"rk","lF",()=>A.b2(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"ri","lD",()=>A.b2(A.jK(null)))
s($,"rh","lC",()=>A.b2(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"rm","lH",()=>A.b2(A.jK(void 0)))
s($,"rl","lG",()=>A.b2(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"rq","ec",()=>A.i3(B.c1))
s($,"rb","lx",()=>{var r=new A.e2(new DataView(new ArrayBuffer(A.nf(8))))
r.bN()
return r})
s($,"rs","lO",()=>A.eA(A.a8("bQ")))
s($,"rn","lI",()=>A.mi(A.a8("bh"),A.a8("cq")))
s($,"rt","lN",()=>A.eA(A.a8("aw")))
s($,"rz","bO",()=>A.kD(2))
s($,"rA","lS",()=>A.kD(3))
s($,"rC","ds",()=>A.kG($.bO()))
s($,"rB","j3",()=>A.kG($.lS()))
s($,"rr","lL",()=>A.eA(A.a8("aW")))
s($,"rp","lK",()=>A.ko(4,8,79225))
s($,"rv","lP",()=>A.ko(9,12,149131))
s($,"ro","lJ",()=>A.mw("^(\\d{1,4})(?: \xd7 (\\d{1,4}))?(?: ([+\u2212]) (\\d{1,4}))?$"))
s($,"ru","lM",()=>A.eA(t.gs))
s($,"rx","lR",()=>$.lx())})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.bC,SharedArrayBuffer:A.bC,ArrayBufferView:A.cI,DataView:A.cE,Int32Array:A.cF,Int8Array:A.cG,Uint8Array:A.dQ})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Int32Array:true,Int8Array:true,Uint8Array:false})
A.c1.$nativeSuperclassTag="ArrayBufferView"
A.d_.$nativeSuperclassTag="ArrayBufferView"
A.d0.$nativeSuperclassTag="ArrayBufferView"
A.cH.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$0=function(){return this()}
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$5=function(a,b,c,d,e){return this(a,b,c,d,e)}
Function.prototype.$1$0=function(){return this()}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var s=document.scripts
function onLoad(b){for(var q=0;q<s.length;++q){s[q].removeEventListener("load",onLoad,false)}a(b.target)}for(var r=0;r<s.length;++r){s[r].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var s=A.pY
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()