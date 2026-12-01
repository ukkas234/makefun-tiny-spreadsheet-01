import fs from'node:fs'
const u=undefined,E=c=>({e:c})
function N(v){
if(typeof v=='number')return v
if(typeof v=='boolean')return v?1:0
if(v===u)return 0
let m=/^([+-]?\d*\.?\d+(?:[eE][+-]?\d+)?)(%)?$/.exec(v.trim())
if(!m)throw E('#VALUE!')
return parseFloat(m[1])*(m[2]?.01:1)
}
function T(v){
if(typeof v=='string')return v
if(v===u)return''
if(v===true)return'TRUE'
if(v===false)return'FALSE'
return''+(+v.toPrecision(15))
}
function B(v){
if(typeof v=='boolean')return v
if(typeof v=='number')return v!==0
if(v===u)return false
let s=v.toLowerCase()
if(s=='true')return true;if(s=='false')return false
throw E('#VALUE!')
}
function I(v){return Math.trunc(N(v))}
function R(v){return typeof v=='number'?0:typeof v=='string'?1:2}
function cmp(a,b){
let x=R(a),y=R(b)
if(x!=y)return x<y?-1:1
if(x==1){a=a.toLowerCase();b=b.toLowerCase()}
return a<b?-1:a>b?1:0
}
let C={},M={},P=new Set
function V(c,r){
let k=c*1000+r
if(k in M)return M[k]
let a=C[k]
if(a===u)return u
if(!Array.isArray(a))return a
if(P.has(k))throw E('#CIRC!')
P.add(k)
let v
try{v=X(a)}finally{P.delete(k)}
return M[k]=v
}
function RA(n,s){
let c1=n[1],r1=n[2],c2=n[3]??n[1],r2=n[4]??n[2],a=Math.min(c1,c2),b=Math.max(c1,c2),d=Math.min(r1,r2),e=Math.max(r1,r2),o=[]
for(let r=d;r<=e;r++)for(let c=a;c<=b;c++)try{o.push(V(c,r))}catch(z){if(!s||!z||!z.e)throw z}
return o
}
let K=[],j=0
function tok(s){
K=[];j=0
let R=/\s+|"([^"]|"")*"|\$?[A-Za-z]\$?\d+|[A-Za-z]\w*|\d+(\.\d+)?|<>|<=|>=|[+\-*/^&=<>(),:%]/gy,m
while((m=R.exec(s))!==null)if(!/^\s/.test(m[0]))K.push(m[0])
}
function pe(b){
let l
if(K[j]=='-'||K[j]=='+')l=['n',K[j++],pe(6)];else l=pr()
for(;;){
let t=K[j]
if(!t)break
if(t=='%'){j++;l=['p',l];continue}
let p=t[0]=='='||t[0]=='<'||t[0]=='>'?0:t=='&'?1:t=='+'||t=='-'?2:t=='*'||t=='/'?3:t=='^'?4:-1
if(p<0||p<b)break
j++
l=['b',t,l,pe(p+1)]
}
return l
}
function pr(){
let t=K[j++]
if(t=='('){let a=pe(0);j++;return a}
if(t[0]=='"')return['l',t.slice(1,-1).replace(/""/g,'"')]
if(t[0]>='0'&&t[0]<='9')return['l',+t]
let m=/^\$?([A-Za-z])\$?(\d+)$/.exec(t)
if(m){
let c=m[1].toUpperCase().charCodeAt(0)-65,r=+m[2]
if(K[j]==':'){j++;let q=/^\$?([A-Za-z])\$?(\d+)$/.exec(K[j++]);return['g',c,r,q[1].toUpperCase().charCodeAt(0)-65,+q[2]]}
return['r',c,r]
}
let w=t.toUpperCase()
if(w=='TRUE'||w=='FALSE')return['l',w=='TRUE']
if(K[j]=='('){
j++
let a=[]
if(K[j]!=')'){a.push(pe(0));while(K[j]==','){j++;a.push(pe(0))}}
j++
return['f',w,...a]
}
return['m',w]
}
function X(n){
let t=n[0]
if(t=='l')return n[1]
if(t=='m')throw E('#NAME?')
if(t=='r')return V(n[1],n[2])
if(t=='g')throw E('#VALUE!')
if(t=='f')return F(n[1],n.slice(2))
if(t=='p')return N(X(n[1]))/100
if(t=='n'){let v=X(n[2]);return n[1]=='+'?v:-N(v)}
let o=n[1]
if(o=='&')return T(X(n[2]))+T(X(n[3]))
if(o=='='||o[0]=='<'||o[0]=='>'){
let a=X(n[2]),b=X(n[3])
if(a===u)a=b===u?0:typeof b=='number'?0:typeof b=='string'?'':false
if(b===u)b=typeof a=='number'?0:typeof a=='string'?'':false
let c=cmp(a,b)
return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0
}
let x=N(X(n[2])),y=N(X(n[3])),r
if(o=='+')r=x+y
else if(o=='-')r=x-y
else if(o=='*')r=x*y
else if(o=='/'){if(y==0)throw E('#DIV/0!');r=x/y}
else{if(x==0&&y==0)throw E('#NUM!');if(x==0&&y<0)throw E('#DIV/0!');r=Math.pow(x,y);if(r!==r)throw E('#NUM!')}
if(!isFinite(r))throw E('#NUM!')
return r
}
function nums(a){
let o=[]
for(let x of a){
if(x[0]=='r'||x[0]=='g'){for(let v of RA(x))if(typeof v=='number')o.push(v)}
else o.push(N(X(x)))
}
return o
}
function LK(v,c,t){
let q=R(v),s=-1
for(let i=0;i<c.length;i++){
let w=c[i]
if(w===u)continue
if(R(w)!=q)continue
let m=cmp(w,v)
if(t==0){if(m==0)return i}else if(t==1?m<=0:m>=0)s=i;else break
}
return s
}
function GB(t){let a=t[1],b=t[2],c=t[3]??a,d=t[4]??b;return[Math.min(a,c),Math.min(b,d),Math.abs(c-a)+1,Math.abs(d-b)+1]}
const AT={IF:[2,3],LEN:[1,1],LEFT:[1,2],RIGHT:[1,2],DATE:[3,3],YEAR:[1,1],MONTH:[1,1],DAY:[1,1],VLOOKUP:[3,4],INDEX:[2,3],MATCH:[2,3]}
function F(n,a){
let ar=AT[n]
if(ar&&(a.length<ar[0]||a.length>ar[1]))throw E('#VALUE!')
if(n=='SUM'||n=='AVERAGE'||n=='MIN'||n=='MAX'){
let s=nums(a),t=0;for(let v of s)t+=v
if(n=='SUM'){if(!isFinite(t))throw E('#NUM!');return t}
if(n=='AVERAGE'){if(!s.length)throw E('#DIV/0!');let r=t/s.length;if(!isFinite(r))throw E('#NUM!');return r}
if(!s.length)return 0
let m=s[0];for(let v of s)if(n=='MIN'?v<m:v>m)m=v
return m
}
if(n=='COUNT'){
let c=0
for(let x of a){
if(x[0]=='r'||x[0]=='g'){for(let v of RA(x,1))if(typeof v=='number')c++}
else{try{let v=X(x);if(v!==u&&R(v)!=1)c++;else if(typeof v=='string'){N(v);c++}}catch(z){}}
}
return c
}
if(n=='CONCAT'){
let s=''
for(let x of a){
if(x[0]=='r'||x[0]=='g'){for(let v of RA(x))s+=T(v)}
else s+=T(X(x))
}
return s
}
if(n=='IF'){
let b=B(X(a[0]))
return b?X(a[1]):a.length>2?X(a[2]):false
}
if(n=='LEN'){
return T(X(a[0])).length
}
if(n=='LEFT'||n=='RIGHT'){
let s=T(X(a[0])),q=1
if(a.length>1)q=I(X(a[1]))
if(q<0)throw E('#VALUE!')
return n=='LEFT'?s.slice(0,q):q==0?'':s.slice(-q)
}
if(n=='DATE'){
let y=I(X(a[0])),m=I(X(a[1])),d=I(X(a[2]))
if(y<1900||y>9999)throw E('#NUM!')
let s=Date.UTC(y,m-1,d)/864e5+25569
if(s!==s||s<61||s>2958465)throw E('#NUM!')
return s
}
if(n=='YEAR'||n=='MONTH'||n=='DAY'){
let s=Math.floor(N(X(a[0])))
if(s<61||s>2958465)throw E('#NUM!')
let d=new Date((s-25569)*864e5)
return n=='YEAR'?d.getUTCFullYear():n=='MONTH'?d.getUTCMonth()+1:d.getUTCDate()
}
if(n=='VLOOKUP'||n=='MATCH'){
let v=X(a[0]);if(v===u)throw E('#N/A')
let t=a[1];if(t[0]!='r'&&t[0]!='g')throw E('#VALUE!')
let[fc,fr,w,h]=GB(t)
if(n=='VLOOKUP'){
let c=I(X(a[2])),p=true
if(a.length>3)p=B(X(a[3]))
if(c<1)throw E('#VALUE!')
if(c>w)throw E('#REF!')
let k=LK(v,RA(['g',fc,fr,fc,fr+h-1],1),p?1:0)
if(k<0)throw E('#N/A')
return V(fc+c-1,fr+k)
}
let y=1
if(a.length>2){let z=I(X(a[2]));y=z==0?0:z<0?-1:1}
if(h>1&&w>1)throw E('#N/A')
let k=LK(v,RA(t,1),y)
if(k<0)throw E('#N/A')
return k+1
}
if(n=='INDEX'){
let t=a[0];if(t[0]!='r'&&t[0]!='g')throw E('#VALUE!')
let[fc,fr,w,h]=GB(t),r,q
if(a.length==2){let z=I(X(a[1]));if(h==1&&w>1){r=1;q=z}else{r=z;q=1}}
else{r=I(X(a[1]));q=I(X(a[2]))}
if(r<1||q<1)throw E('#VALUE!')
if(r>h||q>w)throw E('#REF!')
return V(fc+q-1,fr+r-1)
}
throw E('#NAME?')
}
function fmt(v){return v===u?'0':v&&v.e?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):''+v}
function cv(s){return s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s}
let D=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output'
for(let d of fs.readdirSync(D)){
let id=d,L=fs.readFileSync(D+'/'+id+'/workbook.txt','utf8').split('\n')
C={};M={};P=new Set
let o=[],f=[]
for(let ln of L){
if(!ln)continue
let[rf,cn]=ln.split('\t'),c=rf.charCodeAt(0)-65,r=+rf.slice(1)
if(cn[0]=='='){tok(cn.slice(1));C[c*1000+r]=pe(0);f.push([c,r,rf])}
else C[c*1000+r]=cv(cn)
}
for(let[c,r,rf]of f){let v;try{v=V(c,r)}catch(z){if(z&&z.e)v=z;else throw z}o.push(rf+'\t'+fmt(v))}
fs.mkdirSync(O+'/'+id,{recursive:true})
fs.writeFileSync(O+'/'+id+'/values.txt',o.join('\n')+(o.length?'\n':''))
}
