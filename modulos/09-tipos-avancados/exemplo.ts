type Opcional<T> = { [K in keyof T]?: T[K] };
type Resposta<T> = T extends string ? "texto" : "outro";
const configuracao: Opcional<{tema:string; idioma:string}> = {tema:"escuro"};
console.log(configuracao);

export {};
