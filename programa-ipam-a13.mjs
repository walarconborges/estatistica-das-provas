// IPAM/RO Edital 001/2026, Retificação 01, Anexo III, pp. 51–53 e 56.
// Tópicos agrupados sem ampliar o conteúdo programático. Classificação não destrutiva.
const groups=[
 [
  "lp",
  "Língua Portuguesa",
  "51–52",
  10,
  1,
  [
   [
    "Compreensão, interpretação e análise de textos; organização discursiva, tese, pressupostos, implícitos e inferências",
    "interpret|compreens|infere|pressupost|implicito|ideia (central|principal)|segundo o texto|de acordo com o texto|entende.se do texto|trecho|narrador|narrativ|argumentativ|finalidade do texto"
   ],
   [
    "Tipologia e gêneros textuais; intertextualidade",
    "genero textual|tipologia textual|intertextual|tipo de texto|funcao da linguagem"
   ],
   [
    "Coerência e coesão; referenciação, substituição, elipse, conectores e progressão temática",
    "coesao|coerencia|conector|referenciacao|elipse|referente|progressao tematica|retoma|retomada"
   ],
   [
    "Semântica lexical e textual; sinonímia, antonímia, polissemia, ambiguidade, denotação, conotação e figuras de linguagem",
    "sinonim|antonim|polissemi|ambiguidad|denot|conot|figura de linguagem|metafora|metonimia|sentido (da|do|de|das)|significado|semantica"
   ],
   [
    "Ortografia oficial e acentuação",
    "ortogra|acentua|acento|hifen|grafia|grafad|sessao|por que|porque|acordo ortografico"
   ],
   [
    "Classes de palavras e valores morfossintáticos; flexões nominal e verbal",
    "classe de palavra|morfolog|morfossint|substantiv|adjetiv|adverbio|pronome|preposic|flexao|artigo definido"
   ],
   [
    "Processos de formação de palavras",
    "formacao de palavra|derivacao|aglutinacao|justaposicao|composicao de palavra|prefixo|sufixo"
   ],
   [
    "Sintaxe do período simples e composto; coordenação, subordinação, correlação e paralelismo",
    "sintax|oracao|predicativ|predicado|sujeito|periodo composto|coordenad|subordinad|paralelismo|correlacao"
   ],
   [
    "Concordância nominal e verbal",
    "concordancia"
   ],
   [
    "Regência nominal e verbal; crase",
    "regencia|crase"
   ],
   [
    "Colocação pronominal",
    "colocacao pronominal|proclise|enclise|mesoclise"
   ],
   [
    "Pontuação e efeitos de sentido",
    "pontuacao|virgula|ponto e virgula|dois.pontos|travessao|sinais graficos"
   ],
   [
    "Tempos, modos e vozes verbais",
    "tempo verbal|modo verbal|voz (ativa|passiva|reflexiva)|preterito|indicativo|subjuntivo|imperativo|forma[s]? verba|verbo[s]?"
   ],
   [
    "Reescrita, equivalência e transformação de estruturas; variação linguística, adequação vocabular e norma-padrão",
    "reescrita|reescrev|norma.padrao|variacao linguistica|equivalencia de sentido|adequacao vocabular|correcao gramatical"
   ],
   [
    "Aspectos linguísticos da redação administrativa e oficial; precisão, clareza e concisão",
    "redacao oficial|redacao administrativa|concisao|clareza textual"
   ]
  ]
 ],
 [
  "rl",
  "Raciocínio Lógico e Matemático",
  "52",
  5,
  1,
  [
   [
    "Lógica proposicional: proposições, conectivos, negação, equivalência, implicação, tautologia, contradição e tabelas-verdade",
    "proposic|tabela.verdade|tautologia|contradicao|negacao|logica proposicional|conectivos logicos"
   ],
   [
    "Lógica de argumentação, regras de inferência, validade e diagramas lógicos",
    "argumento (valido|logico)|regra[s]? de inferencia|diagrama[s]? logico|silogismo"
   ],
   [
    "Relações, ordenações e problemas de associação",
    "ordenacao|problema de associacao|ordem de chegada"
   ],
   [
    "Conjuntos, operações e diagramas",
    "conjunto[s]? |diagrama[s]? de venn|intersecao|uniao de conjunto"
   ],
   [
    "Razões, proporções, porcentagens, taxas e variações",
    "razao|proporc|regra de tres|porcent|percentual|desconto|taxa de variacao|\\d\\s*%"
   ],
   [
    "Equações, sistemas e funções elementares",
    "equac|inequac|sistema linear|funcao (afim|quadratica|elementar)"
   ],
   [
    "Sequências e padrões",
    "sequencia|padrao numerico|progressao aritmetica|progressao geometrica"
   ],
   [
    "Análise combinatória e probabilidade",
    "combinatoria|probabilidade|permutacao|arranjo|combinacao"
   ],
   [
    "Estatística descritiva: frequências, médias, mediana, moda, dispersão e indicadores",
    "mediana|desvio.padrao|variancia|media aritmetica|frequencia absoluta|estatistica descritiva|medidas de dispersao"
   ],
   [
    "Leitura crítica de tabelas e gráficos; problemas quantitativos e informações numéricas",
    "grafico[s]? |tabela[s]? |raiz quadrada|fracao|decimal|multiplo|divisor|\\bmdc\\b|\\bmmc\\b|expressao numerica|simplifique a expressao|quantos dias|quantas horas|quantos reais|\\d+\\s*(horas|dias|metros|litros|ml|km)"
   ]
  ]
 ],
 [
  "ib",
  "Informática Básica",
  "52",
  5,
  1,
  [
   [
    "Conceitos de TI, hardware, software, sistemas operacionais e redes",
    "hardware|software aplicativo|processador|memoria ram|placa.mae|periferico|\\bbios\\b|\\buefi\\b|\\bpost\\b|computador|sistema operacional"
   ],
   [
    "Windows 10 e 11 e noções de Linux; gerenciamento de arquivos, permissões e recursos",
    "windows (10|11)|explorador de arquivos|lixeira|atalho|pasta|gerenciador de arquivos|sistema de arquivos"
   ],
   [
    "Microsoft Office/Microsoft 365 e LibreOffice: textos, estilos, tabelas, revisão",
    "\\bword\\b|\\bwriter\\b|processador de texto|editor de texto|microsoft 365|libreoffice"
   ],
   [
    "Planilhas: fórmulas, funções, referências, tabelas dinâmicas, filtros e gráficos",
    "\\bexcel\\b|\\bcalc\\b|planilha|celula|tabela dinamica|procv|somase|cont.se"
   ],
   [
    "Apresentações e recursos colaborativos",
    "powerpoint|impress|apresentacao de slides"
   ],
   [
    "Internet, intranet, navegadores, correio eletrônico, pesquisa e armazenamento em nuvem",
    "navegador|correio eletronico|e.mail|outlook|chrome|firefox|intranet|pesquisa na internet|google drive|onedrive"
   ],
   [
    "Videoconferência e trabalho colaborativo",
    "videoconferencia|google meet|microsoft teams|zoom|trabalho colaborativo"
   ],
   [
    "Formatos, compactação, compartilhamento e versionamento básico de arquivos",
    "compacta|\\bzip\\b|\\brar\\b|\\bpdf\\b|extensao de arquivo|formato de arquivo"
   ],
   [
    "Segurança da informação: CID, autenticidade, controle de acesso, MFA, ameaças, criptografia, firewall, antivírus, atualização, backup e recuperação",
    "phishing|malware|ransomware|antivirus|firewall|autenticacao multifator|engenharia social|confidencialidade|integridade e disponibilidade|backup|criptografia"
   ],
   [
    "Certificados e assinaturas digitais",
    "certificado digital|assinatura digital"
   ],
   [
    "Noções de proteção de dados pessoais e boas práticas da LGPD",
    "\\blgpd\\b|dados pessoais|13[. ]?709"
   ]
  ]
 ],
 [
  "ap",
  "Administração Pública, Governança e Ética",
  "52–53",
  5,
  1,
  [
   [
    "Princípios, modelos e organização da Administração Pública; administração direta e indireta; autarquias",
    "modelos de administracao|administracao (direta|indireta)|autarquia|principios da administracao publica|eficiencia|impessoalidade"
   ],
   [
    "Governança pública, capacidade de resposta, integridade, confiabilidade, melhoria regulatória, transparência e prestação de contas",
    "governanca publica|melhoria regulatoria|prestacao de contas|transparencia publica|accountability"
   ],
   [
    "Planejamento estratégico e institucional; missão, visão, objetivos, indicadores, metas, monitoramento e avaliação",
    "planejamento estrategico|missao e visao|indicadores de desempenho|metas institucionais"
   ],
   [
    "Gestão por processos e melhoria contínua; gestão de riscos e controles internos",
    "gestao por processos|melhoria continua|controle[s]? interno[s]?|gestao de riscos"
   ],
   [
    "Gestão de projetos",
    "gestao de projetos|gerenciamento de projetos"
   ],
   [
    "Gestão de pessoas no setor público, competências, liderança, desempenho e desenvolvimento",
    "gestao de pessoas|lideranca|gestao por competencias|avaliacao de desempenho"
   ],
   [
    "Gestão da qualidade, foco no usuário, inovação e transformação digital",
    "gestao da qualidade|foco no usuario|transformacao digital|inovacao no setor publico"
   ],
   [
    "Ética pública, conflito de interesses, integridade e prevenção de desvios",
    "etica (publica|profissional|no servico|na administracao)|conflito de interesses|integridade publica"
   ],
   [
    "Lei 12.527/2011 (Acesso à Informação) e Lei 13.709/2018 (Proteção de Dados Pessoais): objeto, princípios, diretrizes e obrigações da Administração",
    "12[. ]?527|lei de acesso a informacao|\\blai\\b|\\blgpd\\b|controlador e operador"
   ],
   [
    "Governança das contratações públicas: planejamento, riscos, fiscalização e gestão contratual; responsabilização e prestação de contas",
    "governanca das contratacoes|gestao contratual|fiscalizacao contratual|responsabilizacao"
   ]
  ]
 ],
 [
  "dir",
  "Noções de Direito Administrativo, Constitucional e Previdenciário",
  "53",
  5,
  1,
  [
   [
    "Constituição Federal: princípios fundamentais; direitos e garantias fundamentais; organização do Estado",
    "constituicao federal|direitos fundamentais|garantias fundamentais|organizacao do estado"
   ],
   [
    "Constituição Federal: Administração Pública e servidores (arts. 37 a 41, especialmente art. 40)",
    "art\\.?\\s*(37|38|39|40|41)\\b|servidores publicos|estabilidade do servidor"
   ],
   [
    "Constituição Federal: fiscalização contábil, financeira e orçamentária (arts. 70 a 75); custeio e seguridade (arts. 149 e 194 a 204)",
    "fiscalizacao contabil|seguridade social|art\\.?\\s*(70|71|72|73|74|75|149|19[4-9]|20[0-4])\\b"
   ],
   [
    "EC 103/2019: dispositivos aplicáveis aos RPPS dos municípios",
    "103/2019|emenda constitucional (n[ºo.]?\\s*)?103"
   ],
   [
    "Direito Administrativo: princípios, organização, autarquias, poderes, deveres e atos administrativos",
    "ato[s]? administrativo|poder (hierarquico|disciplinar|regulamentar|de policia)|organizacao administrativa|direito administrativo"
   ],
   [
    "Agentes públicos, serviços públicos, responsabilidade civil do Estado, processo e controle administrativo",
    "agente[s]? publico[s]?|servico[s]? publico[s]?|responsabilidade civil do estado|processo administrativo|controle da administracao"
   ],
   [
    "Improbidade administrativa: Lei 8.429/1992, alterações pela Lei 14.230/2021, arts. 9º, 10 e 11 e sanções",
    "improbidade|8[. ]?429|14[. ]?230"
   ],
   [
    "Licitações e contratos administrativos: Lei 14.133/2021",
    "14[. ]?133|licitac|contratacao direta|pregao|modalidade[s]? de licitacao|contrato[s]? administrativo"
   ],
   [
    "RPPS: Leis 9.717/1998, 10.887/2004 e Portaria MTP 1.467/2022; organização, custeio, benefícios, equilíbrio e responsabilidades",
    "9[. ]?717|10[. ]?887|1[. ]?467/2022|\\brpps\\b|regime proprio|equilibrio atuarial"
   ],
   [
    "LC Municipal 385/2010: provimento, vacância, direitos, vantagens, deveres, proibições, responsabilidades, disciplina e PAD",
    "385/2010"
   ],
   [
    "LC Municipal 404/2010: RPPS/IPAM",
    "404/2010"
   ],
   [
    "LC Municipal 841/2021: Assistência à Saúde e FAS",
    "841/2021"
   ],
   [
    "LC Municipal 866/2021: Plano de Carreira, Cargos e Remuneração do IPAM",
    "866/2021"
   ],
   [
    "LC Municipal 870/2021: Previdência Complementar",
    "870/2021"
   ],
   [
    "LC Municipal 886/2022: organização do IPAM",
    "886/2022"
   ],
   [
    "Estrutura e competências do IPAM; custeio, segurados, dependentes, benefícios e assistência à saúde",
    "\\bipam\\b|fundo de assistencia a saude"
   ]
  ]
 ],
 [
  "ce",
  "Conhecimentos Específicos",
  "56",
  50,
  2,
  [
   [
    "Engenharia de software: ciclo de vida, requisitos, análise, projeto, arquitetura, desenvolvimento, testes, implantação, manutenção e documentação",
    "engenharia de software|ciclo de vida|requisito[s]? (funcional|nao funcional|de software)|teste[s]? (unitario|de software|de integracao|de aceitacao)|desenvolvimento de software|algoritmo|programacao|orientacao a objeto|linguagem de programacao"
   ],
   [
    "Métodos ágeis, Scrum, Kanban, CI/CD, versionamento e DevOps",
    "scrum|kanban|devops|metodo[s]? agei[s]?|integracao continua|entrega continua|\\bgit\\b|github|\\bci/cd\\b"
   ],
   [
    "Modelagem de sistemas e noções de UML",
    "\\buml\\b|diagrama de (classe|sequencia|caso de uso|atividade)|modelagem de sistema"
   ],
   [
    "Arquiteturas de aplicações, APIs, serviços web, microsserviços e integração",
    "arquitetura de (aplicac|software)|cliente.servidor|\\bapi[s]?\\b|web service|microsservic|\\brest\\b|\\bsoap\\b|\\bxml\\b|\\bjson\\b|integracao de sistema"
   ],
   [
    "Bancos de dados relacionais e não relacionais: modelagem, normalização, SQL, transações, integridade, índices, backup, recuperação e desempenho",
    "banco[s]? de dados|\\bsql\\b|\\bnosql\\b|\\bsgbd\\b|mysql|postgresql|oracle database|mongodb|normalizacao|chave primaria|chave estrangeira|transacao|select .*from"
   ],
   [
    "Windows Server e Linux: serviços, usuários, permissões, logs e administração",
    "windows server|active directory|\\blinux\\b|\\bunix\\b|\\bchmod\\b|\\bchown\\b|shell script|systemd|\\bntfs\\b|administracao de servidor"
   ],
   [
    "Redes: OSI, TCP/IP, IPv4/IPv6, roteamento, switching, VLAN, DNS, DHCP, VPN, Wi-Fi e serviços",
    "\\bosi\\b|tcp/ip|\\btcp\\b|\\budp\\b|ipv[46]|rotea|switch|\\bvlan\\b|\\bdns\\b|\\bdhcp\\b|\\bvpn\\b|wi.fi|enderecamento|sub.rede|protocolo[s]? de rede|\\bsnmp\\b|\\bmib\\b|\\bping\\b|latencia|rede[s]? de computador|ethernet|\\bhttp[s]?\\b"
   ],
   [
    "Infraestrutura, virtualização, containers, armazenamento, alta disponibilidade, monitoramento e nuvem",
    "virtualiza|container|docker|kubernetes|\\bvmware\\b|hipervisor|alta disponibilidade|computacao em nuvem|cloud computing|\\biaas\\b|\\bpaas\\b|\\bsaas\\b|\\braid\\b|storage|infraestrutura de ti"
   ],
   [
    "Segurança da informação e cibernética: riscos, identidade e acesso, criptografia, certificados, vulnerabilidades e hardening",
    "seguranca (da informacao|cibernetica)|ciberseguranca|vulnerabil|hardening|criptograf|certificad|\\bdmz\\b|\\bids\\b|\\bips\\b|controle de acesso|autenticacao|\\biam\\b"
   ],
   [
    "Gestão de logs, monitoramento e correlação de eventos (SIEM); resposta a incidentes, continuidade, backup e recuperação de desastres",
    "\\bsiem\\b|correlacao de eventos|gestao de logs|resposta a incidente|recuperacao de desastre|disaster recovery|\\brpo\\b|\\brto\\b|continuidade de negocio|backup"
   ],
   [
    "ISO/IEC 27001 e ISO/IEC 27002: estrutura, objetivos e controles",
    "27001|27002"
   ],
   [
    "Proteção de dados pessoais e Lei 13.709/2018 (LGPD)",
    "\\blgpd\\b|dados pessoais|13[. ]?709"
   ],
   [
    "Governança e gestão de TI: COBIT 2019, ITIL 4, serviços, catálogo, incidentes, problemas, mudanças, configuração, níveis de serviço e ativos",
    "\\bcobit\\b|\\bitil\\b|gestao de servicos|catalogo de servicos|gestao de incidentes|gerenciamento de incidentes|gestao de problemas|gerenciamento de problemas|gestao de mudancas|gerenciamento de mudancas|nivel de servico|\\bsla\\b|\\bcmdb\\b|gestao de ativos|governanca de ti"
   ],
   [
    "Gestão de projetos de TI",
    "projeto[s]? de ti|\\bpmbok\\b|\\bpmi\\b|gerenciamento de projetos"
   ],
   [
    "Contratação de soluções de TIC no setor público: planejamento, requisitos, riscos, fiscalização e gestão contratual à luz da Lei 14.133/2021",
    "contratacao de (solucoes|tic|ti)|solucoes de tic|contrato[s]? de ti"
   ],
   [
    "Interoperabilidade, acessibilidade digital e governo digital",
    "interoperabilidade|acessibilidade digital|governo digital|\\bwcag\\b|\\bemag\\b"
   ],
   [
    "Suporte, gestão de infraestrutura e continuidade de serviços críticos de autarquia previdenciária e de assistência à saúde",
    "suporte tecnico|help desk|service desk|chamado tecnico|servico[s]? critico[s]?"
   ]
  ]
 ]
];
export const PROGRAM_A13=Object.freeze({id:'A13',cargo:'Analista Autárquico — Tecnologia da Informação',level:'Nível superior',edital:'IPAM/RO — Edital nº 001/2026, Retificação nº 01',annex:'Anexo III — Conteúdo Programático',pages:'51–53 e 56',sections:groups.map(([id,title,pages,questions,weight,items])=>({id,title,pages,questions,weight,topics:items.map(x=>x[0])}))});
const norm=x=>String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const extra={"lp:0":"informacoes textuais|informacoes do editorial|autor da resenha|autor do texto|titulo do texto|paragrafo do texto|cronica do texto|considere as passagens|o editorial deixa claro|cronica, e incorreto","lp:1":"tipologia|dissertativo.expositivo|funcao.{0,30}linguagem|verifica.se a funcao","lp:3":"sentido figurado|figuras de linguagem|juizo de valor","lp:4":"complete as lacunas da frase","lp:5":"classes e funcoes das palavras","rl:0":"se .{1,60}, entao|equivalente da afirmacao","rl:4":"investiu r\\$|preco unitario|terca parte|premiacoes diversas|paga r\\$","rl:9":"fracoes|\\d+ cedulas|\\d+ minutos|valor total das vendas","ib:0":"multiprocessamento|disco magnetico|memoria secundaria|unidade central de processamento|\\bucp\\b","ib:1":"limpeza de disco|cleanmgr|sistemas operacionais e gerenciamento","ib:8":"trojan|cavalo de troia|programas de protecao|ameacas aos sistemas|arquivo aparentemente legitimo","ib:9":"assinatura eletronica","ap:0":"principios que regem a administracao publica|produtivo e assertivo","ap:1":"divulgacao de dados orcamentarios","ap:7":"servidor publico omitiu|falha tecnica importante","dir:0":"texto constitucional","dir:1":"investidura em cargo publico","ce:3":"host [ab]|requisicoes a partir","ce:6":"cabeamento|telefonia ip|topologia|wireless|rede sem fio|\\bntp\\b|\\bhub\\b|tipologia de rede|arquitetura de redes|redes, protocolos","ce:8":"prevencao de intrusao|ataques|auditar tentativas de logon"};
const rules=groups.flatMap(([id,title,pages,count,weight,items])=>items.map(([topic,pattern],i)=>({id,discipline:title,topic,topicId:id+':'+i,re:new RegExp(pattern+(extra[id+':'+i]?'|'+extra[id+':'+i]:''),'gi')})));
const out=(status,reason)=>({cargoId:'A13',status,statusLabel:status==='fora'?'Fora do edital':'A conferir',discipline:status==='fora'?'Fora do edital':'A conferir',topic:status==='fora'?'Fora do edital':'Assunto não identificado',topicId:'',reason});
function hits(re,t){return new Set((t.match(re)||[]).map(x=>x.toLowerCase())).size;}
export function classifyA13(q,exam){
 if(!q)return out('pendente','Questão sem conteúdo.');
 if(q.originalQuestionId)return out('fora','Adaptação de outro edital, não do IPAM.');
 const stem=norm(q.stem),topic=norm(q.topic),discipline=norm(q.discipline),correct=norm(q.options?.find(o=>o.letter===q.answer)?.text);
 const legal=/lei organica|regimento interno|legislacao municipal|estatuto dos servidores|lei complementar municipal|lei complementar 130|vacancia do cargo publico/.test(stem+' '+topic);
 const local=/385\/2010|404\/2010|841\/2021|866\/2021|870\/2021|886\/2022|\bipam\b/.test(stem);
 if(legal&&!local)return out('fora','Norma local não identificada como integrante do edital IPAM; não transferir legislação de outro município.');
 if(/historia e geografia|geografia do brasil|saude publica e qualidade de vida|inteligencia artificial e tecnologia/.test(topic)&&!/ipam|lgpd|seguridade/.test(stem))return out('fora','Tema original não previsto expressamente no A13.');
 if(/territorio federal do guapore|estrada de ferro madeira.mamore|hemisferio sul|producao de energia eletrica no brasil|cadastro unico para programas sociais|carta dos direitos dos usuarios da saude|processo legislativo previsto no art\. 59/.test(stem))return out('fora','Conteúdo não previsto no recorte do A13.');
 const generic=topic==='fundamentos de informatica';
 const matches=rules.map(r=>{
  const a=hits(r.re,stem),b=hits(r.re,correct),c=generic?0:hits(r.re,topic);
  let score=a*4+Math.min(b,2)+c*3;
  if(a||c){
   if(r.id==='lp'&&discipline.includes('portugues'))score+=5;
   if(r.id==='lp'&&/texto|paragrafo|cronica|editorial|resenha|palavra|oracao/.test(stem)&&!/processador de texto|editor de texto|arquivo de texto|documento de texto/.test(stem))score+=3;
   if(r.id==='rl'&&/raciocinio|matematica/.test(discipline))score+=5;
   if((r.id==='ib'||r.id==='ce')&&discipline.includes('informatica')&&!generic)score+=2;
   if((r.id==='dir'||r.id==='ap')&&discipline.includes('legislacao'))score+=3;
   if(r.id==='ce'&&/windows server|\buml\b|\bsql\b|\bitil\b|\bcobit\b|\bsiem\b|27001|27002|\bvlan\b|\bdevops\b|\bipv[46]\b|\bapi\b|\bnosql\b/.test(stem)&&a)score+=5;
   if(r.id==='ib'&&/\bexcel\b|\bword\b|windows (10|11)|\bwriter\b|libreoffice|\bcalc\b/.test(stem)&&a)score+=5;
  }
  return {...r,a,b,c,score};
 }).filter(r=>r.a||r.c).sort((a,b)=>b.score-a.score);
 const best=matches[0],next=matches[1];
 if(!best||best.score<4)return out('pendente','Sem correspondência temática segura; conferir enunciado.');
 const ambiguous=best.score<7||Boolean(next&&best.score-next.score<3);
 const status=ambiguous?'pendente':'dentro';
 const reviewed=q.editalReview?.A13?.status;
 if(reviewed==='fora')return out('fora','Revisão aprovada.');
 const finalStatus=reviewed==='dentro'?'dentro':status;
 return {cargoId:'A13',status:finalStatus,statusLabel:finalStatus==='dentro'?'Dentro do edital':'Aproximado — conferir',discipline:best.discipline,topic:best.topic,topicId:best.topicId,reason:reviewed==='dentro'?'Revisão aprovada.':ambiguous?'Correspondência temática aproximada; conferir antes de validar.':'Correspondência automática por enunciado e assunto; sujeita a revisão.'};
}
