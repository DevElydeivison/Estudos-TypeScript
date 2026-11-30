import {createServer,IncomingMessage,ServerResponse} from "node:http";
type Produto={id:number;nome:string;preco:number};
const produtos:Produto[]=[];let id=1;
function enviar(res:ServerResponse,status:number,valor:unknown){res.writeHead(status,{"content-type":"application/json; charset=utf-8"});res.end(JSON.stringify(valor));}
async function ler(req:IncomingMessage):Promise<unknown>{let texto="";for await(const chunk of req){texto+=String(chunk);if(texto.length>10000)throw new Error("corpo excede limite");}return JSON.parse(texto) as unknown;}
function valido(x:unknown):x is {nome:string;preco:number}{return typeof x==="object"&&x!==null&&"nome" in x&&typeof x.nome==="string"&&x.nome.trim().length>0&&"preco" in x&&typeof x.preco==="number"&&Number.isFinite(x.preco)&&x.preco>=0;}
createServer(async(req,res)=>{
 if(req.url==="/produtos"&&req.method==="GET")return enviar(res,200,produtos);
 if(req.url==="/produtos"&&req.method==="POST"){try{const corpo=await ler(req);if(!valido(corpo))return enviar(res,400,{erro:"dados inválidos"});const p={id:id++,nome:corpo.nome,preco:corpo.preco};produtos.push(p);return enviar(res,201,p);}catch{return enviar(res,400,{erro:"JSON inválido ou excessivo"});}}
 return enviar(res,404,{erro:"rota não encontrada"});
}).listen(3000,()=>console.log("API em http://localhost:3000"));
