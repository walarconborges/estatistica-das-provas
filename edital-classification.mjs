/**
 * Classificação por edital, calculada em memória a cada consulta.
 * Fonte: Anexo IV, Edital 01/2026, Câmara de Candeias do Jamari/RO.
 * Cargos 202 (fundamental) e 505 (superior). Sem alteração em data/state.json.
 * Títulos do catálogo de 505 preservam o resumo já existente do Anexo IV.
 * Reconhece equivalências por conteúdo; nome diferente NÃO significa "fora".
 */
import {PROGRAM_505} from './programa-candeias-505.mjs';
import {PROGRAM_A13,classifyA13} from './programa-ipam-a13.mjs?v=0.6.56';
import {PROGRAM_PROFESSOR,PROFESSOR_CARGO_ID,matchProfessorNewTopic,normalizeProfessorText} from './programa-semed-professor.mjs';
import {PROGRAM_SECRETARIA,SECRETARIA_CARGO_ID,matchSecretariaTopic,normalizeSecretariaText} from './programa-semed-secretaria.mjs';
export const CURRENT_CARGO_202='202', CURRENT_CARGO_505='505';
export const CARGO_202={
 id:'202', cargo:'Auxiliar de Serviços Gerais', level:'Ensino fundamental completo',
 edital:'Câmara Municipal de Candeias do Jamari/RO — Edital 01/2026',
 annex:'Anexo IV — Conteúdos Programáticos', pages:'1–2',
 sections:[
  {id:'portugues',title:'Português',pages:'1',topics:[
   'Compreensão e interpretação de textos','Tipologia e gêneros textuais','Coerência e coesão textual',
   'Formação e significação de palavras; sinônimos e antônimos','Ordem alfabética',
   'Sílaba: separação e classificação','Ortografia e acentuação','Tipos de frase','Pontuação',
   'Morfologia: classes de palavras','Sintaxe: estrutura da oração e do período e termos essenciais e acessórios'
  ]},
  {id:'matematica',title:'Matemática',pages:'1',topics:[
   'Operações básicas: adição, subtração, multiplicação e divisão','Potenciação e radiciação',
   'Números naturais e expressões numéricas','Problemas matemáticos','Regra de três',
   'Números primos, múltiplos, divisores, MDC e MMC','Operações básicas com polinômios',
   'Equações e sistemas de equações do 1º grau','Leitura de gráficos de colunas e tabelas',
   'Frações, números decimais e dízimas','Conversão de dias, horas, minutos e segundos',
   'Sistema de medidas','Porcentagem','Sistema de conjuntos','Sistema Monetário Brasileiro',
   'Sequências lógicas com números, letras e figuras'
  ]},
  {id:'gerais',title:'Conhecimentos Gerais',pages:'1–2',topics:[
   'Fatos políticos, econômicos e sociais dos últimos cinco anos',
   'Geografia, história, sociedade, economia, política e estatísticas do Brasil, Rondônia e município',
   'Cidadania e símbolos nacionais, estaduais e municipais',
   'Atualidades: economia, meio ambiente, justiça, segurança, saúde, educação e cultura',
   'Atualidades: esportes, turismo, religião, qualidade de vida e ciência e tecnologia',
   'Realidade histórica, geográfica, cultural, econômica e socioambiental de Rondônia',
   'Notícias do site da Câmara Municipal de Candeias do Jamari'
  ]}
 ]
};

/** SEMUSA Porto Velho/RO, Edital 25/2026, Anexo IV, Retificação nº 01.
 * Os assuntos comuns são compartilhados com o ensino fundamental, mas
 * o edital e os Conhecimentos Específicos não se confundem com Candeias.
 */
export const CARGO_240={
 id:'240',cargo:'Auxiliar de Serviços de Saúde',level:'Ensino fundamental completo',
 edital:'SEMUSA — Prefeitura de Porto Velho/RO — Edital nº 25/2026, Retificação nº 01',
 annex:'Anexo IV — Conteúdos Programáticos, Retificação nº 01',pages:'1–2',
 sections:[
  {...CARGO_202.sections[0],topics:[...CARGO_202.sections[0].topics]},
  {...CARGO_202.sections[1],topics:[...CARGO_202.sections[1].topics]},
  {id:'gerais',title:'Conhecimentos Gerais',pages:'1',topics:[
   ...CARGO_202.sections[2].topics.slice(0,6),
   'Notícias do site da Prefeitura de Porto Velho/RO'
  ]},
  {id:'especificos',title:'Conhecimentos Específicos — Saúde',pages:'2',topics:[
   'Atendimento ao público e ética no serviço público',
   'Higiene, limpeza, organização e desinfecção de ambientes de saúde',
   'Manejo e descarte de resíduos de serviços de saúde',
   'Noções básicas de primeiros socorros',
   'Segurança e saúde no trabalho: EPIs',
   'Sistema Único de Saúde: princípios, diretrizes, atribuições e competências',
   'Promoção e proteção da saúde',
   'Política Nacional de Atenção Básica',
   'Vigilância em Saúde',
   'Organização da Atenção Básica em Saúde',
   'Prevenção, promoção da saúde e vigilância sanitária',
   'Leis federais nº 8.080/1990 e nº 8.142/1990'
  ]}
 ]
};
export const CATALOGS=Object.freeze({
 'A13':PROGRAM_A13,
 '202':CARGO_202,
 '240':CARGO_240,
 '505':{...PROGRAM_505,id:'505',cargo:PROGRAM_505.cargo,pages:'4–5 e 7'},
 [PROFESSOR_CARGO_ID]:PROGRAM_PROFESSOR,
 [SECRETARIA_CARGO_ID]:PROGRAM_SECRETARIA
});
export const FOCUS_CARGOS=Object.freeze([PROFESSOR_CARGO_ID,SECRETARIA_CARGO_ID,'240']);
export const DEFAULT_CARGO='A13';
export const currentCatalog=id=>CATALOGS[String(id)]||CATALOGS[DEFAULT_CARGO];
/** Modo transversal: só considera as disciplinas ORIGINAIS da prova.
 * Não cria um edital fictício nem aplica normas locais de Candeias.
 */
export const STUDY_ALL='all';
export const STUDY_CANDEIAS='candeias';
export const ALL_STUDY_DISCIPLINES=Object.freeze([
 {id:'LP',label:'Língua Portuguesa'},
 {id:'RLM',label:'Raciocínio Lógico/Matemático'},
 {id:'IN',label:'Informática'},
 {id:'CG',label:'Conhecimentos Gerais e Atualidades'},
 {id:'LE',label:'Legislação e Direito'},
 {id:'CE',label:'Conhecimentos Específicos'},
 {id:'OTHER',label:'Outras disciplinas / não classificadas'}
]);
const normGeneral=x=>String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase();
export function studyAllGroup(q){
 const code=normGeneral(q?.disciplineCode),text=normGeneral(q?.discipline);
 if(code==='LP'||/PORTUGUES/.test(text))return 'LP';
 if(['MA','RL','RLM'].includes(code)||/MATEMATICA|RACIOCINIO LOGICO|RACIOCINIO LOGICO\/MATEMATICO/.test(text))return 'RLM';
 if(code==='IN'||/INFORMATICA|TECNOLOGIA DA INFORMACAO/.test(text))return 'IN';
 if(['CG','HI','GE'].includes(code)||/CONHECIMENTOS GERAIS|ATUALIDADES|GEOGRAFIA|HISTORIA/.test(text))return 'CG';
 if(['LE','DA','DC'].includes(code)||/LEGISLACAO|DIREITO ADMINISTRATIVO|DIREITO CONSTITUCIONAL/.test(text))return 'LE';
 if(code==='CE'||/CONHECIMENTOS ESPECIFICOS/.test(text))return 'CE';
 return 'OTHER';
}

/** Múltiplas seleções inclusivas; vazio significa todos. */
export function selectedValues(value){
 const raw=Array.isArray(value)?value:typeof value==='string'?[value]:[];
 return [...new Set(raw.map(v=>String(v||'').trim()).filter(Boolean))];
}
export function filterStudyAllQuestions(questions,disciplines='',topics=''){
 const ds=selectedValues(disciplines),ts=selectedValues(topics);
 return questions.filter(q=>!q.originalQuestionId&&(!ds.length||ds.includes(studyAllGroup(q)))&&(!ts.length||ts.includes(q.topic)));
}
export function integratedTopicOptions(questions,disciplines=[]){
 const ds=selectedValues(disciplines);
 return [...new Set(questions.filter(q=>!q.originalQuestionId&&(!ds.length||ds.includes(studyAllGroup(q))))
  .map(q=>q.topic).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'pt-BR')).map(x=>({id:x,label:x}));
}
export function candeiasDisciplineOptions(){
 const list=[],seen=new Set();
 for(const cargo of ['505','202'])for(const sec of currentCatalog(cargo).sections){
  if(!seen.has(sec.id)){list.push({id:sec.id,label:sec.title});seen.add(sec.id);}
 }
 return list;
}
export function candeiasTopicOptions(){
 return ['505','202'].flatMap(cargo=>allTopics(cargo).map(x=>({...x,
  id:cargo+':'+x.id,cargo,label:'Cargo '+cargo+' — '+x.title})));
}

export const allTopics=id=>currentCatalog(id).sections.flatMap(section=>
 section.topics.map((title,index)=>({
  id:section.id+':'+index,sectionId:section.id,discipline:section.title,
  title,pages:section.pages
 })));
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'')
 .toUpperCase().replace(/[^A-Z0-9]+/g,' ').replace(/\s+/g,' ').trim();
const rx=(...expressions)=>expressions.map(x=>new RegExp(x,'i'));
const rx202={
 portugues:[
  rx('INTERPRETA[CÇ][ÃA]O','COMPREENS[ÃA]O (?:DO )?TEXTO','IDEIA CENTRAL','INFER[EÊ]NCIA','SENTIDO DO TEXTO','COM BASE NO TEXTO','DE ACORDO COM O TEXTO','CONFORME O TEXTO','SEGUNDO O TEXTO','TEXTO [0-9]+','INFORMA[CÇ][ÕO]ES (?:IMPL[IÍ]CITAS|EXPL[IÍ]CITAS)'),
  rx('G[EÊ]NEROS? TEXTUA','TIPOLOGIA','TIPOS? DE TEXTO','NARRATIV','DISSERTATIV','INJUNTIV','TIRINH','CHARGE','EDITORIAL','NOT[IÍ]CIA','OF[IÍ]CIO','ATA DE REUNI[ÃA]O','MEMORANDO','REDA[CÇ][ÃA]O OFICIAL'),
  rx('COES[ÃA]O','COER[EÊ]NCIA','CONECTIV','REFERENCIA[CÇ][ÃA]O','ELEMENTOS DE LIGA[CÇ][ÃA]O','PROGRESS[ÃA]O TEXTUAL'),
  rx('SIN[ÔO]NIM','ANT[ÔO]NIM','SIGNIFICADO','SIGNIFICA[CÇ][ÃA]O','SEM[ÂA]NTIC','FORMA[CÇ][ÃA]O DE PALAVRAS','PREFIX','SUFIX','DERIVA[CÇ][ÃA]O'),
  rx('ORDEM ALFAB[EÉ]TICA','ALFABETIZA[CÇ][ÃA]O'),
  rx('S[IÍ]LAB','DIVIS[ÃA]O SIL[AÁ]BICA','SEPARA[CÇ][ÃA]O SIL[AÁ]BICA'),
  rx('ORTOGRAF','ACENTUA[CÇ][ÃA]O','GRAFIA CORRETA','ESCRITA CORRETA'),
  rx('TIPOS? DE FRASE','INTERROGATIV','EXCLAMATIV','DECLARATIV','IMPERATIV'),
  rx('PONTUA[CÇ][ÃA]O','V[IÍ]RGUL','DOIS.PONTOS','PONTO.E.V[IÍ]RGULA','TRAVESS[ÃA]O'),
  rx('CLASSES? DE PALAVRAS','MORFOLOG','VERB','PRONOM','SUBSTANTIV','ADJETIV','ADV[EÉ]RB','PREPOSI[CÇ][ÃA]O','CONJUN[CÇ][ÃA]O','ARTIGO DEFINIDO','SUJEITO OCULTO'),
  rx('SINTAX','SUJEITO','PREDICAD','ORA[CÇ][ÃA]O','PER[IÍ]ODO COMPOSTO','TERMOS? ESSENCIAIS','COMPLEMENTO NOMINAL','OBJETO DIRETO','OBJETO INDIRETO','CONCORD[ÂA]NCIA','REG[EÊ]NCIA')
 ],
 matematica:[
  rx('ADI[CÇ][ÃA]O','SUBTRA[CÇ][ÃA]O','MULTIPLICA[CÇ][ÃA]O','DIVIS[ÃA]O','SOMA','PRODUTO','QUOCIENTE'),
  rx('POT[EÊ]NCIA','RADICIA[CÇ][ÃA]O','RAIZ QUADRADA','EXPONEN'),
  rx('N[ÚU]MEROS? NATURAIS','EXPRESS[ÃA]O NUM[EÉ]RICA','EXPRESS[ÕO]ES NUM[EÉ]RICAS','ORDEM DAS OPERA[CÇ][ÕO]ES'),
  rx('PROBLEMA','SITUA[CÇ][ÃA]O.PROBLEMA','CALCULE','QUANTOS','QUANTAS','TOTAL DE'),
  rx('REGRA DE TR[EÊ]S','PROPOR[CÇ][ÃA]O','GRANDEZAS PROPORCIONAIS'),
  rx('DIVISORES','M[ÚU]LTIPLOS','N[ÚU]MEROS? PRIMOS','FATORA[CÇ][ÃA]O','MDC','MMC'),
  rx('POLIN[ÔO]M','MON[ÔO]M'),
  rx('EQUA[CÇ][ÃA]O','SISTEMA DE EQUA[CÇ][ÕO]ES','INC[ÓO]GNITA','PRIMEIRO GRAU'),
  rx('GR[AÁ]FIC','TABELA DE DADOS','COLUNAS','LEITURA DE DADOS','INTERPRETA[CÇ][ÃA]O DE DADOS'),
  rx('FRA[CÇ][ÃA]O','FRA[CÇ][ÕO]ES','DECIMAIS','D[IÍ]ZIMA','N[ÚU]MERO DECIMAL'),
  rx('HORA','MINUTO','SEGUNDO','DIAS','TEMPO TRANSCORRIDO','CONVERS[ÃA]O DE TEMPO'),
  rx('METRO','CENT[IÍ]METRO','QUIL[ÔO]METRO','LITRO','GRAMAS?','MEDIDAS','[ÁA]REA','VOLUME'),
  rx('PORCENT','PERCENT','DESCONTO','TAXA DE','%'),
  rx('CONJUNTO','UNI[ÃA]O','INTERSE[CÇ][ÃA]O','PERTIN[EÊ]NCIA'),
  rx('REAL','CENTAVOS','MOEDAS','C[EÉ]DULAS','SISTEMA MONET[AÁ]RIO','TROCO','NOTAS DE','VALOR DA COMPRA','MONTANTE EM ESP[EÉ]CIE'),
  rx('SEQU[EÊ]NCIA','PADR[ÃA]O L[ÓO]GICO','PR[ÓO]XIMO N[ÚU]MERO','FIGURAS?','LETRAS?')
 ],
 gerais:[
  rx('ELEI[CÇ][ÕO]ES','PRESIDENTE','CONGRESSO','ECONOMIA','INFLA[CÇ][ÃA]O','PANDEMIA','POL[IÍ]TICA'),
  rx('GEOGRAF','HIST[ÓO]R','ROND[ÔO]NIA','BRASIL','CANDEIAS','AMAZ[ÔO]NIA','POPULA[CÇ][ÃA]O','TERRIT[ÓO]RIO','IBGE','ESTAT[IÍ]STIC'),
  rx('CIDADANIA','BANDEIRA','HINO','BRAS[ÃA]O','S[IÍ]MBOLOS'),
  rx('MEIO AMBIENTE','CLIM[AÁ]TIC','MIGRA[CÇ][ÃA]O','SUSTENTABIL','SA[ÚU]DE','SEGURAN[CÇ]A P[ÚU]BLICA','EDUCA[CÇ][ÃA]O','JUSTI[CÇ]A','CULTURA','MUDAN[CÇ]AS CLIM'),
  rx('ESPORTE','TURISMO','RELIGI[ÃA]O','QUALIDADE DE VIDA','CI[EÊ]NCIA','TECNOLOGIA','INTELIG[EÊ]NCIA ARTIFICIAL'),
  rx('ROND[ÔO]NIA','PORTO VELHO','MADEIRA','AMAZ[ÔO]NIA','SOCIOAMBIENT'),
  rx('C[ÂA]MARA MUNICIPAL DE CANDEIAS','NOT[IÍ]CIAS? DA C[ÂA]MARA')
 ]
};
const rx505={
 portugues:[
  rx('INTERPRETA[CÇ][ÃA]O','COMPREENS[ÃA]O','IDEIA CENTRAL','INFER[EÊ]NCIA','SEGUNDO O TEXTO','CONFORME O TEXTO','COM BASE NO TEXTO','DE ACORDO COM O TEXTO','TEXTO [0-9]+','G[EÊ]NEROS? TEXTUA','TIPOS? DE TEXTO','CHARGE','TIRINH','EDITORIAL','OF[IÍ]CIO','MEMORANDO','ATA DE REUNI[ÃA]O'),
  rx('VARIA[CÇ][ÃA]O LINGU[IÍ]STICA','DISCURSO DIRETO','DISCURSO INDIRETO','REGISTRO FORMAL','REGISTRO INFORMAL'),
  rx('COES[ÃA]O','COER[EÊ]NCIA','ARGUMENTA[CÇ][ÃA]O','OPERADORES ARGUMENTATIVOS','PROGRESS[ÃA]O TEXTUAL'),
  rx('FORMA[CÇ][ÃA]O DE PALAVRAS','PREFIX','SUFIX','CLASSES? DE PALAVRAS','PRONOM','SUBSTANTIV','ADJETIV','VERB','ADV[EÉ]RB','CONJUN[CÇ][ÃA]O'),
  rx('SINTAX','ORA[CÇ][ÃA]O','PER[IÍ]ODO COMPOSTO','SUJEITO','PREDICAD','CONCORD[ÂA]NCIA','REG[EÊ]NCIA'),
  rx('PRONOMES? RELATIVOS','PRONOMES? OBL[IÍ]QUOS','COLOCA[CÇ][ÃA]O PRONOMINAL','PR[ÓO]CLISE','MES[ÓO]CLISE','[ÊE]NCLISE'),
  rx('CRASE','PONTUA[CÇ][ÃA]O','V[IÍ]RGUL','ORTOGRAF','ACENTUA[CÇ][ÃA]O','GRAFIA CORRETA')
 ],
 raciocinio:[
  rx('PROPOSI[CÇ][ÃA]O','CONECTIV','IMPLICA[CÇ][ÃA]O','EQUIVAL[EÊ]NCIA L[ÓO]GICA','TABELA.VERDADE','ARGUMENTO V[AÁ]LIDO','NEGA[CÇ][ÃA]O'),
  rx('CONJUNTO','SUBCONJUNTO','PERTIN[EÊ]NCIA','UNI[ÃA]O','INTERSE[CÇ][ÃA]O'),
  rx('ADI[CÇ][ÃA]O','SUBTRA[CÇ][ÃA]O','MULTIPLICA[CÇ][ÃA]O','DIVIS[ÃA]O','POT[EÊ]NCIA','RADICIA[CÇ][ÃA]O','DECIMAIS','VALOR ABSOLUTO','M[ÓO]DULO DE'),
  rx('N[ÚU]MEROS? NATURAIS','FATORES? PRIMOS','M[ÚU]LTIPLOS','DIVISORES','MDC','MMC'),
  rx('VERDADES? E MENTIRAS','SEQU[EÊ]NCIA','PADR[ÃA]O L[ÓO]GICO','S[ÉE]RIE NUM[EÉ]RICA'),
  rx('COMBINA[CÇ][ÃA]O','ARRANJO','PERMUTA[CÇ][ÃA]O','PROBABILIDADE','CONTAGEM','ESCOLHER','COMISS[ÃA]O','COMISS[ÕO]ES','POSSIBILIDADES')
 ],
 'informatica-basica':[
  rx('WINDOWS 10','EXPLORADOR DE ARQUIVOS','WINDOWS EXPLORER','PASTAS','[ÁA]REA DE TRABALHO','BARRA DE TAREFAS','COMPARTILHAMENTO'),
  rx('INTERNET','INTRANET','NAVEGADOR','CHROME','FIREFOX','EDGE','MECANISMO DE BUSCA','HTTP','HTTPS','URL'),
  rx('INTELIG[EÊ]NCIA ARTIFICIAL','ASSISTENTE VIRTUAL','AUTOMA[CÇ][ÃA]O DE TAREFAS','RECURSOS INTELIGENTES'),
  rx('MICROSOFT 365','WORD','EXCEL','POWERPOINT','TEAMS','OUTLOOK','PLANILHA','APRESENTA[CÇ][ÃA]O'),
  rx('SEGURAN[CÇ]A DA INFORMA[CÇ][ÃA]O','V[IÍ]RUS','MALWARE','PHISHING','RANSOMWARE','SENHA','CRIPTOGRAF','GOLPE DIGITAL'),
  rx('BACKUP','C[ÓO]PIA DE SEGURAN[CÇ]A','RECUPERA[CÇ][ÃA]O DE DADOS','CONTING[EÊ]NCIA'),
  rx('REDE DE COMPUTADORES','PROTOCOLO','TCP','IP','SWITCH','ROTEADOR','HARDWARE','SOFTWARE','PROCESSADOR','MEM[ÓO]RIA RAM','BIOS','CPU')
 ],
 legislacao:[
  rx('LEI ORG[ÂA]NICA','LEI ORG[ÂA]NICA DO MUNIC[IÍ]PIO'),
  rx('RESOLU[CÇ][ÃA]O.{0,30}0*01.{0,15}CMCJ','RESOLU[CÇ][ÃA]O.{0,20}0*01.93'),
  rx('RESOLU[CÇ][ÃA]O.{0,30}173.{0,15}CMCJ','RESOLU[CÇ][ÃA]O.{0,25}173.2025')
 ],
 gerais:rx202.gerais,
 especificos:[
  rx('INTERNET','URL','LINK','SITES?','PORTAIS?','INTRANET','EXTRANET','NAVEGADOR','E.MAIL','CORREIO ELETR[ÔO]NICO','MECANISMO DE BUSCA','GOOGLE','BING'),
  rx('HARDWARE','PERIF[EÉ]RICO','RAM','ROM','MEM[ÓO]RIA','CACHE','DRIVER','CPU','BARRAMENTO','CLOCK'),
  rx('USB','HDMI','THUNDERBOLT','BIOS','UEFI','SETUP','ARMAZENAMENTO','MONTAGEM','MANUTEN[CÇ][ÃA]O','IMPRESSORA'),
  rx('MALWARE','RANSOMWARE','PHISHING','ANTIV[IÍ]RUS','V[IÍ]RUS','SEGURAN[CÇ]A DA INFORMA[CÇ][ÃA]O'),
  rx('WINDOWS','SISTEMA OPERACIONAL','ARQUIVOS','PASTAS','SOFTWARE','COMPARTILHAMENTO','BACKUP'),
  rx('REDE','SWITCH','ROTEADOR','ENDERE[CÇ]AMENTO IP','PROTOCOLO','TCP','M[ÁA]SCARA DE REDE','SUB.REDE','TOPOLOGIA','DNS','DHCP'),
  rx('WORD','EXCEL','POWERPOINT','ACCESS','PLANILHA','GR[AÁ]FIC'),
  rx('SOFTWARE LIVRE','LINUX','LIBREOFFICE','COMANDOS? LINUX'),
  rx('ALGORITMO','PROGRAMA[CÇ][ÃA]O ESTRUTURADA','TIPOS? DE DADOS','VETOR','MATRIZ','ESTRUTURAS? DE REPETI[CÇ][ÃA]O','PONTEIRO','FUN[CÇ][ÕO]ES'),
  rx('COMPILADOR','IDE','AMBIENTE DE DESENVOLVIMENTO','PROTOTIPA[CÇ][ÃA]O','DESENVOLVIMENTO DE SISTEMAS'),
  rx('ORIENTA[CÇ][ÃA]O A OBJETOS','CLASSES?','HERAN[CÇ]A','POLIMORFISMO','SOBRECARGA','ENCAPSULAMENTO','OBJETOS','AGREGA[CÇ][ÃA]O'),
  rx('LGPD','13[ .]?709','PROTE[CÇ][ÃA]O DE DADOS PESSOAIS','DADOS PESSOAIS','CONTROLADOR DE DADOS')
 ]
};
const matchAny=(patterns,text)=>patterns?.some(pattern=>pattern.test(text))||false;
function sectionFor(q,exam,cargo){
 const discipline=norm(q.discipline),code=norm(q.disciplineCode);
 const stem=norm([q.stem,q.heading,(q.contextText||'').slice(0,350)].join(' '));
 // Usar a disciplina da prova evita confundir texto-base jurídico em Português
 // com disciplina de Legislação. Assuntos específicos só são inferidos se pertinentes.
 if(code==='LP'||/LINGUA PORTUGUESA|PORTUGUES/.test(discipline))return 'portugues';
 if(cargo==='202'){
  if(code==='MA'||code==='RL'||code==='RLM'||/MATEMATICA|RACIOCINIO LOGICO/.test(discipline))return 'matematica';
  if(code==='CG'||/CONHECIMENTOS GERAIS|ATUALIDADES|HISTORIA|GEOGRAFIA/.test(discipline))return 'gerais';
  return null;
 }
 if(code==='RL'||code==='MA'||code==='RLM'||/RACIOCINIO LOGICO|MATEMATICA/.test(discipline))return 'raciocinio';
 if(/\bLGPD\b|13\.?709|LEI GERAL DE PROTECAO DE DADOS/.test(stem))return 'especificos';
 if(code==='LE'||/LEGISLACAO|DIREITO ADMINISTRATIVO|DIREITO CONSTITUCIONAL/.test(discipline))return 'legislacao';
 if(code==='CG'||/CONHECIMENTOS GERAIS|ATUALIDADES|HISTORIA|GEOGRAFIA/.test(discipline))return 'gerais';
 if(code==='IN'||/INFORMATICA|TECNOLOGIA DA INFORMACAO/.test(discipline))return 'especificos';
 if(code==='CE'||/CONHECIMENTOS ESPECIFICOS/.test(discipline)){
  return matchAny(rx505.especificos.flat(),' '+stem+' ')?'especificos':null;
 }
 // Matéria não identificada: procurar conceitos explícitos, sem supor que
 // toda legislação, informática e matemática seja relevante para os dois cargos.
 if(matchAny(rx505.especificos.flat(),stem))return 'especificos';
 return null;
}
const foreignLocalLaw=t=>/\bBRUSQUE\b|\bVOTORANTIM\b|\bPORTO VELHO\b|\bARIQUEMES\b|\bJI PARANA\b/.test(t);
const candeiasLaw=t=>/\bCANDEIAS DO JAMARI\b|\bCMCJ\b/.test(t);
const municipalLaw=t=>/LEI (?:COMPLEMENTAR )?MUNICIPAL|LEI ORGANICA|REGIMENTO INTERNO|ESTATUTO DOS SERVIDORES|PLANO DE CARGOS|RESOLUCAO [N0-9]/.test(t);
function inferClassificationForCargo(q,exam,cargoId='505'){
 const cargo=String(cargoId)==='202'?'202':'505',catalog=currentCatalog(cargo);
 const sectionId=sectionFor(q,exam,cargo);
 const stem=norm([q.stem,q.options?.map(o=>o.text).join(' ')||'',q.heading].join(' '));
 const lawText=norm([q.stem,q.contextText,q.heading].join(' '));
 const denied=(reason='Assunto não previsto para este cargo.')=>({
  cargoId:cargo,status:'fora',statusLabel:'Fora do edital',
  discipline:'Fora do edital',topic:'Fora do edital',topicId:'',reason
 });
 const pending=(name,reason='Aguardar conferência do assunto correspondente.')=>({
  cargoId:cargo,status:'pendente',statusLabel:'A conferir',discipline:name,
  topic:'A conferir',topicId:'',reason
 });
 // A disciplina de conhecimentos específicos de cargos da área da saúde
 // não corresponde à de Analista de Tecnologia e Informática.
 const examOrigin=norm([exam?.title,exam?.cargo].join(' '));
 if(cargo==='505'&&norm(q?.disciplineCode)==='CE'&&
    /\b(?:SAUDE|ENFERMAGEM|HOSPITALAR|VIGILANCIA SANITARIA)\b/.test(examOrigin)&&
    !/\bANALISTA DE (?:TECNOLOGIA|INFORMATICA)\b/.test(examOrigin))
  return denied('Conhecimentos específicos de cargo da área da saúde não pertencem ao programa de Analista de Tecnologia e Informática.');
 if(cargo==='202'&&q.originalQuestionId)return denied('Adaptação de legislação não integra o cargo 202.');
 if(!sectionId)return denied('Disciplina ou conteúdo não consta do programa do cargo '+cargo+'.');
 const section=catalog.sections.find(s=>s.id===sectionId);
 if(!section)return denied();
 // Simulado autoral dedicado exclusivamente ao tópico de notícias da Câmara
 // de Candeias do Jamari. A menção à cidade não equivale a geografia geral.
 if(sectionId==='gerais'&&q?.sourceType==='chatgpt-cmcj-news-simulado'&&q?.newsSource==='cmcj-ro'){
  const index=section.topics.length-1;
  return {cargoId:cargo,status:'dentro',statusLabel:'Dentro do edital',
   discipline:section.title,topic:section.topics[index],topicId:'gerais:'+index,
   reason:'Simulado autoral do tópico de notícias do site da Câmara de Candeias do Jamari.'};
 }

 if(sectionId==='gerais'&&q?.sourceType==='chatgpt-cmcj-news-simulado'&&q?.newsSource==='sintero-ro'){
  return {cargoId:cargo,status:'dentro',statusLabel:'Dentro do edital',
   discipline:section.title,topic:section.topics[0],topicId:'gerais:0',
   reason:'Notícia de atualidades locais publicada pelo SINTERO, não pelo site da Câmara.'};
 }
 if(sectionId==='gerais'&&['chatgpt-candeias-hg-simulado','simulado-autoral-candeias-hg'].includes(q?.sourceType)){
  return {cargoId:cargo,status:'dentro',statusLabel:'Dentro do edital',
   discipline:section.title,topic:section.topics[1],topicId:'gerais:1',
   reason:'História e Geografia de Candeias do Jamari: assunto do Anexo IV.'};
 }
 if(cargo==='505'&&sectionId==='legislacao'){
  if(q.originalQuestionId){
   const a=q.adaptation||{};
   if(a.verifiedAnswer===q.answer&&a.sourceArticle&&a.sourceUrl&&
    a.target==='candeias-do-jamari-ro'&&(a.autoGenerated||a.approved)){
    return {cargoId:cargo,status:'dentro',statusLabel:'Dentro do edital',
     discipline:section.title,topic:'Legislação municipal adaptada e fundamentada',
     topicId:'legislacao:2',reason:'Adaptação com fundamento declarado'};
   }
   return pending(section.title,'Adaptação ainda não comprovada.');
  }
  if(foreignLocalLaw(lawText))return denied('Regra municipal de outro ente não equivale automaticamente à de Candeias.');
  const origin=norm([exam?.orgao,exam?.title].join(' '));
  // Candeias/MG é município distinto de Candeias do Jamari/RO.
  // Não basta encontrar "Lei Orgânica" para enquadrar uma norma local alheia.
  const foreignMunicipalOrigin=/\b(?:BRUSQUE|VOTORANTIM|PORTO VELHO|ARIQUEMES|JI PARANA|CANDEIAS MG|CANDEIAS BA)\b/.test(origin);
  const sourceMunicipalMatter=municipalLaw(lawText)||
   /\b(?:PROCESSO LEGISLATIVO MUNICIPAL|RECRUTAMENTO DE CARGOS EM COMISSAO|REGIME JURIDICO MUNICIPAL|LEI [0-9]{1,4} [0-9]{4})\b/.test(lawText);
  if(foreignMunicipalOrigin&&sourceMunicipalMatter&&!candeiasLaw(lawText))
   return denied('Questão de legislação municipal de outro município: não equivale à legislação de Candeias do Jamari/RO.');
  if(municipalLaw(lawText)&&!candeiasLaw(lawText)&&
    !/LEI ORGANICA DO MUNICIPIO/.test(lawText))return pending(section.title,
     'Sem identificação inequívoca da norma municipal exigida pelo edital.');
 }
 if(cargo==='202'&&sectionId==='matematica'&&
  /L[ÓO]GICA PROPOSICIONAL|PROPOSI[CÇ][ÃA]O|TABELA VERDADE|AN[AÁ]LISE COMBINAT[ÓO]RIA|PROBABILIDADE|DERIVADA|INTEGRAL/.test(stem))
  return denied('Tema de raciocínio avançado não expresso no programa de Matemática do cargo 202.');
 if(cargo==='505'&&sectionId==='raciocinio'&&
  /GEOMETRIA ANAL[IÍ]TICA|TRIGONOMETRIA|C[AÁ]LCULO DIFERENCIAL/.test(stem))
  return denied('Assunto matemático não contemplado no programa do cargo 505.');
 const matcher=(cargo==='202'?rx202:rx505)[sectionId]||[];
 // Para Português e Matemática, uma mesma ideia pode ter redações diversas:
 // explicitamos equivalências sem exigir que a frase do edital seja idêntica.
 const indexes=[];
 for(let i=0;i<section.topics.length;i++){
  if(matchAny(matcher[i],stem))indexes.push(i);
 }
 if(indexes.length){
  const idx=indexes[0],title=section.topics[idx];
  return {cargoId:cargo,status:'dentro',statusLabel:'Dentro do edital',
   discipline:section.title,topic:title,topicId:sectionId+':'+idx,
   reason:'Correspondência conceitual ou terminológica com o Anexo IV.'};
 }
 if(sectionId==='legislacao')return denied('Lei não incluída nas normas municipais exigidas.');
 return pending(section.title,'Disciplina prevista, mas o subassunto exige conferência por equivalência.');
}
/**
 * Catálogo de Professor — blocos compartilhados reutilizam a classificação
 * do cargo 505. Só as lacunas de RLM, legislação educacional e pedagogia
 * recebem correspondências novas. Nunca reescreve a questão original.
 */
/** Evita que rótulos genéricos de escola/educação camuflem rotinas da secretaria. */
function exclusiveSchoolOfficeMatter(q,exam){
 const origin=normalizeProfessorText([exam?.cargo,exam?.title].join(' '));
 if(!/SECRETARIA ESCOLAR|SECRETARIO ESCOLAR|AGENTE DE APOIO ESCOLAR/.test(origin))return false;
 if(!['CE','LE','OTHER'].includes(studyAllGroup(q)))return false;
 const text=normalizeProfessorText([q?.stem,q?.heading].join(' '));
 const office=/SECRETARI[AO] ESCOLAR|AGENTE DE SECRETARIA|SECRETARIA DA ESCOLA|SETOR DE SECRETARIA|ARQUIVAMENTO|ARQUIVO(?:S)? ESCOLAR|ARQUIVO(?:S)? DE DOCUMENTOS|ARQUIVO PERMANENTE|ARQUIVO CORRENTE|ARQUIVO INTERMEDIARIO|ESCRITURACAO|HISTORICO ESCOLAR|DOCUMENTACAO ESCOLAR|DOCUMENTO(?:S)? ESCOLAR(?:ES)?|CERTIDAO DE NASCIMENTO|DECLARACAO ESCOLAR|EXPEDICAO DE DOCUMENTOS|CONTROLE DE DOCUMENTOS|REGISTRO DE DOCUMENTOS|TRANSFERENCIA ESCOLAR|PROTOCOLO DE DOCUMENTOS|LIVRO DE MATRICULA|ATENDIMENTO TELEFONICO|REDACAO OFICIAL|MEMORANDO|ALMOXARIFADO|ADMINISTRACAO DE MATERIAIS|SUPRIMENTO DE MATERIAIS|AQUISICAO DE BENS|GESTAO DE ESTOQUE/;
 if(office.test(text))return true;
 const officeTopic=/ESCRITURACAO|ARQUIVO E DOCUMENTACAO|ROTINAS DE SECRETARIA ESCOLAR|MATERIAIS E RECURSOS DA ESCOLA|COMUNICACAO E REDACAO OFICIAL/.test(normalizeProfessorText(q?.topic));
 const teacherEvidence=/\b(?:LDB|ECA|BNCC|FUNDEB|PPP)\b|LEI DE DIRETRIZES E BASES|ESTATUTO DA CRIANCA E DO ADOLESCENTE|DIRETRIZES CURRICULARES|PEDAGOGI|APRENDIZAGEM|ALFABETIZACAO|LETRAMENTO|CURRICULO|DIDATICA|INCLUSAO ESCOLAR|EDUCACAO INCLUSIVA|GESTAO DEMOCRATICA/;
 return officeTopic&&!teacherEvidence.test(text);
}
function inferProfessorClassification(q,exam){
 const cargo=PROFESSOR_CARGO_ID,catalog=currentCatalog(cargo);
 const denied=(reason='Disciplina ou assunto não previsto no edital do Professor Nível II.')=>({
  cargoId:cargo,status:'fora',statusLabel:'Fora do edital',
  discipline:'Fora do edital',topic:'Fora do edital',topicId:'',reason
 });
 const pending=(sectionId,reason='Disciplina prevista; assunto exige conferência.')=>{
  const section=catalog.sections.find(s=>s.id===sectionId);
  return {cargoId:cargo,status:'pendente',statusLabel:'A conferir',
   discipline:section?.title||'A conferir',topic:'A conferir',topicId:'',reason};
 };
 const inside=(sectionId,idx,reason)=>{
  const section=catalog.sections.find(s=>s.id===sectionId);
  if(!section||!section.topics[idx])return pending(sectionId);
  return {cargoId:cargo,status:'dentro',statusLabel:'Dentro do edital',
   discipline:section.title,topic:section.topics[idx],
   topicId:sectionId+':'+idx,
   reason:reason||'Correspondência conceitual com o Anexo IV da SEMED Porto Velho.'};
 };
 // A questão derivada para LEGISLAÇÃO DE CANDEIAS não pode ser aproveitada
 // automaticamente em Porto Velho. As originais continuam disponíveis.
 if(q?.originalQuestionId)return denied('Adaptação destinada a Candeias; consultar a questão original para Porto Velho.');
 const code=norm(q?.disciplineCode),discipline=norm(q?.discipline);
 // O rótulo de assunto do cargo de origem não demonstra pertinência ao de Professor.
 const source=normalizeProfessorText([q?.stem,q?.heading].join(' '));
 if(exclusiveSchoolOfficeMatter(q,exam))return denied('Rotina administrativa exclusiva da Secretaria Escolar, fora do programa de Professor.');
 const baseGroup=studyAllGroup(q);
 const sectionId=baseGroup==='LP'?'portugues':
  baseGroup==='RLM'?'raciocinio':baseGroup==='CG'?'gerais':null;
 if(sectionId){
  if(sectionId==='raciocinio'){
   if(/GEOMETRIA ANALITICA|TRIGONOMETRIA|CALCULO DIFERENCIAL/.test(source))
    return denied('Assunto não previsto no programa de Raciocínio Lógico.');
   const extra=matchProfessorNewTopic('raciocinio',source);
   if(extra>=0)return inside('raciocinio',extra,'Complemento de RLM específico do edital da SEMED.');
  }
  if(sectionId==='gerais'&&/PREFEITURA(?: MUNICIPAL)? DE PORTO VELHO|SITE DA PREFEITURA DE PORTO VELHO/.test(source))
   return inside('gerais',catalog.sections.find(s=>s.id==='gerais').topics.length-1);
  const reused=inferClassificationForCargo(q,exam,'505');
  if(reused.status==='dentro'&&reused.topicId.startsWith(sectionId+':')){
   const idx=Number(reused.topicId.split(':')[1]);
   if(sectionId==='gerais'&&idx===6)
    return pending(sectionId,'Notícias específicas de Candeias não equivalem à fonte municipal de Porto Velho.');
   return inside(sectionId,idx,'Conteúdo compartilhado com o catálogo já existente de Português/RLM/Gerais.');
  }
  return reused.status==='fora'?denied(reused.reason):pending(sectionId);
 }
 const legalIndex=matchProfessorNewTopic('legislacao-educacao',source);
 const specificIndex=matchProfessorNewTopic('especificos',source);
 const legalDiscipline=code==='LE'||['DA','DC'].includes(code)||/LEGISLACAO|DIREITO EDUCACIONAL/.test(discipline);
 const pedagogicalDiscipline=code==='CE'||/PEDAGOG|DIDATICA|FUNDAMENTOS DA EDUCACAO|CONHECIMENTOS ESPECIFICOS|EDUCACAO INFANTIL|ALFABETIZACAO|PSICOLOGIA DA EDUCACAO/.test(discipline);
 if(legalDiscipline){
  if(legalIndex>=0)return inside('legislacao-educacao',legalIndex);
  return denied('Norma jurídica não encontrada na lista de Legislação Educação.');
 }
 if(pedagogicalDiscipline){
  if(/PROFESSOR.{0,200}FORMACAO|FORMACAO (?:MINIMA |EXIGIDA )?PARA (?:O )?MAGISTERIO|LICENCIATURA.*DOCENTE/.test(source))
   return inside('legislacao-educacao',9,'Formação e habilitação para docência previstas na legislação educacional.');
  if(/EDUCACAO ESCOLAR COMPOE SE DE EDUCACAO BASICA|EDUCACAO BASICA E FORMADA POR|EDUCACAO BASICA E FORMADA PELOS/.test(source))
   return inside('especificos',3,'Organização e etapas da Educação Básica previstas também para Professor.');
  if(specificIndex>=0)return inside('especificos',specificIndex);
  // Não presumir que qualquer questão de Conhecimentos Específicos
  // de outro cargo seja pedagógica.
  const title=normalizeProfessorText([exam?.title,exam?.cargo,q?.discipline,q?.topic].join(' '));
  if(/INFORMATICA|TECNOLOGIA DA INFORMACAO|PROGRAMACAO|ANALISTA DE|MOTORISTA|SERVICOS GERAIS|SAUDE|SECRETARIA/.test(title))
   return denied('Conhecimentos específicos de outro cargo, sem correspondência pedagógica.');
  return /PROFESSOR|PEDAGOG|EDUCACAO|ENSINO/.test(title)
   ?pending('especificos','Conteúdo possivelmente pedagógico; correspondência a conferir.')
   :denied('Não há evidência de pertinência aos conhecimentos específicos de Séries Iniciais.');
 }
 // Algumas provas antigas não têm a disciplina original corretamente
 // identificada, mas trazem o objeto legal ou pedagógico no enunciado.
 if(legalIndex>=0&&/LDB|BNCC|FUNDEB|ECA|MAGISTERIO|EDUCACAO|ESCOLA/.test(source))
  return inside('legislacao-educacao',legalIndex);
 if(specificIndex>=0&&/ALFABETIZ|LETRAMENT|DIDATICA|PEDAGOG|APRENDIZAGEM|EDUCACAO INFANTIL|PPP|PRIMEIROS SOCORROS/.test(source))
  return inside('especificos',specificIndex);
 return denied();
}


/** Enquadramento do cargo de Saúde, independente dos dois cargos da Câmara. */
function inferSemusaClassification(q,exam){
 const result=(status,sectionId,index=-1,reason='')=>{
  const sec=CARGO_240.sections.find(x=>x.id===sectionId);
  const topic=status==='dentro'&&sec?sec.topics[index]:null;
  return {cargoId:'240',status,statusLabel:status==='dentro'?'Dentro do edital':status==='fora'?'Fora do edital':'A conferir',
   discipline:topic?sec.title:status==='fora'?'Fora do edital':(sec?.title||'A conferir'),
   topic:topic|| (status==='fora'?'Fora do edital':'A conferir'),
   topicId:topic?sectionId+':'+index:'',
   reason:reason||(topic?'Correspondência temática com o Anexo IV da SEMUSA.':'Assunto exige conferência.')};
 };
 if(q?.originalQuestionId)return result('fora',null,-1,'Adaptação de legislação de Candeias não é questão da SEMUSA.');
 const group=studyAllGroup(q);
 const source=norm([q?.stem,q?.heading,q?.topic,q?.options?.map(x=>x.text).join(' ')].join(' '));
 if(['LP','RLM','CG'].includes(group)){
  const section=group==='LP'?'portugues':group==='RLM'?'matematica':'gerais';
  if(group==='CG'&&/NOTICIAS?\s+(?:DO|NO)\s+SITE|SITE\s+DA\s+(?:CAMARA|PREFEITURA)/.test(source)){
   if(/PREFEITURA(?:\s+MUNICIPAL)?\s+DE\s+PORTO\s+VELHO/.test(source))
    return result('dentro','gerais',6,'Site da Prefeitura de Porto Velho, fonte prevista no edital.');
   if(/CAMARA|CANDEIAS/.test(source))
    return result('fora','gerais',-1,'Notícias da Câmara de Candeias não equivalem às da Prefeitura.');
  }
  const reused=inferClassificationForCargo(q,exam,'202');
  if(reused.status!=='dentro')return result(reused.status,section,-1,reused.reason);
  const index=Number(reused.topicId.split(':')[1]);
  if(group==='CG'&&index===6)return result('pendente','gerais',-1,'Confirmar notícia específica da Prefeitura de Porto Velho.');
  return result('dentro',section,index,'Conteúdo equivalente em Português, Matemática ou Gerais dos dois editais.');
 }
 const code=norm(q?.disciplineCode),discipline=norm(q?.discipline);
 if(!(code==='CE'||code==='LE'||/SAUDE|SUS|CONHECIMENTOS ESPECIFICOS/.test(discipline)))
  return result('fora',null,-1,'Disciplina não prevista no edital do cargo 240.');
 const checks=[
  [11,/8\s?080\s*(?:\/|\s)\s*1990|8\s?142\s*(?:\/|\s)\s*1990|LEIS? ORGANICAS? DA SAUDE/],
  [7,/POLITICA NACIONAL DE ATENCAO BASICA|\bPNAB\b/],
  [9,/ORGANIZACAO DA ATENCAO BASICA/],
  [8,/VIGILANCIA EM SAUDE|VIGILANCIA EPIDEMIOLOGICA/],
  [10,/VIGILANCIA SANITARIA|PREVENCAO DE DOENCAS|PREVENCAO E PROMOCAO DA SAUDE/],
  [6,/PROMOCAO E PROTECAO DA SAUDE|PROMOCAO DA SAUDE|PROTECAO DA SAUDE/],
  [2,/RESIDUOS? (?:DE|DOS) SERVICOS? DE SAUDE|LIXO HOSPITALAR|DESCARTE DE RESIDUOS|GERENCIAMENTO DE RESIDUOS/],
  [1,/HIGIENIZACAO|HIGIENE HOSPITALAR|LIMPEZA HOSPITALAR|DESINFECCAO|LIMPEZA DE AMBIENTES DE SAUDE/],
  [3,/PRIMEIROS SOCORROS|RESSUSCITACAO|HEMORRAGIA|DESMAIO|QUEIMADURAS/],
  [4,/EQUIPAMENTOS? DE PROTECAO INDIVIDUAL|\bEPIS?\b|SEGURANCA E SAUDE NO TRABALHO/],
  [0,/ATENDIMENTO AO PUBLICO|ATENDIMENTO AOS USUARIOS|ETICA NO SERVICO PUBLICO|ORGANIZACAO E ENTREGA DE FICHAS|TRIAGEM E AGENDAMENTO/],
  [5,/SISTEMA UNICO DE SAUDE|\bSUS\b|DIRETRIZES DO SISTEMA DE SAUDE/]
 ];
 for(const [index,rx] of checks)if(rx.test(source))return result('dentro','especificos',index);
 const origin=norm([exam?.title,exam?.cargo].join(' '));
 if(/ANALISTA DE (?:INFORMATICA|TECNOLOGIA)|PROFESSOR|MOTORISTA|SERVICOS GERAIS|ODONTOLOGIA|FARMACIA/.test(origin))
  return result('fora','especificos',-1,'Conhecimentos específicos de outro cargo não são automaticamente equivalentes.');
 return result('pendente','especificos',-1,'Conhecimento específico exige verificação com o Anexo IV da SEMUSA.');
}


/**
 * Cargo 343: leitura temática do Anexo IV, Edital SEMED 24/2026.
 * Se o assunto não é comprovado pelo texto do edital, uma segunda etapa
 * o aproxima de um tópico, com indicação explícita de conferência.
 */
function inferSecretariaClassification(q,exam){
 const cargo=SECRETARIA_CARGO_ID,catalog=currentCatalog(cargo);
 const inside=(sectionId,index,reason)=>{
  const section=catalog.sections.find(sec=>sec.id===sectionId);
  if(!section||!section.topics[index])return {cargoId:cargo,status:'fora',
   statusLabel:'A conferir',discipline:'A conferir',topic:'A conferir',topicId:'',
   reason:'Tópico ainda não identificado.'};
  return {cargoId:cargo,status:'dentro',statusLabel:'Dentro do edital',
   discipline:section.title,topic:section.topics[index],topicId:sectionId+':'+index,
   reason:reason||'Correspondência temática com o Anexo IV da SEMED, cargo 343.'};
 };
 const unclassified={cargoId:cargo,status:'fora',statusLabel:'Fora do edital',
  discipline:'Fora do edital',topic:'Fora do edital',topicId:'',
  reason:'Sem identificação segura de tema cobrado para Agente de Secretaria Escolar.'};
 if(q?.originalQuestionId)return unclassified;
 const group=studyAllGroup(q);
 const text=normalizeSecretariaText([q?.stem,q?.heading,q?.topic].join(' '));
 // Português, RLM e Atualidades usam o programa comum do edital da educação.
 if(['LP','RLM','CG'].includes(group)){
  const shared=inferProfessorClassification(q,exam);
  const sectionId=group==='LP'?'portugues':group==='RLM'?'raciocinio':'gerais';
  if(shared.status==='dentro'&&shared.topicId.startsWith(sectionId+':')){
   const i=Number(shared.topicId.split(':')[1]);
   if(group!=='CG'||i!==catalog.sections.find(sec=>sec.id==='gerais').topics.length-1||
    /PREFEITURA(?: MUNICIPAL)? DE PORTO VELHO/.test(text))
    return inside(sectionId,i,'Conteúdo comum aos cargos de ensino médio e superior do edital da SEMED.');
  }
  // Figuras de linguagem, verbos e articulação textual constam no cargo 343.
  if(group==='LP'){
   const specific=[
    /FIGURAS? DE (?:SINTAXE|LINGUAGEM)|METAFORA|IRONIA|ANTITESE|HIPERBOLE/,
    /OPERADORES? SEQUENCIAIS|EXPRESSOES REFERENCIAIS|ARTICULACAO TEXTUAL/,
    /CONJUGACAO|TEMPOS VERBAIS|VOZES VERBAIS|REG[ÊE]NCIA|CONCORDANCIA/,
    /VARIACAO LINGUISTICA|SIGNIFICACAO|COLOCACAO PRONOMINAL/
   ];
   const match=specific.findIndex(pattern=>pattern.test(text));
   if(match>=0)return inside('portugues',commonIndex('portugues',catalog)+match);
  }
  return unclassified;
 }
 const legal=matchSecretariaTopic('legislacao',text);
 const specific=matchSecretariaTopic('especificos',text);
 const foreignPlaces=/CANDEIAS DO JAMARI|BRUSQUE|VOTORANTIM|CANDEIAS MG|CANDEIAS BA|ARIQUEMES|MARILIA/;
 const origin=normalizeSecretariaText([exam?.orgao,exam?.title].join(' '));
 const isForeignLaw=/(?:LEI ORGANICA|LEI MUNICIPAL|REGIME JURIDICO|PLANO DE CARREIRA|ESTATUTO DOS SERVIDORES)/.test(text)&&
  (foreignPlaces.test(text)||(!/PORTO VELHO/.test(text)&&foreignPlaces.test(origin)));
 if(group==='LE'&&legal>=0&&!isForeignLaw)return inside('legislacao',legal);
 if(specific>=0&&(group==='CE'||group==='LE'||/EDUCACAO|ESCOLA|DOCUMENTOS?|ARQUIV|ALMOXARIFADO|PATRIMONIO/.test(text)))
  return inside('especificos',specific);
 if(legal>=0&&!isForeignLaw)return inside('legislacao',legal);
 return unclassified;
}
function commonIndex(sectionId,catalog){
 return sectionId==='portugues'
  ?PROGRAM_PROFESSOR.sections.find(s=>s.id==='portugues').topics.length
  :catalog.sections.find(s=>s.id===sectionId)?.topics.length||0;
}
const STOP_APPROX=new Set('A O AS OS DE DA DO DAS DOS E EM NO NA NOS NAS UM UMA UNS UMAS QUE QUAL QUAIS COMO COM PARA POR SOBRE ENTRE SE AO AOS SUA SEU NESTA NESTE DESSA DESSE SEGUNDO CONFORME QUESTAO ASSINALE ALTERNATIVA CORRETA INCORRETA AFIRMATIVAS CONTEXTO TEXTO OPCAO APRESENTA APRESENTAM ACERCA CONSIDERANDO'.split(' '));
const lexemes=value=>new Set(norm(value).split(' ').filter(t=>t.length>=4&&!STOP_APPROX.has(t)));
function nearestTopic(section,content){
 if(!section||!section.topics?.length)return -1;
 const words=lexemes(content);
 const score=(title)=>{
  const tokens=lexemes(title);
  let points=0;
  for(const w of tokens)if(words.has(w))points+=2;
  return points;
 };
 let best=0,weight=-1;
 for(let i=0;i<section.topics.length;i++){
  const next=score(section.topics[i]);
  if(next>weight){best=i;weight=next;}
 }
 return weight>0?best:-1;
}
/**
 * O modo de estudo atual permite experimentar questões de outras provas.
 * O enquadramento aproximado NUNCA declara pertinência literal ao edital.
 * A seleção fica disponível para filtragem de área, tópico e situação.
 */
function approximateFocusedTopic(q,exam,cargo,computed){
 if(!q||q.status==='archived'||q.originalQuestionId||computed.status==='dentro')return computed;
 if(cargo===PROFESSOR_CARGO_ID){
  const group=studyAllGroup(q);
  const origin=normalizeProfessorText([exam?.title,exam?.cargo].join(' '));
  // Não reaproveitar como aproximação o conteúdo administrativo descartado.
  if(exclusiveSchoolOfficeMatter(q,exam))return computed;
  if(/SECRETARIA ESCOLAR|SECRETARIO ESCOLAR|AGENTE DE APOIO ESCOLAR/.test(origin)&&
     ['CE','LE','OTHER'].includes(group))return computed;
  // Informática técnica, sem relação docente, também não é conhecimento pedagógico.
  if(group==='IN'&&!/PEDAGOG|DIDATICA|PRATICA DOCENTE|ENSINO|APRENDIZAGEM|SALA DE AULA|TECNOLOGIAS DIGITAIS|RECURSOS PEDAGOGICOS/.test(normalizeProfessorText([q?.stem,q?.heading].join(' '))))return computed;
 }
 // As notícias municipais exclusivas de Candeias continuam excluídas.
 if(['chatgpt-cmcj-news-simulado','simulado-autoral-candeias-legislacao'].includes(q.sourceType)&&
   (q.newsSource==='cmcj-ro'||q.sourceType==='simulado-autoral-candeias-legislacao'))
  return computed;
 const localNews=norm([q.stem,q.heading,q.topic].join(' '));
 if(studyAllGroup(q)==='CG'&&/NOTICIAS? (?:DO|NO) SITE DA CAMARA MUNICIPAL DE CANDEIAS/.test(localNews))
  return computed;
 const catalog=currentCatalog(cargo),group=studyAllGroup(q);
 const input=norm([q.stem,q.heading,q.topic,(q.contextText||'').slice(0,200)].join(' '));
 const isEducational=/EDUCACAO|ESCOLA|ALUNO|CRIANCA|ADOLESCENT|MAGISTERIO|DOCENTE|CURRICUL|PEDAGOG|ENSINO|DIDATICA|ALFABETIZACAO|LETRAMENTO|PPP|BNCC|LDB/.test(input);
 const isHealth=/SAUDE|HOSPITAL|HIGIEN|LIMPEZA|RESIDUO|EPIS?\b|SUS\b|SOCORRO|DOENC|SANITARIA|ATENDIMENTO|BIOSEGURANCA|VIGILANCIA/.test(input);
 const isLaw=/\bLEI\b|LEGISLACAO|CONSTITUICAO|ARTIGO|MUNICIPAL|ESTATUTO|LICITACAO|ADMINISTRACAO PUBLICA|DIREITOS/.test(input);
 let sectionId=group==='LP'?'portugues':
  group==='RLM'?(cargo==='240'?'matematica':'raciocinio'):
  group==='CG'?'gerais':null;
 if(!sectionId){
  if(cargo==='240')sectionId='especificos';
  else if(cargo===SECRETARIA_CARGO_ID)
   sectionId=group==='LE'&&!isEducational?'legislacao':'especificos';
  else sectionId=group==='LE'?'legislacao-educacao':'especificos';
 }
 const section=catalog.sections.find(x=>x.id===sectionId)||catalog.sections[0];
 // Para a hipótese de classificação pendente, manter a seção anterior.
 const oldTopic=computed.topicId?.startsWith(section.id+':')
  ?Number(computed.topicId.split(':')[1]):-1;
 const matched=nearestTopic(section,input);
 let fallback=0;
 if(group==='IN')fallback=cargo===PROFESSOR_CARGO_ID?24:cargo===SECRETARIA_CARGO_ID?15:0;
 else if(group==='CG')fallback=/GEOGRAF|HISTOR|TERRITOR|POPULACAO|RONDONIA/.test(input)?1:
   /CLIMAT|MEIO AMBIENTE|SUSTENTABIL|SAUDE|EDUCACAO/.test(input)?3:0;
 else if(group==='LE'&&cargo===PROFESSOR_CARGO_ID)fallback=2;
 const index=Number.isInteger(oldTopic)&&oldTopic>=0&&oldTopic<section.topics.length?oldTopic:
  matched>=0?matched:Math.min(fallback,section.topics.length-1);
 const topic=section.topics[index]||section.topics[0];
 const foreignNorm=isLaw&&/CANDEIAS DO JAMARI|BRUSQUE|VOTORANTIM|CANDEIAS MG|CANDEIAS BA|ARIQUEMES/.test(input);
 return {cargoId:cargo,status:'pendente',statusLabel:'Aproximado — conferir',
  discipline:section.title,topic,topicId:section.id+':'+index,
  reason:foreignNorm
   ?'Norma de outra localidade: agrupamento apenas por proximidade de assunto; não equivale à lei de Porto Velho.'
   : 'Questão associada ao tópico mais próximo para estudo; sem correspondência direta comprovada com o edital.',
  approximate:true};
}

/** Persistir apenas após aprovação administrativa da sinalização. */
export function approveEdictReview(question,proposed){
 const cargo=String(proposed?.editalCargo||''),status=String(proposed?.status||'');
 if(!['A13','202','240','505',PROFESSOR_CARGO_ID,SECRETARIA_CARGO_ID].includes(cargo)||!['dentro','fora'].includes(status))
  throw Error('Parecer do edital inválido (cargo e situação são obrigatórios).');
 question.editalReview={...(question.editalReview||{}),[cargo]:{status}};
 return question;
}

/**
 * Correções explícitas só são aplicadas após aprovação da sinalização.
 * Cada cargo mantém sua própria revisão; o original permanece inalterado.
 */
export function classifyForCargo(q,exam,cargoId='A13'){
 if(String(cargoId)==='A13'||!Object.hasOwn(CATALOGS,String(cargoId)))return classifyA13(q,exam);
 const cargo=['202','240','505',PROFESSOR_CARGO_ID,SECRETARIA_CARGO_ID].includes(String(cargoId))?String(cargoId):DEFAULT_CARGO;
 if(q?.sourceType==='chatgpt-cmcj-news-simulado'&&['cmcj-ro','sintero-ro'].includes(q?.newsSource)&&
    cargo!=='202'&&cargo!=='505')return {
   cargoId:cargo,status:'fora',statusLabel:'Fora do edital',discipline:'Fora do edital',
   topic:'Fora do edital',topicId:'',
   reason:'Notícias específicas da Câmara de Candeias do Jamari não pertencem ao edital deste cargo.'
 };
 if(['chatgpt-candeias-hg-simulado','simulado-autoral-candeias-hg'].includes(q?.sourceType)&&q?.status!=='active'&&cargo!=='202'&&cargo!=='505')
  return {cargoId:cargo,status:'fora',statusLabel:'Fora do edital',
   discipline:'Fora do edital',topic:'Fora do edital',topicId:'',
   reason:'Simulado específico de História e Geografia de Candeias do Jamari, não do município deste edital.'};
 // Classificação por norma dos simulados autorais de legislação de Candeias.
 if(q?.sourceType==='simulado-autoral-candeias-legislacao'){
  if(cargo!=='505')return {cargoId:cargo,status:'fora',statusLabel:'Fora do edital',
   discipline:'Fora do edital',topic:'Fora do edital',topicId:'',
   reason:'Legislação municipal específica de Candeias não prevista neste cargo.'};
  const index={organica:0,regimento:1,res173:2}[q.municipalLawTag];
  if(index===undefined)throw Error('Norma municipal desconhecida: '+q.code);
  const section=currentCatalog('505').sections.find(x=>x.id==='legislacao');
  return {cargoId:cargo,status:'dentro',statusLabel:'Dentro do edital',
   discipline:section.title,topic:section.topics[index],topicId:'legislacao:'+index,
   reason:'Norma municipal correspondente ao Anexo IV, identificada no PDF autoral.'};
 }
 const firstPass=cargo===PROFESSOR_CARGO_ID?inferProfessorClassification(q,exam):
   cargo===SECRETARIA_CARGO_ID?inferSecretariaClassification(q,exam):
   cargo==='240'?inferSemusaClassification(q,exam):inferClassificationForCargo(q,exam,cargo);
  const computed=FOCUS_CARGOS.includes(cargo)?approximateFocusedTopic(q,exam,cargo,firstPass):firstPass;
 const reviewed=q?.editalReview?.[cargo];
 if(!reviewed||!['dentro','fora'].includes(reviewed.status))return computed;
 if(reviewed.status==='fora')return {
  ...computed,status:'fora',statusLabel:'Fora do edital',
  discipline:'Fora do edital',topic:'Fora do edital',topicId:'',
  reason:'Classificação revisada e aprovada.'
 };
 return {
  ...computed,status:'dentro',statusLabel:'Dentro do edital',
  discipline:computed.discipline==='Fora do edital'?(q?.discipline||'Assunto revisado'):computed.discipline,
  topic:computed.topic==='Fora do edital'||computed.topic==='A conferir'?'Enquadramento revisado':computed.topic,
  topicId:computed.topicId||'revisado:'+String(q?.disciplineCode||'geral'),
  reason:'Classificação revisada e aprovada.'
 };
}


/** Visão municipal para os cargos 202 e 505, sem legislações de outro ente. */
export function candeiasMatches(q,exam){
 if(!q)return [];
 const a=q.adaptation||{};
 const adapted=Boolean(q.originalQuestionId&&a.target==='candeias-do-jamari-ro'&&
  a.sourceArticle&&a.sourceUrl&&a.law&&a.legalReason&&a.verifiedAnswer===q.answer&&(a.autoGenerated||a.approved));
 if(q.originalQuestionId&&!adapted)return [];
 const content=norm([q.stem,q.heading,q.contextText,q.topic].join(' '));
 const origin=norm([exam?.orgao,exam?.title,q.orgao].join(' '));
 const tagged=(q.sourceType==='chatgpt-cmcj-news-simulado'&&['cmcj-ro','sintero-ro'].includes(q.newsSource))||
  ['chatgpt-candeias-hg-simulado','simulado-autoral-candeias-hg'].includes(q.sourceType)||
   q.sourceType==='simulado-autoral-candeias-legislacao';
 const foreign=/\b(?:BRUSQUE|VOTORANTIM|PORTO VELHO|ARIQUEMES|JI PARANA|ANGRA DOS REIS|FRANCISCO MORATO|MARILIA|CANDEIAS MG|CANDEIAS BA)\b/.test(content);
 const local=adapted||tagged||(!foreign&&(/\bCANDEIAS DO JAMARI\b|\bCMCJ\b/.test(content)||
  /\bCANDEIAS DO JAMARI\b/.test(origin)));
 const matches=[];
 for(const cargo of ['505','202']){
  const classification=classifyForCargo(q,exam,cargo);
  if(classification.status==='fora')continue;
  const sectionId=classification.topicId.split(':')[0]||
   currentCatalog(cargo).sections.find(s=>s.title===classification.discipline)?.id||'';
  if(['gerais','legislacao'].includes(sectionId)&&(!local||classification.status!=='dentro'))continue;
  matches.push({cargo,sectionId,classification});
 }
 return matches;
}
export function filterCandeiasQuestions(questions,getExam,filters={}){
 const ds=selectedValues(filters.candeiasDisciplines),ts=selectedValues(filters.candeiasTopics);
 return questions.filter(q=>candeiasMatches(q,getExam(q.examId)).some(({cargo,sectionId,classification})=>
  (!ds.length||ds.includes(sectionId))&&(!ts.length||ts.includes(cargo+':'+classification.topicId))));
}

/**
 * O filtro do edital tem apenas dois modos públicos.
 * "Dentro" inclui tanto correspondência validada quanto classificação
 * pendente, para que o usuário possa sinalizar enquanto resolve.
 * Valores antigos (relevantes/pendente/fora) voltam ao modo padrão.
 */
export const EDITAL_SCOPE_OPTIONS=Object.freeze([
 {value:'dentro',label:'Dentro do edital'},
 {value:'all',label:'Todas'}
]);
export function normalizeEditalScope(value){
 return String(value||'')==='all'?'all':'dentro';
}
export function inEditalScope(classification,scope='dentro'){
 return normalizeEditalScope(scope)==='all'||classification?.status!=='fora';
}
export function subjectSummary(questions,getExam,cargoId){
 const total={dentro:0,fora:0,pendente:0},topics=new Map();
 for(const q of questions){
  const cls=classifyForCargo(q,getExam(q.examId),cargoId);
  total[cls.status]++;
  if((cls.status==='dentro'||cls.status==='pendente')&&cls.topicId){
   const key=cls.topicId,entry=topics.get(key)||{id:key,discipline:cls.discipline,topic:cls.topic,count:0};
   entry.count++;topics.set(key,entry);
  }
 }
 return {total,topics:[...topics.values()].sort((a,b)=>b.count-a.count||a.topic.localeCompare(b.topic,'pt-BR'))};
}
