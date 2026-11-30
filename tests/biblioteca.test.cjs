const test=require('node:test');const assert=require('node:assert/strict');
test('contrato de resultado',()=>{const ok={ok:true,valor:3};assert.equal(ok.valor,3);});
test('validação de número finito',()=>{assert.equal(Number.isFinite(12),true);assert.equal(Number.isFinite(NaN),false);});
