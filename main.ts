import fs from'node:fs'
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output',E=c=>({e:c}),Q=v=>v&&typeof v=='object',$='#VALUE!',A='#N/A',K='#NUM!'
let C,G,P
function T(s){return[...s.matchAll(/"((?:""|[^"])*)"|(\$?[A-Za-z]\$?\d+)|(\d+\.?\d*)|([A-Za-z]+)|(<>|<=|>=|\S)/g)].map(m=>{let y;return m[1]!==undefined?[1,m[1].replace(/""/g,'"')]:m[2]?(y=m[2].replace(/\$/g,'').toUpperCase(),[2,y.charCodeAt(0)-65,+y.slice(1)-1]):m[3]?[0,+m[3]]:m[4]?[3,m[4].toUpperCase()]:[4,m[5]]})}
function R(t){let p=0;const K=()=>t[p],N=()=>t[p++]
function m(){let k=N()
if(k[0]<2)return['l',k[1]]
if(k[0]==2){if(K()&&K()[1]==':'){N();let q=N();return['g',k[1],k[2],q[1],q[2]]}return['r',k[1],k[2]]}
if(k[0]==3){if(k[1]=='TRUE'||k[1]=='FALSE')return['l',k[1]=='TRUE']
if(K()&&K()[1]=='('){N();let a=[]
if(K()[1]!=')')for(;;){a.push(e(0));if(K()[1]!=',')break;N()}
N();return['f',k[1],...a]}return['m',k[1]]}
let z=e(0);N();return z}
function u(){let k=K();if(k&&k[0]==4&&'+-'.includes(k[1])){N();let z=u();return k[1]=='-'?['n','-',z]:z}let z=m();while(K()?.[1]=='%'){N();z=['p','%',z]}return z}
function e(d){let z=u();while(K()){let k=K(),q={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5}[k[1]]||0;if(q<=d)break;N();z=['b',k[1],z,e(q)]}return z}
return e(0)}
function n(v){if(typeof v!='string')return v===true?1:v===false||v===undefined?0:v;let s=v.trim();return/^[+-]?(\d+(\.\d+)?|\.\d+)([eE][+-]?\d+)?%?$/.test(s)?s.endsWith('%')?+s.slice(0,-1)/100:+s:E($)}
function s(v){return typeof v=='string'?v:v===undefined?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15))}
function b(v){if(typeof v!='string')return typeof v=='boolean'?v:typeof v=='number'?v!==0:v===undefined?false:v;return{true:true,false:false}[v.toLowerCase()]??E($)}
function y(a,B){let z=(x,t)=>x===undefined?(t===undefined||typeof t=='number'?0:typeof t=='string'?'':false):x;a=z(a,B);B=z(B,a);let r=typeof a,t=typeof B;if(r!==t)return'nsb'.indexOf(r[0])-'nsb'.indexOf(t[0]);if(r=='number')return a<B?-1:a>B?1:0;if(r=='string'){a=a.toLowerCase();B=B.toLowerCase();return a<B?-1:a>B?1:0}return a===B?0:a?1:-1}
function V(k){if(k in G)return G[k];if(P[k])return E('#CIRC!');let c=C[k];if(!c||!c.f)return c?c.v:undefined;P[k]=1;let v=J(c.f);delete P[k];return G[k]=v}
function J(z){let t=z[0]
if(t=='l')return z[1]
if(t=='r')return V(z[2]*26+z[1])
if(t=='g')return E($)
if(t=='m')return E('#NAME?')
if(t=='p'||t=='n'){let a=J(z[2]);if(Q(a))return a;if(t=='n'&&z[1]=='+')return a;let x=n(a);return Q(x)?x:t=='p'?x/100:-x}
if(t=='b'){let o=z[1],l=J(z[2]);if(Q(l))return l;let k='=<>'.includes(o[0]),x=k||o=='&'?l:n(l);if(Q(x))return x;let r=J(z[3]);if(Q(r))return r
if(o=='&')return s(l)+s(r)
if(k){let c=y(l,r);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}
let u=n(r);if(Q(u))return u
if(o=='/'&&u==0)return E('#DIV/0!')
if(o=='^'&&x==0&&(u==0||u<0))return E(u==0?K:'#DIV/0!')
let w={'+':x+u,'-':x-u,'*':x*u,'/':x/u,'^':Math.pow(x,u)}[o]
return isFinite(w)?w:E(K)}
return F(z)}
function H(z){if(z[0]=='r')return[V(z[2]*26+z[1])];if(z[0]=='g'){let g=D(z),o=[];for(let r=g[1];r<=g[3];r++)for(let q=g[0];q<=g[2];q++)o.push(V(r*26+q));return o}return null}
function L(v,A,t){let B=-1;for(let i=0;i<A.length;i++){let c=A[i];if(typeof c!=typeof v)continue;let d=y(c,v);if(t==0){if(d==0)return i}else{if(t==1?d>0:d<0)break;B=i}}return B}
function M(v){let x=n(v);return Q(x)?x:Math.trunc(x)}
function D(t){return[Math.min(t[1],t[3]??t[1]),Math.min(t[2],t[4]??t[2]),Math.max(t[1],t[3]??t[1]),Math.max(t[2],t[4]??t[2])]}
function U(x){let v=J(x);return v===undefined?E(A):v}
function F(z){let m=z[1],a=z.slice(2)
if(['SUM','AVERAGE','MIN','MAX'].includes(m)){let s=0,c=0,A=1/0,B=-1/0
for(let k of a){let r=H(k),v=r===null?[n(J(k))]:r;for(let x of v){if(Q(x))return x;if(r!==null&&typeof x!='number')continue;s+=x;c++;if(x<A)A=x;if(x>B)B=x}}
if(m=='SUM'){if(!isFinite(s))return E(K);return s}
if(m=='AVERAGE'){if(!c)return E('#DIV/0!');let w=s/c;return isFinite(w)?w:E(K)}
return m=='MIN'?(c?A:0):(c?B:0)}
if(m=='COUNT'){let c=0
for(let k of a){let r=H(k);if(r){for(let x of r)if(typeof x=='number')c++}else{let v=J(k);if(v!==undefined&&!Q(n(v)))c++}}
return c}
if(m=='IF'){if(a.length<2||a.length>3)return E($);let c=J(a[0]);if(Q(c))return c;let d=b(c);if(Q(d))return d;return d?J(a[1]):a.length>2?J(a[2]):false}
if(m=='VLOOKUP'){if(a.length<3||a.length>4)return E($);let v=U(a[0]);if(Q(v))return v;let t=a[1];if(t[0]!='r'&&t[0]!='g')return E($);let g=D(t),w=g[2]-g[0]+1,c=M(J(a[2]));if(Q(c))return c;let p=true;if(a.length>3){let x=J(a[3]);if(Q(x))return x;p=b(x);if(Q(p))return p}if(c<1)return E($);if(c>w)return E('#REF!');let i=L(v,H(['g',g[0],g[1],g[0],g[3]]),p?1:0);if(i<0)return E(A);return V((g[1]+i)*26+g[0]+c-1)}
if(m=='INDEX'){if(a.length<2||a.length>3)return E($);let t=a[0];if(t[0]!='r'&&t[0]!='g')return E($);let g=D(t),w=g[2]-g[0]+1,h=g[3]-g[1]+1,r,q,x=M(J(a[1]));if(Q(x))return x
if(a.length==2){if(h==1&&w>1){q=x;r=1}else{r=x;q=1}}else{r=x;q=M(J(a[2]));if(Q(q))return q}
if(r<1||q<1)return E($);if(r>h||q>w)return E('#REF!');return V((g[1]+r-1)*26+g[0]+q-1)}
if(m=='MATCH'){if(a.length<2||a.length>3)return E($);let v=U(a[0]);if(Q(v))return v;let t=a[1];if(t[0]!='r'&&t[0]!='g')return E($);let y=1;if(a.length>2){let x=M(J(a[2]));if(Q(x))return x;y=Math.sign(x)}let g=D(t),w=g[2]-g[0]+1,h=g[3]-g[1]+1;if(h>1&&w>1)return E(A);let i=L(v,H(t),y);return i<0?E(A):i+1}
if(m=='CONCAT'){let o=''
for(let k of a){let v=H(k)??[J(k)];for(let x of v){if(Q(x))return x;o+=s(x)}}
return o}
if(m=='LEFT'||m=='RIGHT'){if(a.length<1||a.length>2)return E($);let v=J(a[0]);if(Q(v))return v;let t=s(v),o=1;if(a.length>1){let x=M(J(a[1]));if(Q(x))return x;o=x}if(o<0)return E($);return m=='LEFT'?t.slice(0,o):o==0?'':t.slice(-o)}
if(m=='LEN'){if(a.length!=1)return E($);let v=J(a[0]);if(Q(v))return v;return s(v).length}
if(m=='DATE'){if(a.length!=3)return E($);let q=a.map(x=>M(J(x)));for(let z of q)if(Q(z))return z;let y=q[0],A=q[1],d=q[2];if(y<1900||y>9999)return E(K);let w=Date.UTC(y,A-1,d)/864e5+25569;return w!==w||w<61||w>2958465?E(K):w}
if(['YEAR','MONTH','DAY'].includes(m)){if(a.length!=1)return E($);let x=n(J(a[0]));if(Q(x))return x;x=Math.floor(x);if(x<61||x>2958465)return E(K);let d=new Date((x-25569)*864e5);return m=='YEAR'?d.getUTCFullYear():m=='MONTH'?d.getUTCMonth()+1:d.getUTCDate()}
return E('#NAME?')}
function Y(v){return v===undefined?'0':typeof v=='number'?''+v:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':v.e}
for(let id of fs.readdirSync(I)){C={};G={};P={};let f=[]
for(let l of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(!l)continue;let[r,w]=l.split('\t'),c=r.charCodeAt(0)-65,j=+r.slice(1)-1,q=j*26+c
if(w[0]=='='){C[q]={f:R(T(w.slice(1)))};f.push([r,q])}else{let v=w[0]=="'"?w.slice(1):w=='TRUE'?true:w=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(w)?+w:w;C[q]={v}}}
fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',f.map(z=>z[0]+'\t'+Y(V(z[1]))).join('\n')+(f.length?'\n':''))}
