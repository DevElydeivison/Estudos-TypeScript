// Solução de referência: Merge profundo
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
type Obj=Record<string,unknown>;
function obj(x:unknown):x is Obj{return typeof x==="object"&&x!==null&&!Array.isArray(x);}
function resolver(a:Obj,b:Obj):Obj{const r:Obj={...a};for(const [k,v] of Object.entries(b)){r[k]=obj(v)&&obj(r[k])?resolver(r[k],v):v;}return r;}
console.log(resolver({a:{x:1}},{a:{y:2}}));

export {};
