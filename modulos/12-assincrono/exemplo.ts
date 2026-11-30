async function dobrar(n: number): Promise<number> {
  return Promise.resolve(n*2);
}
dobrar(21).then(console.log);

export {};
