const notas: number[] = [8, 9, 10];
const coordenada: readonly [number, number] = [-8.05, -34.9];
console.log(notas.reduce((a,b)=>a+b,0)/notas.length, coordenada);

export {};
