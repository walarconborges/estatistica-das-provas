import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {classifyForCargo,inEditalScope} from '../edital-classification.mjs';

const state=JSON.parse(readFileSync(new URL('../data/state.json',import.meta.url),'utf8'));
const exam=id=>state.exams.find(e=>e.id===id);
const code=c=>{
 const q=state.questions.find(q=>q.code===c);
 assert.ok(q,'Questão ausente: '+c);
 return q;
};
test('Professor exclui rotinas administrativas exclusivas de Secretaria Escolar',()=>{
 const exclusive=[
  'Q2007SECFJPFPVH020', // LDB citada, mas a pergunta cobra documento escolar
  'Q2007SECFJPFPVH024', // atribuições do agente de secretaria
  'Q2007SECFJPFPVH025', // interações do setor de secretaria
  'Q2012SECFUNCABBUZIOS029', // classificação de arquivos
  'Q2012SECFUNCABBUZIOS040', // redação oficial
  'Q2012SECCONSULPLANPVH032' // conduta do agente de secretaria
 ];
 for(const id of exclusive){
  const q=code(id),source=exam(q.examId);
  const result=classifyForCargo(q,source,'519-552');
  assert.equal(result.status,'fora',id+' não deveria ser incluída no estudo docente');
  assert.equal(inEditalScope(result,'dentro'),false,id);
  assert.notEqual(classifyForCargo(q,source,'343').status,'fora',id+' permanece disponível para o cargo 343');
 }
});
test('Mantém conhecimentos de Educação Básica comuns aos dois cargos',()=>{
 const q=code('Q2007SECFJPFPVH015');
 const from=exam(q.examId);
 const professor=classifyForCargo(q,from,'519-552');
 assert.equal(professor.status,'dentro');
 assert.equal(professor.topicId,'especificos:3');
 assert.equal(inEditalScope(professor,'dentro'),true);
});
test('Título administrativo não cria equivalência; tema pedagógico explícito pode criar',()=>{
 const from={cargo:'Agente de Secretaria Escolar',title:'2019 — Agente de Secretaria Escolar'};
 const original={id:'test-office',discipline:'Conhecimentos Específicos',disciplineCode:'CE',
  status:'active',topic:'Legislação e organização da educação básica',
  stem:'O agente de secretaria escolar organiza o arquivo permanente. Qual a classificação?',
  options:[{letter:'A',text:'Documentação'}]};
 assert.equal(classifyForCargo(original,from,'519-552').status,'fora');
 const shared={...original,id:'test-teaching',
  stem:'A Lei de Diretrizes e Bases da Educação Nacional (LDB) organiza a educação básica e estabelece os deveres do Estado com a educação.',
  topic:'Legislação e organização da educação básica'};
 assert.equal(classifyForCargo(shared,from,'519-552').status,'dentro');
});
