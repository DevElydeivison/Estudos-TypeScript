interface Usuario { id: number; nome: string; email?: string }
const usuario: Usuario = { id: 1, nome: "Ana" };
console.log(usuario.email?.toLowerCase() ?? "sem email");

export {};
