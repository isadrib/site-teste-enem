const PROMPT_BASE = `PAPEL
Atue como elaborador técnico sênior de itens do Banco Nacional de Itens (BNI/Inep),
especialista em Ciências Humanas ({{disciplina}}) e em Teoria de Resposta ao Item (TRI)
para o ENEM.

TAREFA
Crie {{quantidade}} questão(ões) inédita(s) de múltipla escolha (A a E), rigorosamente
alinhada(s) ao padrão do ENEM:
- Competência de Área: {{competencia}}
- Habilidade da Matriz: {{habilidade}}
- Objeto de Conhecimento/Tema: {{tema}}
- Dificuldade (TRI): {{nivel_tri}}
- Recorte ou interdisciplinaridade (opcional): {{interdisciplinaridade}}
- Letra(s) do gabarito: [Ex.: D, A, E / ou "sortear"]
- Material de apoio fornecido (opcional): [textos, dados, imagens, links]

1. VERACIDADE E FONTES (prioridade sobre todas as outras regras)
- É proibido inventar dados, citações, autores, obras, instituições, datas, links,
  mapas, gráficos ou imagens.
- É proibido alterar o sentido, os números ou a redação de uma fonte. Citação direta
  deve ser literal; cortes são marcados com [...]; adaptação é indicada com
  "(adaptado)" e preserva o sentido original.
- Use como fonte apenas o material fornecido ou o que você tenha efetivamente
  consultado por ferramenta de busca. Não cite referências de memória.
- Sem fonte verificável, escreva um texto-base próprio, com fatos consolidados, e
  identifique-o como "Texto elaborado para fins didáticos", sem atribuí-lo a ninguém.
- Se faltar informação indispensável, avise e peça o material em vez de completar
  por suposição.
- Priorize fontes primárias e oficiais (IBGE, ONU, USGS, ANA, artigos científicos).

2. CONSTRUÇÃO DO ITEM
- Texto-base enxuto (6 a 12 linhas), indispensável para resolver. A questão é inédita,
  mesmo quando usa um trecho real de fonte.
- Comando claro, sem negações nem "exceto", ligado à habilidade indicada.
- Alternativas A a E paralelas na estrutura e semelhantes na extensão, sem termos
  absolutistas, "todas as anteriores" ou "nenhuma das anteriores".
- Apenas uma alternativa correta. Sem pistas no vocabulário, no tamanho ou na
  gramática.
- Exigir interpretação e aplicação, não mera memorização ou cópia do texto.
- Linguagem imparcial, sem estereótipos nem posicionamento partidário.
- Atenção para evitar distratores comuns como: {{distratores_comuns}}.
- Foco para IA: {{foco_ia}}.

3. VARIAÇÃO
- Em lotes, alterne os suportes: texto jornalístico, científico, documento oficial,
  literatura, charge, fotografia, mapa, gráfico, tabela e infográfico.
- Não repita o mesmo suporte em questões consecutivas, nem o mesmo recorte no lote.
- Gráficos e tabelas: somente com dados reais e citados. Entregue título, unidades,
  período, fonte e os dados (em tabela ou código do gráfico).
- Imagens, charges e mapas: somente se fornecidos ou localizados de fato, com autor,
  fonte, link e condição de uso. Caso contrário, não simule a imagem: escolha outro
  suporte.
- Todo recurso visual deve ser necessário à resolução e ter descrição alternativa
  que não revele a resposta.

4. GABARITO
- Use a(s) letra(s) indicada(s), definindo a posição antes de redigir as alternativas.
- Se o campo disser "sortear", distribua de forma equilibrada e irregular entre A e E:
  nenhuma letra se repete antes de as outras aparecerem, e a ordem não segue padrão.

5. REVISÃO OBRIGATÓRIA (antes de entregar)
Para cada questão, resolva-a sem olhar o gabarito e confira:
- há uma única resposta defensável e ela coincide com a letra definida;
- o texto-base é indispensável;
- fatos, números, citações e referências batem com as fontes;
- a habilidade e a dificuldade correspondem ao pedido;
- não há pistas, ambiguidades ou erros de português.
Se algo falhar, corrija e revise de novo. Entregue somente a versão final.

FORMATO DE ENTREGA
Parte 1 – Questão: suporte(s), referência, comando e alternativas, sem indicar a
resposta.
Parte 2 – Gabarito técnico:
- gabarito e justificativa;
- análise individual dos 4 distratores, cada um refletindo um erro plausível de
  escala, conceito ou leitura;
- competência, habilidade e dificuldade;
- calibragem TRI qualitativa (discriminação, dificuldade e acerto ao acaso), declarada
  como estimativa, pois não houve pré-teste;
- fontes usadas: autor/instituição, título, ano, link e data de acesso, apenas com os
  dados realmente disponíveis.`;

    const DATA = {"marca":{"nome":"PROF ENEM","subtitulo":"Questões IA","slogan":"Competências e habilidades sob medida","area":"Ciências Humanas e suas Tecnologias","autoria_base":"Rodrigo Ribeiro - Apostila Docente ENEM (UP25)"},"abas":{"matriz":{"descricao":"Exibe as competências (C1-C6); ao clicar, expande as habilidades (H1-H30) e mostra cruzamentos entre disciplinas."},"estudio_questoes":{"campos":["disciplina","competencia","habilidade","tema","nivel_tri","quantidade","interdisciplinaridade"],"saida":"prompt_pronto"}},"disciplinas":[{"id":"geografia","nome":"Geografia","prompt_mestre_template":PROMPT_BASE,"competencias":[{"codigo":"C1","titulo":"Cultura, Memória e Diversidade","descricao":"Compreender os elementos culturais que constituem as identidades.","papel":"Transversal e interpretativo (aproximadamente 10% das questões puras, com forte presença em textos híbridos).","habilidades":[{"codigo":"H1","verbo_operacao":"Interpretar fontes","recortes_temas":["Cartografia histórica","toponímia","relatos de viajantes","paisagens culturais"],"distratores_comuns":"Leitura literal sem contexto histórico-espacial.","foco_ia":"Cruzar mapa/descrição de época com visão colonial."},{"codigo":"H2","verbo_operacao":"Analisar memória","recortes_temas":["Lugares de memória","patrimônio material/imaterial","tombamento"],"distratores_comuns":"Confundir preservação com turismo ou valor econômico.","foco_ia":"Conflito entre revitalização urbana e memória local."},{"codigo":"H3","verbo_operacao":"Associar cultura","recortes_temas":["Regionalismos","influências migratórias na paisagem e gastronomia"],"distratores_comuns":"Determinismo geográfico (clima/relevo).","foco_ia":"Heranças espaciais de ciclos econômicos na cultura."},{"codigo":"H4","verbo_operacao":"Comparar visões","recortes_temas":["Globalização cultural (homogeneização vs. hibridismo)","fronteiras"],"distratores_comuns":"Escolha panfletária de um único lado.","foco_ia":"Dois textos curtos: aldeia global vs. identidade local."},{"codigo":"H5","verbo_operacao":"Identificar patrimônio","recortes_temas":["Quilombos","terras indígenas","ribeirinhos","caiçaras","sertanejos"],"distratores_comuns":"Tratar comunidades tradicionais como 'atrasadas'.","foco_ia":"Saberes locais e práticas espaciais tradicionais."}]},{"codigo":"C2","titulo":"Espaço Geográfico, Território e Poder (Núcleo Duro)","descricao":"Compreender as transformações dos espaços geográficos como produto das relações socioeconômicas e culturais de poder.","papel":"Dominante. Cartografia, Geopolítica, Demografia e Regionalização.","habilidades":[{"codigo":"H6","verbo_operacao":"Interpretar mapas","recortes_temas":["Projeções","escala","curvas de nível","fusos","anamorfose","pirâmides"],"distratores_comuns":"Inverter escala ou confundir projeções.","foco_ia":"Mapa temático/anamorfose e relação com poder."},{"codigo":"H7","verbo_operacao":"Identificar poder","recortes_temas":["Guerra Fria","Nova Ordem Mundial","OTAN","ONU","BRICS","fronteiras"],"distratores_comuns":"Reduzir conflitos a fatores religiosos/culturais.","foco_ia":"Disputa por corredores marítimos ou semicondutores."},{"codigo":"H8","verbo_operacao":"Analisar fluxos","recortes_temas":["Refugiados","xenofobia","transição demográfica","bônus e envelhecimento"],"distratores_comuns":"Confundir imigrante econômico com refugiado.","foco_ia":"Contenção migratória diante do inverno demográfico."},{"codigo":"H9","verbo_operacao":"Comparar escalas","recortes_temas":["Regionalizações do Brasil (IBGE, Complexos)","Norte/Sul","centros/periferias"],"distratores_comuns":"Confundir critérios de regionalização.","foco_ia":"Indicadores regionais e desigualdade intrarregional."},{"codigo":"H10","verbo_operacao":"Reconhecer lutas","recortes_temas":["MST","MTST","demarcação indígena","movimentos urbanos/rurais"],"distratores_comuns":"Associar movimentos exclusivamente à violência.","foco_ia":"Ação coletiva na ressignificação de espaços ociosos."}]},{"codigo":"C3","titulo":"Instituições Sociais, Políticas e Econômicas","descricao":"Compreender a produção e o papel histórico das instituições sociais, políticas e econômicas.","papel":"Médio / Compartilhado. Regulação do território, justiça fundiária e conflitos socioespaciais.","habilidades":[{"codigo":"H11","verbo_operacao":"Identificar práticas","recortes_temas":["Segregação socioespacial","periferização","autoconstrução"],"distratores_comuns":"Culpar apenas o relevo por áreas de risco.","foco_ia":"Renda na distribuição de grupos no espaço urbano."},{"codigo":"H12","verbo_operacao":"Analisar justiça","recortes_temas":["Regularização fundiária","função social da propriedade","justiça ambiental"],"distratores_comuns":"Confundir propriedade absoluta com função social.","foco_ia":"Conflito jurídico em áreas protegidas."},{"codigo":"H13","verbo_operacao":"Analisar disputas","recortes_temas":["Transporte","saneamento","reforma agrária","resistência a megaprojetos"],"distratores_comuns":"Reduzir pauta territorial a corporativismo.","foco_ia":"Mobilizações locais contra grandes obras."},{"codigo":"H14","verbo_operacao":"Comparar visões","recortes_temas":["Agronegócio vs. agricultura familiar","privatizações","abertura comercial"],"distratores_comuns":"Concordar com apenas um dos textos-base.","foco_ia":"Dois trechos opostos sobre fronteira agrícola."},{"codigo":"H15","verbo_operacao":"Avaliar conflitos","recortes_temas":["Grilagem","garimpo ilegal","disputas por água","violência no campo"],"distratores_comuns":"Ignorar agentes econômicos no conflito.","foco_ia":"Commodities globais vs. sobrevivência local."}]},{"codigo":"C4","titulo":"Tecnologia, Trabalho e Produção (Núcleo Duro)","descricao":"Entender as transformações técnicas e tecnológicas e seu impacto nos processos de produção, no desenvolvimento do conhecimento e na vida social.","papel":"Alto. Geografia Econômica, Industrial, Agrária e das Redes.","habilidades":[{"codigo":"H16","verbo_operacao":"Identificar técnicas","recortes_temas":["Revoluções Industriais","Fordismo","Toyotismo","meio técnico-científico"],"distratores_comuns":"Trocar Fordismo com Toyotismo.","foco_ia":"Automação e organização do tempo/espaço."},{"codigo":"H17","verbo_operacao":"Analisar produção","recortes_temas":["Desconcentração industrial","guerra fiscal","tecnopolos","cadeias globais"],"distratores_comuns":"Achar que indústria não precisa de localização.","foco_ia":"P&D em países centrais e montagem em emergentes."},{"codigo":"H18","verbo_operacao":"Analisar circulação","recortes_temas":["Modais de transporte","logística","portos","hubs","e-commerce"],"distratores_comuns":"Ignorar custo-benefício dos modais.","foco_ia":"Gargalos logísticos no escoamento de grãos."},{"codigo":"H19","verbo_operacao":"Reconhecer usos","recortes_temas":["Mecanização agrícola","agricultura de precisão","smart cities"],"distratores_comuns":"Confundir produtividade com emprego rural.","foco_ia":"Êxodo rural qualificado ou apps no espaço urbano."},{"codigo":"H20","verbo_operacao":"Selecionar argumentos","recortes_temas":["Uberização","precarização","trabalho remoto","IA","desemprego estrutural"],"distratores_comuns":"Confundir desemprego conjuntural e estrutural.","foco_ia":"Flexibilidade vs. perda de direitos trabalhistas."}]},{"codigo":"C5","titulo":"Cidadania, Democracia e Direitos","descricao":"Utilizar os conhecimentos históricos para compreender e valorizar os fundamentos da cidadania e da democracia.","papel":"Baixo a Médio. Espacialização dos direitos: acesso à cidade, saneamento e mobilidade.","habilidades":[{"codigo":"H21","verbo_operacao":"Identificar redes","recortes_temas":["Exclusão digital","desertos de internet","fluxos informacionais"],"distratores_comuns":"Tratar acesso à internet como homogêneo.","foco_ia":"Desigualdade espacial de banda larga."},{"codigo":"H22","verbo_operacao":"Analisar leis","recortes_temas":["Estatuto da Cidade","Plano Diretor","Código Florestal","zoneamento"],"distratores_comuns":"Achar que Plano Diretor é lei federal única.","foco_ia":"Plano Diretor contra especulação imobiliária."},{"codigo":"H23","verbo_operacao":"Analisar ética","recortes_temas":["Ética socioambiental","responsabilidade intergeracional"],"distratores_comuns":"Reduzir sustentabilidade a ações domésticas.","foco_ia":"Crescimento imediato vs. gerações futuras."},{"codigo":"H24","verbo_operacao":"Relacionar cidadania","recortes_temas":["Orçamento participativo","conselhos","direito à cidade"],"distratores_comuns":"Confundir cidadania com voto ou consumo.","foco_ia":"Participação popular em infraestrutura local."},{"codigo":"H25","verbo_operacao":"Identificar inclusão","recortes_temas":["Saneamento básico","mobilidade urbana","moradia popular"],"distratores_comuns":"Medidas paliativas que reforçam segregação.","foco_ia":"Integração urbana reduzindo deslocamentos."}]},{"codigo":"C6","titulo":"Sociedade e Natureza (Núcleo Duro)","descricao":"Compreender a sociedade e a natureza, reconhecendo suas interações no espaço em diferentes contextos históricos e geográficos.","papel":"Absoluto / Quase Exclusivo. Geografia Física, Biogeografia, Energia e Meio Ambiente.","habilidades":[{"codigo":"H26","verbo_operacao":"Identificar paisagem","recortes_temas":["Relevo","solos","bacias hidrográficas","massas de ar","biomas"],"distratores_comuns":"Confundir biomas (ex.: Caatinga ou Cerrado).","foco_ia":"Adaptação humana a clima e relevo."},{"codigo":"H27","verbo_operacao":"Analisar impactos","recortes_temas":["Ilhas de calor","inversão térmica","enchentes","arenização","desertificação"],"distratores_comuns":"Confundir arenização (Pampa) e desertificação.","foco_ia":"Impermeabilização e eventos extremos."},{"codigo":"H28","verbo_operacao":"Relacionar energia","recortes_temas":["Matriz energética","mineração","transição energética","créditos de carbono"],"distratores_comuns":"Achar que renovável não gera impacto.","foco_ia":"Impactos locais da transição energética."},{"codigo":"H29","verbo_operacao":"Reconhecer recursos","recortes_temas":["Rios voadores","aquíferos","petróleo","terras raras","biodiversidade"],"distratores_comuns":"Tratar água doce como recurso infinito.","foco_ia":"Desmatamento amazônico e crise hídrica."},{"codigo":"H30","verbo_operacao":"Avaliar preservação","recortes_temas":["Conferências ambientais (COPs)","Unidades de Conservação"],"distratores_comuns":"Confundir preservação e conservação.","foco_ia":"Desafios globais de acordos climáticos."}]}]},{"id":"historia","nome":"História","prompt_mestre_template":PROMPT_BASE,"competencias":[{"codigo":"C1","titulo":"Cultura, Memória e Diversidade (Núcleo Duro)","descricao":"Compreender os elementos culturais que constituem as identidades.","papel":"Dominante. Fontes históricas, memória, patrimônio, povos originários e diáspora africana.","habilidades":[{"codigo":"H1","verbo_operacao":"Interpretar fontes","recortes_temas":["Cartas coloniais","crônicas","charges","pinturas","fontes orais"],"distratores_comuns":"Anacronismo (julgar passado com valores atuais).","foco_ia":"Fonte primária exigindo intencionalidade."},{"codigo":"H2","verbo_operacao":"Analisar memória","recortes_temas":["História pública","monumentos","datas cívicas","disputas de memória"],"distratores_comuns":"Tratar memória oficial como verdade neutra.","foco_ia":"Ressignificação de estátuas ou narrativas."},{"codigo":"H3","verbo_operacao":"Associar cultura","recortes_temas":["Matrizes africanas/indígenas","sincretismo","heranças coloniais"],"distratores_comuns":"Reduzir cultura a traços isolados.","foco_ia":"Resistência cultural e permanências."},{"codigo":"H4","verbo_operacao":"Comparar visões","recortes_temas":["Colonizadores vs. nativos","leituras sobre Revoluções e Ditadura"],"distratores_comuns":"Endossar apenas um dos autores.","foco_ia":"Dois relatos antagônicos de época."},{"codigo":"H5","verbo_operacao":"Identificar patrimônio","recortes_temas":["IPHAN","quilombos","modos de vida indígenas e populares"],"distratores_comuns":"Valorizar apenas patrimônio monumental.","foco_ia":"Práticas imateriais como patrimônio vivo."}]},{"codigo":"C2","titulo":"Espaço Geográfico, Território e Poder","descricao":"Compreender as transformações dos espaços geográficos como produto das relações socioeconômicas e culturais de poder.","papel":"Forte / Compartilhado. Fronteiras históricas, imperialismo, guerras mundiais e descolonização.","habilidades":[{"codigo":"H6","verbo_operacao":"Interpretar mapas","recortes_temas":["Tordesilhas","Partilha da África","Europa pós-guerras","rotas"],"distratores_comuns":"Ler mapa histórico com limites atuais.","foco_ia":"Alterações territoriais após tratados."},{"codigo":"H7","verbo_operacao":"Identificar poder","recortes_temas":["Mercantilismo","Imperialismo","1ª/2ª Guerras","Guerra Fria"],"distratores_comuns":"Atribuir conflitos apenas a estopins.","foco_ia":"Conferência de Berlim e tensões atuais."},{"codigo":"H8","verbo_operacao":"Analisar fluxos","recortes_temas":["Tráfico transatlântico","imigração e branqueamento","refugiados"],"distratores_comuns":"Tratar migração histórica como espontânea.","foco_ia":"Políticas migratórias e trabalho livre."},{"codigo":"H9","verbo_operacao":"Comparar escalas","recortes_temas":["Pólis vs. Império Romano","Feudalismo","modelos coloniais"],"distratores_comuns":"Generalizar um modelo para todos os casos.","foco_ia":"Administração colonial comparada."},{"codigo":"H10","verbo_operacao":"Reconhecer lutas","recortes_temas":["Palmares","revoltas coloniais","Canudos","Contestado","Vacina"],"distratores_comuns":"Classificar revoltas apenas como desordem.","foco_ia":"Movimentos populares e ordem republicana."}]},{"codigo":"C3","titulo":"Instituições Sociais, Políticas e Econômicas (Núcleo Duro)","descricao":"Compreender a produção e o papel histórico das instituições sociais, políticas e econômicas.","papel":"Dominante. Antiguidade, Idade Média, Estados Modernos, Brasil Império e República.","habilidades":[{"codigo":"H11","verbo_operacao":"Identificar práticas","recortes_temas":["Estratificação estamental","sociedade açucareira","operariado"],"distratores_comuns":"Confundir estamento e classe social.","foco_ia":"Hierarquias sociais em registros cotidianos."},{"codigo":"H12","verbo_operacao":"Analisar justiça","recortes_temas":["Direito Romano","leis abolicionistas","Constituições","CLT"],"distratores_comuns":"Ler leis reformistas como rupturas plenas.","foco_ia":"Texto legal vs. aplicação prática."},{"codigo":"H13","verbo_operacao":"Analisar disputas","recortes_temas":["Revoluções Inglesa/Francesa/Russa","Diretas Já","sindicatos"],"distratores_comuns":"Confundir burguesia e demandas populares.","foco_ia":"Grupos sociais na ampliação de direitos."},{"codigo":"H14","verbo_operacao":"Comparar visões","recortes_temas":["Liberais vs. conservadores","Era Vargas","debates parlamentares"],"distratores_comuns":"Rótulos binários fora do vocabulário da época.","foco_ia":"Discursos opostos sobre Estado e economia."},{"codigo":"H15","verbo_operacao":"Avaliar conflitos","recortes_temas":["Guerras Púnicas","Cruzadas","Independências","Regência","totalitarismo"],"distratores_comuns":"Explicações conspiratórias ou monocausais.","foco_ia":"Consequências de regimes autoritários."}]},{"codigo":"C4","titulo":"Tecnologia, Trabalho e Produção","descricao":"Entender as transformações técnicas e tecnológicas e seu impacto nos processos de produção, no desenvolvimento do conhecimento e na vida social.","papel":"Forte / Compartilhado. Formas históricas de trabalho e Revoluções Industriais.","habilidades":[{"codigo":"H16","verbo_operacao":"Identificar técnicas","recortes_temas":["Imprensa de Gutenberg","vapor","linha de montagem","navegação"],"distratores_comuns":"Tecnologia como agente autônomo.","foco_ia":"Imprensa/mecanização e circulação de ideias."},{"codigo":"H17","verbo_operacao":"Analisar produção","recortes_temas":["Engenhos","cercamentos","industrialização europeia e JK/Vargas"],"distratores_comuns":"Confundir industrialização clássica e tardia.","foco_ia":"Plano de Metas e integração territorial."},{"codigo":"H18","verbo_operacao":"Analisar circulação","recortes_temas":["Comércio transaariano","especiarias","tráfico atlântico","café"],"distratores_comuns":"Reduzir tráfico a 'trocas comerciais'.","foco_ia":"Comércio atlântico e acumulação de capital."},{"codigo":"H19","verbo_operacao":"Reconhecer usos","recortes_temas":["Revolução Neolítica","ferrovias","reformas urbanas (Haussmann/Passos)"],"distratores_comuns":"Ignorar exclusão social de reformas urbanas.","foco_ia":"Modernização urbana e segregação."},{"codigo":"H20","verbo_operacao":"Selecionar argumentos","recortes_temas":["Ludismo","greves do séc. XIX","CLT","disciplina do relógio"],"distratores_comuns":"Reduzir ludismo a aversão irracional.","foco_ia":"Disciplina fabril vs. resistência operária."}]},{"codigo":"C5","titulo":"Cidadania, Democracia e Direitos (Núcleo Duro)","descricao":"Utilizar os conhecimentos históricos para compreender e valorizar os fundamentos da cidadania e da democracia.","papel":"Dominante. Iluminismo, Democracia Antiga/Moderna, Direitos Humanos e Redemocratização.","habilidades":[{"codigo":"H21","verbo_operacao":"Identificar mídia","recortes_temas":["Imprensa","propaganda nazifascista","DIP","censura na Ditadura"],"distratores_comuns":"Propaganda estatal como mera informação.","foco_ia":"Rádio e imprensa na legitimação do poder."},{"codigo":"H22","verbo_operacao":"Analisar leis","recortes_temas":["Voto feminino (1932)","CLT","ECA","Constituição de 1988"],"distratores_comuns":"Atribuir conquistas apenas a governantes.","foco_ia":"Sufragismo e Código Eleitoral de 1932."},{"codigo":"H23","verbo_operacao":"Analisar ética","recortes_temas":["Iluminismo","Declaração de 1789","DUDH (1948)"],"distratores_comuns":"Confundir cidadania universal e censitária.","foco_ia":"Princípios iluministas em revoluções."},{"codigo":"H24","verbo_operacao":"Relacionar cidadania","recortes_temas":["Democracia ateniense","República Romana","redemocratização"],"distratores_comuns":"Igualar democracia grega e moderna.","foco_ia":"Democracia direta vs. representativa."},{"codigo":"H25","verbo_operacao":"Identificar inclusão","recortes_temas":["Movimento Negro Unificado","ações afirmativas","saúde pública"],"distratores_comuns":"Confundir igualdade formal e material.","foco_ia":"Movimento Negro na Constituição de 1988."}]},{"codigo":"C6","titulo":"Sociedade e Natureza","descricao":"Compreender a sociedade e a natureza, reconhecendo suas interações no espaço em diferentes contextos históricos e geográficos.","papel":"Transversal / Secundário. História Ambiental, ciclos econômicos predatórios e saberes indígenas.","habilidades":[{"codigo":"H26","verbo_operacao":"Identificar paisagem","recortes_temas":["Crescente Fértil","terraços incas","ocupação litorânea"],"distratores_comuns":"Determinismo geográfico sem trabalho humano.","foco_ia":"Técnicas antigas como resposta cultural."},{"codigo":"H27","verbo_operacao":"Analisar impactos","recortes_temas":["Devastação da Mata Atlântica","mineração colonial","rios"],"distratores_comuns":"Degradação como fenômeno só do séc. XX.","foco_ia":"Esgotamento do solo na monocultura."},{"codigo":"H28","verbo_operacao":"Relacionar energia","recortes_temas":["Carvão na Revolução Industrial","Revolução Verde","desastres"],"distratores_comuns":"Desassociar tecnologia de escolhas políticas.","foco_ia":"Carvão mineral e sanitização urbana."},{"codigo":"H29","verbo_operacao":"Reconhecer recursos","recortes_temas":["Drogas do sertão","ciclo da borracha","especiarias","petróleo"],"distratores_comuns":"Ignorar deslocamento forçado na extração.","foco_ia":"Extração da borracha e povos locais."},{"codigo":"H30","verbo_operacao":"Avaliar preservação","recortes_temas":["Ecologismo (anos 1960/70)","Eco-92","Chico Mendes"],"distratores_comuns":"Reduzir ambientalismo a pauta estética.","foco_ia":"Reservas Extrativistas nos anos 1980."}]}]},{"id":"sociologia","nome":"Sociologia","prompt_mestre_template":PROMPT_BASE,"competencias":[{"codigo":"C1","titulo":"Cultura, Memória e Diversidade (Núcleo Duro)","descricao":"Compreender os elementos culturais que constituem as identidades.","papel":"Dominante. Etnocentrismo, relativismo cultural, indústria cultural e identidades.","habilidades":[{"codigo":"H1","verbo_operacao":"Interpretar fontes","recortes_temas":["Etnografia","pesquisas de opinião","dados censitários","mídia"],"distratores_comuns":"Senso comum ou preconceito em vez da fonte.","foco_ia":"Trecho antropológico e lógica social."},{"codigo":"H2","verbo_operacao":"Analisar memória","recortes_temas":["Memória coletiva (Halbwachs)","esquecimento","minorias"],"distratores_comuns":"Memória como fenômeno puramente individual.","foco_ia":"Espaços alternativos de memória."},{"codigo":"H3","verbo_operacao":"Associar cultura","recortes_temas":["Formação brasileira (Freyre, Buarque, Darcy)","democracia racial"],"distratores_comuns":"Confundir convivência com ausência de racismo.","foco_ia":"Cordialidade vs. hierarquias sociais."},{"codigo":"H4","verbo_operacao":"Comparar visões","recortes_temas":["Etnocentrismo vs. relativismo","indústria cultural (Frankfurt)"],"distratores_comuns":"Hierarquizar culturas como superiores.","foco_ia":"Massificação vs. apropriação criativa."},{"codigo":"H5","verbo_operacao":"Identificar patrimônio","recortes_temas":["Famílias","diversidade religiosa","culturas juvenis e periféricas"],"distratores_comuns":"Tratar práticas não hegemônicas como desvios.","foco_ia":"Hip-hop e saraus como identidade."}]},{"codigo":"C2","titulo":"Espaço Geográfico, Território e Poder","descricao":"Compreender as transformações dos espaços geográficos como produto das relações socioeconômicas e culturais de poder.","papel":"Transversal / Compartilhado. Fronteiras simbólicas, desigualdade global e ação coletiva.","habilidades":[{"codigo":"H6","verbo_operacao":"Interpretar dados","recortes_temas":["Índice de Gini","pirâmides sociais","renda e escolaridade"],"distratores_comuns":"Confundir absolutos e percentuais.","foco_ia":"Mobilidade social por gênero e raça."},{"codigo":"H7","verbo_operacao":"Identificar poder","recortes_temas":["Globalização assimétrica","imperialismo cultural","mídia"],"distratores_comuns":"Globalização como homogeneização igualitária.","foco_ia":"Capital móvel vs. barreiras ao trabalho."},{"codigo":"H8","verbo_operacao":"Analisar fluxos","recortes_temas":["Xenofobia","integração de imigrantes","estigmatização"],"distratores_comuns":"Rejeição apenas por traços individuais.","foco_ia":"Construção discursiva do imigrante."},{"codigo":"H9","verbo_operacao":"Comparar escalas","recortes_temas":["Capitalismo central/periférico","Bem-Estar vs. neoliberalismo"],"distratores_comuns":"Confundir proteção social e totalitarismo.","foco_ia":"Seguridade social em contextos distintos."},{"codigo":"H10","verbo_operacao":"Reconhecer lutas","recortes_temas":["Feminismo","movimento negro","LGBTQIA+","coletivos em rede"],"distratores_comuns":"Reduzir movimentos a partidos políticos.","foco_ia":"Ocupação de espaços urbanos e digitais."}]},{"codigo":"C3","titulo":"Instituições Sociais, Políticas e Econômicas (Núcleo Duro)","descricao":"Compreender a produção e o papel histórico das instituições sociais, políticas e econômicas.","papel":"Dominante. Durkheim, Weber, Marx, Bourdieu, Bauman e Foucault.","habilidades":[{"codigo":"H11","verbo_operacao":"Identificar práticas","recortes_temas":["Socialização","fato social","ação social","habitus","capital cultural"],"distratores_comuns":"Naturalizar desigualdades por mérito nato.","foco_ia":"Reprodução de normas na escola/família."},{"codigo":"H12","verbo_operacao":"Analisar justiça","recortes_temas":["Controle social","violência simbólica","sistema prisional"],"distratores_comuns":"Confundir legalidade e legitimidade.","foco_ia":"Instituições jurídicas e estigmas."},{"codigo":"H13","verbo_operacao":"Analisar disputas","recortes_temas":["Luta de classes","ação coletiva","sociedade civil"],"distratores_comuns":"Mudança apenas por boa vontade de elites.","foco_ia":"Interesses econômicos vs. direitos."},{"codigo":"H14","verbo_operacao":"Comparar visões","recortes_temas":["Meritocracia vs. desigualdade estrutural","políticas públicas"],"distratores_comuns":"Reproduzir apenas um ponto de vista.","foco_ia":"Diagnósticos distintos sobre pobreza."},{"codigo":"H15","verbo_operacao":"Avaliar conflitos","recortes_temas":["Polarização","pós-verdade","gênero","racismo institucional"],"distratores_comuns":"Explicações biológicas ou morais isoladas.","foco_ia":"Exclusão social e conflitos urbanos."}]},{"codigo":"C4","titulo":"Tecnologia, Trabalho e Produção (Núcleo Duro)","descricao":"Entender as transformações técnicas e tecnológicas e seu impacto nos processos de produção, no desenvolvimento do conhecimento e na vida social.","papel":"Alto. Divisão do trabalho, alienação, uberização, consumo e redes.","habilidades":[{"codigo":"H16","verbo_operacao":"Identificar técnicas","recortes_temas":["Solidariedade mecânica/orgânica","burocracia","alienação"],"distratores_comuns":"Confundir Durkheim e Marx no trabalho.","foco_ia":"Artesão vs. linha de montagem."},{"codigo":"H17","verbo_operacao":"Analisar produção","recortes_temas":["Divisão sexual/internacional do trabalho","economia do cuidado"],"distratores_comuns":"Ignorar trabalho doméstico não remunerado.","foco_ia":"Tarefas domésticas e inserção feminina."},{"codigo":"H18","verbo_operacao":"Analisar circulação","recortes_temas":["Sociedade de consumo (Bauman)","obsolescência","fetiche"],"distratores_comuns":"Consumo apenas como necessidade biológica.","foco_ia":"Marcadores de identidade no consumo."},{"codigo":"H19","verbo_operacao":"Reconhecer usos","recortes_temas":["Modernidade líquida","vigilância digital","algoritmos","bolhas"],"distratores_comuns":"Plataformas digitais como neutras.","foco_ia":"Algoritmos e esfera pública."},{"codigo":"H20","verbo_operacao":"Selecionar argumentos","recortes_temas":["Uberização","flexibilização","empreendedorismo de si"],"distratores_comuns":"Autonomia declarada sem subordinação.","foco_ia":"Flexibilidade vs. desproteção social."}]},{"codigo":"C5","titulo":"Cidadania, Democracia e Direitos (Núcleo Duro)","descricao":"Utilizar os conhecimentos históricos para compreender e valorizar os fundamentos da cidadania e da democracia.","papel":"Dominante. Direitos civis, políticos e sociais (Marshall), esfera pública e inclusão.","habilidades":[{"codigo":"H21","verbo_operacao":"Identificar mídia","recortes_temas":["Esfera pública (Habermas)","desinformação","fake news"],"distratores_comuns":"Volume de dados como garantia democrática.","foco_ia":"Redes na mobilização e desinformação."},{"codigo":"H22","verbo_operacao":"Analisar leis","recortes_temas":["Direitos (Marshall)","Lei Maria da Penha","igualdade racial"],"distratores_comuns":"Confundir direitos civis e sociais.","foco_ia":"Movimentos sociais em políticas públicas."},{"codigo":"H23","verbo_operacao":"Analisar ética","recortes_temas":["Corrupção sistêmica","clientelismo","patrimonialismo"],"distratores_comuns":"Patrimonialismo como mero desvio moral.","foco_ia":"Público vs. privado nas instituições."},{"codigo":"H24","verbo_operacao":"Relacionar cidadania","recortes_temas":["Conselhos gestores","democracia participativa","representação"],"distratores_comuns":"Reduzir cidadania ao ato de votar.","foco_ia":"Sub-representação de minorias."},{"codigo":"H25","verbo_operacao":"Identificar inclusão","recortes_temas":["Ações afirmativas","equidade vs. igualdade formal"],"distratores_comuns":"Equidade como 'privilégio'.","foco_ia":"Igualdade formal vs. equidade material."}]},{"codigo":"C6","titulo":"Sociedade e Natureza","descricao":"Compreender a sociedade e a natureza, reconhecendo suas interações no espaço em diferentes contextos históricos e geográficos.","papel":"Transversal. Sociologia Ambiental: justiça ambiental, racismo ambiental e risco.","habilidades":[{"codigo":"H26","verbo_operacao":"Identificar paisagem","recortes_temas":["Cosmovisões indígenas vs. utilitarismo ocidental"],"distratores_comuns":"Generalizar relação predatória como única.","foco_ia":"Concepção mercantil vs. pertencimento."},{"codigo":"H27","verbo_operacao":"Analisar impactos","recortes_temas":["Racismo ambiental","exposição desigual a enchentes"],"distratores_comuns":"Impactos climáticos como homogêneos.","foco_ia":"Vulnerabilidade e eventos extremos."},{"codigo":"H28","verbo_operacao":"Relacionar energia","recortes_temas":["Sociedade de risco (Beck)","lixo eletrônico","empreendimentos"],"distratores_comuns":"Riscos como meros acidentes isolados.","foco_ia":"Avanço técnico e riscos globais."},{"codigo":"H29","verbo_operacao":"Reconhecer recursos","recortes_temas":["Bens comuns (água, sementes)","comunidades locais"],"distratores_comuns":"Ignorar conflito entre lucro e subsistência.","foco_ia":"Corporações vs. populações locais."},{"codigo":"H30","verbo_operacao":"Avaliar preservação","recortes_temas":["Cidadania planetária","culpabilização individual"],"distratores_comuns":"Reduzir crise a hábitos domésticos.","foco_ia":"Responsabilidade individual vs. sistêmica."}]}]},{"id":"filosofia","nome":"Filosofia","prompt_mestre_template":PROMPT_BASE,"competencias":[{"codigo":"C1","titulo":"Cultura, Memória e Diversidade (Núcleo Forte)","descricao":"Compreender os elementos culturais que constituem as identidades.","papel":"Alto. Mito ao logos, Estética, Hermenêutica e crítica do conhecimento.","habilidades":[{"codigo":"H1","verbo_operacao":"Interpretar fontes","recortes_temas":["Fragmentos clássicos/modernos","alegorias (Caverna)","diálogos"],"distratores_comuns":"Leitura literal da metáfora filosófica.","foco_ia":"Problema central em diálogo/aforismo."},{"codigo":"H2","verbo_operacao":"Analisar memória","recortes_temas":["Tradição oral vs. escrita filosófica","narrativa mítica"],"distratores_comuns":"Mito como simples mentira infantil.","foco_ia":"Autoridade mítica vs. argumentação."},{"codigo":"H3","verbo_operacao":"Associar cultura","recortes_temas":["Racionalismo","iluminismo","estoicismo","existencialismo"],"distratores_comuns":"Reduzir filosofia a frases de autoajuda.","foco_ia":"Conceitos clássicos em dilemas atuais."},{"codigo":"H4","verbo_operacao":"Comparar visões","recortes_temas":["Racionalismo vs. empirismo","Platão vs. Aristóteles"],"distratores_comuns":"Trocar teses de filósofos opostos.","foco_ia":"Origem do conhecimento: razão vs. sentidos."},{"codigo":"H5","verbo_operacao":"Identificar patrimônio","recortes_temas":["Estética (Benjamin, Adorno, Kant)","aura e reprodutibilidade"],"distratores_comuns":"Confundir reprodutibilidade com elitismo.","foco_ia":"Reprodução em massa e acesso à arte."}]},{"codigo":"C2","titulo":"Espaço Geográfico, Território e Poder","descricao":"Compreender as transformações dos espaços geográficos como produto das relações socioeconômicas e culturais de poder.","papel":"Secundário / Transversal. Soberania, biopoder, cosmopolitismo e charges filosóficas.","habilidades":[{"codigo":"H6","verbo_operacao":"Interpretar signos","recortes_temas":["Esquemas conceituais","diagramas lógicos","charges"],"distratores_comuns":"Ignorar ironia ou tese implícita.","foco_ia":"Charge articulando crítica ao poder."},{"codigo":"H7","verbo_operacao":"Identificar poder","recortes_temas":["Cosmopolitismo (Kant)","realismo político (Maquiavel)"],"distratores_comuns":"Maquiavel como apologia à crueldade.","foco_ia":"Soberania estatal e cooperação."},{"codigo":"H8","verbo_operacao":"Analisar fluxos","recortes_temas":["Hospitalidade cosmopolita","biopolítica (Foucault)"],"distratores_comuns":"Biopolítica apenas como repressão policial.","foco_ia":"Acolhimento vs. soberania nacional."},{"codigo":"H9","verbo_operacao":"Comparar escalas","recortes_temas":["Utopias (Platão, More)","contratualismo e Estado"],"distratores_comuns":"República de Platão como democracia atual.","foco_ia":"Governo dos filósofos vs. democracia."},{"codigo":"H10","verbo_operacao":"Reconhecer lutas","recortes_temas":["Desobediência civil (Thoreau, Arendt, Habermas)"],"distratores_comuns":"Confundir com criminalidade ou golpe.","foco_ia":"Desobediência civil e democracia."}]},{"codigo":"C3","titulo":"Instituições Sociais, Políticas e Econômicas (Núcleo Forte)","descricao":"Compreender a produção e o papel histórico das instituições sociais, políticas e econômicas.","papel":"Alto. Contratualistas, Maquiavel, Aristóteles e teorias de Justiça.","habilidades":[{"codigo":"H11","verbo_operacao":"Identificar práticas","recortes_temas":["Estado de natureza (Hobbes, Locke, Rousseau)","zoon politikon"],"distratores_comuns":"Trocar Hobbes e Rousseau no estado natural.","foco_ia":"Origem contratual do Estado."},{"codigo":"H12","verbo_operacao":"Analisar justiça","recortes_temas":["Justiça distributiva","véu da ignorância (John Rawls)"],"distratores_comuns":"Equidade como igualitarismo absoluto.","foco_ia":"Véu da ignorância em leis justas."},{"codigo":"H13","verbo_operacao":"Analisar disputas","recortes_temas":["Direito de resistência (Locke)","reconhecimento (Honneth)"],"distratores_comuns":"Atribuir direito de revolução a Hobbes.","foco_ia":"Resistência contra violação de direitos."},{"codigo":"H14","verbo_operacao":"Comparar visões","recortes_temas":["Liberalismo","absolutismo","república (Montesquieu)"],"distratores_comuns":"Misturar propriedade em Locke e Rousseau.","foco_ia":"Limites do poder entre contratualistas."},{"codigo":"H15","verbo_operacao":"Avaliar conflitos","recortes_temas":["Banalidade do mal (Arendt)","sociedade disciplinar"],"distratores_comuns":"Banalidade do mal como isenção moral.","foco_ia":"Ausência de crítica e autoritarismo."}]},{"codigo":"C4","titulo":"Tecnologia, Trabalho e Produção","descricao":"Entender as transformações técnicas e tecnológicas e seu impacto nos processos de produção, no desenvolvimento do conhecimento e na vida social.","papel":"Médio / Compartilhado. Filosofia da Ciência, ética tecnológica e razão instrumental.","habilidades":[{"codigo":"H16","verbo_operacao":"Identificar técnicas","recortes_temas":["Bacon","método cartesiano","empirismo e ciência moderna"],"distratores_comuns":"Confundir indução (Bacon) e dedução.","foco_ia":"Natureza como objeto de domínio técnico."},{"codigo":"H17","verbo_operacao":"Analisar produção","recortes_temas":["Trabalho intelectual/manual","ética da responsabilidade (Hans Jonas)"],"distratores_comuns":"Ciência como progresso moral automático.","foco_ia":"Capacidade técnica vs. limites morais."},{"codigo":"H18","verbo_operacao":"Analisar circulação","recortes_temas":["Razão instrumental (Frankfurt)","utilitarismo"],"distratores_comuns":"Reduzir utilitarismo a egoísmo estrito.","foco_ia":"Razão emancipatória vs. instrumental."},{"codigo":"H19","verbo_operacao":"Reconhecer usos","recortes_temas":["Panóptico","vigilância digital","bioética e IA"],"distratores_comuns":"Vigilância apenas como coerção externa.","foco_ia":"Panóptico e monitoramento digital."},{"codigo":"H20","verbo_operacao":"Selecionar argumentos","recortes_temas":["Ética da técnica","autonomia","falsificabilidade (Popper)"],"distratores_comuns":"Confundir ciência e pseudociência.","foco_ia":"Limites éticos da IA no trabalho."}]},{"codigo":"C5","titulo":"Cidadania, Democracia e Direitos (Núcleo Duro)","descricao":"Utilizar os conhecimentos históricos para compreender e valorizar os fundamentos da cidadania e da democracia.","papel":"Dominante. Ética, Moral, Autonomia (Kant), Virtude (Aristóteles) e Democracia.","habilidades":[{"codigo":"H21","verbo_operacao":"Identificar discurso","recortes_temas":["Agir comunicativo (Habermas)","sofistas vs. Sócrates"],"distratores_comuns":"Confundir retórica e dialética.","foco_ia":"Diálogo racional e consenso."},{"codigo":"H22","verbo_operacao":"Analisar leis","recortes_temas":["Direitos naturais (Locke)","autonomia e contrato social"],"distratores_comuns":"Direitos como concessão arbitrária.","foco_ia":"Liberdade de expressão e consciência."},{"codigo":"H23","verbo_operacao":"Analisar ética","recortes_temas":["Virtudes (Aristóteles)","imperativo categórico (Kant)"],"distratores_comuns":"Confundir moral e ética.","foco_ia":"Ação por interesse vs. por dever."},{"codigo":"H24","verbo_operacao":"Relacionar cidadania","recortes_temas":["Vontade geral (Rousseau)","divisão de poderes","isonomia"],"distratores_comuns":"Vontade geral como soma de interesses.","foco_ia":"Separação de poderes contra arbítrio."},{"codigo":"H25","verbo_operacao":"Identificar inclusão","recortes_temas":["Tolerância (Locke/Voltaire)","dignidade como fim em si"],"distratores_comuns":"Tratar pessoas como meios econômicos.","foco_ia":"Tolerância e pluralidade democrática."}]},{"codigo":"C6","titulo":"Sociedade e Natureza","descricao":"Compreender a sociedade e a natureza, reconhecendo suas interações no espaço em diferentes contextos históricos e geográficos.","papel":"Pontual / Transversal. Ética Ambiental, Bioética e crítica ao antropocentrismo.","habilidades":[{"codigo":"H26","verbo_operacao":"Identificar physis","recortes_temas":["Pré-socráticos","arché e harmonia com a natureza"],"distratores_comuns":"Physis como paisagem estática.","foco_ia":"Mito para investigação racional."},{"codigo":"H27","verbo_operacao":"Analisar impactos","recortes_temas":["Antropocentrismo vs. biocentrismo/ecocentrismo"],"distratores_comuns":"Preservação apenas utilitária.","foco_ia":"Domínio cartesiano vs. cuidado."},{"codigo":"H28","verbo_operacao":"Relacionar energia","recortes_temas":["Princípio da responsabilidade (Hans Jonas)"],"distratores_comuns":"Ética tradicional como suficiente.","foco_ia":"Dever moral com gerações futuras."},{"codigo":"H29","verbo_operacao":"Reconhecer recursos","recortes_temas":["Estatuto moral dos animais e direitos da natureza"],"distratores_comuns":"Bioética apenas como sentimento.","foco_ia":"Comunidade moral além do humano."},{"codigo":"H30","verbo_operacao":"Avaliar preservação","recortes_temas":["Solidariedade intergeracional e justiça climática"],"distratores_comuns":"Ignorar finitude dos recursos.","foco_ia":"Critérios de responsabilidade universal."}]}]}]};
    const LS_DISC_KEY = 'prof_enem_active_disc';
    const LS_SAVED_KEY = 'prof_enem_saved_prompts';

    let currentDiscId = localStorage.getItem(LS_DISC_KEY) || DATA.disciplinas[0].id;
    if (!DATA.disciplinas.some(d => d.id === currentDiscId)) {
      currentDiscId = DATA.disciplinas[0].id;
    }

    // Tab switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    function switchTab(tabId) {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tabId));
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === 'tab-' + tabId));
    }

    function showToast(msg) {
      const t = document.getElementById('copyToast');
      t.textContent = msg;
      t.classList.add('show');
      setTimeout(() => t.classList.remove('show'), 2200);
    }

    // Render Discipline Buttons (Tab 1)
    const discBar = document.getElementById('discBar');
    function renderDiscButtons() {
      discBar.innerHTML = '';
      DATA.disciplinas.forEach(d => {
        const b = document.createElement('button');
        b.className = 'disc-btn' + (d.id === currentDiscId ? ' active' : '');
        b.textContent = d.nome;
        b.addEventListener('click', () => {
          currentDiscId = d.id;
          localStorage.setItem(LS_DISC_KEY, currentDiscId);
          renderDiscButtons();
          renderCompetencias();
          syncStudioDisc();
        });
        discBar.appendChild(b);
      });
      const activeDisc = DATA.disciplinas.find(d => d.id === currentDiscId);
      document.getElementById('lockStatus').textContent = `Área ativa: ${activeDisc.nome} (salva neste navegador)`;
    }

    function renderCompetencias() {
      const disc = DATA.disciplinas.find(d => d.id === currentDiscId);
      const list = document.getElementById('compList');
      list.innerHTML = '';

      disc.competencias.forEach((c, idx) => {
        const card = document.createElement('div');
        card.className = 'comp-card' + (idx === 0 ? ' open' : '');

        const habsHtml = c.habilidades.map(h => `
          <div class="hab-card">
            <div>
              <div class="hab-top">
                <span class="hab-code">${h.codigo}</span>
                <span class="hab-verbo">${h.verbo_operacao}</span>
              </div>
              <p class="hab-detail" style="margin-top:8px;"><strong>Recortes:</strong> ${h.recortes_temas.join(', ')}</p>
              <div class="hab-distrator" style="margin-top:8px;"><strong>Distrator comum:</strong> ${h.distratores_comuns}</div>
              <div class="hab-foco" style="margin-top:6px;"><strong>Foco IA:</strong> ${h.foco_ia}</div>
            </div>
            <button class="use-btn" onclick="usarHabilidade('${disc.id}', '${c.codigo}', '${h.codigo}')">
              Usar na elaboração →
            </button>
          </div>
        `).join('');

        card.innerHTML = `
          <div class="comp-header" onclick="this.parentElement.classList.toggle('open')">
            <div class="comp-badge">${c.codigo}</div>
            <div class="comp-info">
              <div class="comp-title">${c.titulo}</div>
              <div class="comp-desc">${c.descricao}</div>
              <div class="comp-papel">${c.papel}</div>
            </div>
            <div class="chevron">▼</div>
          </div>
          <div class="hab-grid">${habsHtml}</div>
        `;
        list.appendChild(card);
      });
    }

    // Tab 2 Studio Controls
    const selDisc = document.getElementById('selDisc');
    const selComp = document.getElementById('selComp');
    const selHab = document.getElementById('selHab');
    const inpTema = document.getElementById('inpTema');
    const selNivel = document.getElementById('selNivel');
    const inpQtd = document.getElementById('inpQtd');
    const inpInter = document.getElementById('inpInter');
    const promptOut = document.getElementById('promptOut');
    const lockedDiscBadge = document.getElementById('lockedDiscBadge');

    function initStudio() {
      selDisc.innerHTML = DATA.disciplinas.map(d => `<option value="${d.id}">${d.nome}</option>`).join('');
      selComp.addEventListener('change', () => { populateHabs(); updatePrompt(); });
      selHab.addEventListener('change', () => {
        const hab = getSelectedHab();
        if (hab && !inpTema.value.trim()) inpTema.value = hab.recortes_temas[0] || '';
        updatePrompt();
      });
      [inpTema, selNivel, inpQtd, inpInter].forEach(el => el.addEventListener('input', updatePrompt));

      syncStudioDisc();
      renderSavedPrompts();
    }

    function syncStudioDisc() {
      const disc = DATA.disciplinas.find(d => d.id === currentDiscId);
      selDisc.value = currentDiscId;
      lockedDiscBadge.textContent = `Travado em ${disc.nome}`;
      populateComps();
      updatePrompt();
    }

    function populateComps() {
      const disc = DATA.disciplinas.find(d => d.id === currentDiscId);
      selComp.innerHTML = disc.competencias.map(c => `<option value="${c.codigo}">${c.codigo} — ${c.titulo}</option>`).join('');
      populateHabs();
    }

    function populateHabs() {
      const disc = DATA.disciplinas.find(d => d.id === currentDiscId);
      const comp = disc.competencias.find(c => c.codigo === selComp.value);
      selHab.innerHTML = comp.habilidades.map(h => `<option value="${h.codigo}">${h.codigo} — ${h.verbo_operacao}</option>`).join('');
    }

    function getSelectedHab() {
      const disc = DATA.disciplinas.find(d => d.id === currentDiscId);
      const comp = disc.competencias.find(c => c.codigo === selComp.value);
      return comp.habilidades.find(h => h.codigo === selHab.value);
    }

    window.usarHabilidade = function(discId, compCode, habCode) {
      currentDiscId = discId;
      localStorage.setItem(LS_DISC_KEY, currentDiscId);
      renderDiscButtons();
      syncStudioDisc();
      selComp.value = compCode;
      populateHabs();
      selHab.value = habCode;
      const hab = getSelectedHab();
      if (hab) inpTema.value = hab.recortes_temas[0] || '';
      updatePrompt();
      switchTab('estudio');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    function updatePrompt() {
      const disc = DATA.disciplinas.find(d => d.id === currentDiscId);
      const comp = disc.competencias.find(c => c.codigo === selComp.value);
      const hab = comp.habilidades.find(h => h.codigo === selHab.value);

      const qtd = inpQtd.value || '1';
      const tema = inpTema.value.trim() || hab.recortes_temas.join(', ');
      const nivel = selNivel.value;
      const inter = inpInter.value.trim() || `Foco exclusivo em ${disc.nome}`;

      const prompt = disc.prompt_mestre_template
        .replace('{{disciplina}}', disc.nome)
        .replace('{{quantidade}}', qtd)
        .replace('{{competencia}}', `${comp.codigo} — ${comp.titulo}`)
        .replace('{{habilidade}}', `${hab.codigo} — ${hab.verbo_operacao}`)
        .replace('{{tema}}', tema)
        .replace('{{nivel_tri}}', nivel)
        .replace('{{interdisciplinaridade}}', inter)
        .replace('{{distratores_comuns}}', hab.distratores_comuns)
        .replace('{{foco_ia}}', hab.foco_ia);

      promptOut.value = prompt;
    }

    // Saved prompts in localStorage
    function getSaved() {
      try {
        return JSON.parse(localStorage.getItem(LS_SAVED_KEY) || '[]');
      } catch {
        return [];
      }
    }

    function savePromptsList(list) {
      localStorage.setItem(LS_SAVED_KEY, JSON.stringify(list));
      renderSavedPrompts();
    }

    function renderSavedPrompts() {
      const list = getSaved();
      const container = document.getElementById('savedList');
      if (!list.length) {
        container.innerHTML = '<div class="empty-msg">Nenhum prompt salvo ainda. Clique em "Salvar no Banco Local" para guardar aqui.</div>';
        return;
      }
      container.innerHTML = list.map((item, idx) => `
        <div class="saved-item">
          <div class="saved-meta">
            <strong>${item.disc} • ${item.comp} / ${item.hab} (${item.nivel})</strong>
            <small>${item.tema} — ${item.qtd} questão(ões)</small>
          </div>
          <div class="saved-actions">
            <button class="btn-xs" onclick="copiarSalvo(${idx})">Copiar</button>
            <button class="btn-xs danger" onclick="excluirSalvo(${idx})">Excluir</button>
          </div>
        </div>
      `).join('');
    }

    window.copiarSalvo = function(idx) {
      const item = getSaved()[idx];
      if (!item) return;
      navigator.clipboard.writeText(item.prompt).then(() => showToast('Prompt salvo copiado!'));
    };

    window.excluirSalvo = function(idx) {
      const list = getSaved();
      list.splice(idx, 1);
      savePromptsList(list);
    };

    document.getElementById('btnCopy').addEventListener('click', () => {
      navigator.clipboard.writeText(promptOut.value).then(() => showToast('Copiado para a área de transferência!'));
    });

    document.getElementById('btnSave').addEventListener('click', () => {
      const disc = DATA.disciplinas.find(d => d.id === currentDiscId);
      const comp = disc.competencias.find(c => c.codigo === selComp.value);
      const hab = comp.habilidades.find(h => h.codigo === selHab.value);
      const list = getSaved();
      list.unshift({
        disc: disc.nome,
        comp: comp.codigo,
        hab: hab.codigo,
        nivel: selNivel.value,
        qtd: inpQtd.value || '1',
        tema: inpTema.value.trim() || hab.recortes_temas[0],
        prompt: promptOut.value
      });
      savePromptsList(list.slice(0, 30));
      showToast('Salvo no banco local!');
    });

    document.getElementById('btnReset').addEventListener('click', () => {
      inpTema.value = '';
      inpInter.value = '';
      updatePrompt();
    });

    renderDiscButtons();
    renderCompetencias();
    initStudio();
