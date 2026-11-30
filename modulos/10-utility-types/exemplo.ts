type Produto = { id:number; nome:string; preco:number };
type Cadastro = Omit<Produto,"id">;
const novo: Cadastro = {nome:"Mouse", preco:89};
console.log(novo);

export {};
