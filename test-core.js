const fs=require('fs');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const core=html.split('/*CORE_START*/')[1].split('/*CORE_END*/')[0];
const m=new Function(core+';return{mulberry32,generateBoard,countSolutions,legalSquare,dateSeed};')();
const n=6;let maxMs=0,tot=0,maxAtt=0;const SEEDS=300;
function connected(reg,id){const cells=[];for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(reg[r][c]===id)cells.push([r,c]);if(!cells.length)return false;
  const seen=new Set([cells[0].join()]),q=[cells[0]];while(q.length){const[r,c]=q.pop();for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=[r+a,c+b].join();if(r+a>=0&&c+b>=0&&r+a<n&&c+b<n&&reg[r+a][c+b]===id&&!seen.has(k)){seen.add(k);q.push([r+a,c+b]);}}}return seen.size===cells.length;}
for(let s=1;s<=SEEDS;s++){
  const t0=process.hrtime.bigint();const b=m.generateBoard(s*7919+13,n);const ms=Number(process.hrtime.bigint()-t0)/1e6;maxMs=Math.max(maxMs,ms);tot+=ms;maxAtt=Math.max(maxAtt,b.attempts);
  if(m.countSolutions(b.reg,n,5)!==1)throw new Error('solutions!=1 seed '+s);
  const ids=new Set(b.reg.flat());if(ids.size!==n)throw new Error('region count');
  for(let i=0;i<n;i++)if(!connected(b.reg,i))throw new Error('disconnected '+s);
  // solution rule validity
  const tw=b.sol.map((c,r)=>({r,c}));
  for(let i=0;i<n;i++){const others=tw.filter((_,j)=>j!==i);if(!m.legalSquare(b.reg,others,tw[i].r,tw[i].c))throw new Error('solution illegal '+s);}
  {const sz=Array(n).fill(0);b.reg.flat().forEach(v=>sz[v]++);if(Math.min(...sz)<3)throw new Error('small region');}
  if(new Set(b.sol).size!==n)throw new Error('cols');
  if(new Set(tw.map(t=>b.reg[t.r][t.c])).size!==n)throw new Error('colors');
  // determinism
  const b2=m.generateBoard(s*7919+13,n);if(JSON.stringify(b2.reg)!==JSON.stringify(b.reg))throw new Error('nondeterministic');
}
console.log('OK',SEEDS,'seeds; avg ms',(tot/SEEDS).toFixed(2),'max ms',maxMs.toFixed(1),'max attempts',maxAtt,'dateSeed',m.dateSeed());
