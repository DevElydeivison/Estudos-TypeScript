type Pessoa = {nome:string};
function ehPessoa(x: unknown): x is Pessoa {
  return typeof x === "object" && x !== null && "nome" in x && typeof x.nome === "string";
}
const entrada: unknown = JSON.parse("{\"nome\":\"Rui\"}");
if(ehPessoa(entrada)) console.log(entrada.nome);

export {};
