import {readdirSync,readFileSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';

const root=resolve(fileURLToPath(new URL('..',import.meta.url)));
const sourceDir=resolve(root,'data/import-professor-2026-12-05');
const statePath=resolve(root,'data/state.json');
const files=readdirSync(sourceDir).filter(name=>name.endsWith('.json')).sort();
if(files.length!==13)throw new Error(`Esperados 13 cadernos de professor; encontrados ${files.length}.`);
const exams=[],questions=[];
for(const file of files){
 const pack=JSON.parse(readFileSync(resolve(sourceDir,file),'utf8'));
 if(!pack.exam?.id||!Array.isArray(pack.questions))throw new Error('Pacote inválido: '+file);
 if(pack.questions.length!==pack.exam.questionIds.length)throw new Error('Quantidade de questões divergente: '+file);
 const ids=new Set(pack.questions.map(q=>q.id));
 if(pack.questions.some(q=>q.examId!==pack.exam.id||!ids.has(q.id)||!pack.exam.questionIds.includes(q.id)))throw new Error('Vínculo de questões inválido: '+file);
 exams.push(pack.exam);questions.push(...pack.questions);
}
if(exams.length!==13||questions.length!==540)throw new Error(`Importação incompleta: ${exams.length} provas; ${questions.length} questões.`);
if(new Set(questions.map(q=>q.id)).size!==540||new Set(questions.map(q=>q.code)).size!==540)throw new Error('IDs/códigos duplicados nos pacotes.');
const counts={};for(const q of questions)counts[q.status]=(counts[q.status]||0)+1;
if(counts.archived!==107||counts.annulled!==6||counts.active+counts['needs-review']+counts.annulled!==433)throw new Error('Triagem ou anulações não conferem.');
const state=JSON.parse(readFileSync(statePath,'utf8'));
const currentExams=new Set(state.exams.map(e=>e.id)),currentQs=new Set(state.questions.map(q=>q.id));
const matches=questions.filter(q=>currentQs.has(q.id));
if(matches.length===540&&exams.every(e=>currentExams.has(e.id))){console.log('13 provas e 540 questões já constam do banco; nenhum registro duplicado.');process.exit(0)}
if(matches.length||exams.some(e=>currentExams.has(e.id)))throw new Error('Importação parcial detectada; preservar dados para análise.');
const oldCodes=new Set(state.questions.map(q=>q.code));
if(questions.some(q=>oldCodes.has(q.code)))throw new Error('Colisão de código permanente com questão anterior.');
state.exams.push(...exams);state.questions.push(...questions);
writeFileSync(statePath,JSON.stringify(state,null,2)+'\n');
console.log(`Importadas ${exams.length} provas e ${questions.length} questões. Totais: ${state.exams.length} provas, ${state.questions.length} questões. Estado preexistente preservado.`);