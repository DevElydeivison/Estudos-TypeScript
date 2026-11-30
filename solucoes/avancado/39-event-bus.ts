// Solução de referência: Event bus
// Estude a estratégia antes de copiar. Inclua testes adicionais para produção.
type Eventos={login:{id:string};logout:undefined};
class Bus<E extends object>{private listeners=new Map<keyof E,Array<(x:unknown)=>void>>();on<K extends keyof E>(k:K,fn:(x:E[K])=>void){const a=this.listeners.get(k)??[];a.push(fn as (x:unknown)=>void);this.listeners.set(k,a);}emit<K extends keyof E>(k:K,p:E[K]){this.listeners.get(k)?.forEach(fn=>fn(p));}}
const b=new Bus<Eventos>();b.on("login",x=>console.log(x.id));b.emit("login",{id:"1"});

export {};
