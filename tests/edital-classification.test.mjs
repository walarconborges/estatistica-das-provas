import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,addExam,recordAttempt,normalizeState} from '../core.mjs';
import {CATALOGS,CARGO_202,allTopics,classifyForCargo,subjectSummary,EDITAL_SCOPE_OPTIONS,normalizeEditalScope,inEditalScope,STUDY_ALL,ALL_STUDY_DISCIPLINES,studyAllGroup,filterStudyAllQuestions,approveEdictReview} from '../edital-classification.mjs';

const meta={title:'2026 — FEPESE — PM-BRUSQUE — Analista de Informática',year:'2026',banca:'FEPESE',orgao:'PM-BRUSQUE'};
const question=(number,code,discipline,stem)=>({
 originalNumber:number,stem,
 options:'ABCDE'.split('').map(letter=>({letter,text:'Alternativa '+letter})),
 discipline,disciplineCode:code,topic:'Geral',topicCode:'G'
});

test('Anexo IV tem os dois cargos e não atribui informática ou legislação ao cargo 202',()=>{
 assert.deepEqual(Object.keys(CATALOGS).sort(),['202','240','343','505','519-552','A13']);
 assert.equal(CARGO_202.cargo,'Auxiliar de Serviços Gerais');
 assert.deepEqual(CARGO_202.sections.map(x=>x.title),['Português','Matemática','Conhecimentos Gerais']);
 assert.ok(!CARGO_202.sections.some(x=>/Informática|Legislação/.test(x.title)));
 assert.equal(CATALOGS['505'].sections.length,6);
 assert.equal(allTopics('202').length,34);
 assert.ok(allTopics('505').length>30);
});

test('equivalências dentro do edital são aceitas mesmo com outras palavras',()=>{
 const cases=[
  [question(1,'LP','Língua Portuguesa','Assinale o sinônimo adequado de uma palavra.'),'202','portugues'],
  [question(2,'MA','Matemática','Uma mercadoria teve desconto de 20%. Qual o preço final?'),'202','matematica'],
  [question(3,'RL','Raciocínio Lógico','Quantas comissões com 3 membros podem ser formadas?'),'505','raciocinio'],
  [question(4,'IN','Informática','Como configurar um switch com endereçamento IP?'),'505','especificos'],
  [question(5,'LE','Legislação','A LGPD dispõe sobre tratamento de dados pessoais.'),'505','especificos'],
  [question(6,'CG','Conhecimentos Gerais','O impacto dos refugiados climáticos nos fluxos migratórios internacionais.'),'202','gerais']
 ];
 for(const [q,id,topicPrefix] of cases){
  const out=classifyForCargo(q,meta,id);
  assert.equal(out.status,'dentro',q.stem);
  assert.ok(out.topicId.startsWith(topicPrefix+':'),q.stem+' => '+out.topicId);
 }
});

test('legislação municipal de Brusque e informática no cargo 202 são fora do edital',()=>{
 const original=question(20,'LE','Legislação',
  'Conforme a Lei Complementar Municipal de Brusque nº 143/2009, a promoção horizontal exige 90 horas de cursos.');
 assert.equal(classifyForCargo(original,meta,'505').status,'fora');
 assert.equal(classifyForCargo(original,meta,'202').status,'fora');
 const genericMunicipal=question(21,'LE','Legislação','Segundo a Lei Orgânica do Município, qual é o prazo?');
 assert.equal(classifyForCargo(genericMunicipal,meta,'505').status,'fora');
 const computer=question(25,'IN','Informática','Sobre BIOS e memória RAM de computadores, assinale a correta.');
 assert.equal(classifyForCargo(computer,meta,'202').status,'fora');
 assert.equal(classifyForCargo(computer,meta,'505').status,'dentro');
});

test('lógica proposicional não é automaticamente Matemática do fundamental',()=>{
 const advanced=question(16,'RL','Raciocínio Lógico',
  'Na tabela verdade com as proposições P e Q, qual o valor da negação da conjunção?');
 assert.equal(classifyForCargo(advanced,meta,'202').status,'fora');
 assert.equal(classifyForCargo(advanced,meta,'505').status,'dentro');
});

test('pendência de equivalência não é descartada como fora do edital',()=>{
 const uncertain=question(3,'LP','Língua Portuguesa',
  'Assinale a alternativa que apresenta a opção correta a respeito do fragmento.');
 assert.equal(classifyForCargo(uncertain,meta,'202').status,'pendente');
 assert.equal(classifyForCargo(uncertain,meta,'505').status,'pendente');
});

test('classificar questões antigas ou novas não altera cadastro, gabarito nem histórico',()=>{
 const state=fresh();
 const old=[question(1,'LP','Língua Portuguesa','Assinale o antônimo adequado da palavra indicada.'),
  question(2,'IN','Informática','O que é ransomware?')];
 const exam=addExam(state,meta,old,{1:'A',2:'B'});
 recordAttempt(state,'usuario',state.questions[0].id,'A');
 const snapshot=JSON.stringify(state);
 const countBefore=subjectSummary(state.questions,qid=>state.exams.find(e=>e.id===qid),'202');
 assert.equal(countBefore.total.dentro,1);
 assert.equal(countBefore.total.fora,1);
 assert.equal(JSON.stringify(state),snapshot);
 const other=addExam(state,{title:'Outra prova',year:'2025',banca:'IBGP',orgao:'CMCJ'},
  [question(1,'MA','Matemática','Uma dívida tem 5% de desconto.')],{1:'C'});
 const countAfter=subjectSummary(state.questions,qid=>state.exams.find(e=>e.id===qid),'202');
 assert.equal(countAfter.total.dentro,2);
 assert.equal(state.exams[0].id,exam.id);
 assert.equal(other.questionIds.length,1);
 assert.equal(state.attempts.length,1);
 assert.equal(state.questions[0].answer,'A');
});

test('filtro por edital oferece somente Dentro do edital e Todas',()=>{
 assert.deepEqual(EDITAL_SCOPE_OPTIONS,[
  {value:'dentro',label:'Dentro do edital'},
  {value:'all',label:'Todas'}
 ]);
 assert.equal(normalizeEditalScope(undefined),'dentro');
 assert.equal(normalizeEditalScope('relevantes'),'dentro');
 assert.equal(normalizeEditalScope('pendente'),'dentro');
 assert.equal(normalizeEditalScope('fora'),'dentro');
 assert.equal(normalizeEditalScope('all'),'all');
});

test('Dentro do edital aceita todas as pendências; fora somente em Todas',()=>{
 const uncertain=question(9,'LP','Língua Portuguesa','Assinale a alternativa que representa a opção correta.');
 const confirmed=question(10,'LP','Língua Portuguesa','Qual é a classe de palavras do verbo destacado?');
 const outside=question(11,'IN','Informática','O que é firmware?');
 for(const cargo of ['202','505']){
  const pending=classifyForCargo(uncertain,meta,cargo);
  const valid=classifyForCargo(confirmed,meta,cargo);
  assert.equal(pending.status,'pendente');
  assert.equal(valid.status,'dentro');
  assert.equal(inEditalScope(pending,'dentro'),true);
  assert.equal(inEditalScope(valid,'dentro'),true);
  assert.equal(inEditalScope(pending,'all'),true);
 }
 const invalid=classifyForCargo(outside,meta,'202');
 assert.equal(invalid.status,'fora');
 assert.equal(inEditalScope(invalid,'dentro'),false);
 assert.equal(inEditalScope(invalid,'all'),true);
});


test('Todos: Português, RLM e demais disciplinas independem do cargo e do edital',()=>{
 assert.equal(STUDY_ALL,'all');
 assert.ok(ALL_STUDY_DISCIPLINES.some(x=>x.id==='RLM'));
 const cases=[
  {discipline:'Língua Portuguesa',disciplineCode:'LP',topic:'Ortografia'},
  {discipline:'Português',disciplineCode:'NC',topic:'Interpretação'},
  {discipline:'Raciocínio Lógico e Matemática',disciplineCode:'RL',topic:'Geral'},
  {discipline:'Matemática',disciplineCode:'MA',topic:'Porcentagem'},
  {discipline:'Raciocínio Lógico',disciplineCode:'RL',topic:'Conjuntos'},
  {discipline:'Informática',disciplineCode:'IN',topic:'Sistemas operacionais'},
  {discipline:'Conhecimentos Gerais',disciplineCode:'CG',topic:'Atualidades'},
  {discipline:'Legislação',disciplineCode:'LE',topic:'Lei Orgânica'},
  {discipline:'Conhecimentos específicos',disciplineCode:'CE',topic:'Segurança'},
  {discipline:'Informática',disciplineCode:'IN',topic:'Redes',originalQuestionId:'adaptada-legal'},
  {discipline:'Não classificada',disciplineCode:'NC',topic:'Geral'}
 ];
 assert.deepEqual(cases.slice(0,9).map(studyAllGroup),
  ['LP','LP','RLM','RLM','RLM','IN','CG','LE','CE']);
 assert.equal(studyAllGroup(cases[10]),'OTHER');
 assert.equal(filterStudyAllQuestions(cases).length,10);
 assert.equal(filterStudyAllQuestions(cases,'LP').length,2);
 assert.equal(filterStudyAllQuestions(cases,'RLM').length,3);
 assert.equal(filterStudyAllQuestions(cases,'RLM','Conjuntos').length,1);
 assert.equal(filterStudyAllQuestions(cases,'IN').length,1);
 assert.equal(filterStudyAllQuestions(cases,'CE').length,1);
});

test('parecer aprovado altera só a pertinência do edital daquele cargo, mantendo o original',()=>{
 const q=question(22,'RL','Raciocínio Lógico e Matemática',
  'Augusta fez um bolo cilíndrico com 10 cm de raio. Qual o volume?');
 const snapshot={...q,options:q.options.map(o=>({...o}))};
 const before505=classifyForCargo(q,meta,'505');
 const before202=classifyForCargo(q,meta,'202');
 assert.equal(before505.status,'pendente');
 approveEdictReview(q,{editalCargo:'505',status:'fora'});
 assert.equal(classifyForCargo(q,meta,'505').status,'fora');
 assert.equal(classifyForCargo(q,meta,'202').status,before202.status);
 assert.equal(q.stem,snapshot.stem);
 assert.deepEqual(q.options,snapshot.options);
 approveEdictReview(q,{editalCargo:'202',status:'dentro'});
 assert.equal(classifyForCargo(q,meta,'202').status,'dentro');
 assert.equal(classifyForCargo(q,meta,'505').status,'fora');
 assert.equal(classifyForCargo(q,meta,'505').reason,'Classificação revisada e aprovada.');
 assert.throws(()=>approveEdictReview(q,{editalCargo:'all',status:'fora'}),/inválido/);
 assert.throws(()=>approveEdictReview(q,{editalCargo:'202',status:'pendente'}),/inválido/);
 assert.deepEqual(q.editalReview,{'505':{status:'fora'},'202':{status:'dentro'}});
 assert.equal(before505.status,'pendente');
});

test('modo Todos nunca precisa de enquadramento ou revisão por cargo',()=>{
 const q=question(1,'LP','Língua Portuguesa','Assinale a opção correta.');
 q.editalReview={'202':{status:'fora'},'505':{status:'fora'}};
 assert.equal(filterStudyAllQuestions([q],'LP').length,1);
 assert.equal(filterStudyAllQuestions([q],'RLM').length,0);
});

test('SEMUSA cargo 240 consta separadamente do cargo 202 de Candeias',()=>{
 const semusa=CATALOGS['240'],candeias=CATALOGS['202'];
 assert.equal(semusa.cargo,'Auxiliar de Serviços de Saúde');
 assert.equal(candeias.cargo,'Auxiliar de Serviços Gerais');
 assert.match(semusa.edital,/SEMUSA/);
 assert.equal(semusa.sections.length,4);
 assert.equal(candeias.sections.length,3);
 assert.ok(semusa.sections.some(s=>s.id==='especificos'));
 assert.ok(!candeias.sections.some(s=>s.id==='especificos'));
});
test('itens comuns podem ser estudados nos dois cargos, mas SUS é específico da SEMUSA',()=>{
 const math=question(17,'RLM','Raciocínio Lógico/Matemático',
  'Pagou com sete notas de R$ 100,00 e deseja saber o troco da compra.');
 assert.equal(classifyForCargo(math,meta,'240').status,'dentro');
 assert.equal(classifyForCargo(math,meta,'202').status,'dentro');
 const sus=question(18,'CE','Conhecimentos Específicos',
  'Sobre a Lei Federal nº 8.080/1990 e princípios do SUS, assinale a correta.');
 const semusa=classifyForCargo(sus,meta,'240');
 assert.equal(semusa.status,'dentro');
 assert.equal(semusa.topicId,'especificos:11');
 assert.equal(classifyForCargo(sus,meta,'202').status,'fora');
 const ti=question(19,'IN','Informática','Configuração de switches e redes TCP/IP.');
 assert.equal(classifyForCargo(ti,meta,'240').status,'pendente');
 assert.match(classifyForCargo(ti,meta,'240').reason,/mais próximo|proximidade/);
});
test('notícias municipais e revisões não se misturam entre Candeias e SEMUSA',()=>{
 const camara=question(20,'CG','Conhecimentos Gerais',
  'Notícias do site da Câmara Municipal de Candeias do Jamari.');
 assert.equal(classifyForCargo(camara,meta,'240').status,'fora');
 const prefeitura=question(21,'CG','Conhecimentos Gerais',
  'Notícias do site da Prefeitura de Porto Velho/RO.');
 assert.equal(classifyForCargo(prefeitura,meta,'240').status,'dentro');
 assert.notEqual(classifyForCargo(prefeitura,meta,'240').topic,'Notícias do site da Câmara Municipal de Candeias do Jamari');
 const q=question(22,'CE','Conhecimentos Específicos','Conteúdo a conferir.');
 approveEdictReview(q,{editalCargo:'240',status:'dentro'});
 assert.equal(classifyForCargo(q,meta,'240').status,'dentro');
 assert.equal(classifyForCargo(q,meta,'202').status,'fora');
});
test('corrige apenas a expressão incorreta do troco em cédulas, sem alterar gabarito',()=>{
 const original='Qual será o valor exato do troco em cédulas que o servidor deverá receber após a transação?';
 const prepared={id:'p1',code:'Q2026ASG01017',stem:original,answer:'C',
  options:[{letter:'C',text:'R$ 176,00'}]};
 const unrelated={...prepared,id:'p2',code:'QOUTRO',stem:original};
 const state=normalizeState({...fresh(),questions:[prepared,unrelated]});
 assert.match(state.questions[0].stem,/troco que o servidor/);
 assert.doesNotMatch(state.questions[0].stem,/em cédulas/);
 assert.equal(state.questions[0].answer,'C');
 assert.deepEqual(state.questions[0].options,prepared.options);
 assert.equal(state.questions[1].stem,original);
});
