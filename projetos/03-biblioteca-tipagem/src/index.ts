export type Result<T,E>={ok:true;valor:T}|{ok:false;erro:E};
export const ok=<T>(valor:T):Result<T,never>=>({ok:true,valor});
export const err=<E>(erro:E):Result<never,E>=>({ok:false,erro});
export function map<T,U,E>(r:Result<T,E>,f:(x:T)=>U):Result<U,E>{return r.ok?ok(f(r.valor)):r;}
export function flatMap<T,U,E,F>(r:Result<T,E>,f:(x:T)=>Result<U,F>):Result<U,E|F>{return r.ok?f(r.valor):r;}
export type Validator<T>=(valor:unknown)=>Result<T,string>;
export const texto:Validator<string>=x=>typeof x==="string"?ok(x):err("texto esperado");
export const numero:Validator<number>=x=>typeof x==="number"&&Number.isFinite(x)?ok(x):err("número esperado");
export function campo<T>(chave:string,validar:Validator<T>):Validator<T>{return x=>typeof x==="object"&&x!==null&&chave in x?validar((x as Record<string,unknown>)[chave]):err(`campo ${chave} ausente`);}
console.log(map(campo("idade",numero)({idade:25}),n=>n+1));
