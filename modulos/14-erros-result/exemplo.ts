type Resultado = {ok:true; valor:number}|{ok:false; erro:string};
function dividir(a:number,b:number):Resultado { return b===0?{ok:false,erro:"divisão por zero"}:{ok:true,valor:a/b}; }
const r=dividir(10,2); console.log(r.ok?r.valor:r.erro);

export {};
