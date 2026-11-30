type Tarefa={id:number;titulo:string;concluida:boolean};
class Gerenciador {
 private tarefas:Tarefa[]=[]; private proximoId=1;
 adicionar(titulo:string):Tarefa {if(!titulo.trim())throw new Error("Título obrigatório");const t={id:this.proximoId++,titulo,concluida:false};this.tarefas.push(t);return {...t};}
 concluir(id:number):boolean {const t=this.tarefas.find(x=>x.id===id);if(!t)return false;t.concluida=true;return true;}
 listar():readonly Tarefa[]{return this.tarefas.map(x=>({...x}));}
 remover(id:number):boolean {const i=this.tarefas.findIndex(x=>x.id===id);if(i<0)return false;this.tarefas.splice(i,1);return true;}
}
const app=new Gerenciador();const t=app.adicionar("Estudar generics");app.concluir(t.id);console.log(app.listar());
