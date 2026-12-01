import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output',E=c=>({e:c}),X=v=>v&&typeof v=='object'&&'e' in v,A='#VALUE!',D='#DIV/0!',G='#NUM!',H='#REF!',J='#N/A',S='#NAME?',U='#CIRC!',R=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%)?\s*$/;
let Mt;const N=v=>v==null?0:typeof v=='number'?v:typeof v=='boolean'?v?1:0:X(v)?v:(Mt=R.exec(v),Mt?+Mt[1]/(Mt[2]?100:1):E(A));
const T=v=>v==null?'':typeof v=='string'?v:typeof v=='boolean'?v?'TRUE':'FALSE':X(v)?v:''+Number(v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:v==null?false:typeof v=='number'?v!==0:X(v)?v:(Mt=v.toLowerCase())=='true'?true:Mt=='false'?false:E(A);
const Q=v=>v==null?-1:typeof v=='number'?0:typeof v=='string'?1:2;
function K(a,b){let x=Q(a),y=Q(b);if(x<0&&y<0)return 0;if(x<0){a=[0,'',false][y];x=y;}if(y<0){b=[0,'',false][x];y=x;}if(x!=y)return x-y;if(x==1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;}
function Z(s){let t=[],m,r=/\s+|"(?:[^"]|"")*"|(\d+\.?\d*)|\$?([A-Z])\$?(\d+)|([A-Za-z]+)|(<=|>=|<>|.)/g;while(m=r.exec(s)){if(m[0][0]=='"')t.push(['s',m[0].slice(1,-1).replace(/""/g,'"')]);else if(m[1]!=null)t.push(['n',+m[1]]);else if(m[2])t.push(['r',m[2].charCodeAt(0)-64,+m[3]]);else if(m[4])t.push(['w',m[4].toUpperCase()]);else if(m[5])t.push(['o',m[5]]);}t.push(['e']);return t;}
function P(s){let T=Z(s),p=0;const k=()=>T[p],nx=()=>T[p++],L={'+':3,'-':3,'*':4,'/':4,'^':5,'&':2,'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1};
const pr=()=>{let t=nx();if(t[0]=='n'||t[0]=='s')return['l',t[1]];if(t[0]=='r'){if(k()[1]==':'){nx();let u=nx();return['g',t[1],t[2],u[1],u[2]];}return['r',t[1],t[2]];}if(t[0]=='w'){if(t[1]=='TRUE')return['l',true];if(t[1]=='FALSE')return['l',false];if(k()[1]=='('){nx();let a=[];while(k()[1]!=')'){a.push(ex(0));if(k()[1]==',')nx();}nx();return['f',t[1],a];}return['m',t[1]];}if(t[1]=='('){let e=ex(0);nx();return e;}return['l',0];};
const pf=()=>{let t=k();if(t[0]=='o'&&(t[1]=='-'||t[1]=='+')){nx();return['u',t[1],ex(6)];}let a=pr();while(k()[1]=='%'){nx();a=['p',a];}return a;};
const ex=m=>{let a=pf(),t,l;for(;;){t=k();if(t[0]!='o'||(l=L[t[1]])==null||l<m)break;nx();a=['b',t[1],a,ex(l+1)];}return a;};
return ex(0);}
let C,M,Y;
function V(c,r){let k=c+','+r,d=M.get(k);if(d!==undefined)return d;if(Y.has(k))return E(U);d=C.get(k);if(!d)return null;if(!d.f)return d.v;Y.add(k);d=W(d.f);Y.delete(k);M.set(k,d);return d;}
const F=x=>isFinite(x)?x:E(G);
function W(n){switch(n[0]){case 'l':return n[1];case 'r':return V(n[1],n[2]);case 'g':return E(A);case 'm':return E(S);case 'p':{let v=N(W(n[1]));return X(v)?v:v/100;}case 'u':{let v=W(n[2]);if(X(v))return v;if(n[1]=='+')return v;v=N(v);return X(v)?v:-v||0;}case 'b':return BI(n);case 'f':return FN(n[1],n[2]);}return E(A);}
function BI(n){let o=n[1],L=W(n[2]);if(X(L))return L;if('+-*/^'.includes(o)){L=N(L);if(X(L))return L;let R=N(W(n[3]));if(X(R))return R;if(o=='/')return R==0?E(D):F(L/R);if(o=='^'){if(L==0&&R==0)return E(G);if(L==0&&R<0)return E(D);return F(Math.pow(L,R));}return F(o=='+'?L+R:o=='-'?L-R:L*R);}let R=W(n[3]);if(X(R))return R;if(o=='&')return T(L)+T(R);let c=K(L,R);return o=='='?c==0:o=='<>'?c!=0:(o[0]=='<'?c<0:c>0)||(o[1]=='='&&c==0);}
const DM=n=>n[0]=='r'?{c:n[1],r:n[2],w:1,h:1}:n[0]=='g'?{c:Math.min(n[1],n[3]),r:Math.min(n[2],n[4]),w:Math.abs(n[3]-n[1])+1,h:Math.abs(n[4]-n[2])+1}:null;
const RC=n=>{let d=DM(n);if(!d)return null;let a=[];for(let i=0,x=d.w*d.h;i<x;i++)a.push(V(d.c+i%d.w,d.r+(i/d.w|0)));return a;};
const TN=v=>{v=N(v);return X(v)?v:Math.trunc(v);};
const AA=(a,f)=>a.flatMap(q=>RC(q)||[f(W(q))]);
function AG(nm,a){let v=AA(a,N);if(X(v))return v;let e=v.find(X);if(e)return e;let s=v.filter(x=>typeof x=='number'),t=0;for(let x of s)t+=x;if(nm=='SUM')return F(t);if(nm=='AVERAGE')return s.length?F(t/s.length):E(D);return s.length?(nm=='MIN'?Math.min(...s):Math.max(...s)):0;}
function CT(_,a){let v=AA(a,x=>typeof x=='number'||typeof x=='boolean'||typeof x=='string'&&!X(N(x))?1:null);return v.reduce((p,x)=>p+(typeof x=='number'),0);}
function CC(_,a){let v=AA(a,T);if(X(v))return v;let e=v.find(X);if(e)return e;return v.map(T).join('');}
function LK(v,l,t){let b=-1;for(let i=0;i<l.length;i++){let c=l[i];if(c==null||X(c)||typeof c!==typeof v)continue;let k=K(c,v);if(!t){if(k==0)return i;}else{if(t==1?k>0:k<0)break;b=i;}}return b;}
function VL(_,a){if(a.length<3||a.length>4)return E(A);let v=W(a[0]);if(X(v))return v;if(v==null)return E(J);let d=DM(a[1]);if(!d)return E(A);let q=TN(W(a[2]));if(X(q))return q;let ap=a.length>3?B(W(a[3])):true;if(X(ap))return ap;if(q<1)return E(A);if(q>d.w)return E(H);let i=LK(v,RC(['g',d.c,d.r,d.c,d.r+d.h-1]),ap?1:0);if(i<0)return E(J);return V(d.c+q-1,d.r+i);}
function IX(_,a){if(a.length<2||a.length>3)return E(A);let d=DM(a[0]);if(!d)return E(A);let r=TN(W(a[1]));if(X(r))return r;let q=1;if(a.length>2){q=TN(W(a[2]));if(X(q))return q;}else if(d.h==1&&d.w>1){q=r;r=1;}if(r<1||q<1)return E(A);if(r>d.h||q>d.w)return E(H);return V(d.c+q-1,d.r+r-1);}
function MT(_,a){if(a.length<2||a.length>3)return E(A);let v=W(a[0]);if(X(v))return v;if(v==null)return E(J);let d=DM(a[1]);if(!d)return E(A);let t=a.length>2?TN(W(a[2])):1;if(X(t))return t;t=t>0?1:t<0?-1:0;if(d.w>1&&d.h>1)return E(J);let i=LK(v,RC(a[1]),t);return i<0?E(J):i+1;}
function LR(nm,a){if(a.length<1||a.length>2)return E(A);let t=T(W(a[0]));if(X(t))return t;let n=1;if(a.length>1){n=TN(W(a[1]));if(X(n))return n;}if(n<0)return E(A);return nm=='LEFT'?t.slice(0,n):t.slice(t.length-n);}
const LN=(_,a)=>{if(a.length!=1)return E(A);let t=T(W(a[0]));if(X(t))return t;return t.length;};
function DT(_,a){if(a.length!=3)return E(A);let v=a.map(q=>TN(W(q))),e=v.find(X);if(e)return e;let[y,m,d]=v;if(y<1900||y>9999)return E(G);let s=Date.UTC(y,m-1,d)/864e5+25569;return s>=61&&s<=2958465?s:E(G);}
function YM(nm,a){if(a.length!=1)return E(A);let x=N(W(a[0]));if(X(x))return x;x=Math.floor(x);if(x<61||x>2958465)return E(G);let d=new Date((x-25569)*864e5);return d['getUTC'+(nm[0]=='Y'?'FullYear':nm[0]=='M'?'Month':'Date')]()+ (nm[0]=='M'?1:0);}
function IF(_,a){if(a.length<2||a.length>3)return E(A);let c=B(W(a[0]));if(X(c))return c;return c?W(a[1]):a.length>2?W(a[2]):false;}
const HD={SUM:AG,AVERAGE:AG,MIN:AG,MAX:AG,COUNT:CT,CONCAT:CC,IF:IF,VLOOKUP:VL,INDEX:IX,MATCH:MT,LEFT:LR,RIGHT:LR,LEN:LN,DATE:DT,YEAR:YM,MONTH:YM,DAY:YM};
function FN(nm,a){let f=HD[nm];return f?f(nm,a):E(S);}
const FM=v=>v==null?'0':X(v)?v.e:typeof v=='number'?''+v:typeof v=='boolean'?(v?'TRUE':'FALSE'):JSON.stringify(v);
for(let id of fs.readdirSync(I)){let f=[];C=new Map();M=new Map();Y=new Set();let ls=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n');for(let ln of ls){if(!ln)continue;let p=ln.indexOf('\t'),rf=ln.slice(0,p),ct=ln.slice(p+1),c=rf.charCodeAt(0)-64,r=+rf.slice(1);if(ct[0]=='='){C.set(c+','+r,{f:P(ct.slice(1))});f.push([rf,c,r]);continue;}C.set(c+','+r,{v:ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct});}fs.mkdirSync(O+'/'+id,{recursive:true});let o=f.map(([s,c,r])=>s+'\t'+FM(V(c,r))).join('\n');fs.writeFileSync(O+'/'+id+'/values.txt',o+(f.length?'\n':''));}
