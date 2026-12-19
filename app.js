const questions = [
  {
    "id": 1,
    "discipline": "Direito Constitucional",
    "topic": "Direitos e garantias fundamentais",
    "board": "Cebraspe",
    "level": "Médio",
    "text": "Segundo a Constituição Federal, a casa é asilo inviolável do indivíduo. Em qual hipótese a entrada sem consentimento do morador é permitida?",
    "options": [
      "A qualquer hora, por ordem judicial.",
      "Durante o dia, por determinação judicial.",
      "Somente com autorização do Ministério Público.",
      "A qualquer hora, por decisão administrativa."
    ],
    "answer": 1,
    "explain": "A Constituição permite ingresso em caso de flagrante delito, desastre ou para prestar socorro, a qualquer hora; por determinação judicial, somente durante o dia (art. 5º, XI)."
  },
  {
    "id": 2,
    "discipline": "Direito Penal",
    "topic": "Lei penal no tempo",
    "board": "FGV",
    "level": "Médio",
    "text": "A lei penal posterior que deixa de considerar determinado fato como crime:",
    "options": [
      "Não retroage.",
      "Aplica-se apenas aos processos sem sentença.",
      "Retroage para beneficiar o agente.",
      "Depende de autorização judicial específica."
    ],
    "answer": 2,
    "explain": "A abolitio criminis retroage e extingue os efeitos penais da condenação, conforme art. 2º do Código Penal."
  },
  {
    "id": 3,
    "discipline": "Direito Administrativo",
    "topic": "Princípios da Administração Pública",
    "board": "Instituto AOCP",
    "level": "Fácil",
    "text": "O princípio que exige atuação administrativa honesta, ética e de boa-fé é o da:",
    "options": [
      "Publicidade.",
      "Moralidade.",
      "Eficiência.",
      "Continuidade."
    ],
    "answer": 1,
    "explain": "A moralidade administrativa impõe padrões éticos e de boa-fé à atuação da Administração Pública."
  },
  {
    "id": 4,
    "discipline": "Direito Processual Penal",
    "topic": "Provas",
    "board": "Cebraspe",
    "level": "Difícil",
    "text": "Sobre a prova ilícita, assinale a alternativa correta.",
    "options": [
      "É sempre admitida se for útil à acusação.",
      "É inadmissível, devendo ser desentranhada do processo, ressalvadas discussões sobre derivação e exceções legais/jurisprudenciais.",
      "Pode ser usada livremente no inquérito e na ação penal.",
      "É válida quando produzida por agente público."
    ],
    "answer": 1,
    "explain": "A Constituição (art. 5º, LVI) veda provas obtidas por meios ilícitos. O CPP disciplina o desentranhamento e a prova derivada no art. 157."
  },
  {
    "id": 5,
    "discipline": "Direitos Humanos",
    "topic": "Convenção Americana",
    "board": "FGV",
    "level": "Médio",
    "text": "A Convenção Americana sobre Direitos Humanos é também conhecida como:",
    "options": [
      "Pacto Internacional de San José da Costa Rica.",
      "Carta de Genebra.",
      "Tratado de Roma.",
      "Pacto de Lisboa."
    ],
    "answer": 0,
    "explain": "A Convenção Americana sobre Direitos Humanos foi adotada em San José, Costa Rica, em 1969."
  },
  {
    "id": 6,
    "discipline": "Legislação Especial",
    "topic": "Lei de Drogas",
    "board": "Instituto AOCP",
    "level": "Fácil",
    "text": "A Lei nº 11.343/2006 instituiu:",
    "options": [
      "O Código de Trânsito Brasileiro.",
      "O Sistema Nacional de Políticas Públicas sobre Drogas (Sisnad).",
      "A Lei de Execução Penal.",
      "O Estatuto do Desarmamento."
    ],
    "answer": 1,
    "explain": "A Lei 11.343/2006 institui o Sisnad e estabelece normas de prevenção, atenção, reinserção social e repressão à produção não autorizada e ao tráfico ilícito de drogas."
  },
  {
    "id": 7,
    "discipline": "Direito Constitucional",
    "topic": "Segurança Pública",
    "board": "Cebraspe",
    "level": "Fácil",
    "text": "De acordo com a Constituição Federal, a segurança pública é:",
    "options": [
      "Dever exclusivo das polícias.",
      "Dever do Estado, direito e responsabilidade de todos.",
      "Responsabilidade exclusiva da União.",
      "Atividade privada de interesse público."
    ],
    "answer": 1,
    "explain": "O art. 144 da Constituição estabelece que a segurança pública é dever do Estado, direito e responsabilidade de todos."
  },
  {
    "id": 8,
    "discipline": "Direito Penal",
    "topic": "Erro de tipo",
    "board": "FGV",
    "level": "Difícil",
    "text": "O erro sobre elemento constitutivo do tipo legal de crime:",
    "options": [
      "Sempre aumenta a pena.",
      "Exclui o dolo, permitindo punição por crime culposo se previsto em lei.",
      "Exclui automaticamente a ilicitude.",
      "É irrelevante para a responsabilidade penal."
    ],
    "answer": 1,
    "explain": "Nos termos do art. 20 do Código Penal, o erro sobre elemento constitutivo do tipo exclui o dolo, mas permite punição por crime culposo, se previsto em lei."
  },
  {
    "id": 9,
    "discipline": "Direito Administrativo",
    "topic": "Atos administrativos",
    "board": "Instituto AOCP",
    "level": "Médio",
    "text": "A presunção de legitimidade dos atos administrativos significa que:",
    "options": [
      "O ato nunca pode ser questionado.",
      "O ato é considerado válido até prova em contrário.",
      "O ato não precisa respeitar a lei.",
      "Todo ato é imutável."
    ],
    "answer": 1,
    "explain": "A presunção de legitimidade é relativa (juris tantum), admitindo prova em contrário e controle administrativo ou judicial."
  },
  {
    "id": 10,
    "discipline": "Direito Constitucional",
    "topic": "Direitos e garantias fundamentais",
    "board": "Cebraspe",
    "level": "Médio",
    "text": "Nos termos da Constituição Federal, o direito de reunião pacífica, sem armas, em locais abertos ao público:",
    "options": [
      "Depende de autorização prévia da autoridade policial.",
      "Exige apenas prévio aviso à autoridade competente, desde que não frustre outra reunião anteriormente convocada para o mesmo local.",
      "Pode ser exercido independentemente de aviso, ainda que frustre reunião anterior.",
      "Somente pode ocorrer mediante licença judicial."
    ],
    "answer": 1,
    "explain": "O art. 5º, XVI, assegura reunião pacífica e sem armas em locais abertos ao público, independentemente de autorização, desde que haja prévio aviso e não se frustre reunião anteriormente convocada."
  },
  {
    "id": 11,
    "discipline": "Direito Constitucional",
    "topic": "Direitos e garantias fundamentais",
    "board": "FGV",
    "level": "Médio",
    "text": "A Constituição Federal estabelece que ninguém será privado da liberdade ou de seus bens sem:",
    "options": [
      "Sentença penal condenatória.",
      "O devido processo legal.",
      "Autorização do Ministério Público.",
      "Decisão administrativa irrecorrível."
    ],
    "answer": 1,
    "explain": "O art. 5º, LIV, consagra o devido processo legal como garantia contra privação arbitrária da liberdade ou dos bens."
  },
  {
    "id": 12,
    "discipline": "Direito Constitucional",
    "topic": "Remédios constitucionais",
    "board": "Instituto AOCP",
    "level": "Médio",
    "text": "O habeas data é instrumento destinado, entre outras finalidades, a:",
    "options": [
      "Proteger a liberdade de locomoção.",
      "Assegurar o conhecimento de informações relativas à pessoa do impetrante constantes de registros ou bancos de dados governamentais ou de caráter público.",
      "Anular qualquer ato lesivo ao patrimônio público.",
      "Suprir ausência de norma regulamentadora."
    ],
    "answer": 1,
    "explain": "O habeas data (art. 5º, LXXII) permite conhecer e, nas hipóteses legais, retificar dados pessoais em registros governamentais ou de caráter público."
  },
  {
    "id": 13,
    "discipline": "Direito Constitucional",
    "topic": "Segurança Pública",
    "board": "Cebraspe",
    "level": "Fácil",
    "text": "Conforme o art. 144 da Constituição Federal, às polícias civis, dirigidas por delegados de polícia de carreira, incumbem:",
    "options": [
      "O policiamento ostensivo e a preservação da ordem pública.",
      "As funções de polícia judiciária e a apuração de infrações penais, exceto as militares, ressalvada a competência da União.",
      "A apuração de todas as infrações penais, inclusive as militares.",
      "A execução exclusiva das atividades de defesa civil."
    ],
    "answer": 1,
    "explain": "O art. 144, § 4º, atribui às polícias civis as funções de polícia judiciária e a apuração de infrações penais, exceto as militares, observada a competência da União."
  },
  {
    "id": 14,
    "discipline": "Direito Constitucional",
    "topic": "Organização do Estado",
    "board": "FGV",
    "level": "Médio",
    "text": "A competência para legislar sobre direito penal é:",
    "options": [
      "Concorrente entre União, estados e Distrito Federal.",
      "Privativa da União, admitida delegação aos estados por lei complementar para questões específicas.",
      "Comum a todos os entes federativos.",
      "Exclusiva dos estados quando o crime ocorrer em seu território."
    ],
    "answer": 1,
    "explain": "O art. 22, I, prevê competência privativa da União para legislar sobre direito penal. O parágrafo único admite autorização por lei complementar para questões específicas."
  },
  {
    "id": 15,
    "discipline": "Direito Penal",
    "topic": "Dolo e culpa",
    "board": "Cebraspe",
    "level": "Médio",
    "text": "Age com dolo eventual o agente que:",
    "options": [
      "Prevê o resultado, mas acredita sinceramente que conseguirá evitá-lo.",
      "Não prevê resultado que era objetivamente previsível.",
      "Prevê o resultado e assume o risco de produzi-lo.",
      "Produz resultado exclusivamente por caso fortuito."
    ],
    "answer": 2,
    "explain": "No dolo eventual, o agente prevê a possibilidade do resultado e assume o risco de produzi-lo, conforme art. 18, I, do Código Penal."
  },
  {
    "id": 16,
    "discipline": "Direito Penal",
    "topic": "Excludentes de ilicitude",
    "board": "FGV",
    "level": "Médio",
    "text": "Age em legítima defesa quem:",
    "options": [
      "Pratica o fato para repelir injusta agressão, atual ou iminente, usando moderadamente os meios necessários.",
      "Age para evitar perigo futuro e incerto, ainda que não exista agressão.",
      "Reage a qualquer provocação verbal com força ilimitada.",
      "Atua sempre por ordem de superior hierárquico."
    ],
    "answer": 0,
    "explain": "O art. 25 do Código Penal define legítima defesa como o uso moderado dos meios necessários para repelir injusta agressão, atual ou iminente, a direito próprio ou alheio."
  },
  {
    "id": 17,
    "discipline": "Direito Penal",
    "topic": "Concurso de pessoas",
    "board": "Instituto AOCP",
    "level": "Médio",
    "text": "Segundo o Código Penal, quem concorre de qualquer modo para o crime:",
    "options": [
      "Responde sempre por crime autônomo.",
      "Incide nas penas a este cominadas, na medida de sua culpabilidade.",
      "Responde necessariamente pela mesma pena dos demais agentes.",
      "Só responde se executar pessoalmente o núcleo do tipo."
    ],
    "answer": 1,
    "explain": "O art. 29 do Código Penal adota, como regra, a teoria monista temperada: quem concorre para o crime responde por ele na medida de sua culpabilidade."
  },
  {
    "id": 18,
    "discipline": "Direito Penal",
    "topic": "Penas",
    "board": "Cebraspe",
    "level": "Fácil",
    "text": "A pena de multa consiste no pagamento ao fundo penitenciário da quantia fixada na sentença e é calculada em:",
    "options": [
      "Horas de prestação de serviços.",
      "Dias-multa.",
      "Meses de detenção.",
      "Salários mínimos fixos, sem variação judicial."
    ],
    "answer": 1,
    "explain": "O Código Penal estabelece a multa em dias-multa, observados os limites legais e a situação econômica do condenado."
  },
  {
    "id": 19,
    "discipline": "Direito Penal",
    "topic": "Crimes contra a Administração Pública",
    "board": "FGV",
    "level": "Médio",
    "text": "O funcionário público que se apropria de dinheiro, valor ou qualquer outro bem móvel, público ou particular, de que tem a posse em razão do cargo pratica, em tese:",
    "options": [
      "Concussão.",
      "Peculato.",
      "Prevaricação.",
      "Corrupção ativa."
    ],
    "answer": 1,
    "explain": "O art. 312 do Código Penal tipifica o peculato-apropriação. A posse do bem deve decorrer do cargo."
  },
  {
    "id": 20,
    "discipline": "Direito Processual Penal",
    "topic": "Inquérito policial",
    "board": "Cebraspe",
    "level": "Médio",
    "text": "Sobre o inquérito policial, assinale a alternativa correta:",
    "options": [
      "É indispensável para o oferecimento de toda denúncia.",
      "É procedimento administrativo, em regra escrito, inquisitivo e dispensável.",
      "É processo judicial com contraditório pleno em todas as diligências.",
      "Sua instauração impede a investigação pelo Ministério Público."
    ],
    "answer": 1,
    "explain": "O inquérito é procedimento administrativo informativo e dispensável quando já existirem elementos suficientes para a ação penal. O contraditório é diferido, sem prejuízo dos direitos de defesa aplicáveis."
  },
  {
    "id": 21,
    "discipline": "Direito Processual Penal",
    "topic": "Prisões",
    "board": "FGV",
    "level": "Médio",
    "text": "De acordo com o Código de Processo Penal, qualquer pessoa poderá e as autoridades policiais e seus agentes deverão prender quem quer que seja encontrado em flagrante delito. Essa regra trata:",
    "options": [
      "Da prisão temporária.",
      "Da prisão preventiva.",
      "Da prisão em flagrante.",
      "Da prisão civil."
    ],
    "answer": 2,
    "explain": "O art. 301 do CPP prevê que qualquer pessoa pode prender em flagrante, enquanto autoridades policiais e seus agentes têm o dever legal de fazê-lo."
  },
  {
    "id": 22,
    "discipline": "Direito Processual Penal",
    "topic": "Provas",
    "board": "Instituto AOCP",
    "level": "Médio",
    "text": "A busca domiciliar, ressalvadas as exceções constitucionais, pode ocorrer durante o dia mediante:",
    "options": [
      "Mandado judicial.",
      "Ordem verbal de qualquer agente público.",
      "Autorização exclusiva da vítima.",
      "Decisão de autoridade administrativa sem previsão legal."
    ],
    "answer": 0,
    "explain": "A Constituição, art. 5º, XI, permite ingresso por determinação judicial somente durante o dia, além das hipóteses de flagrante delito, desastre ou socorro a qualquer hora."
  },
  {
    "id": 23,
    "discipline": "Direito Processual Penal",
    "topic": "Ação penal",
    "board": "Cebraspe",
    "level": "Médio",
    "text": "Na ação penal pública incondicionada, a titularidade para promover a ação é, em regra, do:",
    "options": [
      "Ofendido.",
      "Ministério Público.",
      "Delegado de polícia.",
      "Juiz criminal."
    ],
    "answer": 1,
    "explain": "A Constituição, art. 129, I, atribui ao Ministério Público a promoção privativa da ação penal pública, na forma da lei."
  },
  {
    "id": 24,
    "discipline": "Direito Processual Penal",
    "topic": "Cadeia de custódia",
    "board": "FGV",
    "level": "Difícil",
    "text": "A cadeia de custódia da prova, conforme o CPP, corresponde:",
    "options": [
      "Ao conjunto de procedimentos para manter e documentar a história cronológica do vestígio coletado.",
      "Apenas ao armazenamento de objetos após a sentença.",
      "À substituição do exame pericial por depoimento policial.",
      "A procedimento aplicável somente a provas digitais."
    ],
    "answer": 0,
    "explain": "O art. 158-A do CPP define cadeia de custódia como o conjunto de procedimentos utilizados para manter e documentar a história cronológica do vestígio, rastreando sua posse e manuseio."
  },
  {
    "id": 25,
    "discipline": "Direito Administrativo",
    "topic": "Poderes administrativos",
    "board": "Cebraspe",
    "level": "Médio",
    "text": "O poder de polícia administrativa permite à Administração:",
    "options": [
      "Criar crimes e penas por decreto.",
      "Condicionar ou restringir o uso de bens, atividades e direitos em benefício do interesse público, nos limites legais.",
      "Aplicar sanções sem processo ou defesa em qualquer hipótese.",
      "Substituir integralmente a função jurisdicional."
    ],
    "answer": 1,
    "explain": "O poder de polícia limita ou disciplina direitos, interesses ou liberdades em razão do interesse público, nos termos legais e com respeito às garantias aplicáveis."
  },
  {
    "id": 26,
    "discipline": "Direito Administrativo",
    "topic": "Atos administrativos",
    "board": "FGV",
    "level": "Médio",
    "text": "A anulação de um ato administrativo ocorre quando:",
    "options": [
      "O ato se tornou inconveniente, embora legal.",
      "Há ilegalidade no ato.",
      "A Administração deseja substituir um ato válido por outro mais oportuno, exclusivamente por mérito.",
      "O ato completou cinco anos, em qualquer situação."
    ],
    "answer": 1,
    "explain": "A Administração anula atos ilegais; a revogação, por sua vez, incide sobre atos válidos por razões de conveniência e oportunidade, respeitados os limites legais."
  },
  {
    "id": 27,
    "discipline": "Direito Administrativo",
    "topic": "Responsabilidade civil do Estado",
    "board": "Instituto AOCP",
    "level": "Médio",
    "text": "A responsabilidade civil objetiva do Estado, prevista no art. 37, § 6º, da Constituição, exige, em regra:",
    "options": [
      "Demonstração de dolo do agente público.",
      "Dano e nexo causal entre a atuação estatal e o prejuízo, sem prejuízo das excludentes cabíveis.",
      "Condenação criminal prévia do agente.",
      "Prova de culpa grave da vítima."
    ],
    "answer": 1,
    "explain": "A teoria do risco administrativo exige dano e nexo causal entre a atuação estatal e o prejuízo. O Estado pode demonstrar causas excludentes ou atenuantes do nexo."
  },
  {
    "id": 28,
    "discipline": "Direito Administrativo",
    "topic": "Improbidade administrativa",
    "board": "Cebraspe",
    "level": "Difícil",
    "text": "Após a Lei nº 14.230/2021, a configuração dos atos de improbidade administrativa previstos na Lei nº 8.429/1992 exige, em regra:",
    "options": [
      "Responsabilidade objetiva do agente.",
      "Conduta dolosa, nos termos da lei.",
      "Apenas culpa leve.",
      "Somente dano ao erário, independentemente de conduta."
    ],
    "answer": 1,
    "explain": "A reforma promovida pela Lei 14.230/2021 passou a exigir dolo para os atos de improbidade, afastando a modalidade culposa prevista anteriormente."
  },
  {
    "id": 29,
    "discipline": "Direitos Humanos",
    "topic": "Sistema Interamericano",
    "board": "FGV",
    "level": "Fácil",
    "text": "A Convenção Americana sobre Direitos Humanos é conhecida como:",
    "options": [
      "Pacto de San José da Costa Rica.",
      "Pacto de Varsóvia.",
      "Convenção de Viena sobre Relações Diplomáticas.",
      "Tratado de Maastricht."
    ],
    "answer": 0,
    "explain": "A Convenção Americana sobre Direitos Humanos foi adotada em San José, Costa Rica, em 1969, e é conhecida como Pacto de San José da Costa Rica."
  },
  {
    "id": 30,
    "discipline": "Direitos Humanos",
    "topic": "Direitos civis e políticos",
    "board": "Cebraspe",
    "level": "Médio",
    "text": "O Pacto Internacional sobre Direitos Civis e Políticos estabelece que:",
    "options": [
      "A tortura é permitida em situações excepcionais de segurança.",
      "Ninguém poderá ser submetido à tortura ou a penas ou tratamentos cruéis, desumanos ou degradantes.",
      "A liberdade de consciência depende de autorização estatal.",
      "A prisão arbitrária é admitida em estado de normalidade."
    ],
    "answer": 1,
    "explain": "O art. 7º do Pacto proíbe a tortura e penas ou tratamentos cruéis, desumanos ou degradantes, sem admitir justificativa excepcional."
  },
  {
    "id": 31,
    "discipline": "Direitos Humanos",
    "topic": "Uso da força",
    "board": "Instituto AOCP",
    "level": "Médio",
    "text": "Na atuação policial, o uso da força deve observar, entre outros, os princípios de:",
    "options": [
      "Legalidade, necessidade, proporcionalidade e responsabilização.",
      "Sigilo absoluto, surpresa e ausência de prestação de contas.",
      "Discricionariedade ilimitada e força máxima.",
      "Punição antecipada e intimidação."
    ],
    "answer": 0,
    "explain": "O uso da força deve respeitar a lei, ser necessário e proporcional à ameaça, com prestação de contas e responsabilização por abusos."
  },
  {
    "id": 32,
    "discipline": "Legislação Especial",
    "topic": "Lei de Abuso de Autoridade",
    "board": "Cebraspe",
    "level": "Médio",
    "text": "A Lei nº 13.869/2019 prevê que os crimes de abuso de autoridade exigem, em regra:",
    "options": [
      "A finalidade específica de prejudicar outrem, beneficiar a si ou a terceiro, ou por mero capricho ou satisfação pessoal.",
      "A simples divergência na interpretação da lei.",
      "Responsabilidade objetiva de todo agente público.",
      "A ocorrência obrigatória de dano patrimonial."
    ],
    "answer": 0,
    "explain": "O art. 1º, § 1º, exige finalidade específica. O § 2º esclarece que divergência na interpretação da lei ou na avaliação de fatos e provas, por si só, não configura abuso de autoridade."
  },
  {
    "id": 33,
    "discipline": "Legislação Especial",
    "topic": "Estatuto do Desarmamento",
    "board": "FGV",
    "level": "Médio",
    "text": "A Lei nº 10.826/2003 é conhecida como:",
    "options": [
      "Lei de Drogas.",
      "Estatuto do Desarmamento.",
      "Lei de Organizações Criminosas.",
      "Lei de Crimes Hediondos."
    ],
    "answer": 1,
    "explain": "A Lei 10.826/2003 dispõe sobre registro, posse e comercialização de armas de fogo e munição, além de definir crimes e outras providências."
  },
  {
    "id": 34,
    "discipline": "Legislação Especial",
    "topic": "Lei de Organizações Criminosas",
    "board": "Instituto AOCP",
    "level": "Médio",
    "text": "Para os efeitos da Lei nº 12.850/2013, considera-se organização criminosa a associação de:",
    "options": [
      "Duas ou mais pessoas, sem divisão de tarefas.",
      "Quatro ou mais pessoas, estruturalmente ordenada e caracterizada pela divisão de tarefas, com objetivo de obter vantagem mediante infrações penais com penas máximas superiores a quatro anos ou de caráter transnacional.",
      "Três pessoas, ainda que sem finalidade de vantagem.",
      "Cinco pessoas, exclusivamente para praticar contravenções."
    ],
    "answer": 1,
    "explain": "O art. 1º, § 1º, da Lei 12.850/2013 estabelece o conceito legal: associação de quatro ou mais pessoas, estrutura ordenada, divisão de tarefas e finalidade de obtenção de vantagem mediante infrações com pena máxima superior a quatro anos ou caráter transnacional."
  },
  {
    "id": 35,
    "discipline": "Legislação Especial",
    "topic": "Lei Maria da Penha",
    "board": "Cebraspe",
    "level": "Médio",
    "text": "A Lei nº 11.340/2006 cria mecanismos para coibir e prevenir a violência doméstica e familiar contra:",
    "options": [
      "Qualquer pessoa, independentemente de contexto ou vínculo.",
      "A mulher, nos contextos doméstico, familiar ou de relação íntima de afeto previstos na lei.",
      "Somente mulheres casadas civilmente.",
      "Apenas mulheres que residam com o agressor."
    ],
    "answer": 1,
    "explain": "A Lei Maria da Penha protege a mulher em situação de violência doméstica e familiar, nos âmbitos e relações descritos em seu art. 5º; não exige coabitação em todas as hipóteses."
  },
  {
    "id": 36,
    "discipline": "Legislação Especial",
    "topic": "Lei de Drogas",
    "board": "FGV",
    "level": "Médio",
    "text": "Segundo a Lei nº 11.343/2006, para determinar se a droga destinava-se a consumo pessoal, o juiz considerará, entre outros elementos:",
    "options": [
      "Apenas a quantidade apreendida.",
      "Natureza e quantidade da substância, local e condições da ação, circunstâncias sociais e pessoais, conduta e antecedentes do agente.",
      "Somente a confissão do investigado.",
      "Exclusivamente o valor de mercado da substância."
    ],
    "answer": 1,
    "explain": "O art. 28, § 2º, da Lei de Drogas determina a consideração conjunta desses elementos, não apenas da quantidade da substância."
  },
  {
    "id": 37,
    "discipline": "Legislação Especial",
    "topic": "Crimes hediondos",
    "board": "Instituto AOCP",
    "level": "Fácil",
    "text": "A Lei nº 8.072/1990 dispõe sobre:",
    "options": [
      "Crimes hediondos e equiparados, nos termos constitucionais e legais.",
      "Infrações administrativas disciplinares.",
      "A organização das polícias civis.",
      "O processo eleitoral."
    ],
    "answer": 0,
    "explain": "A Lei 8.072/1990 regulamenta os crimes hediondos e estabelece tratamento legal específico, incluindo delitos equiparados previstos na Constituição."
  },
  {
    "id": 38,
    "discipline": "Língua Portuguesa",
    "topic": "Interpretação de texto",
    "board": "Cebraspe",
    "level": "Fácil",
    "text": "Em um texto, a ideia principal corresponde:",
    "options": [
      "A qualquer exemplo apresentado no último parágrafo.",
      "À informação central que organiza e dá sentido ao conjunto do texto.",
      "A uma palavra isolada escolhida pelo leitor.",
      "Necessariamente à primeira frase."
    ],
    "answer": 1,
    "explain": "A ideia principal é o núcleo temático do texto; pode aparecer explicitamente ou ser inferida do conjunto das informações."
  },
  {
    "id": 39,
    "discipline": "Língua Portuguesa",
    "topic": "Concordância verbal",
    "board": "FGV",
    "level": "Médio",
    "text": "Assinale a frase com concordância verbal de acordo com a norma-padrão:",
    "options": [
      "Houveram muitas ocorrências ontem.",
      "Fazem dois anos que o curso começou.",
      "Existem medidas preventivas eficazes.",
      "A equipe de policiais chegaram cedo."
    ],
    "answer": 2,
    "explain": "O verbo existir concorda com o sujeito plural: “Existem medidas”. “Haver” com sentido de existir e “fazer” indicando tempo são impessoais; em “a equipe”, o núcleo singular orienta a concordância."
  },
  {
    "id": 40,
    "discipline": "Língua Portuguesa",
    "topic": "Crase",
    "board": "Instituto AOCP",
    "level": "Médio",
    "text": "Assinale a alternativa em que o emprego do acento indicativo de crase está correto:",
    "options": [
      "O agente dirigiu-se à delegacia.",
      "O relatório foi entregue à ele.",
      "A equipe começou à investigar.",
      "O policial ficou frente à frente com o suspeito."
    ],
    "answer": 0,
    "explain": "Há crase em “dirigiu-se à delegacia”, pela fusão da preposição exigida pelo verbo com o artigo feminino. Não ocorre antes de pronome pessoal ou verbo."
  },
  {
    "id": 41,
    "discipline": "Língua Portuguesa",
    "topic": "Pontuação",
    "board": "Cebraspe",
    "level": "Médio",
    "text": "Na frase “Os policiais, após a diligência, retornaram à unidade”, as vírgulas isolam:",
    "options": [
      "Uma oração subordinada substantiva.",
      "Uma expressão adverbial intercalada.",
      "O sujeito da oração.",
      "Um vocativo."
    ],
    "answer": 1,
    "explain": "“Após a diligência” é expressão adverbial intercalada, isolada por vírgulas."
  },
  {
    "id": 42,
    "discipline": "Informática",
    "topic": "Segurança da informação",
    "board": "FGV",
    "level": "Fácil",
    "text": "Phishing é uma prática que busca:",
    "options": [
      "Aumentar a velocidade da conexão.",
      "Enganar usuários para obter dados sensíveis, como senhas e informações bancárias.",
      "Criptografar arquivos para backup autorizado.",
      "Atualizar automaticamente o sistema operacional."
    ],
    "answer": 1,
    "explain": "Phishing é uma forma de engenharia social que usa mensagens ou páginas falsas para induzir a vítima a revelar informações ou executar ações inseguras."
  },
  {
    "id": 43,
    "discipline": "Informática",
    "topic": "Malware",
    "board": "Instituto AOCP",
    "level": "Médio",
    "text": "Um ransomware é um tipo de malware que, em geral:",
    "options": [
      "Exibe apenas anúncios sem afetar arquivos.",
      "Bloqueia ou criptografa dados e exige pagamento para supostamente restaurar o acesso.",
      "Melhora a proteção do sistema.",
      "Serve exclusivamente para compactar arquivos."
    ],
    "answer": 1,
    "explain": "Ransomware costuma bloquear o acesso ou criptografar arquivos e exigir resgate. O pagamento não garante recuperação dos dados."
  },
  {
    "id": 44,
    "discipline": "Informática",
    "topic": "Navegação e internet",
    "board": "Cebraspe",
    "level": "Fácil",
    "text": "O protocolo HTTPS utiliza mecanismos de segurança para:",
    "options": [
      "Garantir que todo conteúdo de um site seja verdadeiro.",
      "Proteger a comunicação entre navegador e servidor por meio de criptografia e autenticação do servidor.",
      "Impedir qualquer tipo de golpe virtual.",
      "Tornar o usuário anônimo na internet."
    ],
    "answer": 1,
    "explain": "HTTPS usa TLS para proteger a conexão e autenticar o servidor. Não garante que o conteúdo do site seja verdadeiro nem impede todos os golpes."
  },
  {
    "id": 45,
    "discipline": "Raciocínio Lógico",
    "topic": "Proposições lógicas",
    "board": "Cebraspe",
    "level": "Médio",
    "text": "A negação lógica da proposição “Todos os investigadores estudaram” é:",
    "options": [
      "Nenhum investigador estudou.",
      "Pelo menos um investigador não estudou.",
      "Todos os investigadores não estudaram.",
      "Algum investigador estudou."
    ],
    "answer": 1,
    "explain": "A negação de uma afirmação universal (“todos”) é uma afirmação existencial: existe pelo menos um elemento que não satisfaz a propriedade."
  },
  {
    "id": 46,
    "discipline": "Raciocínio Lógico",
    "topic": "Porcentagem",
    "board": "FGV",
    "level": "Fácil",
    "text": "Um equipamento custa R$ 200,00 e recebe desconto de 15%. O preço final é:",
    "options": [
      "R$ 160,00.",
      "R$ 165,00.",
      "R$ 170,00.",
      "R$ 185,00."
    ],
    "answer": 2,
    "explain": "15% de R$ 200,00 corresponde a R$ 30,00. Portanto, o preço com desconto é R$ 200,00 − R$ 30,00 = R$ 170,00."
  },
  {
    "id": 47,
    "discipline": "Raciocínio Lógico",
    "topic": "Sequências",
    "board": "Instituto AOCP",
    "level": "Fácil",
    "text": "Observe a sequência 3, 6, 12, 24, ... O próximo termo é:",
    "options": [
      "30.",
      "36.",
      "42.",
      "48."
    ],
    "answer": 3,
    "explain": "Cada termo é o dobro do anterior: 24 × 2 = 48."
  },
  {
    "id": 48,
    "discipline": "Criminologia",
    "topic": "Conceitos de criminologia",
    "board": "Cebraspe",
    "level": "Médio",
    "text": "A criminologia é tradicionalmente compreendida como ciência:",
    "options": [
      "Normativa, dedicada exclusivamente à interpretação de leis.",
      "Empírica e interdisciplinar, que estuda crime, criminoso, vítima e controle social.",
      "Que se limita à aplicação de penas.",
      "Que investiga apenas a materialidade de delitos específicos."
    ],
    "answer": 1,
    "explain": "A criminologia é empírica e interdisciplinar e estuda o fenômeno criminal, o autor, a vítima e os mecanismos de controle social."
  },
  {
    "id": 49,
    "discipline": "Criminologia",
    "topic": "Prevenção criminal",
    "board": "FGV",
    "level": "Médio",
    "text": "A prevenção primária da criminalidade caracteriza-se por:",
    "options": [
      "Atuar somente após a condenação do infrator.",
      "Incidir sobre fatores sociais amplos, buscando reduzir condições que favorecem a criminalidade.",
      "Restringir-se à investigação policial de crimes já ocorridos.",
      "Ser aplicada exclusivamente dentro do sistema prisional."
    ],
    "answer": 1,
    "explain": "A prevenção primária atua de forma ampla e antecipada sobre fatores sociais, econômicos e comunitários relacionados à criminalidade."
  },
  {
    "id": 50,
    "discipline": "Legislação Especial",
    "topic": "Código de Trânsito Brasileiro",
    "board": "Instituto AOCP",
    "level": "Médio",
    "text": "Nos termos do Código de Trânsito Brasileiro, a educação para o trânsito é:",
    "options": [
      "Direito de todos e dever prioritário dos componentes do Sistema Nacional de Trânsito.",
      "Responsabilidade exclusiva das autoescolas.",
      "Atividade facultativa sem previsão legal.",
      "Competência exclusiva das polícias rodoviárias."
    ],
    "answer": 0,
    "explain": "O art. 74 do CTB estabelece que a educação para o trânsito é direito de todos e constitui dever prioritário para os componentes do Sistema Nacional de Trânsito."
  },
{
  "id": 51,
  "discipline": "Direito Constitucional",
  "topic": "Direitos e garantias fundamentais",
  "board": "Cebraspe",
  "level": "Médio",
  "text": "Uma pessoa teve negado o acesso a informação de interesse particular constante de banco de dados de entidade governamental. Após formular requerimento administrativo e não obter solução, pretende conhecer os dados. Qual remédio constitucional é adequado?",
  "options": [
    "Habeas corpus.",
    "Habeas data.",
    "Mandado de injunção.",
    "Ação popular."
  ],
  "answer": 1,
  "explain": "O habeas data assegura o conhecimento de informações relativas à pessoa do impetrante constantes de registros ou bancos de dados de entidades governamentais ou de caráter público (CF, art. 5º, LXXII). Em regra, exige demonstração da resistência administrativa."
},
{
  "id": 52,
  "discipline": "Direito Constitucional",
  "topic": "Direitos e garantias fundamentais",
  "board": "FGV",
  "level": "Difícil",
  "text": "Sobre a inviolabilidade do sigilo das comunicações telefônicas, assinale a afirmativa correta.",
  "options": [
    "Pode ser afastada por decisão administrativa fundamentada.",
    "A interceptação telefônica pode ser autorizada judicialmente, nas hipóteses e na forma que a lei estabelecer, para investigação criminal ou instrução processual penal.",
    "A autorização judicial permite interceptação para qualquer finalidade civil.",
    "A Constituição proíbe toda e qualquer restrição ao sigilo."
  ],
  "answer": 1,
  "explain": "O art. 5º, XII, admite, por ordem judicial e nas hipóteses e forma legais, interceptação telefônica para investigação criminal ou instrução processual penal. Não se confunde com quebra de sigilo de dados ou acesso a registros."
},
{
  "id": 53,
  "discipline": "Direito Constitucional",
  "topic": "Direitos e garantias fundamentais",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "A liberdade de associação para fins lícitos, nos termos da Constituição Federal:",
  "options": [
    "Depende de autorização estatal prévia.",
    "É plena, vedada a de caráter paramilitar.",
    "Pode ser suspensa por decisão administrativa sem controle judicial.",
    "Exige registro prévio no Ministério da Justiça."
  ],
  "answer": 1,
  "explain": "O art. 5º, XVII, assegura a plena liberdade de associação para fins lícitos, vedada a de caráter paramilitar. A criação de associações independe de autorização (art. 5º, XVIII)."
},
{
  "id": 54,
  "discipline": "Direito Constitucional",
  "topic": "Direitos e garantias fundamentais",
  "board": "Cebraspe",
  "level": "Médio",
  "text": "A Constituição estabelece que ninguém será obrigado a fazer ou deixar de fazer alguma coisa senão em virtude de lei. Essa garantia corresponde ao princípio da:",
  "options": [
    "Publicidade.",
    "Legalidade.",
    "Eficiência.",
    "Autotutela."
  ],
  "answer": 1,
  "explain": "A regra está no art. 5º, II, da Constituição e expressa a legalidade geral: obrigações impostas aos particulares dependem de fundamento legal."
},
{
  "id": 55,
  "discipline": "Direito Constitucional",
  "topic": "Direitos e garantias fundamentais",
  "board": "FGV",
  "level": "Difícil",
  "text": "Uma associação constituída há oito meses, em funcionamento regular, pretende ajuizar mandado de segurança coletivo em defesa dos interesses de seus associados. Considerando apenas o requisito temporal constitucional, é correto afirmar que:",
  "options": [
    "A associação já atende ao requisito de um ano.",
    "A associação não atende ao requisito de um ano de funcionamento.",
    "O prazo mínimo é de cinco anos.",
    "Não existe requisito temporal para associação."
  ],
  "answer": 1,
  "explain": "O art. 5º, LXX, da Constituição legitima partido político com representação no Congresso Nacional, organização sindical, entidade de classe ou associação legalmente constituída e em funcionamento há pelo menos um ano, observados os demais requisitos."
},
{
  "id": 56,
  "discipline": "Direito Constitucional",
  "topic": "Remédios constitucionais",
  "board": "Cebraspe",
  "level": "Médio",
  "text": "O mandado de injunção é cabível quando:",
  "options": [
    "Há ameaça concreta à liberdade de locomoção.",
    "A falta de norma regulamentadora torna inviável o exercício de direitos e liberdades constitucionais ou prerrogativas inerentes à nacionalidade, soberania e cidadania.",
    "Se pretende anular ato lesivo ao patrimônio público.",
    "Se busca retificar dado pessoal em cadastro público."
  ],
  "answer": 1,
  "explain": "O art. 5º, LXXI, prevê o mandado de injunção diante da ausência de norma regulamentadora que inviabilize o exercício dos direitos e prerrogativas constitucionais indicados."
},
{
  "id": 57,
  "discipline": "Direito Constitucional",
  "topic": "Remédios constitucionais",
  "board": "FGV",
  "level": "Difícil",
  "text": "Um cidadão pretende questionar judicialmente ato lesivo ao patrimônio público praticado por autoridade. Qual instrumento constitucional pode ser utilizado por qualquer cidadão, observados os requisitos legais?",
  "options": [
    "Ação popular.",
    "Habeas data.",
    "Mandado de injunção.",
    "Habeas corpus."
  ],
  "answer": 0,
  "explain": "A ação popular (CF, art. 5º, LXXIII) pode ser proposta por qualquer cidadão para anular ato lesivo ao patrimônio público ou de entidade de que o Estado participe, à moralidade administrativa, ao meio ambiente e ao patrimônio histórico e cultural."
},
{
  "id": 58,
  "discipline": "Direito Constitucional",
  "topic": "Direitos e garantias fundamentais",
  "board": "Instituto AOCP",
  "level": "Fácil",
  "text": "A Constituição Federal assegura que a prática do racismo constitui crime:",
  "options": [
    "Afiançável e sujeito à prescrição.",
    "Inafiançável e imprescritível, sujeito à pena de reclusão, nos termos da lei.",
    "De menor potencial ofensivo em qualquer hipótese.",
    "Punível exclusivamente com multa."
  ],
  "answer": 1,
  "explain": "Conforme o art. 5º, XLII, a prática do racismo constitui crime inafiançável e imprescritível, sujeito à pena de reclusão, nos termos da lei."
},
{
  "id": 59,
  "discipline": "Direito Constitucional",
  "topic": "Direitos e garantias fundamentais",
  "board": "Cebraspe",
  "level": "Médio",
  "text": "De acordo com a Constituição, a pena não poderá passar da pessoa do condenado. Essa regra:",
  "options": [
    "Impede a obrigação de reparar o dano e o perdimento de bens em qualquer situação.",
    "Admite que a obrigação de reparar o dano e o perdimento de bens sejam estendidos aos sucessores, até o limite do valor do patrimônio transferido.",
    "Permite transmitir a pena privativa de liberdade aos herdeiros.",
    "Aplica-se somente às contravenções penais."
  ],
  "answer": 1,
  "explain": "O art. 5º, XLV, consagra a pessoalidade da pena. A obrigação de reparar o dano e a decretação do perdimento de bens podem alcançar sucessores, nos termos da lei, até o limite do patrimônio transferido."
},
{
  "id": 60,
  "discipline": "Direito Constitucional",
  "topic": "Direitos e garantias fundamentais",
  "board": "FGV",
  "level": "Médio",
  "text": "A Constituição determina que nenhuma pena será:",
  "options": [
    "Privativa de liberdade.",
    "Restritiva de direitos.",
    "De caráter perpétuo.",
    "De multa."
  ],
  "answer": 2,
  "explain": "O art. 5º, XLVII, veda, entre outras, as penas de morte (salvo guerra declarada), de caráter perpétuo, de trabalhos forçados, de banimento e cruéis."
},
{
  "id": 61,
  "discipline": "Direito Constitucional",
  "topic": "Nacionalidade",
  "board": "Cebraspe",
  "level": "Difícil",
  "text": "É brasileiro nato, nos termos da Constituição Federal:",
  "options": [
    "O nascido no estrangeiro de pai brasileiro ou mãe brasileira, desde que qualquer deles esteja a serviço da República Federativa do Brasil.",
    "Todo estrangeiro residente no Brasil há mais de cinco anos.",
    "O nascido no Brasil de pais estrangeiros, ainda que estes estejam a serviço de seu país.",
    "O estrangeiro casado com brasileiro, independentemente de naturalização."
  ],
  "answer": 0,
  "explain": "O art. 12, I, b, considera brasileiro nato o nascido no estrangeiro de pai brasileiro ou mãe brasileira, desde que qualquer deles esteja a serviço da República Federativa do Brasil."
},
{
  "id": 62,
  "discipline": "Direito Constitucional",
  "topic": "Nacionalidade",
  "board": "FGV",
  "level": "Médio",
  "text": "A Constituição prevê que será declarada a perda da nacionalidade do brasileiro que:",
  "options": [
    "Adquirir outra nacionalidade em qualquer hipótese, sem exceção.",
    "Tiver cancelada sua naturalização por sentença judicial, em virtude de fraude relacionada ao processo de naturalização ou de atentado contra a ordem constitucional e o Estado Democrático.",
    "Mudar seu domicílio para o exterior.",
    "Casar-se com pessoa estrangeira."
  ],
  "answer": 1,
  "explain": "Após a EC 131/2023, a perda da nacionalidade não decorre automaticamente da aquisição de outra nacionalidade. O art. 12, § 4º, prevê hipóteses específicas, incluindo cancelamento judicial da naturalização nas condições constitucionais."
},
{
  "id": 63,
  "discipline": "Direito Constitucional",
  "topic": "Direitos políticos",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "O alistamento eleitoral e o voto são facultativos para:",
  "options": [
    "Maiores de dezoito anos alfabetizados.",
    "Maiores de setenta anos.",
    "Todos os servidores públicos.",
    "Estrangeiros residentes no Brasil."
  ],
  "answer": 1,
  "explain": "O art. 14, § 1º, II, estabelece voto facultativo para analfabetos, maiores de setenta anos e maiores de dezesseis e menores de dezoito anos. Estrangeiros não podem alistar-se como eleitores."
},
{
  "id": 64,
  "discipline": "Direito Constitucional",
  "topic": "Direitos políticos",
  "board": "Cebraspe",
  "level": "Médio",
  "text": "Conforme a Constituição Federal, são inelegíveis:",
  "options": [
    "Os brasileiros natos maiores de 18 anos, em qualquer eleição.",
    "Os inalistáveis e os analfabetos.",
    "Todos os servidores públicos efetivos.",
    "Os maiores de setenta anos."
  ],
  "answer": 1,
  "explain": "O art. 14, § 4º, estabelece que são inelegíveis os inalistáveis e os analfabetos. As demais condições de elegibilidade e hipóteses de inelegibilidade devem ser examinadas conforme a Constituição e a legislação complementar."
},
{
  "id": 65,
  "discipline": "Direito Constitucional",
  "topic": "Organização do Estado",
  "board": "FGV",
  "level": "Médio",
  "text": "A organização político-administrativa da República Federativa do Brasil compreende:",
  "options": [
    "União, estados, Distrito Federal e municípios, todos autônomos, nos termos da Constituição.",
    "União e estados, sendo os municípios subordinados aos estados.",
    "União, estados e territórios, todos soberanos.",
    "Apenas União, estados e Distrito Federal."
  ],
  "answer": 0,
  "explain": "O art. 18 da Constituição dispõe que a organização político-administrativa compreende União, estados, Distrito Federal e municípios, todos autônomos, nos termos constitucionais."
},
{
  "id": 66,
  "discipline": "Direito Constitucional",
  "topic": "Organização do Estado",
  "board": "Cebraspe",
  "level": "Difícil",
  "text": "Sobre a competência legislativa concorrente, assinale a alternativa correta.",
  "options": [
    "A União edita normas gerais, e os estados e o Distrito Federal exercem competência suplementar.",
    "Os municípios nunca podem suplementar legislação federal ou estadual.",
    "A competência concorrente exclui a competência da União para normas gerais.",
    "Na ausência de lei federal de normas gerais, os estados ficam impedidos de legislar."
  ],
  "answer": 0,
  "explain": "Nos termos do art. 24, §§ 1º a 4º, a União limita-se a estabelecer normas gerais; os estados e o DF suplementam a legislação. Na ausência de norma geral federal, exercem competência legislativa plena para atender a suas peculiaridades, sobrevindo suspensão da eficácia da lei estadual no que contrariar norma geral federal."
},
{
  "id": 67,
  "discipline": "Direito Constitucional",
  "topic": "Administração Pública",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Os princípios expressos no caput do art. 37 da Constituição Federal são:",
  "options": [
    "Legalidade, impessoalidade, moralidade, publicidade e eficiência.",
    "Legalidade, proporcionalidade, razoabilidade, autotutela e eficiência.",
    "Supremacia, indisponibilidade, continuidade, publicidade e moralidade.",
    "Hierarquia, disciplina, especialidade, legalidade e eficiência."
  ],
  "answer": 0,
  "explain": "O art. 37, caput, submete a administração pública direta e indireta de qualquer dos Poderes e entes federativos aos princípios da legalidade, impessoalidade, moralidade, publicidade e eficiência (LIMPE)."
},
{
  "id": 68,
  "discipline": "Direito Constitucional",
  "topic": "Administração Pública",
  "board": "FGV",
  "level": "Difícil",
  "text": "A investidura em cargo ou emprego público depende, como regra constitucional, de:",
  "options": [
    "Indicação política, independentemente de lei.",
    "Aprovação prévia em concurso público de provas ou de provas e títulos, conforme a natureza e a complexidade do cargo ou emprego, ressalvadas as nomeações para cargo em comissão declarado em lei de livre nomeação e exoneração.",
    "Processo seletivo simplificado em todos os casos.",
    "Autorização judicial."
  ],
  "answer": 1,
  "explain": "O art. 37, II, exige concurso público como regra para investidura em cargo ou emprego público. A Constituição ressalva os cargos em comissão declarados em lei de livre nomeação e exoneração."
},
{
  "id": 69,
  "discipline": "Direito Constitucional",
  "topic": "Segurança Pública",
  "board": "Cebraspe",
  "level": "Médio",
  "text": "À Polícia Federal, instituída por lei como órgão permanente, organizado e mantido pela União e estruturado em carreira, incumbe, entre outras atribuições:",
  "options": [
    "Exercer, com exclusividade, as funções de polícia judiciária da União.",
    "Realizar o policiamento ostensivo dos municípios.",
    "Apurar todas as infrações penais estaduais.",
    "Exercer a polícia judiciária militar dos estados."
  ],
  "answer": 0,
  "explain": "O art. 144, § 1º, IV, atribui à Polícia Federal, com exclusividade, as funções de polícia judiciária da União. O dispositivo também prevê outras competências, como apuração de determinadas infrações penais."
},
{
  "id": 70,
  "discipline": "Direito Constitucional",
  "topic": "Segurança Pública",
  "board": "FGV",
  "level": "Médio",
  "text": "A Constituição atribui às polícias militares e aos corpos de bombeiros militares, respectivamente:",
  "options": [
    "Polícia judiciária da União e investigação de crimes federais.",
    "Polícia ostensiva e preservação da ordem pública; execução de atividades de defesa civil, além das atribuições legais.",
    "Apuração de infrações penais comuns e perícia oficial.",
    "Policiamento ferroviário e policiamento marítimo."
  ],
  "answer": 1,
  "explain": "O art. 144, § 5º, atribui às polícias militares a polícia ostensiva e a preservação da ordem pública; aos corpos de bombeiros militares, além das atribuições definidas em lei, a execução de atividades de defesa civil."
},
{
  "id": 71,
  "discipline": "Direito Constitucional",
  "topic": "Poder Legislativo",
  "board": "Cebraspe",
  "level": "Médio",
  "text": "O Poder Legislativo federal é exercido pelo Congresso Nacional, que se compõe:",
  "options": [
    "Da Câmara dos Deputados e do Senado Federal.",
    "Da Câmara dos Deputados e do Supremo Tribunal Federal.",
    "Do Senado Federal e do Conselho da República.",
    "Da Câmara dos Deputados, do Senado e do Ministério Público."
  ],
  "answer": 0,
  "explain": "O art. 44 da Constituição estabelece que o Poder Legislativo é exercido pelo Congresso Nacional, composto pela Câmara dos Deputados e pelo Senado Federal."
},
{
  "id": 72,
  "discipline": "Direito Constitucional",
  "topic": "Poder Executivo",
  "board": "FGV",
  "level": "Médio",
  "text": "Compete privativamente ao Presidente da República, entre outras atribuições constitucionais:",
  "options": [
    "Julgar definitivamente as contas do próprio governo.",
    "Nomear e exonerar os Ministros de Estado.",
    "Declarar a inconstitucionalidade de lei com eficácia geral.",
    "Presidir o Senado Federal."
  ],
  "answer": 1,
  "explain": "O art. 84, I, atribui ao Presidente da República a nomeação e exoneração dos Ministros de Estado. As demais alternativas indicam competências de outros órgãos ou funções não atribuídas ao Presidente."
},
{
  "id": 73,
  "discipline": "Direito Constitucional",
  "topic": "Poder Judiciário",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "É órgão do Poder Judiciário expressamente previsto no art. 92 da Constituição Federal:",
  "options": [
    "Ministério Público Federal.",
    "Conselho Nacional de Justiça.",
    "Advocacia-Geral da União.",
    "Defensoria Pública da União."
  ],
  "answer": 1,
  "explain": "O Conselho Nacional de Justiça integra o Poder Judiciário, conforme art. 92, I-A, da Constituição. Ministério Público, Advocacia Pública e Defensoria Pública possuem previsão constitucional própria, mas não integram a estrutura do Judiciário."
},
{
  "id": 74,
  "discipline": "Direito Constitucional",
  "topic": "Funções essenciais à Justiça",
  "board": "Cebraspe",
  "level": "Médio",
  "text": "O Ministério Público, segundo a Constituição Federal, é instituição permanente, essencial à função jurisdicional do Estado, incumbindo-lhe:",
  "options": [
    "A defesa da ordem jurídica, do regime democrático e dos interesses sociais e individuais indisponíveis.",
    "A representação judicial exclusiva da União.",
    "A defesa judicial de todos os servidores públicos.",
    "O exercício da advocacia privada em favor de particulares."
  ],
  "answer": 0,
  "explain": "O art. 127 define o Ministério Público como instituição permanente e essencial à função jurisdicional do Estado, incumbida da defesa da ordem jurídica, do regime democrático e dos interesses sociais e individuais indisponíveis."
},
{
  "id": 75,
  "discipline": "Direito Constitucional",
  "topic": "Controle de constitucionalidade",
  "board": "FGV",
  "level": "Difícil",
  "text": "No controle concentrado de constitucionalidade, a ação direta de inconstitucionalidade de lei ou ato normativo federal ou estadual em face da Constituição Federal é julgada, originariamente, pelo:",
  "options": [
    "Superior Tribunal de Justiça.",
    "Supremo Tribunal Federal.",
    "Tribunal de Justiça estadual, em qualquer hipótese.",
    "Congresso Nacional."
  ],
  "answer": 1,
  "explain": "Compete ao Supremo Tribunal Federal processar e julgar originariamente a ADI de lei ou ato normativo federal ou estadual em face da Constituição Federal (CF, art. 102, I, a)."
},
{
  "id": 76,
  "discipline": "Direito Constitucional",
  "topic": "Controle de constitucionalidade",
  "board": "Cebraspe",
  "level": "Médio",
  "text": "No controle difuso de constitucionalidade, a questão constitucional é apreciada:",
  "options": [
    "Incidentalmente, no julgamento de um caso concreto.",
    "Exclusivamente pelo STF em ação direta.",
    "Somente pelo Poder Legislativo.",
    "Apenas em processo administrativo."
  ],
  "answer": 0,
  "explain": "No controle difuso, qualquer juiz ou tribunal competente pode analisar a constitucionalidade de norma como questão incidental necessária à solução de caso concreto, observadas as regras constitucionais aplicáveis."
},
{
  "id": 77,
  "discipline": "Direito Constitucional",
  "topic": "Defesa do Estado e das instituições democráticas",
  "board": "FGV",
  "level": "Difícil",
  "text": "O estado de defesa pode ser decretado pelo Presidente da República para preservar ou prontamente restabelecer, em locais restritos e determinados, a ordem pública ou a paz social quando ameaçadas por:",
  "options": [
    "Instabilidade institucional grave e iminente ou calamidades de grandes proporções na natureza.",
    "Qualquer manifestação pública pacífica.",
    "Divergência entre Poderes sem risco à ordem pública.",
    "Simples dificuldade orçamentária."
  ],
  "answer": 0,
  "explain": "O art. 136 da Constituição prevê o estado de defesa para preservar ou restabelecer prontamente a ordem pública ou a paz social em locais restritos e determinados, diante de grave e iminente instabilidade institucional ou calamidades de grandes proporções na natureza."
},
{
  "id": 78,
  "discipline": "Direito Constitucional",
  "topic": "Defesa do Estado e das instituições democráticas",
  "board": "Cebraspe",
  "level": "Difícil",
  "text": "A decretação do estado de sítio depende de:",
  "options": [
    "Decreto autônomo do Presidente, sem consulta a outro órgão.",
    "Autorização prévia do Congresso Nacional, após solicitação do Presidente da República e ouvidos os órgãos constitucionais indicados.",
    "Autorização do Supremo Tribunal Federal.",
    "Deliberação exclusiva dos governadores."
  ],
  "answer": 1,
  "explain": "Conforme art. 137 da Constituição, o Presidente da República pode solicitar ao Congresso Nacional autorização para decretar estado de sítio, após ouvir o Conselho da República e o Conselho de Defesa Nacional."
},
{
  "id": 79,
  "discipline": "Direito Constitucional",
  "topic": "Ordem social",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "A seguridade social compreende um conjunto integrado de ações destinadas a assegurar os direitos relativos:",
  "options": [
    "Somente à saúde pública.",
    "À saúde, à previdência social e à assistência social.",
    "À educação, à cultura e ao desporto.",
    "Exclusivamente à previdência dos servidores públicos."
  ],
  "answer": 1,
  "explain": "O art. 194 da Constituição define a seguridade social como conjunto integrado de ações de iniciativa dos Poderes Públicos e da sociedade, destinado a assegurar os direitos relativos à saúde, à previdência e à assistência social."
},
{
  "id": 80,
  "discipline": "Direito Constitucional",
  "topic": "Direitos e garantias fundamentais",
  "board": "FGV",
  "level": "Médio",
  "text": "A Constituição Federal assegura a todos, independentemente do pagamento de taxas:",
  "options": [
    "O direito de petição aos Poderes Públicos em defesa de direitos ou contra ilegalidade ou abuso de poder e a obtenção de certidões em repartições públicas para defesa de direitos e esclarecimento de situações de interesse pessoal.",
    "A emissão de qualquer documento privado.",
    "A prestação de serviço advocatício particular.",
    "O acesso irrestrito a qualquer informação sigilosa."
  ],
  "answer": 0,
  "explain": "O art. 5º, XXXIV, assegura independentemente do pagamento de taxas o direito de petição e a obtenção de certidões em repartições públicas para defesa de direitos e esclarecimento de situações de interesse pessoal."
},
{
  "id": 81,
  "discipline": "Direito Constitucional",
  "topic": "Direitos e garantias fundamentais",
  "board": "Cebraspe",
  "level": "Médio",
  "text": "A Constituição Federal assegura a liberdade de manifestação do pensamento, sendo:",
  "options": [
    "Permitido o anonimato quando houver interesse público.",
    "Livre a manifestação, sendo vedado o anonimato.",
    "Necessária autorização prévia da autoridade policial.",
    "Admitida apenas em ambientes privados."
  ],
  "answer": 1,
  "explain": "O art. 5º, IV, assegura a livre manifestação do pensamento, vedado o anonimato. A vedação permite a identificação e eventual responsabilização por abusos."
},
{
  "id": 82,
  "discipline": "Direito Constitucional",
  "topic": "Direitos e garantias fundamentais",
  "board": "FGV",
  "level": "Médio",
  "text": "A Constituição assegura a inviolabilidade da intimidade, da vida privada, da honra e da imagem das pessoas, garantindo:",
  "options": [
    "Indenização pelo dano material ou moral decorrente de sua violação.",
    "Apenas retratação pública, sem reparação civil.",
    "Responsabilidade penal automática em qualquer violação.",
    "Proteção somente quando a pessoa for agente público."
  ],
  "answer": 0,
  "explain": "O art. 5º, X, declara invioláveis esses direitos e assegura indenização pelo dano material ou moral decorrente da violação."
},
{
  "id": 83,
  "discipline": "Direito Constitucional",
  "topic": "Direitos e garantias fundamentais",
  "board": "Instituto AOCP",
  "level": "Fácil",
  "text": "A Constituição Federal reconhece como direito fundamental a inviolabilidade do sigilo:",
  "options": [
    "Da correspondência e das comunicações telegráficas, de dados e telefônicas, ressalvadas as hipóteses constitucionais e legais de restrição.",
    "De qualquer informação, inclusive quando houver ordem judicial constitucionalmente válida.",
    "Somente das comunicações realizadas por agentes públicos.",
    "Apenas das correspondências físicas."
  ],
  "answer": 0,
  "explain": "O art. 5º, XII, protege o sigilo da correspondência e das comunicações, prevendo exceção específica para interceptação telefônica por ordem judicial, nas condições legais, para investigação criminal ou instrução processual penal."
},
{
  "id": 84,
  "discipline": "Direito Constitucional",
  "topic": "Direitos e garantias fundamentais",
  "board": "Cebraspe",
  "level": "Difícil",
  "text": "A Constituição determina que a lei não excluirá da apreciação do Poder Judiciário lesão ou ameaça a direito. Trata-se do princípio da:",
  "options": [
    "Reserva legal.",
    "Inafastabilidade da jurisdição.",
    "Separação de poderes em sentido orgânico.",
    "Presunção de legitimidade."
  ],
  "answer": 1,
  "explain": "O art. 5º, XXXV, consagra a inafastabilidade da jurisdição, assegurando acesso ao Judiciário diante de lesão ou ameaça a direito."
},
{
  "id": 85,
  "discipline": "Direito Constitucional",
  "topic": "Direitos e garantias fundamentais",
  "board": "FGV",
  "level": "Médio",
  "text": "Em relação ao direito de propriedade, a Constituição Federal estabelece que:",
  "options": [
    "É absoluto e não se submete a limitações.",
    "A propriedade atenderá a sua função social.",
    "Somente existe propriedade sobre bens imóveis.",
    "A desapropriação é sempre proibida."
  ],
  "answer": 1,
  "explain": "O art. 5º, XXII, garante o direito de propriedade, e o inciso XXIII determina que a propriedade atenderá a sua função social."
},
{
  "id": 86,
  "discipline": "Direito Constitucional",
  "topic": "Direitos e garantias fundamentais",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "A desapropriação por necessidade ou utilidade pública, ou por interesse social, como regra constitucional, ocorre mediante:",
  "options": [
    "Pagamento posterior em títulos privados.",
    "Justa e prévia indenização em dinheiro, ressalvados os casos previstos na própria Constituição.",
    "Ausência de indenização em qualquer hipótese.",
    "Autorização exclusiva do Poder Judiciário."
  ],
  "answer": 1,
  "explain": "O art. 5º, XXIV, prevê desapropriação por necessidade ou utilidade pública, ou interesse social, mediante justa e prévia indenização em dinheiro, ressalvadas as exceções constitucionais."
},
{
  "id": 87,
  "discipline": "Direito Constitucional",
  "topic": "Direitos e garantias fundamentais",
  "board": "Cebraspe",
  "level": "Médio",
  "text": "A Constituição Federal assegura que a pequena propriedade rural, assim definida em lei, desde que trabalhada pela família:",
  "options": [
    "Pode ser penhorada livremente por qualquer dívida.",
    "Não será objeto de penhora para pagamento de débitos decorrentes de sua atividade produtiva, dispondo a lei sobre os meios de financiar seu desenvolvimento.",
    "É imune a todo e qualquer tributo.",
    "Não pode ser transmitida por herança."
  ],
  "answer": 1,
  "explain": "O art. 5º, XXVI, protege a pequena propriedade rural trabalhada pela família contra penhora para pagamento de débitos decorrentes de sua atividade produtiva, cabendo à lei dispor sobre o financiamento."
},
{
  "id": 88,
  "discipline": "Direito Constitucional",
  "topic": "Direitos e garantias fundamentais",
  "board": "FGV",
  "level": "Difícil",
  "text": "A Constituição Federal estabelece que a sucessão de bens de estrangeiros situados no País será regulada pela lei brasileira em benefício do cônjuge ou dos filhos brasileiros, sempre que não lhes seja mais favorável:",
  "options": [
    "A lei pessoal do falecido.",
    "A lei do país de origem do bem.",
    "A lei do domicílio do inventariante.",
    "A legislação municipal."
  ],
  "answer": 0,
  "explain": "O art. 5º, XXXI, determina a aplicação da lei brasileira à sucessão de bens de estrangeiros situados no País, em benefício do cônjuge ou dos filhos brasileiros, sempre que não lhes seja mais favorável a lei pessoal do de cujus."
},
{
  "id": 89,
  "discipline": "Direito Constitucional",
  "topic": "Direitos e garantias fundamentais",
  "board": "Cebraspe",
  "level": "Médio",
  "text": "Nos termos da Constituição, é assegurado aos autores o direito exclusivo de utilização, publicação ou reprodução de suas obras:",
  "options": [
    "Por prazo indeterminado e sem possibilidade de transmissão.",
    "Nos termos da lei, com proteção transmissível aos herdeiros pelo tempo que ela fixar.",
    "Somente quando a obra tiver finalidade comercial.",
    "Apenas para obras registradas em cartório."
  ],
  "answer": 1,
  "explain": "O art. 5º, XXVII, assegura aos autores o direito exclusivo de utilização, publicação ou reprodução, transmissível aos herdeiros pelo tempo que a lei fixar."
},
{
  "id": 90,
  "discipline": "Direito Constitucional",
  "topic": "Direitos e garantias fundamentais",
  "board": "FGV",
  "level": "Médio",
  "text": "A Constituição Federal garante o direito de resposta, proporcional ao agravo, além da:",
  "options": [
    "Exclusão automática de qualquer crítica pública.",
    "Indenização por dano material, moral ou à imagem.",
    "Prisão obrigatória de quem emitir opinião ofensiva.",
    "Censura prévia de todos os meios de comunicação."
  ],
  "answer": 1,
  "explain": "O art. 5º, V, assegura direito de resposta proporcional ao agravo, além de indenização por dano material, moral ou à imagem."
},
{
  "id": 91,
  "discipline": "Direito Constitucional",
  "topic": "Direitos e garantias fundamentais",
  "board": "Instituto AOCP",
  "level": "Fácil",
  "text": "A Constituição Federal estabelece que homens e mulheres são iguais em direitos e obrigações:",
  "options": [
    "Somente no âmbito eleitoral.",
    "Nos termos da Constituição.",
    "Apenas quando ocuparem cargo público.",
    "Desde que tenham a mesma idade."
  ],
  "answer": 1,
  "explain": "O art. 5º, I, prevê igualdade de direitos e obrigações entre homens e mulheres, nos termos da Constituição."
},
{
  "id": 92,
  "discipline": "Direito Constitucional",
  "topic": "Direitos e garantias fundamentais",
  "board": "Cebraspe",
  "level": "Médio",
  "text": "A Constituição assegura que ninguém será submetido a tortura nem a tratamento desumano ou degradante. Essa garantia:",
  "options": [
    "Admite exceção em situações de emergência policial.",
    "É direito fundamental expresso no art. 5º, III.",
    "Aplica-se somente a pessoas presas definitivamente.",
    "Depende de regulamentação estadual para produzir efeitos."
  ],
  "answer": 1,
  "explain": "O art. 5º, III, estabelece proibição categórica de tortura e de tratamento desumano ou degradante."
},
{
  "id": 93,
  "discipline": "Direito Constitucional",
  "topic": "Direitos e garantias fundamentais",
  "board": "FGV",
  "level": "Difícil",
  "text": "A Constituição determina que a prisão de qualquer pessoa e o local onde se encontre serão comunicados imediatamente:",
  "options": [
    "Apenas ao Ministério Público.",
    "Ao juiz competente e à família do preso ou à pessoa por ele indicada.",
    "Somente à autoridade policial superior.",
    "Ao Congresso Nacional."
  ],
  "answer": 1,
  "explain": "O art. 5º, LXII, determina a comunicação imediata da prisão e do local onde a pessoa se encontre ao juiz competente e à família do preso ou à pessoa por ele indicada."
},
{
  "id": 94,
  "discipline": "Direito Constitucional",
  "topic": "Direitos e garantias fundamentais",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Segundo a Constituição, o preso tem direito:",
  "options": [
    "À identificação dos responsáveis por sua prisão ou por seu interrogatório policial.",
    "De permanecer incomunicável por decisão administrativa.",
    "De não ser informado sobre seus direitos.",
    "De impedir qualquer comunicação da prisão ao juiz."
  ],
  "answer": 0,
  "explain": "O art. 5º, LXIV, assegura ao preso a identificação dos responsáveis por sua prisão ou por seu interrogatório policial."
},
{
  "id": 95,
  "discipline": "Direito Constitucional",
  "topic": "Direitos e garantias fundamentais",
  "board": "Cebraspe",
  "level": "Médio",
  "text": "A Constituição estabelece que ninguém será considerado culpado até:",
  "options": [
    "O recebimento da denúncia.",
    "A publicação da sentença de primeiro grau.",
    "O trânsito em julgado de sentença penal condenatória.",
    "A conclusão do inquérito policial."
  ],
  "answer": 2,
  "explain": "O art. 5º, LVII, consagra a presunção de não culpabilidade: ninguém será considerado culpado até o trânsito em julgado de sentença penal condenatória."
},
{
  "id": 96,
  "discipline": "Direito Constitucional",
  "topic": "Direitos e garantias fundamentais",
  "board": "FGV",
  "level": "Difícil",
  "text": "A Constituição prevê que a prisão ilegal será:",
  "options": [
    "Mantida até decisão administrativa final.",
    "Imediatamente relaxada pela autoridade judiciária.",
    "Convertida automaticamente em prisão preventiva.",
    "Revogada exclusivamente pelo delegado de polícia."
  ],
  "answer": 1,
  "explain": "O art. 5º, LXV, determina que a prisão ilegal será imediatamente relaxada pela autoridade judiciária."
},
{
  "id": 97,
  "discipline": "Direito Constitucional",
  "topic": "Direitos e garantias fundamentais",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "A Constituição admite prisão civil por dívida, nos termos do texto constitucional, na hipótese de:",
  "options": [
    "Inadimplemento voluntário e inescusável de obrigação alimentícia.",
    "Qualquer dívida contratual vencida.",
    "Não pagamento de multa administrativa.",
    "Inadimplemento de tributo."
  ],
  "answer": 0,
  "explain": "O art. 5º, LXVII, menciona a obrigação alimentícia como hipótese de prisão civil. A interpretação atual, conforme a Súmula Vinculante 25 do STF e a Convenção Americana, afasta a prisão do depositário infiel."
},
{
  "id": 98,
  "discipline": "Direito Constitucional",
  "topic": "Direitos e garantias fundamentais",
  "board": "Cebraspe",
  "level": "Médio",
  "text": "A Constituição assegura aos litigantes, em processo judicial ou administrativo, e aos acusados em geral:",
  "options": [
    "Apenas o direito de recorrer ao final do processo.",
    "O contraditório e a ampla defesa, com os meios e recursos a ela inerentes.",
    "A dispensa de defesa técnica em qualquer processo.",
    "A presunção de veracidade de toda alegação apresentada."
  ],
  "answer": 1,
  "explain": "O art. 5º, LV, assegura contraditório e ampla defesa aos litigantes em processo judicial ou administrativo e aos acusados em geral."
},
{
  "id": 99,
  "discipline": "Direito Constitucional",
  "topic": "Direitos e garantias fundamentais",
  "board": "FGV",
  "level": "Médio",
  "text": "A Constituição determina que são inadmissíveis, no processo, as provas:",
  "options": [
    "Testemunhais.",
    "Documentais.",
    "Obtidas por meios ilícitos.",
    "Periciais."
  ],
  "answer": 2,
  "explain": "O art. 5º, LVI, estabelece a inadmissibilidade das provas obtidas por meios ilícitos. A disciplina das provas ilícitas por derivação está no art. 157 do CPP."
},
{
  "id": 100,
  "discipline": "Direito Constitucional",
  "topic": "Direitos e garantias fundamentais",
  "board": "Instituto AOCP",
  "level": "Fácil",
  "text": "A Constituição Federal assegura a gratuidade, na forma da lei, para os reconhecidamente pobres:",
  "options": [
    "Do registro civil de nascimento e da certidão de óbito.",
    "De qualquer serviço notarial ou bancário.",
    "De todas as custas judiciais em qualquer processo, sem requisito legal.",
    "De qualquer documento particular."
  ],
  "answer": 0,
  "explain": "O art. 5º, LXXVI, assegura aos reconhecidamente pobres, na forma da lei, a gratuidade do registro civil de nascimento e da certidão de óbito."
},
{
  "id": 101,
  "discipline": "Direito Constitucional",
  "topic": "Nacionalidade",
  "board": "Cebraspe",
  "level": "Médio",
  "text": "São cargos privativos de brasileiro nato, entre outros previstos na Constituição:",
  "options": [
    "Governador de Estado e prefeito.",
    "Presidente e Vice-Presidente da República.",
    "Deputado estadual e vereador.",
    "Ministro de Estado da Justiça e governador."
  ],
  "answer": 1,
  "explain": "O art. 12, § 3º, reserva a brasileiros natos os cargos de Presidente e Vice-Presidente da República, Presidente da Câmara, Presidente do Senado, Ministro do STF, carreira diplomática, oficial das Forças Armadas e Ministro da Defesa."
},
{
  "id": 102,
  "discipline": "Direito Constitucional",
  "topic": "Nacionalidade",
  "board": "FGV",
  "level": "Médio",
  "text": "Aos originários de países de língua portuguesa, a Constituição pode conferir naturalização brasileira com requisito de:",
  "options": [
    "Residência por um ano ininterrupto e idoneidade moral.",
    "Residência por quinze anos e ausência de condenação penal.",
    "Casamento com brasileiro por cinco anos.",
    "Aprovação em concurso público federal."
  ],
  "answer": 0,
  "explain": "O art. 12, II, a, prevê naturalização facilitada aos originários de países de língua portuguesa, exigindo residência por um ano ininterrupto e idoneidade moral."
},
{
  "id": 103,
  "discipline": "Direito Constitucional",
  "topic": "Direitos políticos",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "O voto no Brasil é, nos termos constitucionais, obrigatório para:",
  "options": [
    "Analfabetos.",
    "Maiores de setenta anos.",
    "Maiores de dezoito anos e menores de setenta anos, ressalvadas as hipóteses constitucionais de facultatividade.",
    "Estrangeiros residentes."
  ],
  "answer": 2,
  "explain": "O art. 14, § 1º, estabelece alistamento e voto obrigatórios para maiores de dezoito anos, e facultativos para analfabetos, maiores de setenta e maiores de dezesseis e menores de dezoito anos."
},
{
  "id": 104,
  "discipline": "Direito Constitucional",
  "topic": "Direitos políticos",
  "board": "Cebraspe",
  "level": "Difícil",
  "text": "A cassação de direitos políticos é:",
  "options": [
    "Admitida por decisão administrativa fundamentada.",
    "Vedada pela Constituição, que prevê hipóteses taxativas de perda ou suspensão.",
    "Permitida como sanção disciplinar de servidor.",
    "Obrigatória em toda condenação civil."
  ],
  "answer": 1,
  "explain": "O art. 15 veda a cassação de direitos políticos e enumera hipóteses de perda ou suspensão, como cancelamento da naturalização por sentença transitada em julgado, incapacidade civil absoluta nos termos constitucionais, condenação criminal transitada em julgado enquanto durarem seus efeitos, recusa de obrigação a todos imposta com prestação alternativa e improbidade administrativa."
},
{
  "id": 105,
  "discipline": "Direito Constitucional",
  "topic": "Organização do Estado",
  "board": "FGV",
  "level": "Médio",
  "text": "A criação, incorporação, fusão e desmembramento de municípios far-se-ão por lei estadual, dentro do período determinado por lei complementar federal e dependerão, entre outros requisitos, de:",
  "options": [
    "Consulta prévia, mediante plebiscito, às populações dos municípios envolvidos, após divulgação dos estudos de viabilidade municipal.",
    "Autorização do Presidente da República por decreto.",
    "Referendo nacional obrigatório.",
    "Decisão exclusiva das câmaras municipais."
  ],
  "answer": 0,
  "explain": "O art. 18, § 4º, estabelece lei estadual, período definido por lei complementar federal, estudos de viabilidade municipal e consulta prévia por plebiscito às populações dos municípios envolvidos."
},
{
  "id": 106,
  "discipline": "Direito Constitucional",
  "topic": "Organização do Estado",
  "board": "Cebraspe",
  "level": "Difícil",
  "text": "É competência comum da União, dos estados, do Distrito Federal e dos municípios:",
  "options": [
    "Legislar privativamente sobre direito penal.",
    "Proteger o meio ambiente e combater a poluição em qualquer de suas formas.",
    "Emitir moeda.",
    "Manter relações com Estados estrangeiros."
  ],
  "answer": 1,
  "explain": "O art. 23, VI, estabelece competência administrativa comum dos entes federativos para proteger o meio ambiente e combater a poluição. Emitir moeda e manter relações com Estados estrangeiros são competências da União."
},
{
  "id": 107,
  "discipline": "Direito Constitucional",
  "topic": "Organização do Estado",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Compete aos municípios, nos termos da Constituição:",
  "options": [
    "Legislar sobre assuntos de interesse local e suplementar a legislação federal e estadual no que couber.",
    "Organizar o Poder Judiciário estadual.",
    "Declarar guerra e celebrar a paz.",
    "Legislar privativamente sobre direito civil."
  ],
  "answer": 0,
  "explain": "O art. 30, I e II, atribui aos municípios competência para legislar sobre assuntos de interesse local e suplementar a legislação federal e estadual no que couber."
},
{
  "id": 108,
  "discipline": "Direito Constitucional",
  "topic": "Administração Pública",
  "board": "FGV",
  "level": "Difícil",
  "text": "A Constituição estabelece limite de idade para aposentadoria compulsória dos servidores abrangidos pelo regime próprio, observadas as condições legais. A idade máxima geral atualmente prevista é:",
  "options": [
    "65 anos.",
    "70 anos.",
    "75 anos.",
    "80 anos."
  ],
  "answer": 2,
  "explain": "O art. 40, § 1º, II, da Constituição, com a disciplina da Lei Complementar 152/2015, prevê aposentadoria compulsória aos 75 anos, na forma da lei."
},
{
  "id": 109,
  "discipline": "Direito Constitucional",
  "topic": "Segurança Pública",
  "board": "Cebraspe",
  "level": "Médio",
  "text": "A Polícia Rodoviária Federal, segundo o art. 144 da Constituição, destina-se ao:",
  "options": [
    "Patrulhamento ostensivo das ferrovias federais.",
    "Patrulhamento ostensivo das rodovias federais.",
    "Policiamento ostensivo das áreas portuárias.",
    "Exercício exclusivo da polícia judiciária da União."
  ],
  "answer": 1,
  "explain": "O art. 144, § 2º, define a Polícia Rodoviária Federal como órgão permanente, organizado e mantido pela União e estruturado em carreira, destinado ao patrulhamento ostensivo das rodovias federais."
},
{
  "id": 110,
  "discipline": "Direito Constitucional",
  "topic": "Segurança Pública",
  "board": "FGV",
  "level": "Médio",
  "text": "Às polícias penais, vinculadas ao órgão administrador do sistema penal da unidade federativa a que pertencem, cabe:",
  "options": [
    "A segurança dos estabelecimentos penais.",
    "O policiamento ostensivo das rodovias federais.",
    "A investigação de crimes militares estaduais.",
    "A defesa externa das fronteiras nacionais."
  ],
  "answer": 0,
  "explain": "O art. 144, § 5º-A, incluído pela EC 104/2019, atribui às polícias penais, vinculadas ao órgão administrador do sistema penal da unidade federativa, a segurança dos estabelecimentos penais."
},
{
  "id": 111,
  "discipline": "Direito Constitucional",
  "topic": "Organização dos Poderes",
  "board": "Cebraspe",
  "level": "Médio",
  "text": "Nos termos da Constituição Federal, são órgãos do Poder Judiciário:",
  "options": [
    "O Supremo Tribunal Federal, o Conselho Nacional de Justiça e os Tribunais e Juízes dos Estados.",
    "O Ministério Público, a Defensoria Pública e a Advocacia-Geral da União.",
    "A Polícia Federal, a Polícia Rodoviária Federal e as polícias civis.",
    "O Tribunal de Contas da União e os tribunais de contas estaduais."
  ],
  "answer": 0,
  "explain": "O art. 92 enumera os órgãos do Poder Judiciário, incluindo STF, CNJ, STJ, tribunais regionais e juízes federais, trabalhistas, eleitorais, militares e estaduais. Ministério Público e tribunais de contas não integram o Judiciário."
},
{
  "id": 112,
  "discipline": "Direito Constitucional",
  "topic": "Organização dos Poderes",
  "board": "FGV",
  "level": "Médio",
  "text": "Compete privativamente ao Senado Federal:",
  "options": [
    "Autorizar, por dois terços de seus membros, a instauração de processo contra o Presidente da República.",
    "Processar e julgar o Presidente da República nos crimes de responsabilidade.",
    "Iniciar privativamente todas as leis orçamentárias.",
    "Sancionar e promulgar emendas constitucionais."
  ],
  "answer": 1,
  "explain": "O art. 52, I, atribui ao Senado Federal competência para processar e julgar o Presidente e o Vice-Presidente da República nos crimes de responsabilidade, bem como Ministros de Estado e Comandantes das Forças Armadas nos crimes da mesma natureza conexos com aqueles."
},
{
  "id": 113,
  "discipline": "Direito Constitucional",
  "topic": "Organização dos Poderes",
  "board": "Instituto AOCP",
  "level": "Fácil",
  "text": "O Poder Legislativo federal é exercido pelo Congresso Nacional, que se compõe:",
  "options": [
    "Da Câmara dos Deputados e do Senado Federal.",
    "Do Senado Federal e do Supremo Tribunal Federal.",
    "Da Câmara dos Deputados e do Conselho Nacional de Justiça.",
    "Da Câmara dos Deputados, do Senado e do Ministério Público Federal."
  ],
  "answer": 0,
  "explain": "O art. 44 estabelece que o Poder Legislativo é exercido pelo Congresso Nacional, composto pela Câmara dos Deputados e pelo Senado Federal."
},
{
  "id": 114,
  "discipline": "Direito Constitucional",
  "topic": "Processo Legislativo",
  "board": "Cebraspe",
  "level": "Médio",
  "text": "A Constituição Federal pode ser emendada mediante proposta:",
  "options": [
    "De qualquer cidadão, individualmente.",
    "De um terço, no mínimo, dos membros da Câmara dos Deputados ou do Senado Federal.",
    "Exclusivamente do Presidente da República.",
    "De maioria simples dos vereadores de cada município."
  ],
  "answer": 1,
  "explain": "O art. 60 prevê, entre os legitimados, um terço, no mínimo, dos membros da Câmara dos Deputados ou do Senado Federal; o Presidente da República; e mais da metade das Assembleias Legislativas, manifestando-se cada uma pela maioria relativa de seus membros."
},
{
  "id": 115,
  "discipline": "Direito Constitucional",
  "topic": "Processo Legislativo",
  "board": "FGV",
  "level": "Difícil",
  "text": "A Constituição não poderá ser emendada na vigência de intervenção federal, estado de defesa ou estado de sítio. Essa regra representa:",
  "options": [
    "Limitação circunstancial ao poder de reforma constitucional.",
    "Limitação material explícita.",
    "Limitação temporal absoluta e permanente.",
    "Regra exclusiva para leis complementares."
  ],
  "answer": 0,
  "explain": "O art. 60, § 1º, estabelece limitação circunstancial: a Constituição não pode ser emendada durante intervenção federal, estado de defesa ou estado de sítio."
},
{
  "id": 116,
  "discipline": "Direito Constitucional",
  "topic": "Processo Legislativo",
  "board": "Cebraspe",
  "level": "Difícil",
  "text": "Não será objeto de deliberação proposta de emenda tendente a abolir:",
  "options": [
    "A forma federativa de Estado, o voto direto, secreto, universal e periódico, a separação dos Poderes e os direitos e garantias individuais.",
    "Qualquer regra sobre organização administrativa dos municípios.",
    "Toda e qualquer competência legislativa concorrente.",
    "A existência de ministérios no Poder Executivo."
  ],
  "answer": 0,
  "explain": "O art. 60, § 4º, contém as cláusulas pétreas: forma federativa de Estado; voto direto, secreto, universal e periódico; separação dos Poderes; e direitos e garantias individuais."
},
{
  "id": 117,
  "discipline": "Direito Constitucional",
  "topic": "Processo Legislativo",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "A proposta de emenda à Constituição será discutida e votada em cada Casa do Congresso Nacional, em dois turnos, considerando-se aprovada se obtiver:",
  "options": [
    "Maioria simples em cada turno.",
    "Três quintos dos votos dos respectivos membros, em ambos os turnos.",
    "Dois terços dos presentes em sessão conjunta.",
    "Maioria absoluta em turno único."
  ],
  "answer": 1,
  "explain": "O art. 60, § 2º, exige votação em dois turnos em cada Casa, com aprovação por três quintos dos votos dos respectivos membros."
},
{
  "id": 118,
  "discipline": "Direito Constitucional",
  "topic": "Processo Legislativo",
  "board": "FGV",
  "level": "Médio",
  "text": "A matéria constante de proposta de emenda rejeitada ou havida por prejudicada:",
  "options": [
    "Pode ser objeto de nova proposta na mesma sessão legislativa, se houver urgência.",
    "Não pode ser objeto de nova proposta na mesma sessão legislativa.",
    "Pode ser reapresentada imediatamente pelo Presidente da República.",
    "Deve ser submetida obrigatoriamente a referendo popular."
  ],
  "answer": 1,
  "explain": "O art. 60, § 5º, impede que a matéria de proposta de emenda rejeitada ou prejudicada seja objeto de nova proposta na mesma sessão legislativa."
},
{
  "id": 119,
  "discipline": "Direito Constitucional",
  "topic": "Processo Legislativo",
  "board": "Cebraspe",
  "level": "Médio",
  "text": "As leis complementares serão aprovadas por:",
  "options": [
    "Maioria simples dos presentes.",
    "Maioria absoluta dos membros de cada Casa do Congresso Nacional.",
    "Três quintos dos membros de cada Casa, em dois turnos.",
    "Dois terços dos membros do Congresso em sessão conjunta."
  ],
  "answer": 1,
  "explain": "O art. 69 determina que as leis complementares serão aprovadas por maioria absoluta."
},
{
  "id": 120,
  "discipline": "Direito Constitucional",
  "topic": "Processo Legislativo",
  "board": "FGV",
  "level": "Médio",
  "text": "O veto presidencial a projeto de lei poderá ser:",
  "options": [
    "Apenas total, nunca parcial.",
    "Total ou parcial, observadas as condições constitucionais para o veto parcial.",
    "Somente parcial, limitado a palavras isoladas.",
    "Irrecorrível e insuscetível de apreciação pelo Congresso."
  ],
  "answer": 1,
  "explain": "O art. 66, § 1º, prevê veto total ou parcial por inconstitucionalidade ou contrariedade ao interesse público. O veto parcial somente abrangerá texto integral de artigo, parágrafo, inciso ou alínea."
},
{
  "id": 121,
  "discipline": "Direito Constitucional",
  "topic": "Poder Executivo",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em caso de impedimento do Presidente e do Vice-Presidente da República, ou vacância dos respectivos cargos, serão sucessivamente chamados ao exercício da Presidência:",
  "options": [
    "Presidente do STF, Procurador-Geral da República e Ministro da Justiça.",
    "Presidente da Câmara dos Deputados, Presidente do Senado Federal e Presidente do Supremo Tribunal Federal.",
    "Presidente do Senado, Presidente da Câmara e Presidente do STJ.",
    "Ministro da Defesa, Presidente da Câmara e Presidente do STF."
  ],
  "answer": 1,
  "explain": "O art. 80 estabelece a ordem sucessória para substituição temporária: Presidente da Câmara dos Deputados, Presidente do Senado Federal e Presidente do STF."
},
{
  "id": 122,
  "discipline": "Direito Constitucional",
  "topic": "Poder Executivo",
  "board": "Cebraspe",
  "level": "Difícil",
  "text": "Se ocorrer vacância dos cargos de Presidente e Vice-Presidente da República nos últimos dois anos do período presidencial, a eleição para ambos os cargos será feita:",
  "options": [
    "Diretamente pelo povo, em noventa dias.",
    "Pelo Congresso Nacional, trinta dias depois da última vaga, na forma da lei.",
    "Pelo Supremo Tribunal Federal, em sessão secreta.",
    "Pelo Senado Federal, por maioria simples, em quinze dias."
  ],
  "answer": 1,
  "explain": "Conforme o art. 81, § 1º, ocorrendo a vacância nos últimos dois anos do período presidencial, a eleição para ambos os cargos será feita pelo Congresso Nacional, trinta dias depois da última vaga, na forma da lei."
},
{
  "id": 123,
  "discipline": "Direito Constitucional",
  "topic": "Poder Executivo",
  "board": "FGV",
  "level": "Médio",
  "text": "Compete privativamente ao Presidente da República, segundo a Constituição:",
  "options": [
    "Nomear os Ministros do Supremo Tribunal Federal sem aprovação do Senado.",
    "Sancionar, promulgar e fazer publicar as leis, bem como expedir decretos e regulamentos para sua fiel execução.",
    "Julgar as contas anuais do próprio governo.",
    "Declarar a inconstitucionalidade de lei em caráter definitivo."
  ],
  "answer": 1,
  "explain": "O art. 84, IV, atribui ao Presidente a competência para sancionar, promulgar e fazer publicar as leis, bem como expedir decretos e regulamentos para sua fiel execução."
},
{
  "id": 124,
  "discipline": "Direito Constitucional",
  "topic": "Poder Executivo",
  "board": "Cebraspe",
  "level": "Médio",
  "text": "O Presidente da República poderá delegar, nos limites constitucionais, algumas atribuições previstas no art. 84:",
  "options": [
    "A qualquer cidadão maior de 18 anos.",
    "Aos Ministros de Estado, ao Procurador-Geral da República ou ao Advogado-Geral da União.",
    "Exclusivamente ao Presidente do Senado Federal.",
    "Aos governadores dos estados, indistintamente."
  ],
  "answer": 1,
  "explain": "O parágrafo único do art. 84 permite delegar as atribuições dos incisos VI, XII e XXV, primeira parte, aos Ministros de Estado, ao Procurador-Geral da República ou ao Advogado-Geral da União, observados os limites da delegação."
},
{
  "id": 125,
  "discipline": "Direito Constitucional",
  "topic": "Poder Executivo",
  "board": "Instituto AOCP",
  "level": "Fácil",
  "text": "Os Ministros de Estado serão escolhidos dentre:",
  "options": [
    "Brasileiros natos com mais de 35 anos, obrigatoriamente.",
    "Brasileiros maiores de 21 anos e no exercício dos direitos políticos.",
    "Qualquer pessoa, independentemente de nacionalidade.",
    "Membros do Congresso Nacional, exclusivamente."
  ],
  "answer": 1,
  "explain": "O art. 87 estabelece que os Ministros de Estado serão escolhidos dentre brasileiros maiores de 21 anos e no exercício dos direitos políticos."
},
{
  "id": 126,
  "discipline": "Direito Constitucional",
  "topic": "Poder Judiciário",
  "board": "FGV",
  "level": "Médio",
  "text": "O Supremo Tribunal Federal compõe-se de:",
  "options": [
    "Onze Ministros.",
    "Nove Ministros.",
    "Quinze Ministros.",
    "Trinta e três Ministros."
  ],
  "answer": 0,
  "explain": "O art. 101 determina que o Supremo Tribunal Federal compõe-se de onze Ministros, escolhidos dentre cidadãos com mais de 35 e menos de 70 anos de idade, de notável saber jurídico e reputação ilibada, nomeados pelo Presidente após aprovação da escolha pela maioria absoluta do Senado."
},
{
  "id": 127,
  "discipline": "Direito Constitucional",
  "topic": "Poder Judiciário",
  "board": "Cebraspe",
  "level": "Difícil",
  "text": "Compete ao Supremo Tribunal Federal, precipuamente, a guarda da Constituição. Entre suas competências originárias está processar e julgar:",
  "options": [
    "A ação direta de inconstitucionalidade de lei ou ato normativo federal ou estadual.",
    "Toda ação penal contra qualquer servidor municipal.",
    "Qualquer recurso ordinário em processo trabalhista.",
    "Ação de cobrança contra empresa privada."
  ],
  "answer": 0,
  "explain": "O art. 102, I, a, atribui ao STF competência originária para processar e julgar a ação direta de inconstitucionalidade de lei ou ato normativo federal ou estadual e a ação declaratória de constitucionalidade de lei ou ato normativo federal."
},
{
  "id": 128,
  "discipline": "Direito Constitucional",
  "topic": "Poder Judiciário",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "O Superior Tribunal de Justiça tem como função constitucional central:",
  "options": [
    "A guarda da Constituição, em substituição ao STF.",
    "Uniformizar a interpretação da legislação federal infraconstitucional.",
    "Julgar exclusivamente crimes dolosos contra a vida.",
    "Exercer o controle externo da atividade policial."
  ],
  "answer": 1,
  "explain": "O STJ exerce papel de uniformização da interpretação do direito federal infraconstitucional, especialmente por meio do recurso especial, nos termos do art. 105, III."
},
{
  "id": 129,
  "discipline": "Direito Constitucional",
  "topic": "Poder Judiciário",
  "board": "FGV",
  "level": "Médio",
  "text": "O Conselho Nacional de Justiça é órgão:",
  "options": [
    "Do Poder Executivo federal.",
    "Do Poder Judiciário, com atribuições de controle da atuação administrativa e financeira do Judiciário e do cumprimento dos deveres funcionais dos juízes.",
    "Do Poder Legislativo, responsável por julgar contas públicas.",
    "Do Ministério Público, responsável pela ação penal."
  ],
  "answer": 1,
  "explain": "O art. 92 inclui o CNJ entre os órgãos do Poder Judiciário. O art. 103-B disciplina suas atribuições de controle administrativo, financeiro e disciplinar, sem exercer função jurisdicional."
},
{
  "id": 130,
  "discipline": "Direito Constitucional",
  "topic": "Funções Essenciais à Justiça",
  "board": "Cebraspe",
  "level": "Médio",
  "text": "São funções essenciais à Justiça, conforme a Constituição Federal:",
  "options": [
    "Ministério Público, Advocacia Pública, Advocacia e Defensoria Pública.",
    "Polícia Federal, Polícia Civil e Polícia Militar.",
    "Câmara dos Deputados, Senado Federal e Tribunal de Contas.",
    "Presidência da República, ministérios e autarquias."
  ],
  "answer": 0,
  "explain": "O Título IV, Capítulo IV, da Constituição trata das funções essenciais à Justiça: Ministério Público, Advocacia Pública, Advocacia e Defensoria Pública."
},
{
  "id": 131,
  "discipline": "Direito Constitucional",
  "topic": "Ministério Público",
  "board": "FGV",
  "level": "Médio",
  "text": "São princípios institucionais do Ministério Público:",
  "options": [
    "Hierarquia, subordinação e vitaliciedade.",
    "Unidade, indivisibilidade e independência funcional.",
    "Legalidade, publicidade e eficiência, exclusivamente.",
    "Contraditório, ampla defesa e juiz natural."
  ],
  "answer": 1,
  "explain": "O art. 127, § 1º, estabelece como princípios institucionais do Ministério Público a unidade, a indivisibilidade e a independência funcional."
},
{
  "id": 132,
  "discipline": "Direito Constitucional",
  "topic": "Ministério Público",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Entre as funções institucionais do Ministério Público está:",
  "options": [
    "Promover, privativamente, a ação penal pública, na forma da lei.",
    "Exercer a representação judicial e a consultoria jurídica de autarquias federais.",
    "Julgar definitivamente as contas do Presidente da República.",
    "Expedir sentenças penais condenatórias."
  ],
  "answer": 0,
  "explain": "O art. 129, I, prevê como função institucional do Ministério Público promover, privativamente, a ação penal pública, na forma da lei. A representação judicial e consultoria jurídica da União cabem à Advocacia-Geral da União."
},
{
  "id": 133,
  "discipline": "Direito Constitucional",
  "topic": "Defesa do Estado e das Instituições Democráticas",
  "board": "Cebraspe",
  "level": "Difícil",
  "text": "O estado de defesa pode ser decretado pelo Presidente da República para preservar ou prontamente restabelecer, em locais restritos e determinados:",
  "options": [
    "A ordem pública ou a paz social ameaçadas por grave e iminente instabilidade institucional ou atingidas por calamidades de grandes proporções na natureza.",
    "A ordem econômica em qualquer situação de inflação.",
    "A segurança de qualquer país estrangeiro aliado.",
    "A normalidade administrativa de município, sem ameaça relevante."
  ],
  "answer": 0,
  "explain": "O art. 136 prevê o estado de defesa para preservar ou prontamente restabelecer, em locais restritos e determinados, a ordem pública ou a paz social nas hipóteses constitucionais."
},
{
  "id": 134,
  "discipline": "Direito Constitucional",
  "topic": "Defesa do Estado e das Instituições Democráticas",
  "board": "FGV",
  "level": "Difícil",
  "text": "O estado de sítio, após solicitação do Presidente da República, depende de autorização:",
  "options": [
    "Do Supremo Tribunal Federal.",
    "Do Congresso Nacional.",
    "Do Conselho da República, exclusivamente.",
    "Do Conselho Nacional de Justiça."
  ],
  "answer": 1,
  "explain": "O art. 137 determina que o Presidente da República, ouvidos os Conselhos da República e de Defesa Nacional, solicite ao Congresso Nacional autorização para decretar o estado de sítio."
},
{
  "id": 135,
  "discipline": "Direito Constitucional",
  "topic": "Defesa do Estado e das Instituições Democráticas",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "A Constituição prevê que as Forças Armadas são instituições nacionais permanentes e regulares, organizadas com base na:",
  "options": [
    "Hierarquia e disciplina, sob a autoridade suprema do Presidente da República.",
    "Autonomia absoluta de cada comandante, sem subordinação civil.",
    "Subordinação direta ao Supremo Tribunal Federal.",
    "Eleição direta de seus comandantes pela população."
  ],
  "answer": 0,
  "explain": "O art. 142 define as Forças Armadas como instituições nacionais permanentes e regulares, organizadas com base na hierarquia e disciplina, sob a autoridade suprema do Presidente da República."
},
{
  "id": 136,
  "discipline": "Direito Constitucional",
  "topic": "Segurança Pública",
  "board": "FGV",
  "level": "Médio",
  "text": "Às polícias civis, dirigidas por delegados de polícia de carreira, incumbem, ressalvada a competência da União:",
  "options": [
    "As funções de polícia judiciária e a apuração de infrações penais, exceto as militares.",
    "O policiamento ostensivo e a preservação da ordem pública, exclusivamente.",
    "O patrulhamento ostensivo das rodovias federais.",
    "A segurança dos estabelecimentos penais."
  ],
  "answer": 0,
  "explain": "O art. 144, § 4º, atribui às polícias civis, dirigidas por delegados de carreira, as funções de polícia judiciária e a apuração de infrações penais, exceto as militares, ressalvada a competência da União."
},
{
  "id": 137,
  "discipline": "Direito Constitucional",
  "topic": "Segurança Pública",
  "board": "Cebraspe",
  "level": "Médio",
  "text": "Às polícias militares cabem, nos termos constitucionais:",
  "options": [
    "A polícia judiciária da União.",
    "A polícia ostensiva e a preservação da ordem pública.",
    "A apuração de todas as infrações penais comuns.",
    "A defesa judicial dos estados."
  ],
  "answer": 1,
  "explain": "O art. 144, § 5º, atribui às polícias militares a polícia ostensiva e a preservação da ordem pública. Às polícias civis cabem, em regra, polícia judiciária e apuração de infrações penais comuns."
},
{
  "id": 138,
  "discipline": "Direito Constitucional",
  "topic": "Segurança Pública",
  "board": "Instituto AOCP",
  "level": "Fácil",
  "text": "A segurança pública, dever do Estado, direito e responsabilidade de todos, é exercida para a preservação:",
  "options": [
    "Da ordem pública e da incolumidade das pessoas e do patrimônio.",
    "Exclusivamente da propriedade privada.",
    "Somente da soberania econômica.",
    "Apenas da ordem tributária."
  ],
  "answer": 0,
  "explain": "O caput do art. 144 estabelece que a segurança pública é exercida para a preservação da ordem pública e da incolumidade das pessoas e do patrimônio."
},
{
  "id": 139,
  "discipline": "Direito Constitucional",
  "topic": "Ordem Social",
  "board": "FGV",
  "level": "Médio",
  "text": "A seguridade social compreende um conjunto integrado de ações destinadas a assegurar os direitos relativos:",
  "options": [
    "À saúde, à previdência social e à assistência social.",
    "À educação, à cultura e ao desporto, exclusivamente.",
    "À segurança pública e à defesa nacional.",
    "Ao trabalho, à moradia e ao transporte, exclusivamente."
  ],
  "answer": 0,
  "explain": "O art. 194 define a seguridade social como conjunto integrado de ações de iniciativa dos Poderes Públicos e da sociedade, destinado a assegurar os direitos relativos à saúde, à previdência e à assistência social."
},
{
  "id": 140,
  "discipline": "Direito Constitucional",
  "topic": "Ordem Social",
  "board": "Cebraspe",
  "level": "Médio",
  "text": "A saúde é direito de todos e dever do Estado, garantido mediante:",
  "options": [
    "Políticas sociais e econômicas que visem à redução do risco de doença e de outros agravos e ao acesso universal e igualitário às ações e serviços para sua promoção, proteção e recuperação.",
    "Contribuição obrigatória exclusiva dos trabalhadores formais.",
    "Atendimento limitado a pessoas sem renda.",
    "Prestação exclusiva por instituições privadas."
  ],
  "answer": 0,
  "explain": "O art. 196 estabelece a saúde como direito de todos e dever do Estado, garantido por políticas sociais e econômicas e pelo acesso universal e igualitário às ações e serviços de saúde."
},
{
  "id": 141,
  "discipline": "Direito Constitucional",
  "topic": "Ordem Social",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "A educação, segundo a Constituição Federal, é:",
  "options": [
    "Direito de todos e dever do Estado e da família, promovida e incentivada com a colaboração da sociedade.",
    "Dever exclusivo da família, sem participação estatal.",
    "Direito restrito aos brasileiros natos.",
    "Serviço facultativo ao poder público."
  ],
  "answer": 0,
  "explain": "O art. 205 estabelece que a educação é direito de todos e dever do Estado e da família, promovida e incentivada com a colaboração da sociedade."
},
{
  "id": 142,
  "discipline": "Direito Constitucional",
  "topic": "Ordem Social",
  "board": "FGV",
  "level": "Médio",
  "text": "O patrimônio cultural brasileiro é constituído pelos bens de natureza material e imaterial que:",
  "options": [
    "Sejam exclusivamente propriedade da União.",
    "Sejam portadores de referência à identidade, à ação e à memória dos diferentes grupos formadores da sociedade brasileira.",
    "Tenham sido tombados apenas por órgão federal.",
    "Possuam necessariamente valor econômico de mercado."
  ],
  "answer": 1,
  "explain": "O art. 216 define o patrimônio cultural brasileiro por bens materiais e imateriais portadores de referência à identidade, à ação e à memória dos diferentes grupos formadores da sociedade brasileira."
},
{
  "id": 143,
  "discipline": "Direito Constitucional",
  "topic": "Meio Ambiente",
  "board": "Cebraspe",
  "level": "Difícil",
  "text": "Nos termos do art. 225 da Constituição, aquele que explorar recursos minerais fica obrigado a:",
  "options": [
    "Reparar o meio ambiente degradado, de acordo com solução técnica exigida pelo órgão público competente, na forma da lei.",
    "Pagar apenas multa administrativa, ficando dispensado da recuperação ambiental.",
    "Obter autorização exclusiva do município, independentemente de outras exigências.",
    "Transferir integralmente a responsabilidade ambiental ao proprietário do terreno."
  ],
  "answer": 0,
  "explain": "O art. 225, § 2º, determina que aquele que explorar recursos minerais fica obrigado a recuperar o meio ambiente degradado, de acordo com solução técnica exigida pelo órgão público competente, na forma da lei."
},
{
  "id": 144,
  "discipline": "Direito Penal",
  "topic": "Princípio da legalidade",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente princípio da legalidade?",
  "options": [
    "A lei posterior que deixa de considerar o fato criminoso faz cessar a execução e os efeitos penais da condenação.",
    "O agente dá causa ao resultado por imprudência, negligência ou imperícia.",
    "O erro sobre elemento constitutivo do tipo legal de crime exclui o dolo, permitindo punição por culpa se prevista em lei.",
    "Não há crime sem lei anterior que o defina, nem pena sem prévia cominação legal."
  ],
  "answer": 3,
  "explain": "O art. 1º do Código Penal consagra a legalidade e a anterioridade penal."
},
{
  "id": 145,
  "discipline": "Direito Penal",
  "topic": "Lei penal no tempo",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de lei penal no tempo.",
  "options": [
    "Após esgotar os atos executórios, o agente impede voluntariamente que o resultado se produza.",
    "Pratica o fato para salvar de perigo atual direito próprio ou alheio, cujo sacrifício não era razoável exigir-se.",
    "A lei posterior que deixa de considerar o fato criminoso faz cessar a execução e os efeitos penais da condenação.",
    "Considera-se praticado o crime onde ocorreu a ação ou omissão, no todo ou em parte, bem como onde se produziu ou deveria produzir-se o resultado."
  ],
  "answer": 2,
  "explain": "É a abolitio criminis, prevista no art. 2º do Código Penal."
},
{
  "id": 146,
  "discipline": "Direito Penal",
  "topic": "Lei penal mais benéfica",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de lei penal mais benéfica.",
  "options": [
    "O agente, mediante uma só ação ou omissão, pratica dois ou mais crimes, aplicando-se em regra a pena mais grave ou uma delas aumentada.",
    "A lei penal posterior que favorece o agente aplica-se aos fatos anteriores, ainda que decididos por sentença condenatória transitada em julgado.",
    "O crime é tentado quando, iniciada a execução, não se consuma por circunstâncias alheias à vontade do agente.",
    "O erro inevitável sobre a ilicitude do fato isenta de pena; se evitável, pode diminuí-la."
  ],
  "answer": 1,
  "explain": "A retroatividade benéfica é garantia constitucional e legal."
},
{
  "id": 147,
  "discipline": "Direito Penal",
  "topic": "Tempo do crime",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente tempo do crime?",
  "options": [
    "Considera-se praticado o crime no momento da ação ou omissão, ainda que outro seja o momento do resultado.",
    "Nos crimes cometidos sem violência ou grave ameaça à pessoa, a reparação do dano ou restituição da coisa até o recebimento da denúncia ou queixa pode reduzir a pena.",
    "Quem concorre de qualquer modo para o crime incide nas penas a este cominadas, na medida de sua culpabilidade.",
    "Não há crime sem lei anterior que o defina, nem pena sem prévia cominação legal."
  ],
  "answer": 0,
  "explain": "O Código Penal adotou a teoria da atividade no art. 4º."
},
{
  "id": 148,
  "discipline": "Direito Penal",
  "topic": "Lugar do crime",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de lugar do crime.",
  "options": [
    "É quem, usando moderadamente dos meios necessários, repele injusta agressão atual ou iminente a direito próprio ou alheio.",
    "Não se pune a tentativa quando, por ineficácia absoluta do meio ou impropriedade absoluta do objeto, é impossível consumar-se o crime.",
    "Considera-se praticado o crime no momento da ação ou omissão, ainda que outro seja o momento do resultado.",
    "Considera-se praticado o crime onde ocorreu a ação ou omissão, no todo ou em parte, bem como onde se produziu ou deveria produzir-se o resultado."
  ],
  "answer": 3,
  "explain": "O art. 6º adota a teoria da ubiquidade para o lugar do crime."
},
{
  "id": 149,
  "discipline": "Direito Penal",
  "topic": "Dolo",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de dolo.",
  "options": [
    "A lei posterior que deixa de considerar o fato criminoso faz cessar a execução e os efeitos penais da condenação.",
    "O crime é tentado quando, iniciada a execução, não se consuma por circunstâncias alheias à vontade do agente.",
    "O agente quer o resultado ou assume o risco de produzi-lo.",
    "O agente, mediante mais de uma ação ou omissão, pratica dois ou mais crimes, aplicando-se cumulativamente as penas."
  ],
  "answer": 2,
  "explain": "O art. 18, I, define crime doloso nessas duas modalidades."
},
{
  "id": 150,
  "discipline": "Direito Penal",
  "topic": "Culpa",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente culpa?",
  "options": [
    "Nos crimes cometidos sem violência ou grave ameaça à pessoa, a reparação do dano ou restituição da coisa até o recebimento da denúncia ou queixa pode reduzir a pena.",
    "O agente dá causa ao resultado por imprudência, negligência ou imperícia.",
    "A prescrição é causa de extinção da punibilidade.",
    "Considera-se praticado o crime onde ocorreu a ação ou omissão, no todo ou em parte, bem como onde se produziu ou deveria produzir-se o resultado."
  ],
  "answer": 1,
  "explain": "O art. 18, II, descreve as modalidades de culpa."
},
{
  "id": 151,
  "discipline": "Direito Penal",
  "topic": "Tentativa",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de tentativa.",
  "options": [
    "O crime é tentado quando, iniciada a execução, não se consuma por circunstâncias alheias à vontade do agente.",
    "A lei penal posterior que favorece o agente aplica-se aos fatos anteriores, ainda que decididos por sentença condenatória transitada em julgado.",
    "O agente voluntariamente deixa de prosseguir na execução e responde somente pelos atos já praticados.",
    "É quem, usando moderadamente dos meios necessários, repele injusta agressão atual ou iminente a direito próprio ou alheio."
  ],
  "answer": 0,
  "explain": "É a regra do art. 14, II, com redução de pena prevista no parágrafo único."
},
{
  "id": 152,
  "discipline": "Direito Penal",
  "topic": "Desistência voluntária",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de desistência voluntária.",
  "options": [
    "O agente quer o resultado ou assume o risco de produzi-lo.",
    "O erro sobre elemento constitutivo do tipo legal de crime exclui o dolo, permitindo punição por culpa se prevista em lei.",
    "O agente, mediante mais de uma ação ou omissão, pratica dois ou mais crimes, aplicando-se cumulativamente as penas.",
    "O agente voluntariamente deixa de prosseguir na execução e responde somente pelos atos já praticados."
  ],
  "answer": 3,
  "explain": "O art. 15 diferencia a desistência voluntária do arrependimento eficaz."
},
{
  "id": 153,
  "discipline": "Direito Penal",
  "topic": "Arrependimento eficaz",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente arrependimento eficaz?",
  "options": [
    "Pratica o fato para salvar de perigo atual direito próprio ou alheio, cujo sacrifício não era razoável exigir-se.",
    "A prescrição é causa de extinção da punibilidade.",
    "Após esgotar os atos executórios, o agente impede voluntariamente que o resultado se produza.",
    "O agente voluntariamente deixa de prosseguir na execução e responde somente pelos atos já praticados."
  ],
  "answer": 2,
  "explain": "O art. 15 prevê responsabilização apenas pelos atos já praticados."
},
{
  "id": 154,
  "discipline": "Direito Penal",
  "topic": "Arrependimento posterior",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de arrependimento posterior.",
  "options": [
    "A lei penal posterior que favorece o agente aplica-se aos fatos anteriores, ainda que decididos por sentença condenatória transitada em julgado.",
    "Nos crimes cometidos sem violência ou grave ameaça à pessoa, a reparação do dano ou restituição da coisa até o recebimento da denúncia ou queixa pode reduzir a pena.",
    "O erro inevitável sobre a ilicitude do fato isenta de pena; se evitável, pode diminuí-la.",
    "O agente, mediante uma só ação ou omissão, pratica dois ou mais crimes, aplicando-se em regra a pena mais grave ou uma delas aumentada."
  ],
  "answer": 1,
  "explain": "O art. 16 prevê redução de um a dois terços, preenchidos os requisitos legais."
},
{
  "id": 155,
  "discipline": "Direito Penal",
  "topic": "Erro de tipo essencial",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de erro de tipo essencial.",
  "options": [
    "O erro sobre elemento constitutivo do tipo legal de crime exclui o dolo, permitindo punição por culpa se prevista em lei.",
    "Quem concorre de qualquer modo para o crime incide nas penas a este cominadas, na medida de sua culpabilidade.",
    "Não há crime sem lei anterior que o defina, nem pena sem prévia cominação legal.",
    "O agente quer o resultado ou assume o risco de produzi-lo."
  ],
  "answer": 0,
  "explain": "Regra do art. 20 do Código Penal."
},
{
  "id": 156,
  "discipline": "Direito Penal",
  "topic": "Erro de proibição",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente erro de proibição?",
  "options": [
    "Não se pune a tentativa quando, por ineficácia absoluta do meio ou impropriedade absoluta do objeto, é impossível consumar-se o crime.",
    "Considera-se praticado o crime no momento da ação ou omissão, ainda que outro seja o momento do resultado.",
    "O agente voluntariamente deixa de prosseguir na execução e responde somente pelos atos já praticados.",
    "O erro inevitável sobre a ilicitude do fato isenta de pena; se evitável, pode diminuí-la."
  ],
  "answer": 3,
  "explain": "Regra do art. 21 do Código Penal."
},
{
  "id": 157,
  "discipline": "Direito Penal",
  "topic": "Legítima defesa",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de legítima defesa.",
  "options": [
    "O agente dá causa ao resultado por imprudência, negligência ou imperícia.",
    "O erro sobre elemento constitutivo do tipo legal de crime exclui o dolo, permitindo punição por culpa se prevista em lei.",
    "É quem, usando moderadamente dos meios necessários, repele injusta agressão atual ou iminente a direito próprio ou alheio.",
    "A lei posterior que deixa de considerar o fato criminoso faz cessar a execução e os efeitos penais da condenação."
  ],
  "answer": 2,
  "explain": "Excludente de ilicitude prevista no art. 25."
},
{
  "id": 158,
  "discipline": "Direito Penal",
  "topic": "Estado de necessidade",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de estado de necessidade.",
  "options": [
    "Quem concorre de qualquer modo para o crime incide nas penas a este cominadas, na medida de sua culpabilidade.",
    "Pratica o fato para salvar de perigo atual direito próprio ou alheio, cujo sacrifício não era razoável exigir-se.",
    "Considera-se praticado o crime onde ocorreu a ação ou omissão, no todo ou em parte, bem como onde se produziu ou deveria produzir-se o resultado.",
    "Após esgotar os atos executórios, o agente impede voluntariamente que o resultado se produza."
  ],
  "answer": 1,
  "explain": "Excludente de ilicitude disciplinada no art. 24."
},
{
  "id": 159,
  "discipline": "Direito Penal",
  "topic": "Concurso de pessoas",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente concurso de pessoas?",
  "options": [
    "Quem concorre de qualquer modo para o crime incide nas penas a este cominadas, na medida de sua culpabilidade.",
    "O crime é tentado quando, iniciada a execução, não se consuma por circunstâncias alheias à vontade do agente.",
    "O erro inevitável sobre a ilicitude do fato isenta de pena; se evitável, pode diminuí-la.",
    "Não se pune a tentativa quando, por ineficácia absoluta do meio ou impropriedade absoluta do objeto, é impossível consumar-se o crime."
  ],
  "answer": 0,
  "explain": "Regra do art. 29 do Código Penal."
},
{
  "id": 160,
  "discipline": "Direito Penal",
  "topic": "Concurso material",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de concurso material.",
  "options": [
    "Nos crimes cometidos sem violência ou grave ameaça à pessoa, a reparação do dano ou restituição da coisa até o recebimento da denúncia ou queixa pode reduzir a pena.",
    "Quem concorre de qualquer modo para o crime incide nas penas a este cominadas, na medida de sua culpabilidade.",
    "A lei posterior que deixa de considerar o fato criminoso faz cessar a execução e os efeitos penais da condenação.",
    "O agente, mediante mais de uma ação ou omissão, pratica dois ou mais crimes, aplicando-se cumulativamente as penas."
  ],
  "answer": 3,
  "explain": "Art. 69 do Código Penal."
},
{
  "id": 161,
  "discipline": "Direito Penal",
  "topic": "Concurso formal",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de concurso formal.",
  "options": [
    "A prescrição é causa de extinção da punibilidade.",
    "Considera-se praticado o crime onde ocorreu a ação ou omissão, no todo ou em parte, bem como onde se produziu ou deveria produzir-se o resultado.",
    "O agente, mediante uma só ação ou omissão, pratica dois ou mais crimes, aplicando-se em regra a pena mais grave ou uma delas aumentada.",
    "É quem, usando moderadamente dos meios necessários, repele injusta agressão atual ou iminente a direito próprio ou alheio."
  ],
  "answer": 2,
  "explain": "Art. 70 do Código Penal, ressalvada a hipótese de desígnios autônomos."
},
{
  "id": 162,
  "discipline": "Direito Penal",
  "topic": "Crime impossível",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente crime impossível?",
  "options": [
    "O crime é tentado quando, iniciada a execução, não se consuma por circunstâncias alheias à vontade do agente.",
    "Não se pune a tentativa quando, por ineficácia absoluta do meio ou impropriedade absoluta do objeto, é impossível consumar-se o crime.",
    "O agente, mediante mais de uma ação ou omissão, pratica dois ou mais crimes, aplicando-se cumulativamente as penas.",
    "A lei penal posterior que favorece o agente aplica-se aos fatos anteriores, ainda que decididos por sentença condenatória transitada em julgado."
  ],
  "answer": 1,
  "explain": "Art. 17 do Código Penal."
},
{
  "id": 163,
  "discipline": "Direito Penal",
  "topic": "Extinção da punibilidade",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de extinção da punibilidade.",
  "options": [
    "A prescrição é causa de extinção da punibilidade.",
    "Não há crime sem lei anterior que o defina, nem pena sem prévia cominação legal.",
    "O agente quer o resultado ou assume o risco de produzi-lo.",
    "Nos crimes cometidos sem violência ou grave ameaça à pessoa, a reparação do dano ou restituição da coisa até o recebimento da denúncia ou queixa pode reduzir a pena."
  ],
  "answer": 0,
  "explain": "A prescrição está prevista no art. 107, IV, do Código Penal."
},
{
  "id": 164,
  "discipline": "Direito Penal",
  "topic": "Princípio da legalidade",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de princípio da legalidade.",
  "options": [
    "Considera-se praticado o crime onde ocorreu a ação ou omissão, no todo ou em parte, bem como onde se produziu ou deveria produzir-se o resultado.",
    "Após esgotar os atos executórios, o agente impede voluntariamente que o resultado se produza.",
    "Pratica o fato para salvar de perigo atual direito próprio ou alheio, cujo sacrifício não era razoável exigir-se.",
    "Não há crime sem lei anterior que o defina, nem pena sem prévia cominação legal."
  ],
  "answer": 3,
  "explain": "O art. 1º do Código Penal consagra a legalidade e a anterioridade penal."
},
{
  "id": 165,
  "discipline": "Direito Penal",
  "topic": "Lei penal no tempo",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente lei penal no tempo?",
  "options": [
    "O erro inevitável sobre a ilicitude do fato isenta de pena; se evitável, pode diminuí-la.",
    "O agente, mediante uma só ação ou omissão, pratica dois ou mais crimes, aplicando-se em regra a pena mais grave ou uma delas aumentada.",
    "A lei posterior que deixa de considerar o fato criminoso faz cessar a execução e os efeitos penais da condenação.",
    "O crime é tentado quando, iniciada a execução, não se consuma por circunstâncias alheias à vontade do agente."
  ],
  "answer": 2,
  "explain": "É a abolitio criminis, prevista no art. 2º do Código Penal."
},
{
  "id": 166,
  "discipline": "Direito Penal",
  "topic": "Lei penal mais benéfica",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de lei penal mais benéfica.",
  "options": [
    "Não há crime sem lei anterior que o defina, nem pena sem prévia cominação legal.",
    "A lei penal posterior que favorece o agente aplica-se aos fatos anteriores, ainda que decididos por sentença condenatória transitada em julgado.",
    "Nos crimes cometidos sem violência ou grave ameaça à pessoa, a reparação do dano ou restituição da coisa até o recebimento da denúncia ou queixa pode reduzir a pena.",
    "Quem concorre de qualquer modo para o crime incide nas penas a este cominadas, na medida de sua culpabilidade."
  ],
  "answer": 1,
  "explain": "A retroatividade benéfica é garantia constitucional e legal."
},
{
  "id": 167,
  "discipline": "Direito Penal",
  "topic": "Tempo do crime",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de tempo do crime.",
  "options": [
    "Considera-se praticado o crime no momento da ação ou omissão, ainda que outro seja o momento do resultado.",
    "É quem, usando moderadamente dos meios necessários, repele injusta agressão atual ou iminente a direito próprio ou alheio.",
    "Não se pune a tentativa quando, por ineficácia absoluta do meio ou impropriedade absoluta do objeto, é impossível consumar-se o crime.",
    "Considera-se praticado o crime onde ocorreu a ação ou omissão, no todo ou em parte, bem como onde se produziu ou deveria produzir-se o resultado."
  ],
  "answer": 0,
  "explain": "O Código Penal adotou a teoria da atividade no art. 4º."
},
{
  "id": 168,
  "discipline": "Direito Penal",
  "topic": "Lugar do crime",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente lugar do crime?",
  "options": [
    "O agente, mediante mais de uma ação ou omissão, pratica dois ou mais crimes, aplicando-se cumulativamente as penas.",
    "A lei posterior que deixa de considerar o fato criminoso faz cessar a execução e os efeitos penais da condenação.",
    "O crime é tentado quando, iniciada a execução, não se consuma por circunstâncias alheias à vontade do agente.",
    "Considera-se praticado o crime onde ocorreu a ação ou omissão, no todo ou em parte, bem como onde se produziu ou deveria produzir-se o resultado."
  ],
  "answer": 3,
  "explain": "O art. 6º adota a teoria da ubiquidade para o lugar do crime."
},
{
  "id": 169,
  "discipline": "Direito Penal",
  "topic": "Dolo",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de dolo.",
  "options": [
    "Considera-se praticado o crime onde ocorreu a ação ou omissão, no todo ou em parte, bem como onde se produziu ou deveria produzir-se o resultado.",
    "Nos crimes cometidos sem violência ou grave ameaça à pessoa, a reparação do dano ou restituição da coisa até o recebimento da denúncia ou queixa pode reduzir a pena.",
    "O agente quer o resultado ou assume o risco de produzi-lo.",
    "A prescrição é causa de extinção da punibilidade."
  ],
  "answer": 2,
  "explain": "O art. 18, I, define crime doloso nessas duas modalidades."
},
{
  "id": 170,
  "discipline": "Direito Penal",
  "topic": "Culpa",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de culpa.",
  "options": [
    "É quem, usando moderadamente dos meios necessários, repele injusta agressão atual ou iminente a direito próprio ou alheio.",
    "O agente dá causa ao resultado por imprudência, negligência ou imperícia.",
    "A lei penal posterior que favorece o agente aplica-se aos fatos anteriores, ainda que decididos por sentença condenatória transitada em julgado.",
    "O agente voluntariamente deixa de prosseguir na execução e responde somente pelos atos já praticados."
  ],
  "answer": 1,
  "explain": "O art. 18, II, descreve as modalidades de culpa."
},
{
  "id": 171,
  "discipline": "Direito Penal",
  "topic": "Tentativa",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente tentativa?",
  "options": [
    "O crime é tentado quando, iniciada a execução, não se consuma por circunstâncias alheias à vontade do agente.",
    "O agente quer o resultado ou assume o risco de produzi-lo.",
    "O erro sobre elemento constitutivo do tipo legal de crime exclui o dolo, permitindo punição por culpa se prevista em lei.",
    "O agente, mediante mais de uma ação ou omissão, pratica dois ou mais crimes, aplicando-se cumulativamente as penas."
  ],
  "answer": 0,
  "explain": "É a regra do art. 14, II, com redução de pena prevista no parágrafo único."
},
{
  "id": 172,
  "discipline": "Direito Penal",
  "topic": "Desistência voluntária",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de desistência voluntária.",
  "options": [
    "Após esgotar os atos executórios, o agente impede voluntariamente que o resultado se produza.",
    "Pratica o fato para salvar de perigo atual direito próprio ou alheio, cujo sacrifício não era razoável exigir-se.",
    "A prescrição é causa de extinção da punibilidade.",
    "O agente voluntariamente deixa de prosseguir na execução e responde somente pelos atos já praticados."
  ],
  "answer": 3,
  "explain": "O art. 15 diferencia a desistência voluntária do arrependimento eficaz."
},
{
  "id": 173,
  "discipline": "Direito Penal",
  "topic": "Arrependimento eficaz",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de arrependimento eficaz.",
  "options": [
    "O agente, mediante uma só ação ou omissão, pratica dois ou mais crimes, aplicando-se em regra a pena mais grave ou uma delas aumentada.",
    "A lei penal posterior que favorece o agente aplica-se aos fatos anteriores, ainda que decididos por sentença condenatória transitada em julgado.",
    "Após esgotar os atos executórios, o agente impede voluntariamente que o resultado se produza.",
    "O erro inevitável sobre a ilicitude do fato isenta de pena; se evitável, pode diminuí-la."
  ],
  "answer": 2,
  "explain": "O art. 15 prevê responsabilização apenas pelos atos já praticados."
},
{
  "id": 174,
  "discipline": "Direito Penal",
  "topic": "Arrependimento posterior",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente arrependimento posterior?",
  "options": [
    "O agente quer o resultado ou assume o risco de produzi-lo.",
    "Nos crimes cometidos sem violência ou grave ameaça à pessoa, a reparação do dano ou restituição da coisa até o recebimento da denúncia ou queixa pode reduzir a pena.",
    "Quem concorre de qualquer modo para o crime incide nas penas a este cominadas, na medida de sua culpabilidade.",
    "Não há crime sem lei anterior que o defina, nem pena sem prévia cominação legal."
  ],
  "answer": 1,
  "explain": "O art. 16 prevê redução de um a dois terços, preenchidos os requisitos legais."
},
{
  "id": 175,
  "discipline": "Direito Penal",
  "topic": "Erro de tipo essencial",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de erro de tipo essencial.",
  "options": [
    "O erro sobre elemento constitutivo do tipo legal de crime exclui o dolo, permitindo punição por culpa se prevista em lei.",
    "Não se pune a tentativa quando, por ineficácia absoluta do meio ou impropriedade absoluta do objeto, é impossível consumar-se o crime.",
    "Considera-se praticado o crime no momento da ação ou omissão, ainda que outro seja o momento do resultado.",
    "O agente voluntariamente deixa de prosseguir na execução e responde somente pelos atos já praticados."
  ],
  "answer": 0,
  "explain": "Regra do art. 20 do Código Penal."
},
{
  "id": 176,
  "discipline": "Direito Penal",
  "topic": "Erro de proibição",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de erro de proibição.",
  "options": [
    "A lei posterior que deixa de considerar o fato criminoso faz cessar a execução e os efeitos penais da condenação.",
    "O agente dá causa ao resultado por imprudência, negligência ou imperícia.",
    "O erro sobre elemento constitutivo do tipo legal de crime exclui o dolo, permitindo punição por culpa se prevista em lei.",
    "O erro inevitável sobre a ilicitude do fato isenta de pena; se evitável, pode diminuí-la."
  ],
  "answer": 3,
  "explain": "Regra do art. 21 do Código Penal."
},
{
  "id": 177,
  "discipline": "Direito Penal",
  "topic": "Legítima defesa",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente legítima defesa?",
  "options": [
    "Após esgotar os atos executórios, o agente impede voluntariamente que o resultado se produza.",
    "Quem concorre de qualquer modo para o crime incide nas penas a este cominadas, na medida de sua culpabilidade.",
    "É quem, usando moderadamente dos meios necessários, repele injusta agressão atual ou iminente a direito próprio ou alheio.",
    "Considera-se praticado o crime onde ocorreu a ação ou omissão, no todo ou em parte, bem como onde se produziu ou deveria produzir-se o resultado."
  ],
  "answer": 2,
  "explain": "Excludente de ilicitude prevista no art. 25."
},
{
  "id": 178,
  "discipline": "Direito Penal",
  "topic": "Estado de necessidade",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de estado de necessidade.",
  "options": [
    "Não se pune a tentativa quando, por ineficácia absoluta do meio ou impropriedade absoluta do objeto, é impossível consumar-se o crime.",
    "Pratica o fato para salvar de perigo atual direito próprio ou alheio, cujo sacrifício não era razoável exigir-se.",
    "O crime é tentado quando, iniciada a execução, não se consuma por circunstâncias alheias à vontade do agente.",
    "O erro inevitável sobre a ilicitude do fato isenta de pena; se evitável, pode diminuí-la."
  ],
  "answer": 1,
  "explain": "Excludente de ilicitude disciplinada no art. 24."
},
{
  "id": 179,
  "discipline": "Direito Penal",
  "topic": "Concurso de pessoas",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de concurso de pessoas.",
  "options": [
    "Quem concorre de qualquer modo para o crime incide nas penas a este cominadas, na medida de sua culpabilidade.",
    "Nos crimes cometidos sem violência ou grave ameaça à pessoa, a reparação do dano ou restituição da coisa até o recebimento da denúncia ou queixa pode reduzir a pena.",
    "O agente, mediante mais de uma ação ou omissão, pratica dois ou mais crimes, aplicando-se cumulativamente as penas.",
    "A lei posterior que deixa de considerar o fato criminoso faz cessar a execução e os efeitos penais da condenação."
  ],
  "answer": 0,
  "explain": "Regra do art. 29 do Código Penal."
},
{
  "id": 180,
  "discipline": "Direito Penal",
  "topic": "Concurso material",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente concurso material?",
  "options": [
    "É quem, usando moderadamente dos meios necessários, repele injusta agressão atual ou iminente a direito próprio ou alheio.",
    "A prescrição é causa de extinção da punibilidade.",
    "Considera-se praticado o crime onde ocorreu a ação ou omissão, no todo ou em parte, bem como onde se produziu ou deveria produzir-se o resultado.",
    "O agente, mediante mais de uma ação ou omissão, pratica dois ou mais crimes, aplicando-se cumulativamente as penas."
  ],
  "answer": 3,
  "explain": "Art. 69 do Código Penal."
},
{
  "id": 181,
  "discipline": "Direito Penal",
  "topic": "Concurso formal",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de concurso formal.",
  "options": [
    "A lei penal posterior que favorece o agente aplica-se aos fatos anteriores, ainda que decididos por sentença condenatória transitada em julgado.",
    "O crime é tentado quando, iniciada a execução, não se consuma por circunstâncias alheias à vontade do agente.",
    "O agente, mediante uma só ação ou omissão, pratica dois ou mais crimes, aplicando-se em regra a pena mais grave ou uma delas aumentada.",
    "O agente, mediante mais de uma ação ou omissão, pratica dois ou mais crimes, aplicando-se cumulativamente as penas."
  ],
  "answer": 2,
  "explain": "Art. 70 do Código Penal, ressalvada a hipótese de desígnios autônomos."
},
{
  "id": 182,
  "discipline": "Direito Penal",
  "topic": "Crime impossível",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de crime impossível.",
  "options": [
    "Nos crimes cometidos sem violência ou grave ameaça à pessoa, a reparação do dano ou restituição da coisa até o recebimento da denúncia ou queixa pode reduzir a pena.",
    "Não se pune a tentativa quando, por ineficácia absoluta do meio ou impropriedade absoluta do objeto, é impossível consumar-se o crime.",
    "Não há crime sem lei anterior que o defina, nem pena sem prévia cominação legal.",
    "O agente quer o resultado ou assume o risco de produzi-lo."
  ],
  "answer": 1,
  "explain": "Art. 17 do Código Penal."
},
{
  "id": 183,
  "discipline": "Direito Penal",
  "topic": "Extinção da punibilidade",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente extinção da punibilidade?",
  "options": [
    "A prescrição é causa de extinção da punibilidade.",
    "Considera-se praticado o crime no momento da ação ou omissão, ainda que outro seja o momento do resultado.",
    "O agente voluntariamente deixa de prosseguir na execução e responde somente pelos atos já praticados.",
    "É quem, usando moderadamente dos meios necessários, repele injusta agressão atual ou iminente a direito próprio ou alheio."
  ],
  "answer": 0,
  "explain": "A prescrição está prevista no art. 107, IV, do Código Penal."
},
{
  "id": 184,
  "discipline": "Direito Penal",
  "topic": "Princípio da legalidade",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de princípio da legalidade.",
  "options": [
    "O crime é tentado quando, iniciada a execução, não se consuma por circunstâncias alheias à vontade do agente.",
    "O erro inevitável sobre a ilicitude do fato isenta de pena; se evitável, pode diminuí-la.",
    "O agente, mediante uma só ação ou omissão, pratica dois ou mais crimes, aplicando-se em regra a pena mais grave ou uma delas aumentada.",
    "Não há crime sem lei anterior que o defina, nem pena sem prévia cominação legal."
  ],
  "answer": 3,
  "explain": "O art. 1º do Código Penal consagra a legalidade e a anterioridade penal."
},
{
  "id": 185,
  "discipline": "Direito Penal",
  "topic": "Lei penal no tempo",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de lei penal no tempo.",
  "options": [
    "Quem concorre de qualquer modo para o crime incide nas penas a este cominadas, na medida de sua culpabilidade.",
    "Não há crime sem lei anterior que o defina, nem pena sem prévia cominação legal.",
    "A lei posterior que deixa de considerar o fato criminoso faz cessar a execução e os efeitos penais da condenação.",
    "Nos crimes cometidos sem violência ou grave ameaça à pessoa, a reparação do dano ou restituição da coisa até o recebimento da denúncia ou queixa pode reduzir a pena."
  ],
  "answer": 2,
  "explain": "É a abolitio criminis, prevista no art. 2º do Código Penal."
},
{
  "id": 186,
  "discipline": "Direito Penal",
  "topic": "Lei penal mais benéfica",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente lei penal mais benéfica?",
  "options": [
    "Considera-se praticado o crime onde ocorreu a ação ou omissão, no todo ou em parte, bem como onde se produziu ou deveria produzir-se o resultado.",
    "A lei penal posterior que favorece o agente aplica-se aos fatos anteriores, ainda que decididos por sentença condenatória transitada em julgado.",
    "É quem, usando moderadamente dos meios necessários, repele injusta agressão atual ou iminente a direito próprio ou alheio.",
    "Não se pune a tentativa quando, por ineficácia absoluta do meio ou impropriedade absoluta do objeto, é impossível consumar-se o crime."
  ],
  "answer": 1,
  "explain": "A retroatividade benéfica é garantia constitucional e legal."
},
{
  "id": 187,
  "discipline": "Direito Penal",
  "topic": "Tempo do crime",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de tempo do crime.",
  "options": [
    "Considera-se praticado o crime no momento da ação ou omissão, ainda que outro seja o momento do resultado.",
    "O agente, mediante mais de uma ação ou omissão, pratica dois ou mais crimes, aplicando-se cumulativamente as penas.",
    "A lei posterior que deixa de considerar o fato criminoso faz cessar a execução e os efeitos penais da condenação.",
    "O crime é tentado quando, iniciada a execução, não se consuma por circunstâncias alheias à vontade do agente."
  ],
  "answer": 0,
  "explain": "O Código Penal adotou a teoria da atividade no art. 4º."
},
{
  "id": 188,
  "discipline": "Direito Penal",
  "topic": "Lugar do crime",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de lugar do crime.",
  "options": [
    "A prescrição é causa de extinção da punibilidade.",
    "O agente quer o resultado ou assume o risco de produzi-lo.",
    "Nos crimes cometidos sem violência ou grave ameaça à pessoa, a reparação do dano ou restituição da coisa até o recebimento da denúncia ou queixa pode reduzir a pena.",
    "Considera-se praticado o crime onde ocorreu a ação ou omissão, no todo ou em parte, bem como onde se produziu ou deveria produzir-se o resultado."
  ],
  "answer": 3,
  "explain": "O art. 6º adota a teoria da ubiquidade para o lugar do crime."
},
{
  "id": 189,
  "discipline": "Direito Penal",
  "topic": "Dolo",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente dolo?",
  "options": [
    "O agente voluntariamente deixa de prosseguir na execução e responde somente pelos atos já praticados.",
    "É quem, usando moderadamente dos meios necessários, repele injusta agressão atual ou iminente a direito próprio ou alheio.",
    "O agente quer o resultado ou assume o risco de produzi-lo.",
    "A lei penal posterior que favorece o agente aplica-se aos fatos anteriores, ainda que decididos por sentença condenatória transitada em julgado."
  ],
  "answer": 2,
  "explain": "O art. 18, I, define crime doloso nessas duas modalidades."
},
{
  "id": 190,
  "discipline": "Direito Penal",
  "topic": "Culpa",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de culpa.",
  "options": [
    "O agente, mediante mais de uma ação ou omissão, pratica dois ou mais crimes, aplicando-se cumulativamente as penas.",
    "O agente dá causa ao resultado por imprudência, negligência ou imperícia.",
    "O agente quer o resultado ou assume o risco de produzi-lo.",
    "O erro sobre elemento constitutivo do tipo legal de crime exclui o dolo, permitindo punição por culpa se prevista em lei."
  ],
  "answer": 1,
  "explain": "O art. 18, II, descreve as modalidades de culpa."
},
{
  "id": 191,
  "discipline": "Direito Penal",
  "topic": "Tentativa",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de tentativa.",
  "options": [
    "O crime é tentado quando, iniciada a execução, não se consuma por circunstâncias alheias à vontade do agente.",
    "Após esgotar os atos executórios, o agente impede voluntariamente que o resultado se produza.",
    "Pratica o fato para salvar de perigo atual direito próprio ou alheio, cujo sacrifício não era razoável exigir-se.",
    "A prescrição é causa de extinção da punibilidade."
  ],
  "answer": 0,
  "explain": "É a regra do art. 14, II, com redução de pena prevista no parágrafo único."
},
{
  "id": 192,
  "discipline": "Direito Penal",
  "topic": "Desistência voluntária",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente desistência voluntária?",
  "options": [
    "O erro inevitável sobre a ilicitude do fato isenta de pena; se evitável, pode diminuí-la.",
    "O agente, mediante uma só ação ou omissão, pratica dois ou mais crimes, aplicando-se em regra a pena mais grave ou uma delas aumentada.",
    "A lei penal posterior que favorece o agente aplica-se aos fatos anteriores, ainda que decididos por sentença condenatória transitada em julgado.",
    "O agente voluntariamente deixa de prosseguir na execução e responde somente pelos atos já praticados."
  ],
  "answer": 3,
  "explain": "O art. 15 diferencia a desistência voluntária do arrependimento eficaz."
},
{
  "id": 193,
  "discipline": "Direito Penal",
  "topic": "Arrependimento eficaz",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de arrependimento eficaz.",
  "options": [
    "Não há crime sem lei anterior que o defina, nem pena sem prévia cominação legal.",
    "O agente quer o resultado ou assume o risco de produzi-lo.",
    "Após esgotar os atos executórios, o agente impede voluntariamente que o resultado se produza.",
    "Quem concorre de qualquer modo para o crime incide nas penas a este cominadas, na medida de sua culpabilidade."
  ],
  "answer": 2,
  "explain": "O art. 15 prevê responsabilização apenas pelos atos já praticados."
},
{
  "id": 194,
  "discipline": "Direito Penal",
  "topic": "Arrependimento posterior",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de arrependimento posterior.",
  "options": [
    "O agente voluntariamente deixa de prosseguir na execução e responde somente pelos atos já praticados.",
    "Nos crimes cometidos sem violência ou grave ameaça à pessoa, a reparação do dano ou restituição da coisa até o recebimento da denúncia ou queixa pode reduzir a pena.",
    "Não se pune a tentativa quando, por ineficácia absoluta do meio ou impropriedade absoluta do objeto, é impossível consumar-se o crime.",
    "Considera-se praticado o crime no momento da ação ou omissão, ainda que outro seja o momento do resultado."
  ],
  "answer": 1,
  "explain": "O art. 16 prevê redução de um a dois terços, preenchidos os requisitos legais."
},
{
  "id": 195,
  "discipline": "Direito Penal",
  "topic": "Erro de tipo essencial",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente erro de tipo essencial?",
  "options": [
    "O erro sobre elemento constitutivo do tipo legal de crime exclui o dolo, permitindo punição por culpa se prevista em lei.",
    "A lei posterior que deixa de considerar o fato criminoso faz cessar a execução e os efeitos penais da condenação.",
    "O agente dá causa ao resultado por imprudência, negligência ou imperícia.",
    "O erro inevitável sobre a ilicitude do fato isenta de pena; se evitável, pode diminuí-la."
  ],
  "answer": 0,
  "explain": "Regra do art. 20 do Código Penal."
},
{
  "id": 196,
  "discipline": "Direito Penal",
  "topic": "Erro de proibição",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de erro de proibição.",
  "options": [
    "Considera-se praticado o crime onde ocorreu a ação ou omissão, no todo ou em parte, bem como onde se produziu ou deveria produzir-se o resultado.",
    "Após esgotar os atos executórios, o agente impede voluntariamente que o resultado se produza.",
    "Quem concorre de qualquer modo para o crime incide nas penas a este cominadas, na medida de sua culpabilidade.",
    "O erro inevitável sobre a ilicitude do fato isenta de pena; se evitável, pode diminuí-la."
  ],
  "answer": 3,
  "explain": "Regra do art. 21 do Código Penal."
},
{
  "id": 197,
  "discipline": "Direito Penal",
  "topic": "Legítima defesa",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de legítima defesa.",
  "options": [
    "O erro inevitável sobre a ilicitude do fato isenta de pena; se evitável, pode diminuí-la.",
    "Não se pune a tentativa quando, por ineficácia absoluta do meio ou impropriedade absoluta do objeto, é impossível consumar-se o crime.",
    "É quem, usando moderadamente dos meios necessários, repele injusta agressão atual ou iminente a direito próprio ou alheio.",
    "O crime é tentado quando, iniciada a execução, não se consuma por circunstâncias alheias à vontade do agente."
  ],
  "answer": 2,
  "explain": "Excludente de ilicitude prevista no art. 25."
},
{
  "id": 198,
  "discipline": "Direito Penal",
  "topic": "Estado de necessidade",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente estado de necessidade?",
  "options": [
    "A lei posterior que deixa de considerar o fato criminoso faz cessar a execução e os efeitos penais da condenação.",
    "Pratica o fato para salvar de perigo atual direito próprio ou alheio, cujo sacrifício não era razoável exigir-se.",
    "Nos crimes cometidos sem violência ou grave ameaça à pessoa, a reparação do dano ou restituição da coisa até o recebimento da denúncia ou queixa pode reduzir a pena.",
    "O agente, mediante mais de uma ação ou omissão, pratica dois ou mais crimes, aplicando-se cumulativamente as penas."
  ],
  "answer": 1,
  "explain": "Excludente de ilicitude disciplinada no art. 24."
},
{
  "id": 199,
  "discipline": "Direito Penal",
  "topic": "Concurso de pessoas",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de concurso de pessoas.",
  "options": [
    "Quem concorre de qualquer modo para o crime incide nas penas a este cominadas, na medida de sua culpabilidade.",
    "É quem, usando moderadamente dos meios necessários, repele injusta agressão atual ou iminente a direito próprio ou alheio.",
    "A prescrição é causa de extinção da punibilidade.",
    "Considera-se praticado o crime onde ocorreu a ação ou omissão, no todo ou em parte, bem como onde se produziu ou deveria produzir-se o resultado."
  ],
  "answer": 0,
  "explain": "Regra do art. 29 do Código Penal."
},
{
  "id": 200,
  "discipline": "Direito Penal",
  "topic": "Concurso material",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de concurso material.",
  "options": [
    "O agente, mediante uma só ação ou omissão, pratica dois ou mais crimes, aplicando-se em regra a pena mais grave ou uma delas aumentada.",
    "A lei penal posterior que favorece o agente aplica-se aos fatos anteriores, ainda que decididos por sentença condenatória transitada em julgado.",
    "O crime é tentado quando, iniciada a execução, não se consuma por circunstâncias alheias à vontade do agente.",
    "O agente, mediante mais de uma ação ou omissão, pratica dois ou mais crimes, aplicando-se cumulativamente as penas."
  ],
  "answer": 3,
  "explain": "Art. 69 do Código Penal."
},
{
  "id": 201,
  "discipline": "Direito Penal",
  "topic": "Concurso formal",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente concurso formal?",
  "options": [
    "O agente quer o resultado ou assume o risco de produzi-lo.",
    "Nos crimes cometidos sem violência ou grave ameaça à pessoa, a reparação do dano ou restituição da coisa até o recebimento da denúncia ou queixa pode reduzir a pena.",
    "O agente, mediante uma só ação ou omissão, pratica dois ou mais crimes, aplicando-se em regra a pena mais grave ou uma delas aumentada.",
    "Não há crime sem lei anterior que o defina, nem pena sem prévia cominação legal."
  ],
  "answer": 2,
  "explain": "Art. 70 do Código Penal, ressalvada a hipótese de desígnios autônomos."
},
{
  "id": 202,
  "discipline": "Direito Penal",
  "topic": "Crime impossível",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de crime impossível.",
  "options": [
    "É quem, usando moderadamente dos meios necessários, repele injusta agressão atual ou iminente a direito próprio ou alheio.",
    "Não se pune a tentativa quando, por ineficácia absoluta do meio ou impropriedade absoluta do objeto, é impossível consumar-se o crime.",
    "Considera-se praticado o crime no momento da ação ou omissão, ainda que outro seja o momento do resultado.",
    "O agente voluntariamente deixa de prosseguir na execução e responde somente pelos atos já praticados."
  ],
  "answer": 1,
  "explain": "Art. 17 do Código Penal."
},
{
  "id": 203,
  "discipline": "Direito Penal",
  "topic": "Extinção da punibilidade",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de extinção da punibilidade.",
  "options": [
    "A prescrição é causa de extinção da punibilidade.",
    "O agente dá causa ao resultado por imprudência, negligência ou imperícia.",
    "O erro sobre elemento constitutivo do tipo legal de crime exclui o dolo, permitindo punição por culpa se prevista em lei.",
    "O agente, mediante mais de uma ação ou omissão, pratica dois ou mais crimes, aplicando-se cumulativamente as penas."
  ],
  "answer": 0,
  "explain": "A prescrição está prevista no art. 107, IV, do Código Penal."
},
{
  "id": 204,
  "discipline": "Direito Penal",
  "topic": "Princípio da legalidade",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente princípio da legalidade?",
  "options": [
    "Nos crimes cometidos sem violência ou grave ameaça à pessoa, a reparação do dano ou restituição da coisa até o recebimento da denúncia ou queixa pode reduzir a pena.",
    "Quem concorre de qualquer modo para o crime incide nas penas a este cominadas, na medida de sua culpabilidade.",
    "A lei posterior que deixa de considerar o fato criminoso faz cessar a execução e os efeitos penais da condenação.",
    "Não há crime sem lei anterior que o defina, nem pena sem prévia cominação legal."
  ],
  "answer": 3,
  "explain": "O art. 1º do Código Penal consagra a legalidade e a anterioridade penal."
},
{
  "id": 205,
  "discipline": "Direito Penal",
  "topic": "Lei penal no tempo",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de lei penal no tempo.",
  "options": [
    "Não se pune a tentativa quando, por ineficácia absoluta do meio ou impropriedade absoluta do objeto, é impossível consumar-se o crime.",
    "Considera-se praticado o crime onde ocorreu a ação ou omissão, no todo ou em parte, bem como onde se produziu ou deveria produzir-se o resultado.",
    "A lei posterior que deixa de considerar o fato criminoso faz cessar a execução e os efeitos penais da condenação.",
    "É quem, usando moderadamente dos meios necessários, repele injusta agressão atual ou iminente a direito próprio ou alheio."
  ],
  "answer": 2,
  "explain": "É a abolitio criminis, prevista no art. 2º do Código Penal."
},
{
  "id": 206,
  "discipline": "Direito Penal",
  "topic": "Lei penal mais benéfica",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de lei penal mais benéfica.",
  "options": [
    "O crime é tentado quando, iniciada a execução, não se consuma por circunstâncias alheias à vontade do agente.",
    "A lei penal posterior que favorece o agente aplica-se aos fatos anteriores, ainda que decididos por sentença condenatória transitada em julgado.",
    "O agente, mediante mais de uma ação ou omissão, pratica dois ou mais crimes, aplicando-se cumulativamente as penas.",
    "A lei posterior que deixa de considerar o fato criminoso faz cessar a execução e os efeitos penais da condenação."
  ],
  "answer": 1,
  "explain": "A retroatividade benéfica é garantia constitucional e legal."
},
{
  "id": 207,
  "discipline": "Direito Penal",
  "topic": "Tempo do crime",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente tempo do crime?",
  "options": [
    "Considera-se praticado o crime no momento da ação ou omissão, ainda que outro seja o momento do resultado.",
    "A prescrição é causa de extinção da punibilidade.",
    "O agente quer o resultado ou assume o risco de produzi-lo.",
    "Nos crimes cometidos sem violência ou grave ameaça à pessoa, a reparação do dano ou restituição da coisa até o recebimento da denúncia ou queixa pode reduzir a pena."
  ],
  "answer": 0,
  "explain": "O Código Penal adotou a teoria da atividade no art. 4º."
},
{
  "id": 208,
  "discipline": "Direito Penal",
  "topic": "Lugar do crime",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de lugar do crime.",
  "options": [
    "A lei penal posterior que favorece o agente aplica-se aos fatos anteriores, ainda que decididos por sentença condenatória transitada em julgado.",
    "O agente voluntariamente deixa de prosseguir na execução e responde somente pelos atos já praticados.",
    "É quem, usando moderadamente dos meios necessários, repele injusta agressão atual ou iminente a direito próprio ou alheio.",
    "Considera-se praticado o crime onde ocorreu a ação ou omissão, no todo ou em parte, bem como onde se produziu ou deveria produzir-se o resultado."
  ],
  "answer": 3,
  "explain": "O art. 6º adota a teoria da ubiquidade para o lugar do crime."
},
{
  "id": 209,
  "discipline": "Direito Penal",
  "topic": "Dolo",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de dolo.",
  "options": [
    "O erro sobre elemento constitutivo do tipo legal de crime exclui o dolo, permitindo punição por culpa se prevista em lei.",
    "O agente, mediante mais de uma ação ou omissão, pratica dois ou mais crimes, aplicando-se cumulativamente as penas.",
    "O agente quer o resultado ou assume o risco de produzi-lo.",
    "O agente dá causa ao resultado por imprudência, negligência ou imperícia."
  ],
  "answer": 2,
  "explain": "O art. 18, I, define crime doloso nessas duas modalidades."
},
{
  "id": 210,
  "discipline": "Direito Penal",
  "topic": "Culpa",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente culpa?",
  "options": [
    "A prescrição é causa de extinção da punibilidade.",
    "O agente dá causa ao resultado por imprudência, negligência ou imperícia.",
    "Após esgotar os atos executórios, o agente impede voluntariamente que o resultado se produza.",
    "Pratica o fato para salvar de perigo atual direito próprio ou alheio, cujo sacrifício não era razoável exigir-se."
  ],
  "answer": 1,
  "explain": "O art. 18, II, descreve as modalidades de culpa."
},
{
  "id": 211,
  "discipline": "Direito Penal",
  "topic": "Tentativa",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de tentativa.",
  "options": [
    "O crime é tentado quando, iniciada a execução, não se consuma por circunstâncias alheias à vontade do agente.",
    "O erro inevitável sobre a ilicitude do fato isenta de pena; se evitável, pode diminuí-la.",
    "O agente, mediante uma só ação ou omissão, pratica dois ou mais crimes, aplicando-se em regra a pena mais grave ou uma delas aumentada.",
    "A lei penal posterior que favorece o agente aplica-se aos fatos anteriores, ainda que decididos por sentença condenatória transitada em julgado."
  ],
  "answer": 0,
  "explain": "É a regra do art. 14, II, com redução de pena prevista no parágrafo único."
},
{
  "id": 212,
  "discipline": "Direito Penal",
  "topic": "Desistência voluntária",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de desistência voluntária.",
  "options": [
    "Quem concorre de qualquer modo para o crime incide nas penas a este cominadas, na medida de sua culpabilidade.",
    "Não há crime sem lei anterior que o defina, nem pena sem prévia cominação legal.",
    "O agente quer o resultado ou assume o risco de produzi-lo.",
    "O agente voluntariamente deixa de prosseguir na execução e responde somente pelos atos já praticados."
  ],
  "answer": 3,
  "explain": "O art. 15 diferencia a desistência voluntária do arrependimento eficaz."
},
{
  "id": 213,
  "discipline": "Direito Penal",
  "topic": "Arrependimento eficaz",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente arrependimento eficaz?",
  "options": [
    "Considera-se praticado o crime no momento da ação ou omissão, ainda que outro seja o momento do resultado.",
    "O agente voluntariamente deixa de prosseguir na execução e responde somente pelos atos já praticados.",
    "Após esgotar os atos executórios, o agente impede voluntariamente que o resultado se produza.",
    "Não se pune a tentativa quando, por ineficácia absoluta do meio ou impropriedade absoluta do objeto, é impossível consumar-se o crime."
  ],
  "answer": 2,
  "explain": "O art. 15 prevê responsabilização apenas pelos atos já praticados."
},
{
  "id": 214,
  "discipline": "Direito Penal",
  "topic": "Arrependimento posterior",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de arrependimento posterior.",
  "options": [
    "O erro inevitável sobre a ilicitude do fato isenta de pena; se evitável, pode diminuí-la.",
    "Nos crimes cometidos sem violência ou grave ameaça à pessoa, a reparação do dano ou restituição da coisa até o recebimento da denúncia ou queixa pode reduzir a pena.",
    "A lei posterior que deixa de considerar o fato criminoso faz cessar a execução e os efeitos penais da condenação.",
    "O agente dá causa ao resultado por imprudência, negligência ou imperícia."
  ],
  "answer": 1,
  "explain": "O art. 16 prevê redução de um a dois terços, preenchidos os requisitos legais."
},
{
  "id": 215,
  "discipline": "Direito Penal",
  "topic": "Erro de tipo essencial",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de erro de tipo essencial.",
  "options": [
    "O erro sobre elemento constitutivo do tipo legal de crime exclui o dolo, permitindo punição por culpa se prevista em lei.",
    "Considera-se praticado o crime onde ocorreu a ação ou omissão, no todo ou em parte, bem como onde se produziu ou deveria produzir-se o resultado.",
    "Após esgotar os atos executórios, o agente impede voluntariamente que o resultado se produza.",
    "Quem concorre de qualquer modo para o crime incide nas penas a este cominadas, na medida de sua culpabilidade."
  ],
  "answer": 0,
  "explain": "Regra do art. 20 do Código Penal."
},
{
  "id": 216,
  "discipline": "Direito Penal",
  "topic": "Erro de proibição",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente erro de proibição?",
  "options": [
    "O crime é tentado quando, iniciada a execução, não se consuma por circunstâncias alheias à vontade do agente.",
    "É quem, usando moderadamente dos meios necessários, repele injusta agressão atual ou iminente a direito próprio ou alheio.",
    "Não se pune a tentativa quando, por ineficácia absoluta do meio ou impropriedade absoluta do objeto, é impossível consumar-se o crime.",
    "O erro inevitável sobre a ilicitude do fato isenta de pena; se evitável, pode diminuí-la."
  ],
  "answer": 3,
  "explain": "Regra do art. 21 do Código Penal."
},
{
  "id": 217,
  "discipline": "Direito Penal",
  "topic": "Legítima defesa",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de legítima defesa.",
  "options": [
    "O agente, mediante mais de uma ação ou omissão, pratica dois ou mais crimes, aplicando-se cumulativamente as penas.",
    "A lei posterior que deixa de considerar o fato criminoso faz cessar a execução e os efeitos penais da condenação.",
    "É quem, usando moderadamente dos meios necessários, repele injusta agressão atual ou iminente a direito próprio ou alheio.",
    "Nos crimes cometidos sem violência ou grave ameaça à pessoa, a reparação do dano ou restituição da coisa até o recebimento da denúncia ou queixa pode reduzir a pena."
  ],
  "answer": 2,
  "explain": "Excludente de ilicitude prevista no art. 25."
},
{
  "id": 218,
  "discipline": "Direito Penal",
  "topic": "Estado de necessidade",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de estado de necessidade.",
  "options": [
    "Considera-se praticado o crime onde ocorreu a ação ou omissão, no todo ou em parte, bem como onde se produziu ou deveria produzir-se o resultado.",
    "Pratica o fato para salvar de perigo atual direito próprio ou alheio, cujo sacrifício não era razoável exigir-se.",
    "É quem, usando moderadamente dos meios necessários, repele injusta agressão atual ou iminente a direito próprio ou alheio.",
    "A prescrição é causa de extinção da punibilidade."
  ],
  "answer": 1,
  "explain": "Excludente de ilicitude disciplinada no art. 24."
},
{
  "id": 219,
  "discipline": "Direito Penal",
  "topic": "Concurso de pessoas",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente concurso de pessoas?",
  "options": [
    "Quem concorre de qualquer modo para o crime incide nas penas a este cominadas, na medida de sua culpabilidade.",
    "O agente, mediante uma só ação ou omissão, pratica dois ou mais crimes, aplicando-se em regra a pena mais grave ou uma delas aumentada.",
    "A lei penal posterior que favorece o agente aplica-se aos fatos anteriores, ainda que decididos por sentença condenatória transitada em julgado.",
    "O crime é tentado quando, iniciada a execução, não se consuma por circunstâncias alheias à vontade do agente."
  ],
  "answer": 0,
  "explain": "Regra do art. 29 do Código Penal."
},
{
  "id": 220,
  "discipline": "Direito Penal",
  "topic": "Concurso material",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de concurso material.",
  "options": [
    "Não há crime sem lei anterior que o defina, nem pena sem prévia cominação legal.",
    "O agente quer o resultado ou assume o risco de produzi-lo.",
    "Nos crimes cometidos sem violência ou grave ameaça à pessoa, a reparação do dano ou restituição da coisa até o recebimento da denúncia ou queixa pode reduzir a pena.",
    "O agente, mediante mais de uma ação ou omissão, pratica dois ou mais crimes, aplicando-se cumulativamente as penas."
  ],
  "answer": 3,
  "explain": "Art. 69 do Código Penal."
},
{
  "id": 221,
  "discipline": "Direito Penal",
  "topic": "Concurso formal",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de concurso formal.",
  "options": [
    "O agente voluntariamente deixa de prosseguir na execução e responde somente pelos atos já praticados.",
    "É quem, usando moderadamente dos meios necessários, repele injusta agressão atual ou iminente a direito próprio ou alheio.",
    "O agente, mediante uma só ação ou omissão, pratica dois ou mais crimes, aplicando-se em regra a pena mais grave ou uma delas aumentada.",
    "Considera-se praticado o crime no momento da ação ou omissão, ainda que outro seja o momento do resultado."
  ],
  "answer": 2,
  "explain": "Art. 70 do Código Penal, ressalvada a hipótese de desígnios autônomos."
},
{
  "id": 222,
  "discipline": "Direito Penal",
  "topic": "Crime impossível",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente crime impossível?",
  "options": [
    "O agente, mediante mais de uma ação ou omissão, pratica dois ou mais crimes, aplicando-se cumulativamente as penas.",
    "Não se pune a tentativa quando, por ineficácia absoluta do meio ou impropriedade absoluta do objeto, é impossível consumar-se o crime.",
    "O agente dá causa ao resultado por imprudência, negligência ou imperícia.",
    "O erro sobre elemento constitutivo do tipo legal de crime exclui o dolo, permitindo punição por culpa se prevista em lei."
  ],
  "answer": 1,
  "explain": "Art. 17 do Código Penal."
},
{
  "id": 223,
  "discipline": "Direito Penal",
  "topic": "Extinção da punibilidade",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de extinção da punibilidade.",
  "options": [
    "A prescrição é causa de extinção da punibilidade.",
    "Após esgotar os atos executórios, o agente impede voluntariamente que o resultado se produza.",
    "Pratica o fato para salvar de perigo atual direito próprio ou alheio, cujo sacrifício não era razoável exigir-se.",
    "Não há crime sem lei anterior que o defina, nem pena sem prévia cominação legal."
  ],
  "answer": 0,
  "explain": "A prescrição está prevista no art. 107, IV, do Código Penal."
},
{
  "id": 224,
  "discipline": "Direito Penal",
  "topic": "Princípio da legalidade",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de princípio da legalidade.",
  "options": [
    "É quem, usando moderadamente dos meios necessários, repele injusta agressão atual ou iminente a direito próprio ou alheio.",
    "Não se pune a tentativa quando, por ineficácia absoluta do meio ou impropriedade absoluta do objeto, é impossível consumar-se o crime.",
    "Considera-se praticado o crime onde ocorreu a ação ou omissão, no todo ou em parte, bem como onde se produziu ou deveria produzir-se o resultado.",
    "Não há crime sem lei anterior que o defina, nem pena sem prévia cominação legal."
  ],
  "answer": 3,
  "explain": "O art. 1º do Código Penal consagra a legalidade e a anterioridade penal."
},
{
  "id": 225,
  "discipline": "Direito Penal",
  "topic": "Lei penal no tempo",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente lei penal no tempo?",
  "options": [
    "A lei penal posterior que favorece o agente aplica-se aos fatos anteriores, ainda que decididos por sentença condenatória transitada em julgado.",
    "O crime é tentado quando, iniciada a execução, não se consuma por circunstâncias alheias à vontade do agente.",
    "A lei posterior que deixa de considerar o fato criminoso faz cessar a execução e os efeitos penais da condenação.",
    "O agente, mediante mais de uma ação ou omissão, pratica dois ou mais crimes, aplicando-se cumulativamente as penas."
  ],
  "answer": 2,
  "explain": "É a abolitio criminis, prevista no art. 2º do Código Penal."
},
{
  "id": 226,
  "discipline": "Direito Penal",
  "topic": "Lei penal mais benéfica",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de lei penal mais benéfica.",
  "options": [
    "Nos crimes cometidos sem violência ou grave ameaça à pessoa, a reparação do dano ou restituição da coisa até o recebimento da denúncia ou queixa pode reduzir a pena.",
    "A lei penal posterior que favorece o agente aplica-se aos fatos anteriores, ainda que decididos por sentença condenatória transitada em julgado.",
    "A prescrição é causa de extinção da punibilidade.",
    "O agente quer o resultado ou assume o risco de produzi-lo."
  ],
  "answer": 1,
  "explain": "A retroatividade benéfica é garantia constitucional e legal."
},
{
  "id": 227,
  "discipline": "Direito Penal",
  "topic": "Tempo do crime",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de tempo do crime.",
  "options": [
    "Considera-se praticado o crime no momento da ação ou omissão, ainda que outro seja o momento do resultado.",
    "A lei penal posterior que favorece o agente aplica-se aos fatos anteriores, ainda que decididos por sentença condenatória transitada em julgado.",
    "O agente voluntariamente deixa de prosseguir na execução e responde somente pelos atos já praticados.",
    "É quem, usando moderadamente dos meios necessários, repele injusta agressão atual ou iminente a direito próprio ou alheio."
  ],
  "answer": 0,
  "explain": "O Código Penal adotou a teoria da atividade no art. 4º."
},
{
  "id": 228,
  "discipline": "Direito Penal",
  "topic": "Lugar do crime",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente lugar do crime?",
  "options": [
    "O agente dá causa ao resultado por imprudência, negligência ou imperícia.",
    "O erro sobre elemento constitutivo do tipo legal de crime exclui o dolo, permitindo punição por culpa se prevista em lei.",
    "O agente, mediante mais de uma ação ou omissão, pratica dois ou mais crimes, aplicando-se cumulativamente as penas.",
    "Considera-se praticado o crime onde ocorreu a ação ou omissão, no todo ou em parte, bem como onde se produziu ou deveria produzir-se o resultado."
  ],
  "answer": 3,
  "explain": "O art. 6º adota a teoria da ubiquidade para o lugar do crime."
},
{
  "id": 229,
  "discipline": "Direito Penal",
  "topic": "Dolo",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de dolo.",
  "options": [
    "Pratica o fato para salvar de perigo atual direito próprio ou alheio, cujo sacrifício não era razoável exigir-se.",
    "A prescrição é causa de extinção da punibilidade.",
    "O agente quer o resultado ou assume o risco de produzi-lo.",
    "Após esgotar os atos executórios, o agente impede voluntariamente que o resultado se produza."
  ],
  "answer": 2,
  "explain": "O art. 18, I, define crime doloso nessas duas modalidades."
},
{
  "id": 230,
  "discipline": "Direito Penal",
  "topic": "Culpa",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de culpa.",
  "options": [
    "A lei penal posterior que favorece o agente aplica-se aos fatos anteriores, ainda que decididos por sentença condenatória transitada em julgado.",
    "O agente dá causa ao resultado por imprudência, negligência ou imperícia.",
    "O erro inevitável sobre a ilicitude do fato isenta de pena; se evitável, pode diminuí-la.",
    "O agente, mediante uma só ação ou omissão, pratica dois ou mais crimes, aplicando-se em regra a pena mais grave ou uma delas aumentada."
  ],
  "answer": 1,
  "explain": "O art. 18, II, descreve as modalidades de culpa."
},
{
  "id": 231,
  "discipline": "Direito Penal",
  "topic": "Tentativa",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente tentativa?",
  "options": [
    "O crime é tentado quando, iniciada a execução, não se consuma por circunstâncias alheias à vontade do agente.",
    "Quem concorre de qualquer modo para o crime incide nas penas a este cominadas, na medida de sua culpabilidade.",
    "Não há crime sem lei anterior que o defina, nem pena sem prévia cominação legal.",
    "O agente quer o resultado ou assume o risco de produzi-lo."
  ],
  "answer": 0,
  "explain": "É a regra do art. 14, II, com redução de pena prevista no parágrafo único."
},
{
  "id": 232,
  "discipline": "Direito Penal",
  "topic": "Desistência voluntária",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de desistência voluntária.",
  "options": [
    "Não se pune a tentativa quando, por ineficácia absoluta do meio ou impropriedade absoluta do objeto, é impossível consumar-se o crime.",
    "Considera-se praticado o crime no momento da ação ou omissão, ainda que outro seja o momento do resultado.",
    "Após esgotar os atos executórios, o agente impede voluntariamente que o resultado se produza.",
    "O agente voluntariamente deixa de prosseguir na execução e responde somente pelos atos já praticados."
  ],
  "answer": 3,
  "explain": "O art. 15 diferencia a desistência voluntária do arrependimento eficaz."
},
{
  "id": 233,
  "discipline": "Direito Penal",
  "topic": "Arrependimento eficaz",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de arrependimento eficaz.",
  "options": [
    "O agente dá causa ao resultado por imprudência, negligência ou imperícia.",
    "O erro inevitável sobre a ilicitude do fato isenta de pena; se evitável, pode diminuí-la.",
    "Após esgotar os atos executórios, o agente impede voluntariamente que o resultado se produza.",
    "A lei posterior que deixa de considerar o fato criminoso faz cessar a execução e os efeitos penais da condenação."
  ],
  "answer": 2,
  "explain": "O art. 15 prevê responsabilização apenas pelos atos já praticados."
},
{
  "id": 234,
  "discipline": "Direito Penal",
  "topic": "Arrependimento posterior",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente arrependimento posterior?",
  "options": [
    "Quem concorre de qualquer modo para o crime incide nas penas a este cominadas, na medida de sua culpabilidade.",
    "Nos crimes cometidos sem violência ou grave ameaça à pessoa, a reparação do dano ou restituição da coisa até o recebimento da denúncia ou queixa pode reduzir a pena.",
    "Considera-se praticado o crime onde ocorreu a ação ou omissão, no todo ou em parte, bem como onde se produziu ou deveria produzir-se o resultado.",
    "Após esgotar os atos executórios, o agente impede voluntariamente que o resultado se produza."
  ],
  "answer": 1,
  "explain": "O art. 16 prevê redução de um a dois terços, preenchidos os requisitos legais."
},
{
  "id": 235,
  "discipline": "Direito Penal",
  "topic": "Erro de tipo essencial",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de erro de tipo essencial.",
  "options": [
    "O erro sobre elemento constitutivo do tipo legal de crime exclui o dolo, permitindo punição por culpa se prevista em lei.",
    "O crime é tentado quando, iniciada a execução, não se consuma por circunstâncias alheias à vontade do agente.",
    "É quem, usando moderadamente dos meios necessários, repele injusta agressão atual ou iminente a direito próprio ou alheio.",
    "Não se pune a tentativa quando, por ineficácia absoluta do meio ou impropriedade absoluta do objeto, é impossível consumar-se o crime."
  ],
  "answer": 0,
  "explain": "Regra do art. 20 do Código Penal."
},
{
  "id": 236,
  "discipline": "Direito Penal",
  "topic": "Erro de proibição",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de erro de proibição.",
  "options": [
    "Nos crimes cometidos sem violência ou grave ameaça à pessoa, a reparação do dano ou restituição da coisa até o recebimento da denúncia ou queixa pode reduzir a pena.",
    "O agente, mediante mais de uma ação ou omissão, pratica dois ou mais crimes, aplicando-se cumulativamente as penas.",
    "A lei posterior que deixa de considerar o fato criminoso faz cessar a execução e os efeitos penais da condenação.",
    "O erro inevitável sobre a ilicitude do fato isenta de pena; se evitável, pode diminuí-la."
  ],
  "answer": 3,
  "explain": "Regra do art. 21 do Código Penal."
},
{
  "id": 237,
  "discipline": "Direito Administrativo",
  "topic": "Legalidade administrativa",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente legalidade administrativa?",
  "options": [
    "Permite à Administração apurar infrações e aplicar sanções a pessoas sujeitas à disciplina administrativa.",
    "É o saneamento de defeito sanável do ato administrativo, quando possível e sem lesão ao interesse público ou a terceiros.",
    "O agente público só pode atuar quando houver autorização ou fundamento no ordenamento jurídico.",
    "A atuação administrativa deve buscar o interesse público, sem favorecimentos ou perseguições pessoais."
  ],
  "answer": 2,
  "explain": "Na Administração, a atuação está vinculada à lei e ao Direito."
},
{
  "id": 238,
  "discipline": "Direito Administrativo",
  "topic": "Impessoalidade",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de impessoalidade.",
  "options": [
    "Permite que determinados atos imponham obrigações independentemente da concordância do destinatário.",
    "A atuação administrativa deve buscar o interesse público, sem favorecimentos ou perseguições pessoais.",
    "A Administração deve buscar resultados adequados com qualidade e uso racional dos recursos públicos.",
    "A Administração anula seus próprios atos quando eivados de ilegalidade."
  ],
  "answer": 1,
  "explain": "A impessoalidade também veda promoção pessoal na publicidade oficial."
},
{
  "id": 239,
  "discipline": "Direito Administrativo",
  "topic": "Moralidade",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de moralidade.",
  "options": [
    "A Administração deve observar padrões éticos de probidade, boa-fé e lealdade institucional.",
    "Permite distribuir e escalonar funções, fiscalizar e revisar a atuação de subordinados, nos limites legais.",
    "Os atos administrativos presumem-se conformes ao Direito até prova em contrário.",
    "Há distribuição interna de competências dentro da mesma pessoa jurídica, com criação de órgãos."
  ],
  "answer": 0,
  "explain": "A moralidade é princípio expresso no art. 37 da Constituição."
},
{
  "id": 240,
  "discipline": "Direito Administrativo",
  "topic": "Publicidade",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente publicidade?",
  "options": [
    "A Administração pode retirar ato válido por razões de conveniência e oportunidade, respeitados os limites legais.",
    "As pessoas jurídicas de direito público e as de direito privado prestadoras de serviço público respondem objetivamente pelos danos que seus agentes causarem nessa qualidade.",
    "O agente público só pode atuar quando houver autorização ou fundamento no ordenamento jurídico.",
    "A divulgação dos atos administrativos é regra, ressalvadas hipóteses constitucionais de sigilo."
  ],
  "answer": 3,
  "explain": "A publicidade viabiliza transparência e controle social."
},
{
  "id": 241,
  "discipline": "Direito Administrativo",
  "topic": "Eficiência",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de eficiência.",
  "options": [
    "É pessoa jurídica de direito público criada diretamente por lei para desempenhar atividade típica da Administração.",
    "A divulgação dos atos administrativos é regra, ressalvadas hipóteses constitucionais de sigilo.",
    "A Administração deve buscar resultados adequados com qualidade e uso racional dos recursos públicos.",
    "Permite, em hipóteses legalmente admitidas, execução direta de certas decisões administrativas sem ordem judicial prévia."
  ],
  "answer": 2,
  "explain": "O princípio foi inserido expressamente no art. 37 pela EC 19/1998."
},
{
  "id": 242,
  "discipline": "Direito Administrativo",
  "topic": "Poder de polícia",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de poder de polícia.",
  "options": [
    "Permite distribuir e escalonar funções, fiscalizar e revisar a atuação de subordinados, nos limites legais.",
    "É a atividade estatal que condiciona ou restringe direitos e atividades em benefício do interesse público.",
    "O Estado transfere a execução ou a titularidade de atividade administrativa a outra pessoa jurídica, conforme o modelo legal.",
    "A atuação administrativa deve buscar o interesse público, sem favorecimentos ou perseguições pessoais."
  ],
  "answer": 1,
  "explain": "O conceito legal está no art. 78 do CTN."
},
{
  "id": 243,
  "discipline": "Direito Administrativo",
  "topic": "Poder disciplinar",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente poder disciplinar?",
  "options": [
    "Permite à Administração apurar infrações e aplicar sanções a pessoas sujeitas à disciplina administrativa.",
    "É expressão ampla que abrange pessoas que exercem função pública, ainda que transitoriamente ou sem remuneração.",
    "A Administração deve buscar resultados adequados com qualidade e uso racional dos recursos públicos.",
    "A Administração pode retirar ato válido por razões de conveniência e oportunidade, respeitados os limites legais."
  ],
  "answer": 0,
  "explain": "Deve respeitar o devido processo legal, contraditório e ampla defesa."
},
{
  "id": 244,
  "discipline": "Direito Administrativo",
  "topic": "Poder hierárquico",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de poder hierárquico.",
  "options": [
    "A Administração deve observar padrões éticos de probidade, boa-fé e lealdade institucional.",
    "Permite ao chefe do Executivo expedir decretos e regulamentos para a fiel execução da lei.",
    "Permite, em hipóteses legalmente admitidas, execução direta de certas decisões administrativas sem ordem judicial prévia.",
    "Permite distribuir e escalonar funções, fiscalizar e revisar a atuação de subordinados, nos limites legais."
  ],
  "answer": 3,
  "explain": "Não existe hierarquia entre pessoas políticas distintas."
},
{
  "id": 245,
  "discipline": "Direito Administrativo",
  "topic": "Poder regulamentar",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de poder regulamentar.",
  "options": [
    "É o saneamento de defeito sanável do ato administrativo, quando possível e sem lesão ao interesse público ou a terceiros.",
    "O Estado transfere a execução ou a titularidade de atividade administrativa a outra pessoa jurídica, conforme o modelo legal.",
    "Permite ao chefe do Executivo expedir decretos e regulamentos para a fiel execução da lei.",
    "É a atividade estatal que condiciona ou restringe direitos e atividades em benefício do interesse público."
  ],
  "answer": 2,
  "explain": "O regulamento executivo não pode inovar livremente na ordem jurídica."
},
{
  "id": 246,
  "discipline": "Direito Administrativo",
  "topic": "Anulação",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente anulação?",
  "options": [
    "É expressão ampla que abrange pessoas que exercem função pública, ainda que transitoriamente ou sem remuneração.",
    "A Administração anula seus próprios atos quando eivados de ilegalidade.",
    "Permite ao chefe do Executivo expedir decretos e regulamentos para a fiel execução da lei.",
    "Permite que determinados atos imponham obrigações independentemente da concordância do destinatário."
  ],
  "answer": 1,
  "explain": "A autotutela consta das Súmulas 346 e 473 do STF."
},
{
  "id": 247,
  "discipline": "Direito Administrativo",
  "topic": "Revogação",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de revogação.",
  "options": [
    "A Administração pode retirar ato válido por razões de conveniência e oportunidade, respeitados os limites legais.",
    "Os atos administrativos presumem-se conformes ao Direito até prova em contrário.",
    "Há distribuição interna de competências dentro da mesma pessoa jurídica, com criação de órgãos.",
    "A Administração deve observar padrões éticos de probidade, boa-fé e lealdade institucional."
  ],
  "answer": 0,
  "explain": "A revogação incide sobre mérito administrativo e produz, em regra, efeitos prospectivos."
},
{
  "id": 248,
  "discipline": "Direito Administrativo",
  "topic": "Convalidação",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de convalidação.",
  "options": [
    "As pessoas jurídicas de direito público e as de direito privado prestadoras de serviço público respondem objetivamente pelos danos que seus agentes causarem nessa qualidade.",
    "O agente público só pode atuar quando houver autorização ou fundamento no ordenamento jurídico.",
    "É a atividade estatal que condiciona ou restringe direitos e atividades em benefício do interesse público.",
    "É o saneamento de defeito sanável do ato administrativo, quando possível e sem lesão ao interesse público ou a terceiros."
  ],
  "answer": 3,
  "explain": "A Lei 9.784/1999 prevê a convalidação de defeitos sanáveis."
},
{
  "id": 249,
  "discipline": "Direito Administrativo",
  "topic": "Atributo da presunção de legitimidade",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente atributo da presunção de legitimidade?",
  "options": [
    "A divulgação dos atos administrativos é regra, ressalvadas hipóteses constitucionais de sigilo.",
    "Permite ao chefe do Executivo expedir decretos e regulamentos para a fiel execução da lei.",
    "Os atos administrativos presumem-se conformes ao Direito até prova em contrário.",
    "É pessoa jurídica de direito público criada diretamente por lei para desempenhar atividade típica da Administração."
  ],
  "answer": 2,
  "explain": "É presunção relativa, que admite contestação."
},
{
  "id": 250,
  "discipline": "Direito Administrativo",
  "topic": "Autoexecutoriedade",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de autoexecutoriedade.",
  "options": [
    "É o saneamento de defeito sanável do ato administrativo, quando possível e sem lesão ao interesse público ou a terceiros.",
    "Permite, em hipóteses legalmente admitidas, execução direta de certas decisões administrativas sem ordem judicial prévia.",
    "A atuação administrativa deve buscar o interesse público, sem favorecimentos ou perseguições pessoais.",
    "Permite à Administração apurar infrações e aplicar sanções a pessoas sujeitas à disciplina administrativa."
  ],
  "answer": 1,
  "explain": "Não está presente em todos os atos administrativos."
},
{
  "id": 251,
  "discipline": "Direito Administrativo",
  "topic": "Imperatividade",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de imperatividade.",
  "options": [
    "Permite que determinados atos imponham obrigações independentemente da concordância do destinatário.",
    "A Administração deve buscar resultados adequados com qualidade e uso racional dos recursos públicos.",
    "A Administração anula seus próprios atos quando eivados de ilegalidade.",
    "As pessoas jurídicas de direito público e as de direito privado prestadoras de serviço público respondem objetivamente pelos danos que seus agentes causarem nessa qualidade."
  ],
  "answer": 0,
  "explain": "Não é atributo de todos os atos, como os meramente negociais."
},
{
  "id": 252,
  "discipline": "Direito Administrativo",
  "topic": "Responsabilidade civil do Estado",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente responsabilidade civil do estado?",
  "options": [
    "Permite distribuir e escalonar funções, fiscalizar e revisar a atuação de subordinados, nos limites legais.",
    "Os atos administrativos presumem-se conformes ao Direito até prova em contrário.",
    "É pessoa jurídica de direito público criada diretamente por lei para desempenhar atividade típica da Administração.",
    "As pessoas jurídicas de direito público e as de direito privado prestadoras de serviço público respondem objetivamente pelos danos que seus agentes causarem nessa qualidade."
  ],
  "answer": 3,
  "explain": "Art. 37, § 6º, da Constituição, assegurado direito de regresso nos casos de dolo ou culpa."
},
{
  "id": 253,
  "discipline": "Direito Administrativo",
  "topic": "Descentralização",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de descentralização.",
  "options": [
    "As pessoas jurídicas de direito público e as de direito privado prestadoras de serviço público respondem objetivamente pelos danos que seus agentes causarem nessa qualidade.",
    "A atuação administrativa deve buscar o interesse público, sem favorecimentos ou perseguições pessoais.",
    "O Estado transfere a execução ou a titularidade de atividade administrativa a outra pessoa jurídica, conforme o modelo legal.",
    "A Administração pode retirar ato válido por razões de conveniência e oportunidade, respeitados os limites legais."
  ],
  "answer": 2,
  "explain": "Não se confunde com distribuição interna de competências."
},
{
  "id": 254,
  "discipline": "Direito Administrativo",
  "topic": "Desconcentração",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de desconcentração.",
  "options": [
    "A Administração deve buscar resultados adequados com qualidade e uso racional dos recursos públicos.",
    "Há distribuição interna de competências dentro da mesma pessoa jurídica, com criação de órgãos.",
    "Permite, em hipóteses legalmente admitidas, execução direta de certas decisões administrativas sem ordem judicial prévia.",
    "É expressão ampla que abrange pessoas que exercem função pública, ainda que transitoriamente ou sem remuneração."
  ],
  "answer": 1,
  "explain": "Órgãos não possuem, em regra, personalidade jurídica própria."
},
{
  "id": 255,
  "discipline": "Direito Administrativo",
  "topic": "Autarquia",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente autarquia?",
  "options": [
    "É pessoa jurídica de direito público criada diretamente por lei para desempenhar atividade típica da Administração.",
    "O Estado transfere a execução ou a titularidade de atividade administrativa a outra pessoa jurídica, conforme o modelo legal.",
    "A Administração deve observar padrões éticos de probidade, boa-fé e lealdade institucional.",
    "Permite distribuir e escalonar funções, fiscalizar e revisar a atuação de subordinados, nos limites legais."
  ],
  "answer": 0,
  "explain": "Art. 37, XIX, da Constituição."
},
{
  "id": 256,
  "discipline": "Direito Administrativo",
  "topic": "Agente público",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de agente público.",
  "options": [
    "O agente público só pode atuar quando houver autorização ou fundamento no ordenamento jurídico.",
    "É a atividade estatal que condiciona ou restringe direitos e atividades em benefício do interesse público.",
    "A Administração pode retirar ato válido por razões de conveniência e oportunidade, respeitados os limites legais.",
    "É expressão ampla que abrange pessoas que exercem função pública, ainda que transitoriamente ou sem remuneração."
  ],
  "answer": 3,
  "explain": "A classificação doutrinária inclui agentes políticos, servidores e particulares em colaboração."
},
{
  "id": 257,
  "discipline": "Direito Administrativo",
  "topic": "Legalidade administrativa",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de legalidade administrativa.",
  "options": [
    "A Administração anula seus próprios atos quando eivados de ilegalidade.",
    "Permite que determinados atos imponham obrigações independentemente da concordância do destinatário.",
    "O agente público só pode atuar quando houver autorização ou fundamento no ordenamento jurídico.",
    "A Administração deve buscar resultados adequados com qualidade e uso racional dos recursos públicos."
  ],
  "answer": 2,
  "explain": "Na Administração, a atuação está vinculada à lei e ao Direito."
},
{
  "id": 258,
  "discipline": "Direito Administrativo",
  "topic": "Impessoalidade",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente impessoalidade?",
  "options": [
    "Há distribuição interna de competências dentro da mesma pessoa jurídica, com criação de órgãos.",
    "A atuação administrativa deve buscar o interesse público, sem favorecimentos ou perseguições pessoais.",
    "Permite distribuir e escalonar funções, fiscalizar e revisar a atuação de subordinados, nos limites legais.",
    "Os atos administrativos presumem-se conformes ao Direito até prova em contrário."
  ],
  "answer": 1,
  "explain": "A impessoalidade também veda promoção pessoal na publicidade oficial."
},
{
  "id": 259,
  "discipline": "Direito Administrativo",
  "topic": "Moralidade",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de moralidade.",
  "options": [
    "A Administração deve observar padrões éticos de probidade, boa-fé e lealdade institucional.",
    "A Administração pode retirar ato válido por razões de conveniência e oportunidade, respeitados os limites legais.",
    "As pessoas jurídicas de direito público e as de direito privado prestadoras de serviço público respondem objetivamente pelos danos que seus agentes causarem nessa qualidade.",
    "O agente público só pode atuar quando houver autorização ou fundamento no ordenamento jurídico."
  ],
  "answer": 0,
  "explain": "A moralidade é princípio expresso no art. 37 da Constituição."
},
{
  "id": 260,
  "discipline": "Direito Administrativo",
  "topic": "Publicidade",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de publicidade.",
  "options": [
    "Permite, em hipóteses legalmente admitidas, execução direta de certas decisões administrativas sem ordem judicial prévia.",
    "É pessoa jurídica de direito público criada diretamente por lei para desempenhar atividade típica da Administração.",
    "A Administração deve buscar resultados adequados com qualidade e uso racional dos recursos públicos.",
    "A divulgação dos atos administrativos é regra, ressalvadas hipóteses constitucionais de sigilo."
  ],
  "answer": 3,
  "explain": "A publicidade viabiliza transparência e controle social."
},
{
  "id": 261,
  "discipline": "Direito Administrativo",
  "topic": "Eficiência",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente eficiência?",
  "options": [
    "A atuação administrativa deve buscar o interesse público, sem favorecimentos ou perseguições pessoais.",
    "Permite distribuir e escalonar funções, fiscalizar e revisar a atuação de subordinados, nos limites legais.",
    "A Administração deve buscar resultados adequados com qualidade e uso racional dos recursos públicos.",
    "O Estado transfere a execução ou a titularidade de atividade administrativa a outra pessoa jurídica, conforme o modelo legal."
  ],
  "answer": 2,
  "explain": "O princípio foi inserido expressamente no art. 37 pela EC 19/1998."
},
{
  "id": 262,
  "discipline": "Direito Administrativo",
  "topic": "Poder de polícia",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de poder de polícia.",
  "options": [
    "A Administração pode retirar ato válido por razões de conveniência e oportunidade, respeitados os limites legais.",
    "É a atividade estatal que condiciona ou restringe direitos e atividades em benefício do interesse público.",
    "É expressão ampla que abrange pessoas que exercem função pública, ainda que transitoriamente ou sem remuneração.",
    "A Administração deve buscar resultados adequados com qualidade e uso racional dos recursos públicos."
  ],
  "answer": 1,
  "explain": "O conceito legal está no art. 78 do CTN."
},
{
  "id": 263,
  "discipline": "Direito Administrativo",
  "topic": "Poder disciplinar",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de poder disciplinar.",
  "options": [
    "Permite à Administração apurar infrações e aplicar sanções a pessoas sujeitas à disciplina administrativa.",
    "A Administração deve observar padrões éticos de probidade, boa-fé e lealdade institucional.",
    "Permite ao chefe do Executivo expedir decretos e regulamentos para a fiel execução da lei.",
    "Permite, em hipóteses legalmente admitidas, execução direta de certas decisões administrativas sem ordem judicial prévia."
  ],
  "answer": 0,
  "explain": "Deve respeitar o devido processo legal, contraditório e ampla defesa."
},
{
  "id": 264,
  "discipline": "Direito Administrativo",
  "topic": "Poder hierárquico",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente poder hierárquico?",
  "options": [
    "É a atividade estatal que condiciona ou restringe direitos e atividades em benefício do interesse público.",
    "É o saneamento de defeito sanável do ato administrativo, quando possível e sem lesão ao interesse público ou a terceiros.",
    "O Estado transfere a execução ou a titularidade de atividade administrativa a outra pessoa jurídica, conforme o modelo legal.",
    "Permite distribuir e escalonar funções, fiscalizar e revisar a atuação de subordinados, nos limites legais."
  ],
  "answer": 3,
  "explain": "Não existe hierarquia entre pessoas políticas distintas."
},
{
  "id": 265,
  "discipline": "Direito Administrativo",
  "topic": "Poder regulamentar",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de poder regulamentar.",
  "options": [
    "Permite que determinados atos imponham obrigações independentemente da concordância do destinatário.",
    "É expressão ampla que abrange pessoas que exercem função pública, ainda que transitoriamente ou sem remuneração.",
    "Permite ao chefe do Executivo expedir decretos e regulamentos para a fiel execução da lei.",
    "A Administração anula seus próprios atos quando eivados de ilegalidade."
  ],
  "answer": 2,
  "explain": "O regulamento executivo não pode inovar livremente na ordem jurídica."
},
{
  "id": 266,
  "discipline": "Direito Administrativo",
  "topic": "Anulação",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de anulação.",
  "options": [
    "A Administração deve observar padrões éticos de probidade, boa-fé e lealdade institucional.",
    "A Administração anula seus próprios atos quando eivados de ilegalidade.",
    "Os atos administrativos presumem-se conformes ao Direito até prova em contrário.",
    "Há distribuição interna de competências dentro da mesma pessoa jurídica, com criação de órgãos."
  ],
  "answer": 1,
  "explain": "A autotutela consta das Súmulas 346 e 473 do STF."
},
{
  "id": 267,
  "discipline": "Direito Administrativo",
  "topic": "Revogação",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente revogação?",
  "options": [
    "A Administração pode retirar ato válido por razões de conveniência e oportunidade, respeitados os limites legais.",
    "As pessoas jurídicas de direito público e as de direito privado prestadoras de serviço público respondem objetivamente pelos danos que seus agentes causarem nessa qualidade.",
    "O agente público só pode atuar quando houver autorização ou fundamento no ordenamento jurídico.",
    "É a atividade estatal que condiciona ou restringe direitos e atividades em benefício do interesse público."
  ],
  "answer": 0,
  "explain": "A revogação incide sobre mérito administrativo e produz, em regra, efeitos prospectivos."
},
{
  "id": 268,
  "discipline": "Direito Administrativo",
  "topic": "Convalidação",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de convalidação.",
  "options": [
    "É pessoa jurídica de direito público criada diretamente por lei para desempenhar atividade típica da Administração.",
    "A divulgação dos atos administrativos é regra, ressalvadas hipóteses constitucionais de sigilo.",
    "Permite ao chefe do Executivo expedir decretos e regulamentos para a fiel execução da lei.",
    "É o saneamento de defeito sanável do ato administrativo, quando possível e sem lesão ao interesse público ou a terceiros."
  ],
  "answer": 3,
  "explain": "A Lei 9.784/1999 prevê a convalidação de defeitos sanáveis."
},
{
  "id": 269,
  "discipline": "Direito Administrativo",
  "topic": "Atributo da presunção de legitimidade",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de atributo da presunção de legitimidade.",
  "options": [
    "Permite à Administração apurar infrações e aplicar sanções a pessoas sujeitas à disciplina administrativa.",
    "É o saneamento de defeito sanável do ato administrativo, quando possível e sem lesão ao interesse público ou a terceiros.",
    "Os atos administrativos presumem-se conformes ao Direito até prova em contrário.",
    "A atuação administrativa deve buscar o interesse público, sem favorecimentos ou perseguições pessoais."
  ],
  "answer": 2,
  "explain": "É presunção relativa, que admite contestação."
},
{
  "id": 270,
  "discipline": "Direito Administrativo",
  "topic": "Autoexecutoriedade",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente autoexecutoriedade?",
  "options": [
    "As pessoas jurídicas de direito público e as de direito privado prestadoras de serviço público respondem objetivamente pelos danos que seus agentes causarem nessa qualidade.",
    "Permite, em hipóteses legalmente admitidas, execução direta de certas decisões administrativas sem ordem judicial prévia.",
    "A Administração deve buscar resultados adequados com qualidade e uso racional dos recursos públicos.",
    "A Administração anula seus próprios atos quando eivados de ilegalidade."
  ],
  "answer": 1,
  "explain": "Não está presente em todos os atos administrativos."
},
{
  "id": 271,
  "discipline": "Direito Administrativo",
  "topic": "Imperatividade",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de imperatividade.",
  "options": [
    "Permite que determinados atos imponham obrigações independentemente da concordância do destinatário.",
    "Permite distribuir e escalonar funções, fiscalizar e revisar a atuação de subordinados, nos limites legais.",
    "Os atos administrativos presumem-se conformes ao Direito até prova em contrário.",
    "É pessoa jurídica de direito público criada diretamente por lei para desempenhar atividade típica da Administração."
  ],
  "answer": 0,
  "explain": "Não é atributo de todos os atos, como os meramente negociais."
},
{
  "id": 272,
  "discipline": "Direito Administrativo",
  "topic": "Responsabilidade civil do Estado",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de responsabilidade civil do estado.",
  "options": [
    "A Administração pode retirar ato válido por razões de conveniência e oportunidade, respeitados os limites legais.",
    "O Estado transfere a execução ou a titularidade de atividade administrativa a outra pessoa jurídica, conforme o modelo legal.",
    "A atuação administrativa deve buscar o interesse público, sem favorecimentos ou perseguições pessoais.",
    "As pessoas jurídicas de direito público e as de direito privado prestadoras de serviço público respondem objetivamente pelos danos que seus agentes causarem nessa qualidade."
  ],
  "answer": 3,
  "explain": "Art. 37, § 6º, da Constituição, assegurado direito de regresso nos casos de dolo ou culpa."
},
{
  "id": 273,
  "discipline": "Direito Administrativo",
  "topic": "Descentralização",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente descentralização?",
  "options": [
    "É expressão ampla que abrange pessoas que exercem função pública, ainda que transitoriamente ou sem remuneração.",
    "A Administração deve buscar resultados adequados com qualidade e uso racional dos recursos públicos.",
    "O Estado transfere a execução ou a titularidade de atividade administrativa a outra pessoa jurídica, conforme o modelo legal.",
    "Permite, em hipóteses legalmente admitidas, execução direta de certas decisões administrativas sem ordem judicial prévia."
  ],
  "answer": 2,
  "explain": "Não se confunde com distribuição interna de competências."
},
{
  "id": 274,
  "discipline": "Direito Administrativo",
  "topic": "Desconcentração",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de desconcentração.",
  "options": [
    "Permite distribuir e escalonar funções, fiscalizar e revisar a atuação de subordinados, nos limites legais.",
    "Há distribuição interna de competências dentro da mesma pessoa jurídica, com criação de órgãos.",
    "O Estado transfere a execução ou a titularidade de atividade administrativa a outra pessoa jurídica, conforme o modelo legal.",
    "A Administração deve observar padrões éticos de probidade, boa-fé e lealdade institucional."
  ],
  "answer": 1,
  "explain": "Órgãos não possuem, em regra, personalidade jurídica própria."
},
{
  "id": 275,
  "discipline": "Direito Administrativo",
  "topic": "Autarquia",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de autarquia.",
  "options": [
    "É pessoa jurídica de direito público criada diretamente por lei para desempenhar atividade típica da Administração.",
    "O agente público só pode atuar quando houver autorização ou fundamento no ordenamento jurídico.",
    "É a atividade estatal que condiciona ou restringe direitos e atividades em benefício do interesse público.",
    "A Administração pode retirar ato válido por razões de conveniência e oportunidade, respeitados os limites legais."
  ],
  "answer": 0,
  "explain": "Art. 37, XIX, da Constituição."
},
{
  "id": 276,
  "discipline": "Direito Administrativo",
  "topic": "Agente público",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente agente público?",
  "options": [
    "A divulgação dos atos administrativos é regra, ressalvadas hipóteses constitucionais de sigilo.",
    "Permite ao chefe do Executivo expedir decretos e regulamentos para a fiel execução da lei.",
    "Permite, em hipóteses legalmente admitidas, execução direta de certas decisões administrativas sem ordem judicial prévia.",
    "É expressão ampla que abrange pessoas que exercem função pública, ainda que transitoriamente ou sem remuneração."
  ],
  "answer": 3,
  "explain": "A classificação doutrinária inclui agentes políticos, servidores e particulares em colaboração."
},
{
  "id": 277,
  "discipline": "Direito Administrativo",
  "topic": "Legalidade administrativa",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de legalidade administrativa.",
  "options": [
    "Os atos administrativos presumem-se conformes ao Direito até prova em contrário.",
    "Há distribuição interna de competências dentro da mesma pessoa jurídica, com criação de órgãos.",
    "O agente público só pode atuar quando houver autorização ou fundamento no ordenamento jurídico.",
    "Permite distribuir e escalonar funções, fiscalizar e revisar a atuação de subordinados, nos limites legais."
  ],
  "answer": 2,
  "explain": "Na Administração, a atuação está vinculada à lei e ao Direito."
},
{
  "id": 278,
  "discipline": "Direito Administrativo",
  "topic": "Impessoalidade",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de impessoalidade.",
  "options": [
    "O agente público só pode atuar quando houver autorização ou fundamento no ordenamento jurídico.",
    "A atuação administrativa deve buscar o interesse público, sem favorecimentos ou perseguições pessoais.",
    "A Administração pode retirar ato válido por razões de conveniência e oportunidade, respeitados os limites legais.",
    "As pessoas jurídicas de direito público e as de direito privado prestadoras de serviço público respondem objetivamente pelos danos que seus agentes causarem nessa qualidade."
  ],
  "answer": 1,
  "explain": "A impessoalidade também veda promoção pessoal na publicidade oficial."
},
{
  "id": 279,
  "discipline": "Direito Administrativo",
  "topic": "Moralidade",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente moralidade?",
  "options": [
    "A Administração deve observar padrões éticos de probidade, boa-fé e lealdade institucional.",
    "Permite, em hipóteses legalmente admitidas, execução direta de certas decisões administrativas sem ordem judicial prévia.",
    "É pessoa jurídica de direito público criada diretamente por lei para desempenhar atividade típica da Administração.",
    "A Administração deve buscar resultados adequados com qualidade e uso racional dos recursos públicos."
  ],
  "answer": 0,
  "explain": "A moralidade é princípio expresso no art. 37 da Constituição."
},
{
  "id": 280,
  "discipline": "Direito Administrativo",
  "topic": "Publicidade",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de publicidade.",
  "options": [
    "O Estado transfere a execução ou a titularidade de atividade administrativa a outra pessoa jurídica, conforme o modelo legal.",
    "A atuação administrativa deve buscar o interesse público, sem favorecimentos ou perseguições pessoais.",
    "Permite distribuir e escalonar funções, fiscalizar e revisar a atuação de subordinados, nos limites legais.",
    "A divulgação dos atos administrativos é regra, ressalvadas hipóteses constitucionais de sigilo."
  ],
  "answer": 3,
  "explain": "A publicidade viabiliza transparência e controle social."
},
{
  "id": 281,
  "discipline": "Direito Administrativo",
  "topic": "Eficiência",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de eficiência.",
  "options": [
    "É a atividade estatal que condiciona ou restringe direitos e atividades em benefício do interesse público.",
    "A Administração pode retirar ato válido por razões de conveniência e oportunidade, respeitados os limites legais.",
    "A Administração deve buscar resultados adequados com qualidade e uso racional dos recursos públicos.",
    "É expressão ampla que abrange pessoas que exercem função pública, ainda que transitoriamente ou sem remuneração."
  ],
  "answer": 2,
  "explain": "O princípio foi inserido expressamente no art. 37 pela EC 19/1998."
},
{
  "id": 282,
  "discipline": "Direito Administrativo",
  "topic": "Poder de polícia",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente poder de polícia?",
  "options": [
    "Permite, em hipóteses legalmente admitidas, execução direta de certas decisões administrativas sem ordem judicial prévia.",
    "É a atividade estatal que condiciona ou restringe direitos e atividades em benefício do interesse público.",
    "A Administração deve observar padrões éticos de probidade, boa-fé e lealdade institucional.",
    "Permite ao chefe do Executivo expedir decretos e regulamentos para a fiel execução da lei."
  ],
  "answer": 1,
  "explain": "O conceito legal está no art. 78 do CTN."
},
{
  "id": 283,
  "discipline": "Direito Administrativo",
  "topic": "Poder disciplinar",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de poder disciplinar.",
  "options": [
    "Permite à Administração apurar infrações e aplicar sanções a pessoas sujeitas à disciplina administrativa.",
    "É a atividade estatal que condiciona ou restringe direitos e atividades em benefício do interesse público.",
    "É o saneamento de defeito sanável do ato administrativo, quando possível e sem lesão ao interesse público ou a terceiros.",
    "O Estado transfere a execução ou a titularidade de atividade administrativa a outra pessoa jurídica, conforme o modelo legal."
  ],
  "answer": 0,
  "explain": "Deve respeitar o devido processo legal, contraditório e ampla defesa."
},
{
  "id": 284,
  "discipline": "Direito Administrativo",
  "topic": "Poder hierárquico",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de poder hierárquico.",
  "options": [
    "A Administração anula seus próprios atos quando eivados de ilegalidade.",
    "Permite que determinados atos imponham obrigações independentemente da concordância do destinatário.",
    "É expressão ampla que abrange pessoas que exercem função pública, ainda que transitoriamente ou sem remuneração.",
    "Permite distribuir e escalonar funções, fiscalizar e revisar a atuação de subordinados, nos limites legais."
  ],
  "answer": 3,
  "explain": "Não existe hierarquia entre pessoas políticas distintas."
},
{
  "id": 285,
  "discipline": "Direito Administrativo",
  "topic": "Poder regulamentar",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente poder regulamentar?",
  "options": [
    "Há distribuição interna de competências dentro da mesma pessoa jurídica, com criação de órgãos.",
    "A Administração deve observar padrões éticos de probidade, boa-fé e lealdade institucional.",
    "Permite ao chefe do Executivo expedir decretos e regulamentos para a fiel execução da lei.",
    "Os atos administrativos presumem-se conformes ao Direito até prova em contrário."
  ],
  "answer": 2,
  "explain": "O regulamento executivo não pode inovar livremente na ordem jurídica."
},
{
  "id": 286,
  "discipline": "Direito Administrativo",
  "topic": "Anulação",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de anulação.",
  "options": [
    "É a atividade estatal que condiciona ou restringe direitos e atividades em benefício do interesse público.",
    "A Administração anula seus próprios atos quando eivados de ilegalidade.",
    "As pessoas jurídicas de direito público e as de direito privado prestadoras de serviço público respondem objetivamente pelos danos que seus agentes causarem nessa qualidade.",
    "O agente público só pode atuar quando houver autorização ou fundamento no ordenamento jurídico."
  ],
  "answer": 1,
  "explain": "A autotutela consta das Súmulas 346 e 473 do STF."
},
{
  "id": 287,
  "discipline": "Direito Administrativo",
  "topic": "Revogação",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de revogação.",
  "options": [
    "A Administração pode retirar ato válido por razões de conveniência e oportunidade, respeitados os limites legais.",
    "É pessoa jurídica de direito público criada diretamente por lei para desempenhar atividade típica da Administração.",
    "A divulgação dos atos administrativos é regra, ressalvadas hipóteses constitucionais de sigilo.",
    "Permite ao chefe do Executivo expedir decretos e regulamentos para a fiel execução da lei."
  ],
  "answer": 0,
  "explain": "A revogação incide sobre mérito administrativo e produz, em regra, efeitos prospectivos."
},
{
  "id": 288,
  "discipline": "Direito Administrativo",
  "topic": "Convalidação",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente convalidação?",
  "options": [
    "A atuação administrativa deve buscar o interesse público, sem favorecimentos ou perseguições pessoais.",
    "Permite à Administração apurar infrações e aplicar sanções a pessoas sujeitas à disciplina administrativa.",
    "Os atos administrativos presumem-se conformes ao Direito até prova em contrário.",
    "É o saneamento de defeito sanável do ato administrativo, quando possível e sem lesão ao interesse público ou a terceiros."
  ],
  "answer": 3,
  "explain": "A Lei 9.784/1999 prevê a convalidação de defeitos sanáveis."
},
{
  "id": 289,
  "discipline": "Direito Administrativo",
  "topic": "Atributo da presunção de legitimidade",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de atributo da presunção de legitimidade.",
  "options": [
    "A Administração anula seus próprios atos quando eivados de ilegalidade.",
    "As pessoas jurídicas de direito público e as de direito privado prestadoras de serviço público respondem objetivamente pelos danos que seus agentes causarem nessa qualidade.",
    "Os atos administrativos presumem-se conformes ao Direito até prova em contrário.",
    "A Administração deve buscar resultados adequados com qualidade e uso racional dos recursos públicos."
  ],
  "answer": 2,
  "explain": "É presunção relativa, que admite contestação."
},
{
  "id": 290,
  "discipline": "Direito Administrativo",
  "topic": "Autoexecutoriedade",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de autoexecutoriedade.",
  "options": [
    "É pessoa jurídica de direito público criada diretamente por lei para desempenhar atividade típica da Administração.",
    "Permite, em hipóteses legalmente admitidas, execução direta de certas decisões administrativas sem ordem judicial prévia.",
    "Permite distribuir e escalonar funções, fiscalizar e revisar a atuação de subordinados, nos limites legais.",
    "Os atos administrativos presumem-se conformes ao Direito até prova em contrário."
  ],
  "answer": 1,
  "explain": "Não está presente em todos os atos administrativos."
},
{
  "id": 291,
  "discipline": "Direito Administrativo",
  "topic": "Imperatividade",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente imperatividade?",
  "options": [
    "Permite que determinados atos imponham obrigações independentemente da concordância do destinatário.",
    "A Administração pode retirar ato válido por razões de conveniência e oportunidade, respeitados os limites legais.",
    "O Estado transfere a execução ou a titularidade de atividade administrativa a outra pessoa jurídica, conforme o modelo legal.",
    "A atuação administrativa deve buscar o interesse público, sem favorecimentos ou perseguições pessoais."
  ],
  "answer": 0,
  "explain": "Não é atributo de todos os atos, como os meramente negociais."
},
{
  "id": 292,
  "discipline": "Direito Administrativo",
  "topic": "Responsabilidade civil do Estado",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de responsabilidade civil do estado.",
  "options": [
    "Permite, em hipóteses legalmente admitidas, execução direta de certas decisões administrativas sem ordem judicial prévia.",
    "É expressão ampla que abrange pessoas que exercem função pública, ainda que transitoriamente ou sem remuneração.",
    "A Administração deve buscar resultados adequados com qualidade e uso racional dos recursos públicos.",
    "As pessoas jurídicas de direito público e as de direito privado prestadoras de serviço público respondem objetivamente pelos danos que seus agentes causarem nessa qualidade."
  ],
  "answer": 3,
  "explain": "Art. 37, § 6º, da Constituição, assegurado direito de regresso nos casos de dolo ou culpa."
},
{
  "id": 293,
  "discipline": "Direito Administrativo",
  "topic": "Descentralização",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de descentralização.",
  "options": [
    "A Administração deve observar padrões éticos de probidade, boa-fé e lealdade institucional.",
    "Permite distribuir e escalonar funções, fiscalizar e revisar a atuação de subordinados, nos limites legais.",
    "O Estado transfere a execução ou a titularidade de atividade administrativa a outra pessoa jurídica, conforme o modelo legal.",
    "Há distribuição interna de competências dentro da mesma pessoa jurídica, com criação de órgãos."
  ],
  "answer": 2,
  "explain": "Não se confunde com distribuição interna de competências."
},
{
  "id": 294,
  "discipline": "Direito Administrativo",
  "topic": "Desconcentração",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente desconcentração?",
  "options": [
    "A Administração pode retirar ato válido por razões de conveniência e oportunidade, respeitados os limites legais.",
    "Há distribuição interna de competências dentro da mesma pessoa jurídica, com criação de órgãos.",
    "O agente público só pode atuar quando houver autorização ou fundamento no ordenamento jurídico.",
    "É a atividade estatal que condiciona ou restringe direitos e atividades em benefício do interesse público."
  ],
  "answer": 1,
  "explain": "Órgãos não possuem, em regra, personalidade jurídica própria."
},
{
  "id": 295,
  "discipline": "Direito Administrativo",
  "topic": "Autarquia",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de autarquia.",
  "options": [
    "É pessoa jurídica de direito público criada diretamente por lei para desempenhar atividade típica da Administração.",
    "A divulgação dos atos administrativos é regra, ressalvadas hipóteses constitucionais de sigilo.",
    "Permite ao chefe do Executivo expedir decretos e regulamentos para a fiel execução da lei.",
    "Permite, em hipóteses legalmente admitidas, execução direta de certas decisões administrativas sem ordem judicial prévia."
  ],
  "answer": 0,
  "explain": "Art. 37, XIX, da Constituição."
},
{
  "id": 296,
  "discipline": "Direito Administrativo",
  "topic": "Agente público",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de agente público.",
  "options": [
    "Permite à Administração apurar infrações e aplicar sanções a pessoas sujeitas à disciplina administrativa.",
    "É o saneamento de defeito sanável do ato administrativo, quando possível e sem lesão ao interesse público ou a terceiros.",
    "O Estado transfere a execução ou a titularidade de atividade administrativa a outra pessoa jurídica, conforme o modelo legal.",
    "É expressão ampla que abrange pessoas que exercem função pública, ainda que transitoriamente ou sem remuneração."
  ],
  "answer": 3,
  "explain": "A classificação doutrinária inclui agentes políticos, servidores e particulares em colaboração."
},
{
  "id": 297,
  "discipline": "Direito Administrativo",
  "topic": "Legalidade administrativa",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente legalidade administrativa?",
  "options": [
    "As pessoas jurídicas de direito público e as de direito privado prestadoras de serviço público respondem objetivamente pelos danos que seus agentes causarem nessa qualidade.",
    "A atuação administrativa deve buscar o interesse público, sem favorecimentos ou perseguições pessoais.",
    "O agente público só pode atuar quando houver autorização ou fundamento no ordenamento jurídico.",
    "A Administração pode retirar ato válido por razões de conveniência e oportunidade, respeitados os limites legais."
  ],
  "answer": 2,
  "explain": "Na Administração, a atuação está vinculada à lei e ao Direito."
},
{
  "id": 298,
  "discipline": "Direito Administrativo",
  "topic": "Impessoalidade",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de impessoalidade.",
  "options": [
    "A Administração deve buscar resultados adequados com qualidade e uso racional dos recursos públicos.",
    "A atuação administrativa deve buscar o interesse público, sem favorecimentos ou perseguições pessoais.",
    "Permite, em hipóteses legalmente admitidas, execução direta de certas decisões administrativas sem ordem judicial prévia.",
    "É pessoa jurídica de direito público criada diretamente por lei para desempenhar atividade típica da Administração."
  ],
  "answer": 1,
  "explain": "A impessoalidade também veda promoção pessoal na publicidade oficial."
},
{
  "id": 299,
  "discipline": "Direito Administrativo",
  "topic": "Moralidade",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de moralidade.",
  "options": [
    "A Administração deve observar padrões éticos de probidade, boa-fé e lealdade institucional.",
    "O Estado transfere a execução ou a titularidade de atividade administrativa a outra pessoa jurídica, conforme o modelo legal.",
    "A atuação administrativa deve buscar o interesse público, sem favorecimentos ou perseguições pessoais.",
    "Permite distribuir e escalonar funções, fiscalizar e revisar a atuação de subordinados, nos limites legais."
  ],
  "answer": 0,
  "explain": "A moralidade é princípio expresso no art. 37 da Constituição."
},
{
  "id": 300,
  "discipline": "Direito Administrativo",
  "topic": "Publicidade",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente publicidade?",
  "options": [
    "É expressão ampla que abrange pessoas que exercem função pública, ainda que transitoriamente ou sem remuneração.",
    "É a atividade estatal que condiciona ou restringe direitos e atividades em benefício do interesse público.",
    "A Administração pode retirar ato válido por razões de conveniência e oportunidade, respeitados os limites legais.",
    "A divulgação dos atos administrativos é regra, ressalvadas hipóteses constitucionais de sigilo."
  ],
  "answer": 3,
  "explain": "A publicidade viabiliza transparência e controle social."
},
{
  "id": 301,
  "discipline": "Direito Administrativo",
  "topic": "Eficiência",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de eficiência.",
  "options": [
    "Permite ao chefe do Executivo expedir decretos e regulamentos para a fiel execução da lei.",
    "Permite, em hipóteses legalmente admitidas, execução direta de certas decisões administrativas sem ordem judicial prévia.",
    "A Administração deve buscar resultados adequados com qualidade e uso racional dos recursos públicos.",
    "A Administração deve observar padrões éticos de probidade, boa-fé e lealdade institucional."
  ],
  "answer": 2,
  "explain": "O princípio foi inserido expressamente no art. 37 pela EC 19/1998."
},
{
  "id": 302,
  "discipline": "Direito Administrativo",
  "topic": "Poder de polícia",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de poder de polícia.",
  "options": [
    "O Estado transfere a execução ou a titularidade de atividade administrativa a outra pessoa jurídica, conforme o modelo legal.",
    "É a atividade estatal que condiciona ou restringe direitos e atividades em benefício do interesse público.",
    "Permite à Administração apurar infrações e aplicar sanções a pessoas sujeitas à disciplina administrativa.",
    "É o saneamento de defeito sanável do ato administrativo, quando possível e sem lesão ao interesse público ou a terceiros."
  ],
  "answer": 1,
  "explain": "O conceito legal está no art. 78 do CTN."
},
{
  "id": 303,
  "discipline": "Direito Administrativo",
  "topic": "Poder disciplinar",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente poder disciplinar?",
  "options": [
    "Permite à Administração apurar infrações e aplicar sanções a pessoas sujeitas à disciplina administrativa.",
    "A Administração anula seus próprios atos quando eivados de ilegalidade.",
    "Permite que determinados atos imponham obrigações independentemente da concordância do destinatário.",
    "É expressão ampla que abrange pessoas que exercem função pública, ainda que transitoriamente ou sem remuneração."
  ],
  "answer": 0,
  "explain": "Deve respeitar o devido processo legal, contraditório e ampla defesa."
},
{
  "id": 304,
  "discipline": "Direito Administrativo",
  "topic": "Poder hierárquico",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de poder hierárquico.",
  "options": [
    "Os atos administrativos presumem-se conformes ao Direito até prova em contrário.",
    "Há distribuição interna de competências dentro da mesma pessoa jurídica, com criação de órgãos.",
    "A Administração deve observar padrões éticos de probidade, boa-fé e lealdade institucional.",
    "Permite distribuir e escalonar funções, fiscalizar e revisar a atuação de subordinados, nos limites legais."
  ],
  "answer": 3,
  "explain": "Não existe hierarquia entre pessoas políticas distintas."
},
{
  "id": 305,
  "discipline": "Direito Administrativo",
  "topic": "Poder regulamentar",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de poder regulamentar.",
  "options": [
    "O agente público só pode atuar quando houver autorização ou fundamento no ordenamento jurídico.",
    "É a atividade estatal que condiciona ou restringe direitos e atividades em benefício do interesse público.",
    "Permite ao chefe do Executivo expedir decretos e regulamentos para a fiel execução da lei.",
    "As pessoas jurídicas de direito público e as de direito privado prestadoras de serviço público respondem objetivamente pelos danos que seus agentes causarem nessa qualidade."
  ],
  "answer": 2,
  "explain": "O regulamento executivo não pode inovar livremente na ordem jurídica."
},
{
  "id": 306,
  "discipline": "Direito Administrativo",
  "topic": "Anulação",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente anulação?",
  "options": [
    "Permite ao chefe do Executivo expedir decretos e regulamentos para a fiel execução da lei.",
    "A Administração anula seus próprios atos quando eivados de ilegalidade.",
    "É pessoa jurídica de direito público criada diretamente por lei para desempenhar atividade típica da Administração.",
    "A divulgação dos atos administrativos é regra, ressalvadas hipóteses constitucionais de sigilo."
  ],
  "answer": 1,
  "explain": "A autotutela consta das Súmulas 346 e 473 do STF."
},
{
  "id": 307,
  "discipline": "Direito Administrativo",
  "topic": "Revogação",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de revogação.",
  "options": [
    "A Administração pode retirar ato válido por razões de conveniência e oportunidade, respeitados os limites legais.",
    "A atuação administrativa deve buscar o interesse público, sem favorecimentos ou perseguições pessoais.",
    "Permite à Administração apurar infrações e aplicar sanções a pessoas sujeitas à disciplina administrativa.",
    "Os atos administrativos presumem-se conformes ao Direito até prova em contrário."
  ],
  "answer": 0,
  "explain": "A revogação incide sobre mérito administrativo e produz, em regra, efeitos prospectivos."
},
{
  "id": 308,
  "discipline": "Direito Administrativo",
  "topic": "Convalidação",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de convalidação.",
  "options": [
    "A Administração deve buscar resultados adequados com qualidade e uso racional dos recursos públicos.",
    "A Administração anula seus próprios atos quando eivados de ilegalidade.",
    "As pessoas jurídicas de direito público e as de direito privado prestadoras de serviço público respondem objetivamente pelos danos que seus agentes causarem nessa qualidade.",
    "É o saneamento de defeito sanável do ato administrativo, quando possível e sem lesão ao interesse público ou a terceiros."
  ],
  "answer": 3,
  "explain": "A Lei 9.784/1999 prevê a convalidação de defeitos sanáveis."
},
{
  "id": 309,
  "discipline": "Direito Administrativo",
  "topic": "Atributo da presunção de legitimidade",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente atributo da presunção de legitimidade?",
  "options": [
    "Permite, em hipóteses legalmente admitidas, execução direta de certas decisões administrativas sem ordem judicial prévia.",
    "É pessoa jurídica de direito público criada diretamente por lei para desempenhar atividade típica da Administração.",
    "Os atos administrativos presumem-se conformes ao Direito até prova em contrário.",
    "Permite distribuir e escalonar funções, fiscalizar e revisar a atuação de subordinados, nos limites legais."
  ],
  "answer": 2,
  "explain": "É presunção relativa, que admite contestação."
},
{
  "id": 310,
  "discipline": "Direito Administrativo",
  "topic": "Autoexecutoriedade",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de autoexecutoriedade.",
  "options": [
    "A atuação administrativa deve buscar o interesse público, sem favorecimentos ou perseguições pessoais.",
    "Permite, em hipóteses legalmente admitidas, execução direta de certas decisões administrativas sem ordem judicial prévia.",
    "A Administração pode retirar ato válido por razões de conveniência e oportunidade, respeitados os limites legais.",
    "O Estado transfere a execução ou a titularidade de atividade administrativa a outra pessoa jurídica, conforme o modelo legal."
  ],
  "answer": 1,
  "explain": "Não está presente em todos os atos administrativos."
},
{
  "id": 311,
  "discipline": "Direito Administrativo",
  "topic": "Imperatividade",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de imperatividade.",
  "options": [
    "Permite que determinados atos imponham obrigações independentemente da concordância do destinatário.",
    "Permite, em hipóteses legalmente admitidas, execução direta de certas decisões administrativas sem ordem judicial prévia.",
    "É expressão ampla que abrange pessoas que exercem função pública, ainda que transitoriamente ou sem remuneração.",
    "A Administração deve buscar resultados adequados com qualidade e uso racional dos recursos públicos."
  ],
  "answer": 0,
  "explain": "Não é atributo de todos os atos, como os meramente negociais."
},
{
  "id": 312,
  "discipline": "Direito Administrativo",
  "topic": "Responsabilidade civil do Estado",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente responsabilidade civil do estado?",
  "options": [
    "Há distribuição interna de competências dentro da mesma pessoa jurídica, com criação de órgãos.",
    "A Administração deve observar padrões éticos de probidade, boa-fé e lealdade institucional.",
    "Permite distribuir e escalonar funções, fiscalizar e revisar a atuação de subordinados, nos limites legais.",
    "As pessoas jurídicas de direito público e as de direito privado prestadoras de serviço público respondem objetivamente pelos danos que seus agentes causarem nessa qualidade."
  ],
  "answer": 3,
  "explain": "Art. 37, § 6º, da Constituição, assegurado direito de regresso nos casos de dolo ou culpa."
},
{
  "id": 313,
  "discipline": "Direito Administrativo",
  "topic": "Descentralização",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de descentralização.",
  "options": [
    "É a atividade estatal que condiciona ou restringe direitos e atividades em benefício do interesse público.",
    "A Administração pode retirar ato válido por razões de conveniência e oportunidade, respeitados os limites legais.",
    "O Estado transfere a execução ou a titularidade de atividade administrativa a outra pessoa jurídica, conforme o modelo legal.",
    "O agente público só pode atuar quando houver autorização ou fundamento no ordenamento jurídico."
  ],
  "answer": 2,
  "explain": "Não se confunde com distribuição interna de competências."
},
{
  "id": 314,
  "discipline": "Direito Administrativo",
  "topic": "Desconcentração",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de desconcentração.",
  "options": [
    "Permite, em hipóteses legalmente admitidas, execução direta de certas decisões administrativas sem ordem judicial prévia.",
    "Há distribuição interna de competências dentro da mesma pessoa jurídica, com criação de órgãos.",
    "A divulgação dos atos administrativos é regra, ressalvadas hipóteses constitucionais de sigilo.",
    "Permite ao chefe do Executivo expedir decretos e regulamentos para a fiel execução da lei."
  ],
  "answer": 1,
  "explain": "Órgãos não possuem, em regra, personalidade jurídica própria."
},
{
  "id": 315,
  "discipline": "Direito Administrativo",
  "topic": "Autarquia",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente autarquia?",
  "options": [
    "É pessoa jurídica de direito público criada diretamente por lei para desempenhar atividade típica da Administração.",
    "Permite à Administração apurar infrações e aplicar sanções a pessoas sujeitas à disciplina administrativa.",
    "É o saneamento de defeito sanável do ato administrativo, quando possível e sem lesão ao interesse público ou a terceiros.",
    "O Estado transfere a execução ou a titularidade de atividade administrativa a outra pessoa jurídica, conforme o modelo legal."
  ],
  "answer": 0,
  "explain": "Art. 37, XIX, da Constituição."
},
{
  "id": 316,
  "discipline": "Direito Administrativo",
  "topic": "Agente público",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de agente público.",
  "options": [
    "A Administração anula seus próprios atos quando eivados de ilegalidade.",
    "Permite que determinados atos imponham obrigações independentemente da concordância do destinatário.",
    "O agente público só pode atuar quando houver autorização ou fundamento no ordenamento jurídico.",
    "É expressão ampla que abrange pessoas que exercem função pública, ainda que transitoriamente ou sem remuneração."
  ],
  "answer": 3,
  "explain": "A classificação doutrinária inclui agentes políticos, servidores e particulares em colaboração."
},
{
  "id": 317,
  "discipline": "Direito Administrativo",
  "topic": "Legalidade administrativa",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de legalidade administrativa.",
  "options": [
    "É pessoa jurídica de direito público criada diretamente por lei para desempenhar atividade típica da Administração.",
    "A Administração deve buscar resultados adequados com qualidade e uso racional dos recursos públicos.",
    "O agente público só pode atuar quando houver autorização ou fundamento no ordenamento jurídico.",
    "Permite, em hipóteses legalmente admitidas, execução direta de certas decisões administrativas sem ordem judicial prévia."
  ],
  "answer": 2,
  "explain": "Na Administração, a atuação está vinculada à lei e ao Direito."
},
{
  "id": 318,
  "discipline": "Direito Administrativo",
  "topic": "Impessoalidade",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente impessoalidade?",
  "options": [
    "Permite distribuir e escalonar funções, fiscalizar e revisar a atuação de subordinados, nos limites legais.",
    "A atuação administrativa deve buscar o interesse público, sem favorecimentos ou perseguições pessoais.",
    "O Estado transfere a execução ou a titularidade de atividade administrativa a outra pessoa jurídica, conforme o modelo legal.",
    "A Administração deve observar padrões éticos de probidade, boa-fé e lealdade institucional."
  ],
  "answer": 1,
  "explain": "A impessoalidade também veda promoção pessoal na publicidade oficial."
},
{
  "id": 319,
  "discipline": "Direito Administrativo",
  "topic": "Moralidade",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de moralidade.",
  "options": [
    "A Administração deve observar padrões éticos de probidade, boa-fé e lealdade institucional.",
    "É expressão ampla que abrange pessoas que exercem função pública, ainda que transitoriamente ou sem remuneração.",
    "É a atividade estatal que condiciona ou restringe direitos e atividades em benefício do interesse público.",
    "A Administração pode retirar ato válido por razões de conveniência e oportunidade, respeitados os limites legais."
  ],
  "answer": 0,
  "explain": "A moralidade é princípio expresso no art. 37 da Constituição."
},
{
  "id": 320,
  "discipline": "Direito Administrativo",
  "topic": "Publicidade",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de publicidade.",
  "options": [
    "A Administração deve observar padrões éticos de probidade, boa-fé e lealdade institucional.",
    "Permite ao chefe do Executivo expedir decretos e regulamentos para a fiel execução da lei.",
    "Permite, em hipóteses legalmente admitidas, execução direta de certas decisões administrativas sem ordem judicial prévia.",
    "A divulgação dos atos administrativos é regra, ressalvadas hipóteses constitucionais de sigilo."
  ],
  "answer": 3,
  "explain": "A publicidade viabiliza transparência e controle social."
},
{
  "id": 321,
  "discipline": "Direito Administrativo",
  "topic": "Eficiência",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente eficiência?",
  "options": [
    "É o saneamento de defeito sanável do ato administrativo, quando possível e sem lesão ao interesse público ou a terceiros.",
    "O Estado transfere a execução ou a titularidade de atividade administrativa a outra pessoa jurídica, conforme o modelo legal.",
    "A Administração deve buscar resultados adequados com qualidade e uso racional dos recursos públicos.",
    "Permite à Administração apurar infrações e aplicar sanções a pessoas sujeitas à disciplina administrativa."
  ],
  "answer": 2,
  "explain": "O princípio foi inserido expressamente no art. 37 pela EC 19/1998."
},
{
  "id": 322,
  "discipline": "Direito Administrativo",
  "topic": "Poder de polícia",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de poder de polícia.",
  "options": [
    "É expressão ampla que abrange pessoas que exercem função pública, ainda que transitoriamente ou sem remuneração.",
    "É a atividade estatal que condiciona ou restringe direitos e atividades em benefício do interesse público.",
    "A Administração anula seus próprios atos quando eivados de ilegalidade.",
    "Permite que determinados atos imponham obrigações independentemente da concordância do destinatário."
  ],
  "answer": 1,
  "explain": "O conceito legal está no art. 78 do CTN."
},
{
  "id": 323,
  "discipline": "Direito Administrativo",
  "topic": "Poder disciplinar",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de poder disciplinar.",
  "options": [
    "Permite à Administração apurar infrações e aplicar sanções a pessoas sujeitas à disciplina administrativa.",
    "Os atos administrativos presumem-se conformes ao Direito até prova em contrário.",
    "Há distribuição interna de competências dentro da mesma pessoa jurídica, com criação de órgãos.",
    "A Administração deve observar padrões éticos de probidade, boa-fé e lealdade institucional."
  ],
  "answer": 0,
  "explain": "Deve respeitar o devido processo legal, contraditório e ampla defesa."
},
{
  "id": 324,
  "discipline": "Direito Administrativo",
  "topic": "Poder hierárquico",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente poder hierárquico?",
  "options": [
    "As pessoas jurídicas de direito público e as de direito privado prestadoras de serviço público respondem objetivamente pelos danos que seus agentes causarem nessa qualidade.",
    "O agente público só pode atuar quando houver autorização ou fundamento no ordenamento jurídico.",
    "É a atividade estatal que condiciona ou restringe direitos e atividades em benefício do interesse público.",
    "Permite distribuir e escalonar funções, fiscalizar e revisar a atuação de subordinados, nos limites legais."
  ],
  "answer": 3,
  "explain": "Não existe hierarquia entre pessoas políticas distintas."
},
{
  "id": 325,
  "discipline": "Direito Administrativo",
  "topic": "Poder regulamentar",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de poder regulamentar.",
  "options": [
    "A divulgação dos atos administrativos é regra, ressalvadas hipóteses constitucionais de sigilo.",
    "A Administração anula seus próprios atos quando eivados de ilegalidade.",
    "Permite ao chefe do Executivo expedir decretos e regulamentos para a fiel execução da lei.",
    "É pessoa jurídica de direito público criada diretamente por lei para desempenhar atividade típica da Administração."
  ],
  "answer": 2,
  "explain": "O regulamento executivo não pode inovar livremente na ordem jurídica."
},
{
  "id": 326,
  "discipline": "Direito Administrativo",
  "topic": "Anulação",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de anulação.",
  "options": [
    "Os atos administrativos presumem-se conformes ao Direito até prova em contrário.",
    "A Administração anula seus próprios atos quando eivados de ilegalidade.",
    "A atuação administrativa deve buscar o interesse público, sem favorecimentos ou perseguições pessoais.",
    "Permite à Administração apurar infrações e aplicar sanções a pessoas sujeitas à disciplina administrativa."
  ],
  "answer": 1,
  "explain": "A autotutela consta das Súmulas 346 e 473 do STF."
},
{
  "id": 327,
  "discipline": "Direito Administrativo",
  "topic": "Revogação",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente revogação?",
  "options": [
    "A Administração pode retirar ato válido por razões de conveniência e oportunidade, respeitados os limites legais.",
    "A Administração deve buscar resultados adequados com qualidade e uso racional dos recursos públicos.",
    "A Administração anula seus próprios atos quando eivados de ilegalidade.",
    "As pessoas jurídicas de direito público e as de direito privado prestadoras de serviço público respondem objetivamente pelos danos que seus agentes causarem nessa qualidade."
  ],
  "answer": 0,
  "explain": "A revogação incide sobre mérito administrativo e produz, em regra, efeitos prospectivos."
},
{
  "id": 328,
  "discipline": "Direito Administrativo",
  "topic": "Convalidação",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de convalidação.",
  "options": [
    "Permite distribuir e escalonar funções, fiscalizar e revisar a atuação de subordinados, nos limites legais.",
    "Permite, em hipóteses legalmente admitidas, execução direta de certas decisões administrativas sem ordem judicial prévia.",
    "É pessoa jurídica de direito público criada diretamente por lei para desempenhar atividade típica da Administração.",
    "É o saneamento de defeito sanável do ato administrativo, quando possível e sem lesão ao interesse público ou a terceiros."
  ],
  "answer": 3,
  "explain": "A Lei 9.784/1999 prevê a convalidação de defeitos sanáveis."
},
{
  "id": 329,
  "discipline": "Direito Administrativo",
  "topic": "Atributo da presunção de legitimidade",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de atributo da presunção de legitimidade.",
  "options": [
    "O Estado transfere a execução ou a titularidade de atividade administrativa a outra pessoa jurídica, conforme o modelo legal.",
    "A atuação administrativa deve buscar o interesse público, sem favorecimentos ou perseguições pessoais.",
    "Os atos administrativos presumem-se conformes ao Direito até prova em contrário.",
    "A Administração pode retirar ato válido por razões de conveniência e oportunidade, respeitados os limites legais."
  ],
  "answer": 2,
  "explain": "É presunção relativa, que admite contestação."
},
{
  "id": 330,
  "discipline": "Direito Administrativo",
  "topic": "Autoexecutoriedade",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente autoexecutoriedade?",
  "options": [
    "A Administração deve buscar resultados adequados com qualidade e uso racional dos recursos públicos.",
    "Permite, em hipóteses legalmente admitidas, execução direta de certas decisões administrativas sem ordem judicial prévia.",
    "Permite que determinados atos imponham obrigações independentemente da concordância do destinatário.",
    "É expressão ampla que abrange pessoas que exercem função pública, ainda que transitoriamente ou sem remuneração."
  ],
  "answer": 1,
  "explain": "Não está presente em todos os atos administrativos."
},
{
  "id": 331,
  "discipline": "Direito Processual Penal",
  "topic": "Inquérito policial",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente inquérito policial?",
  "options": [
    "É procedimento administrativo preliminar, em regra escrito, inquisitivo e dispensável à ação penal.",
    "É ato fundamentado e privativo do delegado de polícia, mediante análise técnico-jurídica do fato, autoria, materialidade e circunstâncias.",
    "É medida cautelar decretada por autoridade judicial, presentes os requisitos e fundamentos legais.",
    "A entrada por determinação judicial ocorre durante o dia, ressalvadas as hipóteses constitucionais de ingresso sem mandado."
  ],
  "answer": 0,
  "explain": "O inquérito reúne elementos informativos para subsidiar a formação da opinio delicti."
},
{
  "id": 332,
  "discipline": "Direito Processual Penal",
  "topic": "Indiciamento",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de indiciamento.",
  "options": [
    "É proposta mediante queixa pelo ofendido ou por quem tenha qualidade para representá-lo.",
    "É o conjunto de procedimentos para manter e documentar a história cronológica do vestígio coletado em locais ou vítimas de crimes.",
    "As partes devem ter ciência dos atos processuais e oportunidade efetiva de influenciar a decisão.",
    "É ato fundamentado e privativo do delegado de polícia, mediante análise técnico-jurídica do fato, autoria, materialidade e circunstâncias."
  ],
  "answer": 3,
  "explain": "A Lei 12.830/2013 disciplina o indiciamento."
},
{
  "id": 333,
  "discipline": "Direito Processual Penal",
  "topic": "Ação penal pública incondicionada",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de ação penal pública incondicionada.",
  "options": [
    "Em regra, a competência será determinada pelo lugar em que se consumar a infração.",
    "O juiz absolverá o réu quando presente alguma das hipóteses do art. 386 do CPP.",
    "É promovida pelo Ministério Público independentemente de representação do ofendido ou requisição do Ministro da Justiça.",
    "Pode ser concedida com ou sem fiança, quando ausentes os requisitos que autorizam a prisão preventiva."
  ],
  "answer": 2,
  "explain": "É a regra, salvo disposição legal em contrário."
},
{
  "id": 334,
  "discipline": "Direito Processual Penal",
  "topic": "Ação penal pública condicionada",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente ação penal pública condicionada?",
  "options": [
    "É procedimento administrativo preliminar, em regra escrito, inquisitivo e dispensável à ação penal.",
    "Depende, conforme o caso, de representação do ofendido ou de requisição do Ministro da Justiça.",
    "Deve observar o procedimento previsto no art. 226 do CPP e as garantias de confiabilidade probatória.",
    "É medida cautelar pessoal prevista em lei especial, cabível durante a investigação nas hipóteses legais."
  ],
  "answer": 1,
  "explain": "A condição de procedibilidade deve ser observada nos termos legais."
},
{
  "id": 335,
  "discipline": "Direito Processual Penal",
  "topic": "Ação penal privada",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de ação penal privada.",
  "options": [
    "É proposta mediante queixa pelo ofendido ou por quem tenha qualidade para representá-lo.",
    "É o ato pelo qual o acusado é chamado a juízo para responder à acusação.",
    "São meios voluntários de impugnação de decisões judiciais, previstos em lei e sujeitos a requisitos de admissibilidade.",
    "Depende, conforme o caso, de representação do ofendido ou de requisição do Ministro da Justiça."
  ],
  "answer": 0,
  "explain": "O direito de queixa está sujeito a prazo decadencial, em regra de seis meses."
},
{
  "id": 336,
  "discipline": "Direito Processual Penal",
  "topic": "Prisão em flagrante",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de prisão em flagrante.",
  "options": [
    "Pode atuar na ação penal pública como auxiliar do Ministério Público, nos limites legais.",
    "É ato fundamentado e privativo do delegado de polícia, mediante análise técnico-jurídica do fato, autoria, materialidade e circunstâncias.",
    "Pode ser concedida com ou sem fiança, quando ausentes os requisitos que autorizam a prisão preventiva.",
    "Pode ocorrer quando alguém está cometendo a infração, acaba de cometê-la ou é perseguido ou encontrado nas condições legais."
  ],
  "answer": 3,
  "explain": "Hipóteses do art. 302 do CPP."
},
{
  "id": 337,
  "discipline": "Direito Processual Penal",
  "topic": "Prisão preventiva",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente prisão preventiva?",
  "options": [
    "É proposta mediante queixa pelo ofendido ou por quem tenha qualidade para representá-lo.",
    "Deve observar o procedimento previsto no art. 226 do CPP e as garantias de confiabilidade probatória.",
    "É medida cautelar decretada por autoridade judicial, presentes os requisitos e fundamentos legais.",
    "Atua no controle da legalidade da investigação criminal e na salvaguarda dos direitos individuais sujeitos à reserva de jurisdição, conforme a disciplina legal e jurisprudencial aplicável."
  ],
  "answer": 2,
  "explain": "Exige prova da existência do crime, indício suficiente de autoria e perigo gerado pelo estado de liberdade, além das hipóteses legais."
},
{
  "id": 338,
  "discipline": "Direito Processual Penal",
  "topic": "Liberdade provisória",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de liberdade provisória.",
  "options": [
    "É o ato pelo qual o acusado é chamado a juízo para responder à acusação.",
    "Pode ser concedida com ou sem fiança, quando ausentes os requisitos que autorizam a prisão preventiva.",
    "É promovida pelo Ministério Público independentemente de representação do ofendido ou requisição do Ministro da Justiça.",
    "É inadmissível no processo, devendo ser desentranhada, observadas as regras legais sobre derivação e exceções."
  ],
  "answer": 1,
  "explain": "A Constituição e o CPP disciplinam a liberdade provisória."
},
{
  "id": 339,
  "discipline": "Direito Processual Penal",
  "topic": "Prova ilícita",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de prova ilícita.",
  "options": [
    "É inadmissível no processo, devendo ser desentranhada, observadas as regras legais sobre derivação e exceções.",
    "Pode ocorrer quando alguém está cometendo a infração, acaba de cometê-la ou é perseguido ou encontrado nas condições legais.",
    "A entrada por determinação judicial ocorre durante o dia, ressalvadas as hipóteses constitucionais de ingresso sem mandado.",
    "Pode atuar na ação penal pública como auxiliar do Ministério Público, nos limites legais."
  ],
  "answer": 0,
  "explain": "Art. 5º, LVI, da Constituição e art. 157 do CPP."
},
{
  "id": 340,
  "discipline": "Direito Processual Penal",
  "topic": "Cadeia de custódia",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente cadeia de custódia?",
  "options": [
    "É inadmissível no processo, devendo ser desentranhada, observadas as regras legais sobre derivação e exceções.",
    "As partes devem ter ciência dos atos processuais e oportunidade efetiva de influenciar a decisão.",
    "Atua no controle da legalidade da investigação criminal e na salvaguarda dos direitos individuais sujeitos à reserva de jurisdição, conforme a disciplina legal e jurisprudencial aplicável.",
    "É o conjunto de procedimentos para manter e documentar a história cronológica do vestígio coletado em locais ou vítimas de crimes."
  ],
  "answer": 3,
  "explain": "Arts. 158-A e seguintes do CPP."
},
{
  "id": 341,
  "discipline": "Direito Processual Penal",
  "topic": "Reconhecimento de pessoas",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de reconhecimento de pessoas.",
  "options": [
    "O juiz absolverá o réu quando presente alguma das hipóteses do art. 386 do CPP.",
    "É promovida pelo Ministério Público independentemente de representação do ofendido ou requisição do Ministro da Justiça.",
    "Deve observar o procedimento previsto no art. 226 do CPP e as garantias de confiabilidade probatória.",
    "Em regra, a competência será determinada pelo lugar em que se consumar a infração."
  ],
  "answer": 2,
  "explain": "O reconhecimento irregular pode comprometer a validade e a força probatória do ato."
},
{
  "id": 342,
  "discipline": "Direito Processual Penal",
  "topic": "Busca domiciliar",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de busca domiciliar.",
  "options": [
    "Pode ocorrer quando alguém está cometendo a infração, acaba de cometê-la ou é perseguido ou encontrado nas condições legais.",
    "A entrada por determinação judicial ocorre durante o dia, ressalvadas as hipóteses constitucionais de ingresso sem mandado.",
    "É medida cautelar pessoal prevista em lei especial, cabível durante a investigação nas hipóteses legais.",
    "É procedimento administrativo preliminar, em regra escrito, inquisitivo e dispensável à ação penal."
  ],
  "answer": 1,
  "explain": "Art. 5º, XI, da Constituição."
},
{
  "id": 343,
  "discipline": "Direito Processual Penal",
  "topic": "Competência territorial",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente competência territorial?",
  "options": [
    "Em regra, a competência será determinada pelo lugar em que se consumar a infração.",
    "São meios voluntários de impugnação de decisões judiciais, previstos em lei e sujeitos a requisitos de admissibilidade.",
    "Depende, conforme o caso, de representação do ofendido ou de requisição do Ministro da Justiça.",
    "É inadmissível no processo, devendo ser desentranhada, observadas as regras legais sobre derivação e exceções."
  ],
  "answer": 0,
  "explain": "Art. 70 do CPP, com regras específicas e exceções."
},
{
  "id": 344,
  "discipline": "Direito Processual Penal",
  "topic": "Citação",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de citação.",
  "options": [
    "É ato fundamentado e privativo do delegado de polícia, mediante análise técnico-jurídica do fato, autoria, materialidade e circunstâncias.",
    "É medida cautelar decretada por autoridade judicial, presentes os requisitos e fundamentos legais.",
    "A entrada por determinação judicial ocorre durante o dia, ressalvadas as hipóteses constitucionais de ingresso sem mandado.",
    "É o ato pelo qual o acusado é chamado a juízo para responder à acusação."
  ],
  "answer": 3,
  "explain": "A citação válida integra a relação processual e viabiliza a defesa."
},
{
  "id": 345,
  "discipline": "Direito Processual Penal",
  "topic": "Princípio do contraditório",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de princípio do contraditório.",
  "options": [
    "É o conjunto de procedimentos para manter e documentar a história cronológica do vestígio coletado em locais ou vítimas de crimes.",
    "É medida cautelar pessoal prevista em lei especial, cabível durante a investigação nas hipóteses legais.",
    "As partes devem ter ciência dos atos processuais e oportunidade efetiva de influenciar a decisão.",
    "É proposta mediante queixa pelo ofendido ou por quem tenha qualidade para representá-lo."
  ],
  "answer": 2,
  "explain": "É garantia constitucional do processo."
},
{
  "id": 346,
  "discipline": "Direito Processual Penal",
  "topic": "Prisão temporária",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente prisão temporária?",
  "options": [
    "São meios voluntários de impugnação de decisões judiciais, previstos em lei e sujeitos a requisitos de admissibilidade.",
    "É medida cautelar pessoal prevista em lei especial, cabível durante a investigação nas hipóteses legais.",
    "Pode ser concedida com ou sem fiança, quando ausentes os requisitos que autorizam a prisão preventiva.",
    "Em regra, a competência será determinada pelo lugar em que se consumar a infração."
  ],
  "answer": 1,
  "explain": "Lei 7.960/1989, com requisitos próprios e controle judicial."
},
{
  "id": 347,
  "discipline": "Direito Processual Penal",
  "topic": "Assistente de acusação",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de assistente de acusação.",
  "options": [
    "Pode atuar na ação penal pública como auxiliar do Ministério Público, nos limites legais.",
    "Deve observar o procedimento previsto no art. 226 do CPP e as garantias de confiabilidade probatória.",
    "É medida cautelar pessoal prevista em lei especial, cabível durante a investigação nas hipóteses legais.",
    "É ato fundamentado e privativo do delegado de polícia, mediante análise técnico-jurídica do fato, autoria, materialidade e circunstâncias."
  ],
  "answer": 0,
  "explain": "Arts. 268 e seguintes do CPP."
},
{
  "id": 348,
  "discipline": "Direito Processual Penal",
  "topic": "Sentença absolutória",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de sentença absolutória.",
  "options": [
    "É o ato pelo qual o acusado é chamado a juízo para responder à acusação.",
    "Atua no controle da legalidade da investigação criminal e na salvaguarda dos direitos individuais sujeitos à reserva de jurisdição, conforme a disciplina legal e jurisprudencial aplicável.",
    "É proposta mediante queixa pelo ofendido ou por quem tenha qualidade para representá-lo.",
    "O juiz absolverá o réu quando presente alguma das hipóteses do art. 386 do CPP."
  ],
  "answer": 3,
  "explain": "O dispositivo enumera fundamentos de absolvição."
},
{
  "id": 349,
  "discipline": "Direito Processual Penal",
  "topic": "Recursos",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente recursos?",
  "options": [
    "É promovida pelo Ministério Público independentemente de representação do ofendido ou requisição do Ministro da Justiça.",
    "Pode ser concedida com ou sem fiança, quando ausentes os requisitos que autorizam a prisão preventiva.",
    "São meios voluntários de impugnação de decisões judiciais, previstos em lei e sujeitos a requisitos de admissibilidade.",
    "Pode atuar na ação penal pública como auxiliar do Ministério Público, nos limites legais."
  ],
  "answer": 2,
  "explain": "Vigora a taxatividade recursal."
},
{
  "id": 350,
  "discipline": "Direito Processual Penal",
  "topic": "Juiz das garantias",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de juiz das garantias.",
  "options": [
    "Deve observar o procedimento previsto no art. 226 do CPP e as garantias de confiabilidade probatória.",
    "Atua no controle da legalidade da investigação criminal e na salvaguarda dos direitos individuais sujeitos à reserva de jurisdição, conforme a disciplina legal e jurisprudencial aplicável.",
    "É procedimento administrativo preliminar, em regra escrito, inquisitivo e dispensável à ação penal.",
    "Pode ocorrer quando alguém está cometendo a infração, acaba de cometê-la ou é perseguido ou encontrado nas condições legais."
  ],
  "answer": 1,
  "explain": "O CPP disciplina a figura nos arts. 3º-A e seguintes."
},
{
  "id": 351,
  "discipline": "Direito Processual Penal",
  "topic": "Inquérito policial",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de inquérito policial.",
  "options": [
    "É procedimento administrativo preliminar, em regra escrito, inquisitivo e dispensável à ação penal.",
    "É proposta mediante queixa pelo ofendido ou por quem tenha qualidade para representá-lo.",
    "É o conjunto de procedimentos para manter e documentar a história cronológica do vestígio coletado em locais ou vítimas de crimes.",
    "As partes devem ter ciência dos atos processuais e oportunidade efetiva de influenciar a decisão."
  ],
  "answer": 0,
  "explain": "O inquérito reúne elementos informativos para subsidiar a formação da opinio delicti."
},
{
  "id": 352,
  "discipline": "Direito Processual Penal",
  "topic": "Indiciamento",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente indiciamento?",
  "options": [
    "Pode ser concedida com ou sem fiança, quando ausentes os requisitos que autorizam a prisão preventiva.",
    "Em regra, a competência será determinada pelo lugar em que se consumar a infração.",
    "O juiz absolverá o réu quando presente alguma das hipóteses do art. 386 do CPP.",
    "É ato fundamentado e privativo do delegado de polícia, mediante análise técnico-jurídica do fato, autoria, materialidade e circunstâncias."
  ],
  "answer": 3,
  "explain": "A Lei 12.830/2013 disciplina o indiciamento."
},
{
  "id": 353,
  "discipline": "Direito Processual Penal",
  "topic": "Ação penal pública incondicionada",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de ação penal pública incondicionada.",
  "options": [
    "É medida cautelar pessoal prevista em lei especial, cabível durante a investigação nas hipóteses legais.",
    "É procedimento administrativo preliminar, em regra escrito, inquisitivo e dispensável à ação penal.",
    "É promovida pelo Ministério Público independentemente de representação do ofendido ou requisição do Ministro da Justiça.",
    "Deve observar o procedimento previsto no art. 226 do CPP e as garantias de confiabilidade probatória."
  ],
  "answer": 2,
  "explain": "É a regra, salvo disposição legal em contrário."
},
{
  "id": 354,
  "discipline": "Direito Processual Penal",
  "topic": "Ação penal pública condicionada",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de ação penal pública condicionada.",
  "options": [
    "É proposta mediante queixa pelo ofendido ou por quem tenha qualidade para representá-lo.",
    "Depende, conforme o caso, de representação do ofendido ou de requisição do Ministro da Justiça.",
    "É o ato pelo qual o acusado é chamado a juízo para responder à acusação.",
    "São meios voluntários de impugnação de decisões judiciais, previstos em lei e sujeitos a requisitos de admissibilidade."
  ],
  "answer": 1,
  "explain": "A condição de procedibilidade deve ser observada nos termos legais."
},
{
  "id": 355,
  "discipline": "Direito Processual Penal",
  "topic": "Ação penal privada",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente ação penal privada?",
  "options": [
    "É proposta mediante queixa pelo ofendido ou por quem tenha qualidade para representá-lo.",
    "Pode atuar na ação penal pública como auxiliar do Ministério Público, nos limites legais.",
    "É ato fundamentado e privativo do delegado de polícia, mediante análise técnico-jurídica do fato, autoria, materialidade e circunstâncias.",
    "Pode ser concedida com ou sem fiança, quando ausentes os requisitos que autorizam a prisão preventiva."
  ],
  "answer": 0,
  "explain": "O direito de queixa está sujeito a prazo decadencial, em regra de seis meses."
},
{
  "id": 356,
  "discipline": "Direito Processual Penal",
  "topic": "Prisão em flagrante",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de prisão em flagrante.",
  "options": [
    "Atua no controle da legalidade da investigação criminal e na salvaguarda dos direitos individuais sujeitos à reserva de jurisdição, conforme a disciplina legal e jurisprudencial aplicável.",
    "É proposta mediante queixa pelo ofendido ou por quem tenha qualidade para representá-lo.",
    "Deve observar o procedimento previsto no art. 226 do CPP e as garantias de confiabilidade probatória.",
    "Pode ocorrer quando alguém está cometendo a infração, acaba de cometê-la ou é perseguido ou encontrado nas condições legais."
  ],
  "answer": 3,
  "explain": "Hipóteses do art. 302 do CPP."
},
{
  "id": 357,
  "discipline": "Direito Processual Penal",
  "topic": "Prisão preventiva",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de prisão preventiva.",
  "options": [
    "É inadmissível no processo, devendo ser desentranhada, observadas as regras legais sobre derivação e exceções.",
    "É o ato pelo qual o acusado é chamado a juízo para responder à acusação.",
    "É medida cautelar decretada por autoridade judicial, presentes os requisitos e fundamentos legais.",
    "É promovida pelo Ministério Público independentemente de representação do ofendido ou requisição do Ministro da Justiça."
  ],
  "answer": 2,
  "explain": "Exige prova da existência do crime, indício suficiente de autoria e perigo gerado pelo estado de liberdade, além das hipóteses legais."
},
{
  "id": 358,
  "discipline": "Direito Processual Penal",
  "topic": "Liberdade provisória",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente liberdade provisória?",
  "options": [
    "Pode atuar na ação penal pública como auxiliar do Ministério Público, nos limites legais.",
    "Pode ser concedida com ou sem fiança, quando ausentes os requisitos que autorizam a prisão preventiva.",
    "Pode ocorrer quando alguém está cometendo a infração, acaba de cometê-la ou é perseguido ou encontrado nas condições legais.",
    "A entrada por determinação judicial ocorre durante o dia, ressalvadas as hipóteses constitucionais de ingresso sem mandado."
  ],
  "answer": 1,
  "explain": "A Constituição e o CPP disciplinam a liberdade provisória."
},
{
  "id": 359,
  "discipline": "Direito Processual Penal",
  "topic": "Prova ilícita",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de prova ilícita.",
  "options": [
    "É inadmissível no processo, devendo ser desentranhada, observadas as regras legais sobre derivação e exceções.",
    "É o conjunto de procedimentos para manter e documentar a história cronológica do vestígio coletado em locais ou vítimas de crimes.",
    "As partes devem ter ciência dos atos processuais e oportunidade efetiva de influenciar a decisão.",
    "Atua no controle da legalidade da investigação criminal e na salvaguarda dos direitos individuais sujeitos à reserva de jurisdição, conforme a disciplina legal e jurisprudencial aplicável."
  ],
  "answer": 0,
  "explain": "Art. 5º, LVI, da Constituição e art. 157 do CPP."
},
{
  "id": 360,
  "discipline": "Direito Processual Penal",
  "topic": "Cadeia de custódia",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de cadeia de custódia.",
  "options": [
    "Em regra, a competência será determinada pelo lugar em que se consumar a infração.",
    "O juiz absolverá o réu quando presente alguma das hipóteses do art. 386 do CPP.",
    "É promovida pelo Ministério Público independentemente de representação do ofendido ou requisição do Ministro da Justiça.",
    "É o conjunto de procedimentos para manter e documentar a história cronológica do vestígio coletado em locais ou vítimas de crimes."
  ],
  "answer": 3,
  "explain": "Arts. 158-A e seguintes do CPP."
},
{
  "id": 361,
  "discipline": "Direito Processual Penal",
  "topic": "Reconhecimento de pessoas",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente reconhecimento de pessoas?",
  "options": [
    "É procedimento administrativo preliminar, em regra escrito, inquisitivo e dispensável à ação penal.",
    "Pode ocorrer quando alguém está cometendo a infração, acaba de cometê-la ou é perseguido ou encontrado nas condições legais.",
    "Deve observar o procedimento previsto no art. 226 do CPP e as garantias de confiabilidade probatória.",
    "É medida cautelar pessoal prevista em lei especial, cabível durante a investigação nas hipóteses legais."
  ],
  "answer": 2,
  "explain": "O reconhecimento irregular pode comprometer a validade e a força probatória do ato."
},
{
  "id": 362,
  "discipline": "Direito Processual Penal",
  "topic": "Busca domiciliar",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de busca domiciliar.",
  "options": [
    "É inadmissível no processo, devendo ser desentranhada, observadas as regras legais sobre derivação e exceções.",
    "A entrada por determinação judicial ocorre durante o dia, ressalvadas as hipóteses constitucionais de ingresso sem mandado.",
    "São meios voluntários de impugnação de decisões judiciais, previstos em lei e sujeitos a requisitos de admissibilidade.",
    "Depende, conforme o caso, de representação do ofendido ou de requisição do Ministro da Justiça."
  ],
  "answer": 1,
  "explain": "Art. 5º, XI, da Constituição."
},
{
  "id": 363,
  "discipline": "Direito Processual Penal",
  "topic": "Competência territorial",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de competência territorial.",
  "options": [
    "Em regra, a competência será determinada pelo lugar em que se consumar a infração.",
    "É ato fundamentado e privativo do delegado de polícia, mediante análise técnico-jurídica do fato, autoria, materialidade e circunstâncias.",
    "É medida cautelar decretada por autoridade judicial, presentes os requisitos e fundamentos legais.",
    "A entrada por determinação judicial ocorre durante o dia, ressalvadas as hipóteses constitucionais de ingresso sem mandado."
  ],
  "answer": 0,
  "explain": "Art. 70 do CPP, com regras específicas e exceções."
},
{
  "id": 364,
  "discipline": "Direito Processual Penal",
  "topic": "Citação",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente citação?",
  "options": [
    "É proposta mediante queixa pelo ofendido ou por quem tenha qualidade para representá-lo.",
    "É o conjunto de procedimentos para manter e documentar a história cronológica do vestígio coletado em locais ou vítimas de crimes.",
    "É medida cautelar pessoal prevista em lei especial, cabível durante a investigação nas hipóteses legais.",
    "É o ato pelo qual o acusado é chamado a juízo para responder à acusação."
  ],
  "answer": 3,
  "explain": "A citação válida integra a relação processual e viabiliza a defesa."
},
{
  "id": 365,
  "discipline": "Direito Processual Penal",
  "topic": "Princípio do contraditório",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de princípio do contraditório.",
  "options": [
    "Em regra, a competência será determinada pelo lugar em que se consumar a infração.",
    "São meios voluntários de impugnação de decisões judiciais, previstos em lei e sujeitos a requisitos de admissibilidade.",
    "As partes devem ter ciência dos atos processuais e oportunidade efetiva de influenciar a decisão.",
    "Pode ser concedida com ou sem fiança, quando ausentes os requisitos que autorizam a prisão preventiva."
  ],
  "answer": 2,
  "explain": "É garantia constitucional do processo."
},
{
  "id": 366,
  "discipline": "Direito Processual Penal",
  "topic": "Prisão temporária",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de prisão temporária.",
  "options": [
    "É ato fundamentado e privativo do delegado de polícia, mediante análise técnico-jurídica do fato, autoria, materialidade e circunstâncias.",
    "É medida cautelar pessoal prevista em lei especial, cabível durante a investigação nas hipóteses legais.",
    "Deve observar o procedimento previsto no art. 226 do CPP e as garantias de confiabilidade probatória.",
    "Pode atuar na ação penal pública como auxiliar do Ministério Público, nos limites legais."
  ],
  "answer": 1,
  "explain": "Lei 7.960/1989, com requisitos próprios e controle judicial."
},
{
  "id": 367,
  "discipline": "Direito Processual Penal",
  "topic": "Assistente de acusação",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente assistente de acusação?",
  "options": [
    "Pode atuar na ação penal pública como auxiliar do Ministério Público, nos limites legais.",
    "É o ato pelo qual o acusado é chamado a juízo para responder à acusação.",
    "Atua no controle da legalidade da investigação criminal e na salvaguarda dos direitos individuais sujeitos à reserva de jurisdição, conforme a disciplina legal e jurisprudencial aplicável.",
    "É proposta mediante queixa pelo ofendido ou por quem tenha qualidade para representá-lo."
  ],
  "answer": 0,
  "explain": "Arts. 268 e seguintes do CPP."
},
{
  "id": 368,
  "discipline": "Direito Processual Penal",
  "topic": "Sentença absolutória",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de sentença absolutória.",
  "options": [
    "Pode atuar na ação penal pública como auxiliar do Ministério Público, nos limites legais.",
    "É promovida pelo Ministério Público independentemente de representação do ofendido ou requisição do Ministro da Justiça.",
    "Pode ser concedida com ou sem fiança, quando ausentes os requisitos que autorizam a prisão preventiva.",
    "O juiz absolverá o réu quando presente alguma das hipóteses do art. 386 do CPP."
  ],
  "answer": 3,
  "explain": "O dispositivo enumera fundamentos de absolvição."
},
{
  "id": 369,
  "discipline": "Direito Processual Penal",
  "topic": "Recursos",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de recursos.",
  "options": [
    "Pode ocorrer quando alguém está cometendo a infração, acaba de cometê-la ou é perseguido ou encontrado nas condições legais.",
    "Deve observar o procedimento previsto no art. 226 do CPP e as garantias de confiabilidade probatória.",
    "São meios voluntários de impugnação de decisões judiciais, previstos em lei e sujeitos a requisitos de admissibilidade.",
    "É procedimento administrativo preliminar, em regra escrito, inquisitivo e dispensável à ação penal."
  ],
  "answer": 2,
  "explain": "Vigora a taxatividade recursal."
},
{
  "id": 370,
  "discipline": "Direito Processual Penal",
  "topic": "Juiz das garantias",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente juiz das garantias?",
  "options": [
    "É o ato pelo qual o acusado é chamado a juízo para responder à acusação.",
    "Atua no controle da legalidade da investigação criminal e na salvaguarda dos direitos individuais sujeitos à reserva de jurisdição, conforme a disciplina legal e jurisprudencial aplicável.",
    "Depende, conforme o caso, de representação do ofendido ou de requisição do Ministro da Justiça.",
    "É inadmissível no processo, devendo ser desentranhada, observadas as regras legais sobre derivação e exceções."
  ],
  "answer": 1,
  "explain": "O CPP disciplina a figura nos arts. 3º-A e seguintes."
},
{
  "id": 371,
  "discipline": "Direito Processual Penal",
  "topic": "Inquérito policial",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de inquérito policial.",
  "options": [
    "É procedimento administrativo preliminar, em regra escrito, inquisitivo e dispensável à ação penal.",
    "Pode ser concedida com ou sem fiança, quando ausentes os requisitos que autorizam a prisão preventiva.",
    "Em regra, a competência será determinada pelo lugar em que se consumar a infração.",
    "O juiz absolverá o réu quando presente alguma das hipóteses do art. 386 do CPP."
  ],
  "answer": 0,
  "explain": "O inquérito reúne elementos informativos para subsidiar a formação da opinio delicti."
},
{
  "id": 372,
  "discipline": "Direito Processual Penal",
  "topic": "Indiciamento",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de indiciamento.",
  "options": [
    "Deve observar o procedimento previsto no art. 226 do CPP e as garantias de confiabilidade probatória.",
    "É medida cautelar pessoal prevista em lei especial, cabível durante a investigação nas hipóteses legais.",
    "É procedimento administrativo preliminar, em regra escrito, inquisitivo e dispensável à ação penal.",
    "É ato fundamentado e privativo do delegado de polícia, mediante análise técnico-jurídica do fato, autoria, materialidade e circunstâncias."
  ],
  "answer": 3,
  "explain": "A Lei 12.830/2013 disciplina o indiciamento."
},
{
  "id": 373,
  "discipline": "Direito Processual Penal",
  "topic": "Ação penal pública incondicionada",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente ação penal pública incondicionada?",
  "options": [
    "São meios voluntários de impugnação de decisões judiciais, previstos em lei e sujeitos a requisitos de admissibilidade.",
    "É proposta mediante queixa pelo ofendido ou por quem tenha qualidade para representá-lo.",
    "É promovida pelo Ministério Público independentemente de representação do ofendido ou requisição do Ministro da Justiça.",
    "É o ato pelo qual o acusado é chamado a juízo para responder à acusação."
  ],
  "answer": 2,
  "explain": "É a regra, salvo disposição legal em contrário."
},
{
  "id": 374,
  "discipline": "Direito Processual Penal",
  "topic": "Ação penal pública condicionada",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de ação penal pública condicionada.",
  "options": [
    "Pode ser concedida com ou sem fiança, quando ausentes os requisitos que autorizam a prisão preventiva.",
    "Depende, conforme o caso, de representação do ofendido ou de requisição do Ministro da Justiça.",
    "Pode atuar na ação penal pública como auxiliar do Ministério Público, nos limites legais.",
    "É ato fundamentado e privativo do delegado de polícia, mediante análise técnico-jurídica do fato, autoria, materialidade e circunstâncias."
  ],
  "answer": 1,
  "explain": "A condição de procedibilidade deve ser observada nos termos legais."
},
{
  "id": 375,
  "discipline": "Direito Processual Penal",
  "topic": "Ação penal privada",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de ação penal privada.",
  "options": [
    "É proposta mediante queixa pelo ofendido ou por quem tenha qualidade para representá-lo.",
    "Atua no controle da legalidade da investigação criminal e na salvaguarda dos direitos individuais sujeitos à reserva de jurisdição, conforme a disciplina legal e jurisprudencial aplicável.",
    "Pode ocorrer quando alguém está cometendo a infração, acaba de cometê-la ou é perseguido ou encontrado nas condições legais.",
    "Deve observar o procedimento previsto no art. 226 do CPP e as garantias de confiabilidade probatória."
  ],
  "answer": 0,
  "explain": "O direito de queixa está sujeito a prazo decadencial, em regra de seis meses."
},
{
  "id": 376,
  "discipline": "Direito Processual Penal",
  "topic": "Prisão em flagrante",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente prisão em flagrante?",
  "options": [
    "É promovida pelo Ministério Público independentemente de representação do ofendido ou requisição do Ministro da Justiça.",
    "É inadmissível no processo, devendo ser desentranhada, observadas as regras legais sobre derivação e exceções.",
    "É o ato pelo qual o acusado é chamado a juízo para responder à acusação.",
    "Pode ocorrer quando alguém está cometendo a infração, acaba de cometê-la ou é perseguido ou encontrado nas condições legais."
  ],
  "answer": 3,
  "explain": "Hipóteses do art. 302 do CPP."
},
{
  "id": 377,
  "discipline": "Direito Processual Penal",
  "topic": "Prisão preventiva",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de prisão preventiva.",
  "options": [
    "A entrada por determinação judicial ocorre durante o dia, ressalvadas as hipóteses constitucionais de ingresso sem mandado.",
    "Pode atuar na ação penal pública como auxiliar do Ministério Público, nos limites legais.",
    "É medida cautelar decretada por autoridade judicial, presentes os requisitos e fundamentos legais.",
    "Pode ocorrer quando alguém está cometendo a infração, acaba de cometê-la ou é perseguido ou encontrado nas condições legais."
  ],
  "answer": 2,
  "explain": "Exige prova da existência do crime, indício suficiente de autoria e perigo gerado pelo estado de liberdade, além das hipóteses legais."
},
{
  "id": 378,
  "discipline": "Direito Processual Penal",
  "topic": "Liberdade provisória",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de liberdade provisória.",
  "options": [
    "Atua no controle da legalidade da investigação criminal e na salvaguarda dos direitos individuais sujeitos à reserva de jurisdição, conforme a disciplina legal e jurisprudencial aplicável.",
    "Pode ser concedida com ou sem fiança, quando ausentes os requisitos que autorizam a prisão preventiva.",
    "É o conjunto de procedimentos para manter e documentar a história cronológica do vestígio coletado em locais ou vítimas de crimes.",
    "As partes devem ter ciência dos atos processuais e oportunidade efetiva de influenciar a decisão."
  ],
  "answer": 1,
  "explain": "A Constituição e o CPP disciplinam a liberdade provisória."
},
{
  "id": 379,
  "discipline": "Direito Processual Penal",
  "topic": "Prova ilícita",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente prova ilícita?",
  "options": [
    "É inadmissível no processo, devendo ser desentranhada, observadas as regras legais sobre derivação e exceções.",
    "Em regra, a competência será determinada pelo lugar em que se consumar a infração.",
    "O juiz absolverá o réu quando presente alguma das hipóteses do art. 386 do CPP.",
    "É promovida pelo Ministério Público independentemente de representação do ofendido ou requisição do Ministro da Justiça."
  ],
  "answer": 0,
  "explain": "Art. 5º, LVI, da Constituição e art. 157 do CPP."
},
{
  "id": 380,
  "discipline": "Direito Processual Penal",
  "topic": "Cadeia de custódia",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de cadeia de custódia.",
  "options": [
    "É medida cautelar pessoal prevista em lei especial, cabível durante a investigação nas hipóteses legais.",
    "É procedimento administrativo preliminar, em regra escrito, inquisitivo e dispensável à ação penal.",
    "Pode ocorrer quando alguém está cometendo a infração, acaba de cometê-la ou é perseguido ou encontrado nas condições legais.",
    "É o conjunto de procedimentos para manter e documentar a história cronológica do vestígio coletado em locais ou vítimas de crimes."
  ],
  "answer": 3,
  "explain": "Arts. 158-A e seguintes do CPP."
},
{
  "id": 381,
  "discipline": "Direito Processual Penal",
  "topic": "Reconhecimento de pessoas",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de reconhecimento de pessoas.",
  "options": [
    "Depende, conforme o caso, de representação do ofendido ou de requisição do Ministro da Justiça.",
    "É inadmissível no processo, devendo ser desentranhada, observadas as regras legais sobre derivação e exceções.",
    "Deve observar o procedimento previsto no art. 226 do CPP e as garantias de confiabilidade probatória.",
    "São meios voluntários de impugnação de decisões judiciais, previstos em lei e sujeitos a requisitos de admissibilidade."
  ],
  "answer": 2,
  "explain": "O reconhecimento irregular pode comprometer a validade e a força probatória do ato."
},
{
  "id": 382,
  "discipline": "Direito Processual Penal",
  "topic": "Busca domiciliar",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente busca domiciliar?",
  "options": [
    "Em regra, a competência será determinada pelo lugar em que se consumar a infração.",
    "A entrada por determinação judicial ocorre durante o dia, ressalvadas as hipóteses constitucionais de ingresso sem mandado.",
    "É ato fundamentado e privativo do delegado de polícia, mediante análise técnico-jurídica do fato, autoria, materialidade e circunstâncias.",
    "É medida cautelar decretada por autoridade judicial, presentes os requisitos e fundamentos legais."
  ],
  "answer": 1,
  "explain": "Art. 5º, XI, da Constituição."
},
{
  "id": 383,
  "discipline": "Direito Processual Penal",
  "topic": "Competência territorial",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de competência territorial.",
  "options": [
    "Em regra, a competência será determinada pelo lugar em que se consumar a infração.",
    "É proposta mediante queixa pelo ofendido ou por quem tenha qualidade para representá-lo.",
    "É o conjunto de procedimentos para manter e documentar a história cronológica do vestígio coletado em locais ou vítimas de crimes.",
    "É medida cautelar pessoal prevista em lei especial, cabível durante a investigação nas hipóteses legais."
  ],
  "answer": 0,
  "explain": "Art. 70 do CPP, com regras específicas e exceções."
},
{
  "id": 384,
  "discipline": "Direito Processual Penal",
  "topic": "Citação",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de citação.",
  "options": [
    "Pode ser concedida com ou sem fiança, quando ausentes os requisitos que autorizam a prisão preventiva.",
    "Em regra, a competência será determinada pelo lugar em que se consumar a infração.",
    "São meios voluntários de impugnação de decisões judiciais, previstos em lei e sujeitos a requisitos de admissibilidade.",
    "É o ato pelo qual o acusado é chamado a juízo para responder à acusação."
  ],
  "answer": 3,
  "explain": "A citação válida integra a relação processual e viabiliza a defesa."
},
{
  "id": 385,
  "discipline": "Direito Processual Penal",
  "topic": "Princípio do contraditório",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente princípio do contraditório?",
  "options": [
    "Pode atuar na ação penal pública como auxiliar do Ministério Público, nos limites legais.",
    "É ato fundamentado e privativo do delegado de polícia, mediante análise técnico-jurídica do fato, autoria, materialidade e circunstâncias.",
    "As partes devem ter ciência dos atos processuais e oportunidade efetiva de influenciar a decisão.",
    "Deve observar o procedimento previsto no art. 226 do CPP e as garantias de confiabilidade probatória."
  ],
  "answer": 2,
  "explain": "É garantia constitucional do processo."
},
{
  "id": 386,
  "discipline": "Direito Processual Penal",
  "topic": "Prisão temporária",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de prisão temporária.",
  "options": [
    "É proposta mediante queixa pelo ofendido ou por quem tenha qualidade para representá-lo.",
    "É medida cautelar pessoal prevista em lei especial, cabível durante a investigação nas hipóteses legais.",
    "É o ato pelo qual o acusado é chamado a juízo para responder à acusação.",
    "Atua no controle da legalidade da investigação criminal e na salvaguarda dos direitos individuais sujeitos à reserva de jurisdição, conforme a disciplina legal e jurisprudencial aplicável."
  ],
  "answer": 1,
  "explain": "Lei 7.960/1989, com requisitos próprios e controle judicial."
},
{
  "id": 387,
  "discipline": "Direito Processual Penal",
  "topic": "Assistente de acusação",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de assistente de acusação.",
  "options": [
    "Pode atuar na ação penal pública como auxiliar do Ministério Público, nos limites legais.",
    "O juiz absolverá o réu quando presente alguma das hipóteses do art. 386 do CPP.",
    "É promovida pelo Ministério Público independentemente de representação do ofendido ou requisição do Ministro da Justiça.",
    "Pode ser concedida com ou sem fiança, quando ausentes os requisitos que autorizam a prisão preventiva."
  ],
  "answer": 0,
  "explain": "Arts. 268 e seguintes do CPP."
},
{
  "id": 388,
  "discipline": "Direito Processual Penal",
  "topic": "Sentença absolutória",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente sentença absolutória?",
  "options": [
    "É procedimento administrativo preliminar, em regra escrito, inquisitivo e dispensável à ação penal.",
    "Pode ocorrer quando alguém está cometendo a infração, acaba de cometê-la ou é perseguido ou encontrado nas condições legais.",
    "Deve observar o procedimento previsto no art. 226 do CPP e as garantias de confiabilidade probatória.",
    "O juiz absolverá o réu quando presente alguma das hipóteses do art. 386 do CPP."
  ],
  "answer": 3,
  "explain": "O dispositivo enumera fundamentos de absolvição."
},
{
  "id": 389,
  "discipline": "Direito Processual Penal",
  "topic": "Recursos",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de recursos.",
  "options": [
    "É inadmissível no processo, devendo ser desentranhada, observadas as regras legais sobre derivação e exceções.",
    "É o ato pelo qual o acusado é chamado a juízo para responder à acusação.",
    "São meios voluntários de impugnação de decisões judiciais, previstos em lei e sujeitos a requisitos de admissibilidade.",
    "Depende, conforme o caso, de representação do ofendido ou de requisição do Ministro da Justiça."
  ],
  "answer": 2,
  "explain": "Vigora a taxatividade recursal."
},
{
  "id": 390,
  "discipline": "Direito Processual Penal",
  "topic": "Juiz das garantias",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de juiz das garantias.",
  "options": [
    "Pode atuar na ação penal pública como auxiliar do Ministério Público, nos limites legais.",
    "Atua no controle da legalidade da investigação criminal e na salvaguarda dos direitos individuais sujeitos à reserva de jurisdição, conforme a disciplina legal e jurisprudencial aplicável.",
    "É medida cautelar decretada por autoridade judicial, presentes os requisitos e fundamentos legais.",
    "A entrada por determinação judicial ocorre durante o dia, ressalvadas as hipóteses constitucionais de ingresso sem mandado."
  ],
  "answer": 1,
  "explain": "O CPP disciplina a figura nos arts. 3º-A e seguintes."
},
{
  "id": 391,
  "discipline": "Direito Processual Penal",
  "topic": "Inquérito policial",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente inquérito policial?",
  "options": [
    "É procedimento administrativo preliminar, em regra escrito, inquisitivo e dispensável à ação penal.",
    "Deve observar o procedimento previsto no art. 226 do CPP e as garantias de confiabilidade probatória.",
    "É medida cautelar pessoal prevista em lei especial, cabível durante a investigação nas hipóteses legais.",
    "É ato fundamentado e privativo do delegado de polícia, mediante análise técnico-jurídica do fato, autoria, materialidade e circunstâncias."
  ],
  "answer": 0,
  "explain": "O inquérito reúne elementos informativos para subsidiar a formação da opinio delicti."
},
{
  "id": 392,
  "discipline": "Direito Processual Penal",
  "topic": "Indiciamento",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de indiciamento.",
  "options": [
    "É o ato pelo qual o acusado é chamado a juízo para responder à acusação.",
    "São meios voluntários de impugnação de decisões judiciais, previstos em lei e sujeitos a requisitos de admissibilidade.",
    "É proposta mediante queixa pelo ofendido ou por quem tenha qualidade para representá-lo.",
    "É ato fundamentado e privativo do delegado de polícia, mediante análise técnico-jurídica do fato, autoria, materialidade e circunstâncias."
  ],
  "answer": 3,
  "explain": "A Lei 12.830/2013 disciplina o indiciamento."
},
{
  "id": 393,
  "discipline": "Direito Processual Penal",
  "topic": "Ação penal pública incondicionada",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de ação penal pública incondicionada.",
  "options": [
    "É ato fundamentado e privativo do delegado de polícia, mediante análise técnico-jurídica do fato, autoria, materialidade e circunstâncias.",
    "Pode ser concedida com ou sem fiança, quando ausentes os requisitos que autorizam a prisão preventiva.",
    "É promovida pelo Ministério Público independentemente de representação do ofendido ou requisição do Ministro da Justiça.",
    "Pode atuar na ação penal pública como auxiliar do Ministério Público, nos limites legais."
  ],
  "answer": 2,
  "explain": "É a regra, salvo disposição legal em contrário."
},
{
  "id": 394,
  "discipline": "Direito Processual Penal",
  "topic": "Ação penal pública condicionada",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente ação penal pública condicionada?",
  "options": [
    "Deve observar o procedimento previsto no art. 226 do CPP e as garantias de confiabilidade probatória.",
    "Depende, conforme o caso, de representação do ofendido ou de requisição do Ministro da Justiça.",
    "Atua no controle da legalidade da investigação criminal e na salvaguarda dos direitos individuais sujeitos à reserva de jurisdição, conforme a disciplina legal e jurisprudencial aplicável.",
    "Pode ocorrer quando alguém está cometendo a infração, acaba de cometê-la ou é perseguido ou encontrado nas condições legais."
  ],
  "answer": 1,
  "explain": "A condição de procedibilidade deve ser observada nos termos legais."
},
{
  "id": 395,
  "discipline": "Direito Processual Penal",
  "topic": "Ação penal privada",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de ação penal privada.",
  "options": [
    "É proposta mediante queixa pelo ofendido ou por quem tenha qualidade para representá-lo.",
    "É promovida pelo Ministério Público independentemente de representação do ofendido ou requisição do Ministro da Justiça.",
    "É inadmissível no processo, devendo ser desentranhada, observadas as regras legais sobre derivação e exceções.",
    "É o ato pelo qual o acusado é chamado a juízo para responder à acusação."
  ],
  "answer": 0,
  "explain": "O direito de queixa está sujeito a prazo decadencial, em regra de seis meses."
},
{
  "id": 396,
  "discipline": "Direito Processual Penal",
  "topic": "Prisão em flagrante",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de prisão em flagrante.",
  "options": [
    "É medida cautelar decretada por autoridade judicial, presentes os requisitos e fundamentos legais.",
    "A entrada por determinação judicial ocorre durante o dia, ressalvadas as hipóteses constitucionais de ingresso sem mandado.",
    "Pode atuar na ação penal pública como auxiliar do Ministério Público, nos limites legais.",
    "Pode ocorrer quando alguém está cometendo a infração, acaba de cometê-la ou é perseguido ou encontrado nas condições legais."
  ],
  "answer": 3,
  "explain": "Hipóteses do art. 302 do CPP."
},
{
  "id": 397,
  "discipline": "Direito Processual Penal",
  "topic": "Prisão preventiva",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente prisão preventiva?",
  "options": [
    "As partes devem ter ciência dos atos processuais e oportunidade efetiva de influenciar a decisão.",
    "Atua no controle da legalidade da investigação criminal e na salvaguarda dos direitos individuais sujeitos à reserva de jurisdição, conforme a disciplina legal e jurisprudencial aplicável.",
    "É medida cautelar decretada por autoridade judicial, presentes os requisitos e fundamentos legais.",
    "É o conjunto de procedimentos para manter e documentar a história cronológica do vestígio coletado em locais ou vítimas de crimes."
  ],
  "answer": 2,
  "explain": "Exige prova da existência do crime, indício suficiente de autoria e perigo gerado pelo estado de liberdade, além das hipóteses legais."
},
{
  "id": 398,
  "discipline": "Direito Processual Penal",
  "topic": "Liberdade provisória",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de liberdade provisória.",
  "options": [
    "É promovida pelo Ministério Público independentemente de representação do ofendido ou requisição do Ministro da Justiça.",
    "Pode ser concedida com ou sem fiança, quando ausentes os requisitos que autorizam a prisão preventiva.",
    "Em regra, a competência será determinada pelo lugar em que se consumar a infração.",
    "O juiz absolverá o réu quando presente alguma das hipóteses do art. 386 do CPP."
  ],
  "answer": 1,
  "explain": "A Constituição e o CPP disciplinam a liberdade provisória."
},
{
  "id": 399,
  "discipline": "Direito Processual Penal",
  "topic": "Prova ilícita",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de prova ilícita.",
  "options": [
    "É inadmissível no processo, devendo ser desentranhada, observadas as regras legais sobre derivação e exceções.",
    "É medida cautelar pessoal prevista em lei especial, cabível durante a investigação nas hipóteses legais.",
    "É procedimento administrativo preliminar, em regra escrito, inquisitivo e dispensável à ação penal.",
    "Pode ocorrer quando alguém está cometendo a infração, acaba de cometê-la ou é perseguido ou encontrado nas condições legais."
  ],
  "answer": 0,
  "explain": "Art. 5º, LVI, da Constituição e art. 157 do CPP."
},
{
  "id": 400,
  "discipline": "Direito Processual Penal",
  "topic": "Cadeia de custódia",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente cadeia de custódia?",
  "options": [
    "São meios voluntários de impugnação de decisões judiciais, previstos em lei e sujeitos a requisitos de admissibilidade.",
    "Depende, conforme o caso, de representação do ofendido ou de requisição do Ministro da Justiça.",
    "É inadmissível no processo, devendo ser desentranhada, observadas as regras legais sobre derivação e exceções.",
    "É o conjunto de procedimentos para manter e documentar a história cronológica do vestígio coletado em locais ou vítimas de crimes."
  ],
  "answer": 3,
  "explain": "Arts. 158-A e seguintes do CPP."
},
{
  "id": 401,
  "discipline": "Direito Processual Penal",
  "topic": "Reconhecimento de pessoas",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de reconhecimento de pessoas.",
  "options": [
    "É medida cautelar decretada por autoridade judicial, presentes os requisitos e fundamentos legais.",
    "Em regra, a competência será determinada pelo lugar em que se consumar a infração.",
    "Deve observar o procedimento previsto no art. 226 do CPP e as garantias de confiabilidade probatória.",
    "É ato fundamentado e privativo do delegado de polícia, mediante análise técnico-jurídica do fato, autoria, materialidade e circunstâncias."
  ],
  "answer": 2,
  "explain": "O reconhecimento irregular pode comprometer a validade e a força probatória do ato."
},
{
  "id": 402,
  "discipline": "Direito Processual Penal",
  "topic": "Busca domiciliar",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de busca domiciliar.",
  "options": [
    "É medida cautelar pessoal prevista em lei especial, cabível durante a investigação nas hipóteses legais.",
    "A entrada por determinação judicial ocorre durante o dia, ressalvadas as hipóteses constitucionais de ingresso sem mandado.",
    "É proposta mediante queixa pelo ofendido ou por quem tenha qualidade para representá-lo.",
    "É o conjunto de procedimentos para manter e documentar a história cronológica do vestígio coletado em locais ou vítimas de crimes."
  ],
  "answer": 1,
  "explain": "Art. 5º, XI, da Constituição."
},
{
  "id": 403,
  "discipline": "Direito Processual Penal",
  "topic": "Competência territorial",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente competência territorial?",
  "options": [
    "Em regra, a competência será determinada pelo lugar em que se consumar a infração.",
    "Pode ser concedida com ou sem fiança, quando ausentes os requisitos que autorizam a prisão preventiva.",
    "É o ato pelo qual o acusado é chamado a juízo para responder à acusação.",
    "São meios voluntários de impugnação de decisões judiciais, previstos em lei e sujeitos a requisitos de admissibilidade."
  ],
  "answer": 0,
  "explain": "Art. 70 do CPP, com regras específicas e exceções."
},
{
  "id": 404,
  "discipline": "Direito Processual Penal",
  "topic": "Citação",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de citação.",
  "options": [
    "Deve observar o procedimento previsto no art. 226 do CPP e as garantias de confiabilidade probatória.",
    "Pode atuar na ação penal pública como auxiliar do Ministério Público, nos limites legais.",
    "É ato fundamentado e privativo do delegado de polícia, mediante análise técnico-jurídica do fato, autoria, materialidade e circunstâncias.",
    "É o ato pelo qual o acusado é chamado a juízo para responder à acusação."
  ],
  "answer": 3,
  "explain": "A citação válida integra a relação processual e viabiliza a defesa."
},
{
  "id": 405,
  "discipline": "Direito Processual Penal",
  "topic": "Princípio do contraditório",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de princípio do contraditório.",
  "options": [
    "Atua no controle da legalidade da investigação criminal e na salvaguarda dos direitos individuais sujeitos à reserva de jurisdição, conforme a disciplina legal e jurisprudencial aplicável.",
    "É proposta mediante queixa pelo ofendido ou por quem tenha qualidade para representá-lo.",
    "As partes devem ter ciência dos atos processuais e oportunidade efetiva de influenciar a decisão.",
    "É o ato pelo qual o acusado é chamado a juízo para responder à acusação."
  ],
  "answer": 2,
  "explain": "É garantia constitucional do processo."
},
{
  "id": 406,
  "discipline": "Direito Processual Penal",
  "topic": "Prisão temporária",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente prisão temporária?",
  "options": [
    "Pode ser concedida com ou sem fiança, quando ausentes os requisitos que autorizam a prisão preventiva.",
    "É medida cautelar pessoal prevista em lei especial, cabível durante a investigação nas hipóteses legais.",
    "O juiz absolverá o réu quando presente alguma das hipóteses do art. 386 do CPP.",
    "É promovida pelo Ministério Público independentemente de representação do ofendido ou requisição do Ministro da Justiça."
  ],
  "answer": 1,
  "explain": "Lei 7.960/1989, com requisitos próprios e controle judicial."
},
{
  "id": 407,
  "discipline": "Direito Processual Penal",
  "topic": "Assistente de acusação",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de assistente de acusação.",
  "options": [
    "Pode atuar na ação penal pública como auxiliar do Ministério Público, nos limites legais.",
    "É procedimento administrativo preliminar, em regra escrito, inquisitivo e dispensável à ação penal.",
    "Pode ocorrer quando alguém está cometendo a infração, acaba de cometê-la ou é perseguido ou encontrado nas condições legais.",
    "Deve observar o procedimento previsto no art. 226 do CPP e as garantias de confiabilidade probatória."
  ],
  "answer": 0,
  "explain": "Arts. 268 e seguintes do CPP."
},
{
  "id": 408,
  "discipline": "Direito Processual Penal",
  "topic": "Sentença absolutória",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de sentença absolutória.",
  "options": [
    "Depende, conforme o caso, de representação do ofendido ou de requisição do Ministro da Justiça.",
    "É inadmissível no processo, devendo ser desentranhada, observadas as regras legais sobre derivação e exceções.",
    "É o ato pelo qual o acusado é chamado a juízo para responder à acusação.",
    "O juiz absolverá o réu quando presente alguma das hipóteses do art. 386 do CPP."
  ],
  "answer": 3,
  "explain": "O dispositivo enumera fundamentos de absolvição."
},
{
  "id": 409,
  "discipline": "Direito Processual Penal",
  "topic": "Recursos",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente recursos?",
  "options": [
    "A entrada por determinação judicial ocorre durante o dia, ressalvadas as hipóteses constitucionais de ingresso sem mandado.",
    "Pode atuar na ação penal pública como auxiliar do Ministério Público, nos limites legais.",
    "São meios voluntários de impugnação de decisões judiciais, previstos em lei e sujeitos a requisitos de admissibilidade.",
    "É medida cautelar decretada por autoridade judicial, presentes os requisitos e fundamentos legais."
  ],
  "answer": 2,
  "explain": "Vigora a taxatividade recursal."
},
{
  "id": 410,
  "discipline": "Direito Processual Penal",
  "topic": "Juiz das garantias",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de juiz das garantias.",
  "options": [
    "É procedimento administrativo preliminar, em regra escrito, inquisitivo e dispensável à ação penal.",
    "Atua no controle da legalidade da investigação criminal e na salvaguarda dos direitos individuais sujeitos à reserva de jurisdição, conforme a disciplina legal e jurisprudencial aplicável.",
    "É o conjunto de procedimentos para manter e documentar a história cronológica do vestígio coletado em locais ou vítimas de crimes.",
    "As partes devem ter ciência dos atos processuais e oportunidade efetiva de influenciar a decisão."
  ],
  "answer": 1,
  "explain": "O CPP disciplina a figura nos arts. 3º-A e seguintes."
},
{
  "id": 411,
  "discipline": "Direito Processual Penal",
  "topic": "Inquérito policial",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de inquérito policial.",
  "options": [
    "É procedimento administrativo preliminar, em regra escrito, inquisitivo e dispensável à ação penal.",
    "É o ato pelo qual o acusado é chamado a juízo para responder à acusação.",
    "São meios voluntários de impugnação de decisões judiciais, previstos em lei e sujeitos a requisitos de admissibilidade.",
    "É proposta mediante queixa pelo ofendido ou por quem tenha qualidade para representá-lo."
  ],
  "answer": 0,
  "explain": "O inquérito reúne elementos informativos para subsidiar a formação da opinio delicti."
},
{
  "id": 412,
  "discipline": "Direito Processual Penal",
  "topic": "Indiciamento",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente indiciamento?",
  "options": [
    "Pode atuar na ação penal pública como auxiliar do Ministério Público, nos limites legais.",
    "É promovida pelo Ministério Público independentemente de representação do ofendido ou requisição do Ministro da Justiça.",
    "Pode ser concedida com ou sem fiança, quando ausentes os requisitos que autorizam a prisão preventiva.",
    "É ato fundamentado e privativo do delegado de polícia, mediante análise técnico-jurídica do fato, autoria, materialidade e circunstâncias."
  ],
  "answer": 3,
  "explain": "A Lei 12.830/2013 disciplina o indiciamento."
},
{
  "id": 413,
  "discipline": "Direito Processual Penal",
  "topic": "Ação penal pública incondicionada",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de ação penal pública incondicionada.",
  "options": [
    "Pode ocorrer quando alguém está cometendo a infração, acaba de cometê-la ou é perseguido ou encontrado nas condições legais.",
    "Deve observar o procedimento previsto no art. 226 do CPP e as garantias de confiabilidade probatória.",
    "É promovida pelo Ministério Público independentemente de representação do ofendido ou requisição do Ministro da Justiça.",
    "Atua no controle da legalidade da investigação criminal e na salvaguarda dos direitos individuais sujeitos à reserva de jurisdição, conforme a disciplina legal e jurisprudencial aplicável."
  ],
  "answer": 2,
  "explain": "É a regra, salvo disposição legal em contrário."
},
{
  "id": 414,
  "discipline": "Direito Processual Penal",
  "topic": "Ação penal pública condicionada",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de ação penal pública condicionada.",
  "options": [
    "É o ato pelo qual o acusado é chamado a juízo para responder à acusação.",
    "Depende, conforme o caso, de representação do ofendido ou de requisição do Ministro da Justiça.",
    "É promovida pelo Ministério Público independentemente de representação do ofendido ou requisição do Ministro da Justiça.",
    "É inadmissível no processo, devendo ser desentranhada, observadas as regras legais sobre derivação e exceções."
  ],
  "answer": 1,
  "explain": "A condição de procedibilidade deve ser observada nos termos legais."
},
{
  "id": 415,
  "discipline": "Direito Processual Penal",
  "topic": "Ação penal privada",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente ação penal privada?",
  "options": [
    "É proposta mediante queixa pelo ofendido ou por quem tenha qualidade para representá-lo.",
    "É medida cautelar decretada por autoridade judicial, presentes os requisitos e fundamentos legais.",
    "A entrada por determinação judicial ocorre durante o dia, ressalvadas as hipóteses constitucionais de ingresso sem mandado.",
    "Pode atuar na ação penal pública como auxiliar do Ministério Público, nos limites legais."
  ],
  "answer": 0,
  "explain": "O direito de queixa está sujeito a prazo decadencial, em regra de seis meses."
},
{
  "id": 416,
  "discipline": "Direito Processual Penal",
  "topic": "Prisão em flagrante",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de prisão em flagrante.",
  "options": [
    "É o conjunto de procedimentos para manter e documentar a história cronológica do vestígio coletado em locais ou vítimas de crimes.",
    "As partes devem ter ciência dos atos processuais e oportunidade efetiva de influenciar a decisão.",
    "Atua no controle da legalidade da investigação criminal e na salvaguarda dos direitos individuais sujeitos à reserva de jurisdição, conforme a disciplina legal e jurisprudencial aplicável.",
    "Pode ocorrer quando alguém está cometendo a infração, acaba de cometê-la ou é perseguido ou encontrado nas condições legais."
  ],
  "answer": 3,
  "explain": "Hipóteses do art. 302 do CPP."
},
{
  "id": 417,
  "discipline": "Direito Processual Penal",
  "topic": "Prisão preventiva",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de prisão preventiva.",
  "options": [
    "O juiz absolverá o réu quando presente alguma das hipóteses do art. 386 do CPP.",
    "É promovida pelo Ministério Público independentemente de representação do ofendido ou requisição do Ministro da Justiça.",
    "É medida cautelar decretada por autoridade judicial, presentes os requisitos e fundamentos legais.",
    "Em regra, a competência será determinada pelo lugar em que se consumar a infração."
  ],
  "answer": 2,
  "explain": "Exige prova da existência do crime, indício suficiente de autoria e perigo gerado pelo estado de liberdade, além das hipóteses legais."
},
{
  "id": 418,
  "discipline": "Direito Processual Penal",
  "topic": "Liberdade provisória",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente liberdade provisória?",
  "options": [
    "Pode ocorrer quando alguém está cometendo a infração, acaba de cometê-la ou é perseguido ou encontrado nas condições legais.",
    "Pode ser concedida com ou sem fiança, quando ausentes os requisitos que autorizam a prisão preventiva.",
    "É medida cautelar pessoal prevista em lei especial, cabível durante a investigação nas hipóteses legais.",
    "É procedimento administrativo preliminar, em regra escrito, inquisitivo e dispensável à ação penal."
  ],
  "answer": 1,
  "explain": "A Constituição e o CPP disciplinam a liberdade provisória."
},
{
  "id": 419,
  "discipline": "Direito Processual Penal",
  "topic": "Prova ilícita",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de prova ilícita.",
  "options": [
    "É inadmissível no processo, devendo ser desentranhada, observadas as regras legais sobre derivação e exceções.",
    "São meios voluntários de impugnação de decisões judiciais, previstos em lei e sujeitos a requisitos de admissibilidade.",
    "Depende, conforme o caso, de representação do ofendido ou de requisição do Ministro da Justiça.",
    "É o conjunto de procedimentos para manter e documentar a história cronológica do vestígio coletado em locais ou vítimas de crimes."
  ],
  "answer": 0,
  "explain": "Art. 5º, LVI, da Constituição e art. 157 do CPP."
},
{
  "id": 420,
  "discipline": "Direito Processual Penal",
  "topic": "Cadeia de custódia",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de cadeia de custódia.",
  "options": [
    "É ato fundamentado e privativo do delegado de polícia, mediante análise técnico-jurídica do fato, autoria, materialidade e circunstâncias.",
    "É medida cautelar decretada por autoridade judicial, presentes os requisitos e fundamentos legais.",
    "Em regra, a competência será determinada pelo lugar em que se consumar a infração.",
    "É o conjunto de procedimentos para manter e documentar a história cronológica do vestígio coletado em locais ou vítimas de crimes."
  ],
  "answer": 3,
  "explain": "Arts. 158-A e seguintes do CPP."
},
{
  "id": 421,
  "discipline": "Direito Processual Penal",
  "topic": "Reconhecimento de pessoas",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente reconhecimento de pessoas?",
  "options": [
    "É o conjunto de procedimentos para manter e documentar a história cronológica do vestígio coletado em locais ou vítimas de crimes.",
    "É medida cautelar pessoal prevista em lei especial, cabível durante a investigação nas hipóteses legais.",
    "Deve observar o procedimento previsto no art. 226 do CPP e as garantias de confiabilidade probatória.",
    "É proposta mediante queixa pelo ofendido ou por quem tenha qualidade para representá-lo."
  ],
  "answer": 2,
  "explain": "O reconhecimento irregular pode comprometer a validade e a força probatória do ato."
},
{
  "id": 422,
  "discipline": "Direito Processual Penal",
  "topic": "Busca domiciliar",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de busca domiciliar.",
  "options": [
    "São meios voluntários de impugnação de decisões judiciais, previstos em lei e sujeitos a requisitos de admissibilidade.",
    "A entrada por determinação judicial ocorre durante o dia, ressalvadas as hipóteses constitucionais de ingresso sem mandado.",
    "Pode ser concedida com ou sem fiança, quando ausentes os requisitos que autorizam a prisão preventiva.",
    "É o ato pelo qual o acusado é chamado a juízo para responder à acusação."
  ],
  "answer": 1,
  "explain": "Art. 5º, XI, da Constituição."
},
{
  "id": 423,
  "discipline": "Direito Processual Penal",
  "topic": "Competência territorial",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de competência territorial.",
  "options": [
    "Em regra, a competência será determinada pelo lugar em que se consumar a infração.",
    "Deve observar o procedimento previsto no art. 226 do CPP e as garantias de confiabilidade probatória.",
    "Pode atuar na ação penal pública como auxiliar do Ministério Público, nos limites legais.",
    "É ato fundamentado e privativo do delegado de polícia, mediante análise técnico-jurídica do fato, autoria, materialidade e circunstâncias."
  ],
  "answer": 0,
  "explain": "Art. 70 do CPP, com regras específicas e exceções."
},
{
  "id": 424,
  "discipline": "Direito Processual Penal",
  "topic": "Citação",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente citação?",
  "options": [
    "As partes devem ter ciência dos atos processuais e oportunidade efetiva de influenciar a decisão.",
    "Atua no controle da legalidade da investigação criminal e na salvaguarda dos direitos individuais sujeitos à reserva de jurisdição, conforme a disciplina legal e jurisprudencial aplicável.",
    "É proposta mediante queixa pelo ofendido ou por quem tenha qualidade para representá-lo.",
    "É o ato pelo qual o acusado é chamado a juízo para responder à acusação."
  ],
  "answer": 3,
  "explain": "A citação válida integra a relação processual e viabiliza a defesa."
},
{
  "id": 425,
  "discipline": "Direitos Humanos",
  "topic": "Universalidade",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente universalidade?",
  "options": [
    "Os direitos humanos são atribuídos a todas as pessoas, sem discriminação.",
    "Os direitos civis, políticos, econômicos, sociais e culturais formam um conjunto integrado.",
    "Recebe petições, examina admissibilidade e mérito e pode submeter casos à Corte Interamericana, conforme a Convenção.",
    "É protegida, mas pode sujeitar-se a responsabilidades ulteriores previstas em lei e necessárias à proteção de direitos de terceiros."
  ],
  "answer": 0,
  "explain": "A universalidade é característica central dos direitos humanos."
},
{
  "id": 426,
  "discipline": "Direitos Humanos",
  "topic": "Indivisibilidade",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de indivisibilidade.",
  "options": [
    "A tortura e o tratamento desumano ou degradante são proibidos.",
    "Os direitos humanos devem ser assegurados sem distinções incompatíveis com os tratados e a Constituição.",
    "A proteção internacional do refugiado decorre de critérios legais e internacionais próprios.",
    "Os direitos civis, políticos, econômicos, sociais e culturais formam um conjunto integrado."
  ],
  "answer": 3,
  "explain": "A proteção de uma categoria não elimina a importância das demais."
},
{
  "id": 427,
  "discipline": "Direitos Humanos",
  "topic": "Interdependência",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de interdependência.",
  "options": [
    "Toda pessoa acusada de delito tem direito a que se presuma sua inocência enquanto não se comprove legalmente sua culpa.",
    "É fundamento da República Federativa do Brasil.",
    "A realização de um direito pode depender da efetivação de outros direitos.",
    "Exerce funções contenciosa e consultiva no sistema interamericano."
  ],
  "answer": 2,
  "explain": "Os direitos humanos se relacionam e se reforçam mutuamente."
},
{
  "id": 428,
  "discipline": "Direitos Humanos",
  "topic": "Dignidade da pessoa humana",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente dignidade da pessoa humana?",
  "options": [
    "Recebe petições, examina admissibilidade e mérito e pode submeter casos à Corte Interamericana, conforme a Convenção.",
    "É fundamento da República Federativa do Brasil.",
    "É protegido pela Constituição e pelos instrumentos internacionais de direitos humanos.",
    "Os direitos humanos são atribuídos a todas as pessoas, sem discriminação."
  ],
  "answer": 1,
  "explain": "Está prevista no art. 1º, III, da Constituição."
},
{
  "id": 429,
  "discipline": "Direitos Humanos",
  "topic": "Proibição da tortura",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de proibição da tortura.",
  "options": [
    "A tortura e o tratamento desumano ou degradante são proibidos.",
    "A privação da liberdade não elimina a dignidade nem os direitos não atingidos pela condenação ou custódia.",
    "É fundamento da República Federativa do Brasil.",
    "Os direitos humanos devem ser assegurados sem distinções incompatíveis com os tratados e a Constituição."
  ],
  "answer": 0,
  "explain": "A proibição está na Constituição e em tratados internacionais."
},
{
  "id": 430,
  "discipline": "Direitos Humanos",
  "topic": "Pacto de San José da Costa Rica",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de pacto de san josé da costa rica.",
  "options": [
    "Os direitos civis, políticos, econômicos, sociais e culturais formam um conjunto integrado.",
    "Exerce funções contenciosa e consultiva no sistema interamericano.",
    "Toda pessoa acusada de delito tem direito a que se presuma sua inocência enquanto não se comprove legalmente sua culpa.",
    "A Convenção Americana sobre Direitos Humanos foi adotada em 1969 e entrou em vigor internacionalmente em 1978."
  ],
  "answer": 3,
  "explain": "É tratado regional de proteção dos direitos humanos."
},
{
  "id": 431,
  "discipline": "Direitos Humanos",
  "topic": "Comissão Interamericana",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente comissão interamericana?",
  "options": [
    "É protegido pela Constituição e pelos instrumentos internacionais de direitos humanos.",
    "Os direitos humanos são atribuídos a todas as pessoas, sem discriminação.",
    "Recebe petições, examina admissibilidade e mérito e pode submeter casos à Corte Interamericana, conforme a Convenção.",
    "A tortura e o tratamento desumano ou degradante são proibidos."
  ],
  "answer": 2,
  "explain": "A Comissão integra o sistema interamericano de direitos humanos."
},
{
  "id": 432,
  "discipline": "Direitos Humanos",
  "topic": "Corte Interamericana",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de corte interamericana.",
  "options": [
    "É fundamento da República Federativa do Brasil.",
    "Exerce funções contenciosa e consultiva no sistema interamericano.",
    "Ninguém será privado da liberdade ou de seus bens sem o devido processo legal.",
    "A privação da liberdade não elimina a dignidade nem os direitos não atingidos pela condenação ou custódia."
  ],
  "answer": 1,
  "explain": "Sua jurisdição contenciosa depende do reconhecimento estatal nos termos da Convenção."
},
{
  "id": 433,
  "discipline": "Direitos Humanos",
  "topic": "Devido processo legal",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de devido processo legal.",
  "options": [
    "Ninguém será privado da liberdade ou de seus bens sem o devido processo legal.",
    "É protegida, mas pode sujeitar-se a responsabilidades ulteriores previstas em lei e necessárias à proteção de direitos de terceiros.",
    "Os direitos civis, políticos, econômicos, sociais e culturais formam um conjunto integrado.",
    "Recebe petições, examina admissibilidade e mérito e pode submeter casos à Corte Interamericana, conforme a Convenção."
  ],
  "answer": 0,
  "explain": "Garantia do art. 5º, LIV, da Constituição."
},
{
  "id": 434,
  "discipline": "Direitos Humanos",
  "topic": "Igualdade e não discriminação",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente igualdade e não discriminação?",
  "options": [
    "A proteção internacional do refugiado decorre de critérios legais e internacionais próprios.",
    "A tortura e o tratamento desumano ou degradante são proibidos.",
    "É protegido pela Constituição e pelos instrumentos internacionais de direitos humanos.",
    "Os direitos humanos devem ser assegurados sem distinções incompatíveis com os tratados e a Constituição."
  ],
  "answer": 3,
  "explain": "A não discriminação é princípio transversal de proteção."
},
{
  "id": 435,
  "discipline": "Direitos Humanos",
  "topic": "Direito à vida",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de direito à vida.",
  "options": [
    "Exerce funções contenciosa e consultiva no sistema interamericano.",
    "A privação da liberdade não elimina a dignidade nem os direitos não atingidos pela condenação ou custódia.",
    "É protegido pela Constituição e pelos instrumentos internacionais de direitos humanos.",
    "A realização de um direito pode depender da efetivação de outros direitos."
  ],
  "answer": 2,
  "explain": "A proteção impõe deveres estatais de respeito e proteção."
},
{
  "id": 436,
  "discipline": "Direitos Humanos",
  "topic": "Liberdade de expressão",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de liberdade de expressão.",
  "options": [
    "Os direitos civis, políticos, econômicos, sociais e culturais formam um conjunto integrado.",
    "É protegida, mas pode sujeitar-se a responsabilidades ulteriores previstas em lei e necessárias à proteção de direitos de terceiros.",
    "A Convenção Americana sobre Direitos Humanos foi adotada em 1969 e entrou em vigor internacionalmente em 1978.",
    "É protegido pela Constituição e pelos instrumentos internacionais de direitos humanos."
  ],
  "answer": 1,
  "explain": "A Convenção Americana disciplina a liberdade de pensamento e expressão no art. 13."
},
{
  "id": 437,
  "discipline": "Direitos Humanos",
  "topic": "Presunção de inocência",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente presunção de inocência?",
  "options": [
    "Toda pessoa acusada de delito tem direito a que se presuma sua inocência enquanto não se comprove legalmente sua culpa.",
    "Ninguém será privado da liberdade ou de seus bens sem o devido processo legal.",
    "A proteção internacional do refugiado decorre de critérios legais e internacionais próprios.",
    "A tortura e o tratamento desumano ou degradante são proibidos."
  ],
  "answer": 0,
  "explain": "Prevista no art. 8.2 da Convenção Americana."
},
{
  "id": 438,
  "discipline": "Direitos Humanos",
  "topic": "Direitos das pessoas privadas de liberdade",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de direitos das pessoas privadas de liberdade.",
  "options": [
    "É protegida, mas pode sujeitar-se a responsabilidades ulteriores previstas em lei e necessárias à proteção de direitos de terceiros.",
    "A realização de um direito pode depender da efetivação de outros direitos.",
    "Exerce funções contenciosa e consultiva no sistema interamericano.",
    "A privação da liberdade não elimina a dignidade nem os direitos não atingidos pela condenação ou custódia."
  ],
  "answer": 3,
  "explain": "A pessoa presa deve ser tratada com respeito à dignidade inerente ao ser humano."
},
{
  "id": 439,
  "discipline": "Direitos Humanos",
  "topic": "Refúgio",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de refúgio.",
  "options": [
    "A Convenção Americana sobre Direitos Humanos foi adotada em 1969 e entrou em vigor internacionalmente em 1978.",
    "É protegido pela Constituição e pelos instrumentos internacionais de direitos humanos.",
    "A proteção internacional do refugiado decorre de critérios legais e internacionais próprios.",
    "Os direitos humanos são atribuídos a todas as pessoas, sem discriminação."
  ],
  "answer": 2,
  "explain": "No Brasil, a Lei 9.474/1997 disciplina o reconhecimento da condição de refugiado."
},
{
  "id": 440,
  "discipline": "Direitos Humanos",
  "topic": "Universalidade",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente universalidade?",
  "options": [
    "A proteção internacional do refugiado decorre de critérios legais e internacionais próprios.",
    "Os direitos humanos são atribuídos a todas as pessoas, sem discriminação.",
    "A tortura e o tratamento desumano ou degradante são proibidos.",
    "Os direitos humanos devem ser assegurados sem distinções incompatíveis com os tratados e a Constituição."
  ],
  "answer": 1,
  "explain": "A universalidade é característica central dos direitos humanos."
},
{
  "id": 441,
  "discipline": "Direitos Humanos",
  "topic": "Indivisibilidade",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de indivisibilidade.",
  "options": [
    "Os direitos civis, políticos, econômicos, sociais e culturais formam um conjunto integrado.",
    "Exerce funções contenciosa e consultiva no sistema interamericano.",
    "Toda pessoa acusada de delito tem direito a que se presuma sua inocência enquanto não se comprove legalmente sua culpa.",
    "É fundamento da República Federativa do Brasil."
  ],
  "answer": 0,
  "explain": "A proteção de uma categoria não elimina a importância das demais."
},
{
  "id": 442,
  "discipline": "Direitos Humanos",
  "topic": "Interdependência",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de interdependência.",
  "options": [
    "É protegido pela Constituição e pelos instrumentos internacionais de direitos humanos.",
    "Os direitos humanos são atribuídos a todas as pessoas, sem discriminação.",
    "Recebe petições, examina admissibilidade e mérito e pode submeter casos à Corte Interamericana, conforme a Convenção.",
    "A realização de um direito pode depender da efetivação de outros direitos."
  ],
  "answer": 3,
  "explain": "Os direitos humanos se relacionam e se reforçam mutuamente."
},
{
  "id": 443,
  "discipline": "Direitos Humanos",
  "topic": "Dignidade da pessoa humana",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente dignidade da pessoa humana?",
  "options": [
    "A tortura e o tratamento desumano ou degradante são proibidos.",
    "Os direitos humanos devem ser assegurados sem distinções incompatíveis com os tratados e a Constituição.",
    "É fundamento da República Federativa do Brasil.",
    "A privação da liberdade não elimina a dignidade nem os direitos não atingidos pela condenação ou custódia."
  ],
  "answer": 2,
  "explain": "Está prevista no art. 1º, III, da Constituição."
},
{
  "id": 444,
  "discipline": "Direitos Humanos",
  "topic": "Proibição da tortura",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de proibição da tortura.",
  "options": [
    "Toda pessoa acusada de delito tem direito a que se presuma sua inocência enquanto não se comprove legalmente sua culpa.",
    "A tortura e o tratamento desumano ou degradante são proibidos.",
    "Os direitos civis, políticos, econômicos, sociais e culturais formam um conjunto integrado.",
    "Exerce funções contenciosa e consultiva no sistema interamericano."
  ],
  "answer": 1,
  "explain": "A proibição está na Constituição e em tratados internacionais."
},
{
  "id": 445,
  "discipline": "Direitos Humanos",
  "topic": "Pacto de San José da Costa Rica",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de pacto de san josé da costa rica.",
  "options": [
    "A Convenção Americana sobre Direitos Humanos foi adotada em 1969 e entrou em vigor internacionalmente em 1978.",
    "A tortura e o tratamento desumano ou degradante são proibidos.",
    "É protegido pela Constituição e pelos instrumentos internacionais de direitos humanos.",
    "Os direitos humanos são atribuídos a todas as pessoas, sem discriminação."
  ],
  "answer": 0,
  "explain": "É tratado regional de proteção dos direitos humanos."
},
{
  "id": 446,
  "discipline": "Direitos Humanos",
  "topic": "Comissão Interamericana",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente comissão interamericana?",
  "options": [
    "Ninguém será privado da liberdade ou de seus bens sem o devido processo legal.",
    "A privação da liberdade não elimina a dignidade nem os direitos não atingidos pela condenação ou custódia.",
    "É fundamento da República Federativa do Brasil.",
    "Recebe petições, examina admissibilidade e mérito e pode submeter casos à Corte Interamericana, conforme a Convenção."
  ],
  "answer": 3,
  "explain": "A Comissão integra o sistema interamericano de direitos humanos."
},
{
  "id": 447,
  "discipline": "Direitos Humanos",
  "topic": "Corte Interamericana",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de corte interamericana.",
  "options": [
    "Os direitos civis, políticos, econômicos, sociais e culturais formam um conjunto integrado.",
    "Recebe petições, examina admissibilidade e mérito e pode submeter casos à Corte Interamericana, conforme a Convenção.",
    "Exerce funções contenciosa e consultiva no sistema interamericano.",
    "É protegida, mas pode sujeitar-se a responsabilidades ulteriores previstas em lei e necessárias à proteção de direitos de terceiros."
  ],
  "answer": 2,
  "explain": "Sua jurisdição contenciosa depende do reconhecimento estatal nos termos da Convenção."
},
{
  "id": 448,
  "discipline": "Direitos Humanos",
  "topic": "Devido processo legal",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de devido processo legal.",
  "options": [
    "É protegido pela Constituição e pelos instrumentos internacionais de direitos humanos.",
    "Ninguém será privado da liberdade ou de seus bens sem o devido processo legal.",
    "A proteção internacional do refugiado decorre de critérios legais e internacionais próprios.",
    "A tortura e o tratamento desumano ou degradante são proibidos."
  ],
  "answer": 1,
  "explain": "Garantia do art. 5º, LIV, da Constituição."
},
{
  "id": 449,
  "discipline": "Direitos Humanos",
  "topic": "Igualdade e não discriminação",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente igualdade e não discriminação?",
  "options": [
    "Os direitos humanos devem ser assegurados sem distinções incompatíveis com os tratados e a Constituição.",
    "A realização de um direito pode depender da efetivação de outros direitos.",
    "Exerce funções contenciosa e consultiva no sistema interamericano.",
    "A privação da liberdade não elimina a dignidade nem os direitos não atingidos pela condenação ou custódia."
  ],
  "answer": 0,
  "explain": "A não discriminação é princípio transversal de proteção."
},
{
  "id": 450,
  "discipline": "Direitos Humanos",
  "topic": "Direito à vida",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de direito à vida.",
  "options": [
    "A Convenção Americana sobre Direitos Humanos foi adotada em 1969 e entrou em vigor internacionalmente em 1978.",
    "É protegida, mas pode sujeitar-se a responsabilidades ulteriores previstas em lei e necessárias à proteção de direitos de terceiros.",
    "Os direitos civis, políticos, econômicos, sociais e culturais formam um conjunto integrado.",
    "É protegido pela Constituição e pelos instrumentos internacionais de direitos humanos."
  ],
  "answer": 3,
  "explain": "A proteção impõe deveres estatais de respeito e proteção."
},
{
  "id": 451,
  "discipline": "Direitos Humanos",
  "topic": "Liberdade de expressão",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de liberdade de expressão.",
  "options": [
    "A proteção internacional do refugiado decorre de critérios legais e internacionais próprios.",
    "A tortura e o tratamento desumano ou degradante são proibidos.",
    "É protegida, mas pode sujeitar-se a responsabilidades ulteriores previstas em lei e necessárias à proteção de direitos de terceiros.",
    "Ninguém será privado da liberdade ou de seus bens sem o devido processo legal."
  ],
  "answer": 2,
  "explain": "A Convenção Americana disciplina a liberdade de pensamento e expressão no art. 13."
},
{
  "id": 452,
  "discipline": "Direitos Humanos",
  "topic": "Presunção de inocência",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente presunção de inocência?",
  "options": [
    "Exerce funções contenciosa e consultiva no sistema interamericano.",
    "Toda pessoa acusada de delito tem direito a que se presuma sua inocência enquanto não se comprove legalmente sua culpa.",
    "É protegida, mas pode sujeitar-se a responsabilidades ulteriores previstas em lei e necessárias à proteção de direitos de terceiros.",
    "A realização de um direito pode depender da efetivação de outros direitos."
  ],
  "answer": 1,
  "explain": "Prevista no art. 8.2 da Convenção Americana."
},
{
  "id": 453,
  "discipline": "Direitos Humanos",
  "topic": "Direitos das pessoas privadas de liberdade",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de direitos das pessoas privadas de liberdade.",
  "options": [
    "A privação da liberdade não elimina a dignidade nem os direitos não atingidos pela condenação ou custódia.",
    "Os direitos humanos são atribuídos a todas as pessoas, sem discriminação.",
    "A Convenção Americana sobre Direitos Humanos foi adotada em 1969 e entrou em vigor internacionalmente em 1978.",
    "É protegido pela Constituição e pelos instrumentos internacionais de direitos humanos."
  ],
  "answer": 0,
  "explain": "A pessoa presa deve ser tratada com respeito à dignidade inerente ao ser humano."
},
{
  "id": 454,
  "discipline": "Direitos Humanos",
  "topic": "Refúgio",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de refúgio.",
  "options": [
    "É fundamento da República Federativa do Brasil.",
    "Ninguém será privado da liberdade ou de seus bens sem o devido processo legal.",
    "A privação da liberdade não elimina a dignidade nem os direitos não atingidos pela condenação ou custódia.",
    "A proteção internacional do refugiado decorre de critérios legais e internacionais próprios."
  ],
  "answer": 3,
  "explain": "No Brasil, a Lei 9.474/1997 disciplina o reconhecimento da condição de refugiado."
},
{
  "id": 455,
  "discipline": "Direitos Humanos",
  "topic": "Universalidade",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente universalidade?",
  "options": [
    "Toda pessoa acusada de delito tem direito a que se presuma sua inocência enquanto não se comprove legalmente sua culpa.",
    "É fundamento da República Federativa do Brasil.",
    "Os direitos humanos são atribuídos a todas as pessoas, sem discriminação.",
    "Exerce funções contenciosa e consultiva no sistema interamericano."
  ],
  "answer": 2,
  "explain": "A universalidade é característica central dos direitos humanos."
},
{
  "id": 456,
  "discipline": "Direitos Humanos",
  "topic": "Indivisibilidade",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de indivisibilidade.",
  "options": [
    "Recebe petições, examina admissibilidade e mérito e pode submeter casos à Corte Interamericana, conforme a Convenção.",
    "Os direitos civis, políticos, econômicos, sociais e culturais formam um conjunto integrado.",
    "É protegido pela Constituição e pelos instrumentos internacionais de direitos humanos.",
    "Os direitos humanos são atribuídos a todas as pessoas, sem discriminação."
  ],
  "answer": 1,
  "explain": "A proteção de uma categoria não elimina a importância das demais."
},
{
  "id": 457,
  "discipline": "Direitos Humanos",
  "topic": "Interdependência",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de interdependência.",
  "options": [
    "A realização de um direito pode depender da efetivação de outros direitos.",
    "A privação da liberdade não elimina a dignidade nem os direitos não atingidos pela condenação ou custódia.",
    "A tortura e o tratamento desumano ou degradante são proibidos.",
    "Os direitos humanos devem ser assegurados sem distinções incompatíveis com os tratados e a Constituição."
  ],
  "answer": 0,
  "explain": "Os direitos humanos se relacionam e se reforçam mutuamente."
},
{
  "id": 458,
  "discipline": "Direitos Humanos",
  "topic": "Dignidade da pessoa humana",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente dignidade da pessoa humana?",
  "options": [
    "Os direitos civis, políticos, econômicos, sociais e culturais formam um conjunto integrado.",
    "Exerce funções contenciosa e consultiva no sistema interamericano.",
    "Toda pessoa acusada de delito tem direito a que se presuma sua inocência enquanto não se comprove legalmente sua culpa.",
    "É fundamento da República Federativa do Brasil."
  ],
  "answer": 3,
  "explain": "Está prevista no art. 1º, III, da Constituição."
},
{
  "id": 459,
  "discipline": "Direitos Humanos",
  "topic": "Proibição da tortura",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de proibição da tortura.",
  "options": [
    "É protegido pela Constituição e pelos instrumentos internacionais de direitos humanos.",
    "Os direitos humanos são atribuídos a todas as pessoas, sem discriminação.",
    "A tortura e o tratamento desumano ou degradante são proibidos.",
    "A Convenção Americana sobre Direitos Humanos foi adotada em 1969 e entrou em vigor internacionalmente em 1978."
  ],
  "answer": 2,
  "explain": "A proibição está na Constituição e em tratados internacionais."
},
{
  "id": 460,
  "discipline": "Direitos Humanos",
  "topic": "Pacto de San José da Costa Rica",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de pacto de san josé da costa rica.",
  "options": [
    "É fundamento da República Federativa do Brasil.",
    "A Convenção Americana sobre Direitos Humanos foi adotada em 1969 e entrou em vigor internacionalmente em 1978.",
    "Ninguém será privado da liberdade ou de seus bens sem o devido processo legal.",
    "A privação da liberdade não elimina a dignidade nem os direitos não atingidos pela condenação ou custódia."
  ],
  "answer": 1,
  "explain": "É tratado regional de proteção dos direitos humanos."
},
{
  "id": 461,
  "discipline": "Direitos Humanos",
  "topic": "Comissão Interamericana",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente comissão interamericana?",
  "options": [
    "Recebe petições, examina admissibilidade e mérito e pode submeter casos à Corte Interamericana, conforme a Convenção.",
    "É protegida, mas pode sujeitar-se a responsabilidades ulteriores previstas em lei e necessárias à proteção de direitos de terceiros.",
    "Os direitos civis, políticos, econômicos, sociais e culturais formam um conjunto integrado.",
    "Exerce funções contenciosa e consultiva no sistema interamericano."
  ],
  "answer": 0,
  "explain": "A Comissão integra o sistema interamericano de direitos humanos."
},
{
  "id": 462,
  "discipline": "Direitos Humanos",
  "topic": "Corte Interamericana",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de corte interamericana.",
  "options": [
    "A proteção internacional do refugiado decorre de critérios legais e internacionais próprios.",
    "A tortura e o tratamento desumano ou degradante são proibidos.",
    "É protegido pela Constituição e pelos instrumentos internacionais de direitos humanos.",
    "Exerce funções contenciosa e consultiva no sistema interamericano."
  ],
  "answer": 3,
  "explain": "Sua jurisdição contenciosa depende do reconhecimento estatal nos termos da Convenção."
},
{
  "id": 463,
  "discipline": "Direitos Humanos",
  "topic": "Devido processo legal",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de devido processo legal.",
  "options": [
    "Exerce funções contenciosa e consultiva no sistema interamericano.",
    "A privação da liberdade não elimina a dignidade nem os direitos não atingidos pela condenação ou custódia.",
    "Ninguém será privado da liberdade ou de seus bens sem o devido processo legal.",
    "A realização de um direito pode depender da efetivação de outros direitos."
  ],
  "answer": 2,
  "explain": "Garantia do art. 5º, LIV, da Constituição."
},
{
  "id": 464,
  "discipline": "Direitos Humanos",
  "topic": "Igualdade e não discriminação",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente igualdade e não discriminação?",
  "options": [
    "Os direitos civis, políticos, econômicos, sociais e culturais formam um conjunto integrado.",
    "Os direitos humanos devem ser assegurados sem distinções incompatíveis com os tratados e a Constituição.",
    "A Convenção Americana sobre Direitos Humanos foi adotada em 1969 e entrou em vigor internacionalmente em 1978.",
    "É protegida, mas pode sujeitar-se a responsabilidades ulteriores previstas em lei e necessárias à proteção de direitos de terceiros."
  ],
  "answer": 1,
  "explain": "A não discriminação é princípio transversal de proteção."
},
{
  "id": 465,
  "discipline": "Direitos Humanos",
  "topic": "Direito à vida",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de direito à vida.",
  "options": [
    "É protegido pela Constituição e pelos instrumentos internacionais de direitos humanos.",
    "Ninguém será privado da liberdade ou de seus bens sem o devido processo legal.",
    "A proteção internacional do refugiado decorre de critérios legais e internacionais próprios.",
    "A tortura e o tratamento desumano ou degradante são proibidos."
  ],
  "answer": 0,
  "explain": "A proteção impõe deveres estatais de respeito e proteção."
},
{
  "id": 466,
  "discipline": "Direitos Humanos",
  "topic": "Liberdade de expressão",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de liberdade de expressão.",
  "options": [
    "Toda pessoa acusada de delito tem direito a que se presuma sua inocência enquanto não se comprove legalmente sua culpa.",
    "A realização de um direito pode depender da efetivação de outros direitos.",
    "Exerce funções contenciosa e consultiva no sistema interamericano.",
    "É protegida, mas pode sujeitar-se a responsabilidades ulteriores previstas em lei e necessárias à proteção de direitos de terceiros."
  ],
  "answer": 3,
  "explain": "A Convenção Americana disciplina a liberdade de pensamento e expressão no art. 13."
},
{
  "id": 467,
  "discipline": "Direitos Humanos",
  "topic": "Presunção de inocência",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente presunção de inocência?",
  "options": [
    "A Convenção Americana sobre Direitos Humanos foi adotada em 1969 e entrou em vigor internacionalmente em 1978.",
    "É protegido pela Constituição e pelos instrumentos internacionais de direitos humanos.",
    "Toda pessoa acusada de delito tem direito a que se presuma sua inocência enquanto não se comprove legalmente sua culpa.",
    "Os direitos humanos são atribuídos a todas as pessoas, sem discriminação."
  ],
  "answer": 2,
  "explain": "Prevista no art. 8.2 da Convenção Americana."
},
{
  "id": 468,
  "discipline": "Direitos Humanos",
  "topic": "Direitos das pessoas privadas de liberdade",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de direitos das pessoas privadas de liberdade.",
  "options": [
    "A proteção internacional do refugiado decorre de critérios legais e internacionais próprios.",
    "A privação da liberdade não elimina a dignidade nem os direitos não atingidos pela condenação ou custódia.",
    "É fundamento da República Federativa do Brasil.",
    "Ninguém será privado da liberdade ou de seus bens sem o devido processo legal."
  ],
  "answer": 1,
  "explain": "A pessoa presa deve ser tratada com respeito à dignidade inerente ao ser humano."
},
{
  "id": 469,
  "discipline": "Direitos Humanos",
  "topic": "Refúgio",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de refúgio.",
  "options": [
    "A proteção internacional do refugiado decorre de critérios legais e internacionais próprios.",
    "Recebe petições, examina admissibilidade e mérito e pode submeter casos à Corte Interamericana, conforme a Convenção.",
    "É protegida, mas pode sujeitar-se a responsabilidades ulteriores previstas em lei e necessárias à proteção de direitos de terceiros.",
    "A realização de um direito pode depender da efetivação de outros direitos."
  ],
  "answer": 0,
  "explain": "No Brasil, a Lei 9.474/1997 disciplina o reconhecimento da condição de refugiado."
},
{
  "id": 470,
  "discipline": "Direitos Humanos",
  "topic": "Universalidade",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente universalidade?",
  "options": [
    "É protegido pela Constituição e pelos instrumentos internacionais de direitos humanos.",
    "Os direitos civis, políticos, econômicos, sociais e culturais formam um conjunto integrado.",
    "Recebe petições, examina admissibilidade e mérito e pode submeter casos à Corte Interamericana, conforme a Convenção.",
    "Os direitos humanos são atribuídos a todas as pessoas, sem discriminação."
  ],
  "answer": 3,
  "explain": "A universalidade é característica central dos direitos humanos."
},
{
  "id": 471,
  "discipline": "Direitos Humanos",
  "topic": "Indivisibilidade",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de indivisibilidade.",
  "options": [
    "A tortura e o tratamento desumano ou degradante são proibidos.",
    "Os direitos humanos devem ser assegurados sem distinções incompatíveis com os tratados e a Constituição.",
    "Os direitos civis, políticos, econômicos, sociais e culturais formam um conjunto integrado.",
    "A privação da liberdade não elimina a dignidade nem os direitos não atingidos pela condenação ou custódia."
  ],
  "answer": 2,
  "explain": "A proteção de uma categoria não elimina a importância das demais."
},
{
  "id": 472,
  "discipline": "Direitos Humanos",
  "topic": "Interdependência",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de interdependência.",
  "options": [
    "Toda pessoa acusada de delito tem direito a que se presuma sua inocência enquanto não se comprove legalmente sua culpa.",
    "A realização de um direito pode depender da efetivação de outros direitos.",
    "Os direitos civis, políticos, econômicos, sociais e culturais formam um conjunto integrado.",
    "Exerce funções contenciosa e consultiva no sistema interamericano."
  ],
  "answer": 1,
  "explain": "Os direitos humanos se relacionam e se reforçam mutuamente."
},
{
  "id": 473,
  "discipline": "Direitos Humanos",
  "topic": "Dignidade da pessoa humana",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente dignidade da pessoa humana?",
  "options": [
    "É fundamento da República Federativa do Brasil.",
    "A Convenção Americana sobre Direitos Humanos foi adotada em 1969 e entrou em vigor internacionalmente em 1978.",
    "É protegido pela Constituição e pelos instrumentos internacionais de direitos humanos.",
    "Os direitos humanos são atribuídos a todas as pessoas, sem discriminação."
  ],
  "answer": 0,
  "explain": "Está prevista no art. 1º, III, da Constituição."
},
{
  "id": 474,
  "discipline": "Direitos Humanos",
  "topic": "Proibição da tortura",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de proibição da tortura.",
  "options": [
    "Ninguém será privado da liberdade ou de seus bens sem o devido processo legal.",
    "A privação da liberdade não elimina a dignidade nem os direitos não atingidos pela condenação ou custódia.",
    "É fundamento da República Federativa do Brasil.",
    "A tortura e o tratamento desumano ou degradante são proibidos."
  ],
  "answer": 3,
  "explain": "A proibição está na Constituição e em tratados internacionais."
},
{
  "id": 475,
  "discipline": "Direitos Humanos",
  "topic": "Pacto de San José da Costa Rica",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de pacto de san josé da costa rica.",
  "options": [
    "Os direitos civis, políticos, econômicos, sociais e culturais formam um conjunto integrado.",
    "Exerce funções contenciosa e consultiva no sistema interamericano.",
    "A Convenção Americana sobre Direitos Humanos foi adotada em 1969 e entrou em vigor internacionalmente em 1978.",
    "É protegida, mas pode sujeitar-se a responsabilidades ulteriores previstas em lei e necessárias à proteção de direitos de terceiros."
  ],
  "answer": 2,
  "explain": "É tratado regional de proteção dos direitos humanos."
},
{
  "id": 476,
  "discipline": "Direitos Humanos",
  "topic": "Comissão Interamericana",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente comissão interamericana?",
  "options": [
    "É protegido pela Constituição e pelos instrumentos internacionais de direitos humanos.",
    "Recebe petições, examina admissibilidade e mérito e pode submeter casos à Corte Interamericana, conforme a Convenção.",
    "A proteção internacional do refugiado decorre de critérios legais e internacionais próprios.",
    "A tortura e o tratamento desumano ou degradante são proibidos."
  ],
  "answer": 1,
  "explain": "A Comissão integra o sistema interamericano de direitos humanos."
},
{
  "id": 477,
  "discipline": "Direitos Humanos",
  "topic": "Corte Interamericana",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de corte interamericana.",
  "options": [
    "Exerce funções contenciosa e consultiva no sistema interamericano.",
    "A realização de um direito pode depender da efetivação de outros direitos.",
    "Ninguém será privado da liberdade ou de seus bens sem o devido processo legal.",
    "A privação da liberdade não elimina a dignidade nem os direitos não atingidos pela condenação ou custódia."
  ],
  "answer": 0,
  "explain": "Sua jurisdição contenciosa depende do reconhecimento estatal nos termos da Convenção."
},
{
  "id": 478,
  "discipline": "Direitos Humanos",
  "topic": "Devido processo legal",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de devido processo legal.",
  "options": [
    "A Convenção Americana sobre Direitos Humanos foi adotada em 1969 e entrou em vigor internacionalmente em 1978.",
    "É protegida, mas pode sujeitar-se a responsabilidades ulteriores previstas em lei e necessárias à proteção de direitos de terceiros.",
    "Os direitos civis, políticos, econômicos, sociais e culturais formam um conjunto integrado.",
    "Ninguém será privado da liberdade ou de seus bens sem o devido processo legal."
  ],
  "answer": 3,
  "explain": "Garantia do art. 5º, LIV, da Constituição."
},
{
  "id": 479,
  "discipline": "Direitos Humanos",
  "topic": "Igualdade e não discriminação",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente igualdade e não discriminação?",
  "options": [
    "A proteção internacional do refugiado decorre de critérios legais e internacionais próprios.",
    "A tortura e o tratamento desumano ou degradante são proibidos.",
    "Os direitos humanos devem ser assegurados sem distinções incompatíveis com os tratados e a Constituição.",
    "Ninguém será privado da liberdade ou de seus bens sem o devido processo legal."
  ],
  "answer": 2,
  "explain": "A não discriminação é princípio transversal de proteção."
},
{
  "id": 480,
  "discipline": "Direitos Humanos",
  "topic": "Direito à vida",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de direito à vida.",
  "options": [
    "Exerce funções contenciosa e consultiva no sistema interamericano.",
    "É protegido pela Constituição e pelos instrumentos internacionais de direitos humanos.",
    "Toda pessoa acusada de delito tem direito a que se presuma sua inocência enquanto não se comprove legalmente sua culpa.",
    "A realização de um direito pode depender da efetivação de outros direitos."
  ],
  "answer": 1,
  "explain": "A proteção impõe deveres estatais de respeito e proteção."
},
{
  "id": 481,
  "discipline": "Direitos Humanos",
  "topic": "Liberdade de expressão",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de liberdade de expressão.",
  "options": [
    "É protegida, mas pode sujeitar-se a responsabilidades ulteriores previstas em lei e necessárias à proteção de direitos de terceiros.",
    "Os direitos humanos são atribuídos a todas as pessoas, sem discriminação.",
    "A Convenção Americana sobre Direitos Humanos foi adotada em 1969 e entrou em vigor internacionalmente em 1978.",
    "É protegido pela Constituição e pelos instrumentos internacionais de direitos humanos."
  ],
  "answer": 0,
  "explain": "A Convenção Americana disciplina a liberdade de pensamento e expressão no art. 13."
},
{
  "id": 482,
  "discipline": "Direitos Humanos",
  "topic": "Presunção de inocência",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente presunção de inocência?",
  "options": [
    "É fundamento da República Federativa do Brasil.",
    "Ninguém será privado da liberdade ou de seus bens sem o devido processo legal.",
    "A proteção internacional do refugiado decorre de critérios legais e internacionais próprios.",
    "Toda pessoa acusada de delito tem direito a que se presuma sua inocência enquanto não se comprove legalmente sua culpa."
  ],
  "answer": 3,
  "explain": "Prevista no art. 8.2 da Convenção Americana."
},
{
  "id": 483,
  "discipline": "Direitos Humanos",
  "topic": "Direitos das pessoas privadas de liberdade",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de direitos das pessoas privadas de liberdade.",
  "options": [
    "É protegida, mas pode sujeitar-se a responsabilidades ulteriores previstas em lei e necessárias à proteção de direitos de terceiros.",
    "A realização de um direito pode depender da efetivação de outros direitos.",
    "A privação da liberdade não elimina a dignidade nem os direitos não atingidos pela condenação ou custódia.",
    "Recebe petições, examina admissibilidade e mérito e pode submeter casos à Corte Interamericana, conforme a Convenção."
  ],
  "answer": 2,
  "explain": "A pessoa presa deve ser tratada com respeito à dignidade inerente ao ser humano."
},
{
  "id": 484,
  "discipline": "Direitos Humanos",
  "topic": "Refúgio",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de refúgio.",
  "options": [
    "A Convenção Americana sobre Direitos Humanos foi adotada em 1969 e entrou em vigor internacionalmente em 1978.",
    "A proteção internacional do refugiado decorre de critérios legais e internacionais próprios.",
    "Os direitos humanos devem ser assegurados sem distinções incompatíveis com os tratados e a Constituição.",
    "Os direitos humanos são atribuídos a todas as pessoas, sem discriminação."
  ],
  "answer": 1,
  "explain": "No Brasil, a Lei 9.474/1997 disciplina o reconhecimento da condição de refugiado."
},
{
  "id": 485,
  "discipline": "Direitos Humanos",
  "topic": "Universalidade",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente universalidade?",
  "options": [
    "Os direitos humanos são atribuídos a todas as pessoas, sem discriminação.",
    "A privação da liberdade não elimina a dignidade nem os direitos não atingidos pela condenação ou custódia.",
    "A tortura e o tratamento desumano ou degradante são proibidos.",
    "Os direitos humanos devem ser assegurados sem distinções incompatíveis com os tratados e a Constituição."
  ],
  "answer": 0,
  "explain": "A universalidade é característica central dos direitos humanos."
},
{
  "id": 486,
  "discipline": "Direitos Humanos",
  "topic": "Indivisibilidade",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de indivisibilidade.",
  "options": [
    "A realização de um direito pode depender da efetivação de outros direitos.",
    "Exerce funções contenciosa e consultiva no sistema interamericano.",
    "Toda pessoa acusada de delito tem direito a que se presuma sua inocência enquanto não se comprove legalmente sua culpa.",
    "Os direitos civis, políticos, econômicos, sociais e culturais formam um conjunto integrado."
  ],
  "answer": 3,
  "explain": "A proteção de uma categoria não elimina a importância das demais."
},
{
  "id": 487,
  "discipline": "Direitos Humanos",
  "topic": "Interdependência",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de interdependência.",
  "options": [
    "É protegido pela Constituição e pelos instrumentos internacionais de direitos humanos.",
    "Os direitos humanos são atribuídos a todas as pessoas, sem discriminação.",
    "A realização de um direito pode depender da efetivação de outros direitos.",
    "A Convenção Americana sobre Direitos Humanos foi adotada em 1969 e entrou em vigor internacionalmente em 1978."
  ],
  "answer": 2,
  "explain": "Os direitos humanos se relacionam e se reforçam mutuamente."
},
{
  "id": 488,
  "discipline": "Direitos Humanos",
  "topic": "Dignidade da pessoa humana",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente dignidade da pessoa humana?",
  "options": [
    "A tortura e o tratamento desumano ou degradante são proibidos.",
    "É fundamento da República Federativa do Brasil.",
    "Ninguém será privado da liberdade ou de seus bens sem o devido processo legal.",
    "A privação da liberdade não elimina a dignidade nem os direitos não atingidos pela condenação ou custódia."
  ],
  "answer": 1,
  "explain": "Está prevista no art. 1º, III, da Constituição."
},
{
  "id": 489,
  "discipline": "Direitos Humanos",
  "topic": "Proibição da tortura",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de proibição da tortura.",
  "options": [
    "A tortura e o tratamento desumano ou degradante são proibidos.",
    "É protegida, mas pode sujeitar-se a responsabilidades ulteriores previstas em lei e necessárias à proteção de direitos de terceiros.",
    "Os direitos civis, políticos, econômicos, sociais e culturais formam um conjunto integrado.",
    "Exerce funções contenciosa e consultiva no sistema interamericano."
  ],
  "answer": 0,
  "explain": "A proibição está na Constituição e em tratados internacionais."
},
{
  "id": 490,
  "discipline": "Direitos Humanos",
  "topic": "Pacto de San José da Costa Rica",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de pacto de san josé da costa rica.",
  "options": [
    "A proteção internacional do refugiado decorre de critérios legais e internacionais próprios.",
    "A tortura e o tratamento desumano ou degradante são proibidos.",
    "É protegido pela Constituição e pelos instrumentos internacionais de direitos humanos.",
    "A Convenção Americana sobre Direitos Humanos foi adotada em 1969 e entrou em vigor internacionalmente em 1978."
  ],
  "answer": 3,
  "explain": "É tratado regional de proteção dos direitos humanos."
},
{
  "id": 491,
  "discipline": "Direitos Humanos",
  "topic": "Comissão Interamericana",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente comissão interamericana?",
  "options": [
    "Ninguém será privado da liberdade ou de seus bens sem o devido processo legal.",
    "A privação da liberdade não elimina a dignidade nem os direitos não atingidos pela condenação ou custódia.",
    "Recebe petições, examina admissibilidade e mérito e pode submeter casos à Corte Interamericana, conforme a Convenção.",
    "A realização de um direito pode depender da efetivação de outros direitos."
  ],
  "answer": 2,
  "explain": "A Comissão integra o sistema interamericano de direitos humanos."
},
{
  "id": 492,
  "discipline": "Direitos Humanos",
  "topic": "Corte Interamericana",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de corte interamericana.",
  "options": [
    "Os direitos civis, políticos, econômicos, sociais e culturais formam um conjunto integrado.",
    "Exerce funções contenciosa e consultiva no sistema interamericano.",
    "A Convenção Americana sobre Direitos Humanos foi adotada em 1969 e entrou em vigor internacionalmente em 1978.",
    "É protegida, mas pode sujeitar-se a responsabilidades ulteriores previstas em lei e necessárias à proteção de direitos de terceiros."
  ],
  "answer": 1,
  "explain": "Sua jurisdição contenciosa depende do reconhecimento estatal nos termos da Convenção."
},
{
  "id": 493,
  "discipline": "Direitos Humanos",
  "topic": "Devido processo legal",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de devido processo legal.",
  "options": [
    "Ninguém será privado da liberdade ou de seus bens sem o devido processo legal.",
    "Os direitos humanos devem ser assegurados sem distinções incompatíveis com os tratados e a Constituição.",
    "A proteção internacional do refugiado decorre de critérios legais e internacionais próprios.",
    "A tortura e o tratamento desumano ou degradante são proibidos."
  ],
  "answer": 0,
  "explain": "Garantia do art. 5º, LIV, da Constituição."
},
{
  "id": 494,
  "discipline": "Direitos Humanos",
  "topic": "Igualdade e não discriminação",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente igualdade e não discriminação?",
  "options": [
    "Toda pessoa acusada de delito tem direito a que se presuma sua inocência enquanto não se comprove legalmente sua culpa.",
    "A realização de um direito pode depender da efetivação de outros direitos.",
    "Exerce funções contenciosa e consultiva no sistema interamericano.",
    "Os direitos humanos devem ser assegurados sem distinções incompatíveis com os tratados e a Constituição."
  ],
  "answer": 3,
  "explain": "A não discriminação é princípio transversal de proteção."
},
{
  "id": 495,
  "discipline": "Direitos Humanos",
  "topic": "Direito à vida",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de direito à vida.",
  "options": [
    "A Convenção Americana sobre Direitos Humanos foi adotada em 1969 e entrou em vigor internacionalmente em 1978.",
    "É protegida, mas pode sujeitar-se a responsabilidades ulteriores previstas em lei e necessárias à proteção de direitos de terceiros.",
    "É protegido pela Constituição e pelos instrumentos internacionais de direitos humanos.",
    "Os direitos humanos são atribuídos a todas as pessoas, sem discriminação."
  ],
  "answer": 2,
  "explain": "A proteção impõe deveres estatais de respeito e proteção."
},
{
  "id": 496,
  "discipline": "Direitos Humanos",
  "topic": "Liberdade de expressão",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de liberdade de expressão.",
  "options": [
    "A proteção internacional do refugiado decorre de critérios legais e internacionais próprios.",
    "É protegida, mas pode sujeitar-se a responsabilidades ulteriores previstas em lei e necessárias à proteção de direitos de terceiros.",
    "É fundamento da República Federativa do Brasil.",
    "Ninguém será privado da liberdade ou de seus bens sem o devido processo legal."
  ],
  "answer": 1,
  "explain": "A Convenção Americana disciplina a liberdade de pensamento e expressão no art. 13."
},
{
  "id": 497,
  "discipline": "Direitos Humanos",
  "topic": "Presunção de inocência",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente presunção de inocência?",
  "options": [
    "Toda pessoa acusada de delito tem direito a que se presuma sua inocência enquanto não se comprove legalmente sua culpa.",
    "Recebe petições, examina admissibilidade e mérito e pode submeter casos à Corte Interamericana, conforme a Convenção.",
    "É protegida, mas pode sujeitar-se a responsabilidades ulteriores previstas em lei e necessárias à proteção de direitos de terceiros.",
    "A realização de um direito pode depender da efetivação de outros direitos."
  ],
  "answer": 0,
  "explain": "Prevista no art. 8.2 da Convenção Americana."
},
{
  "id": 498,
  "discipline": "Direitos Humanos",
  "topic": "Direitos das pessoas privadas de liberdade",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de direitos das pessoas privadas de liberdade.",
  "options": [
    "Os direitos humanos devem ser assegurados sem distinções incompatíveis com os tratados e a Constituição.",
    "Os direitos humanos são atribuídos a todas as pessoas, sem discriminação.",
    "A Convenção Americana sobre Direitos Humanos foi adotada em 1969 e entrou em vigor internacionalmente em 1978.",
    "A privação da liberdade não elimina a dignidade nem os direitos não atingidos pela condenação ou custódia."
  ],
  "answer": 3,
  "explain": "A pessoa presa deve ser tratada com respeito à dignidade inerente ao ser humano."
},
{
  "id": 499,
  "discipline": "Direitos Humanos",
  "topic": "Refúgio",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de refúgio.",
  "options": [
    "É fundamento da República Federativa do Brasil.",
    "Ninguém será privado da liberdade ou de seus bens sem o devido processo legal.",
    "A proteção internacional do refugiado decorre de critérios legais e internacionais próprios.",
    "Toda pessoa acusada de delito tem direito a que se presuma sua inocência enquanto não se comprove legalmente sua culpa."
  ],
  "answer": 2,
  "explain": "No Brasil, a Lei 9.474/1997 disciplina o reconhecimento da condição de refugiado."
},
{
  "id": 500,
  "discipline": "Direitos Humanos",
  "topic": "Universalidade",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente universalidade?",
  "options": [
    "Toda pessoa acusada de delito tem direito a que se presuma sua inocência enquanto não se comprove legalmente sua culpa.",
    "Os direitos humanos são atribuídos a todas as pessoas, sem discriminação.",
    "A realização de um direito pode depender da efetivação de outros direitos.",
    "Exerce funções contenciosa e consultiva no sistema interamericano."
  ],
  "answer": 1,
  "explain": "A universalidade é característica central dos direitos humanos."
},
{
  "id": 501,
  "discipline": "Direitos Humanos",
  "topic": "Indivisibilidade",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de indivisibilidade.",
  "options": [
    "Os direitos civis, políticos, econômicos, sociais e culturais formam um conjunto integrado.",
    "A Convenção Americana sobre Direitos Humanos foi adotada em 1969 e entrou em vigor internacionalmente em 1978.",
    "É protegido pela Constituição e pelos instrumentos internacionais de direitos humanos.",
    "Os direitos humanos são atribuídos a todas as pessoas, sem discriminação."
  ],
  "answer": 0,
  "explain": "A proteção de uma categoria não elimina a importância das demais."
},
{
  "id": 502,
  "discipline": "Direitos Humanos",
  "topic": "Interdependência",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de interdependência.",
  "options": [
    "Ninguém será privado da liberdade ou de seus bens sem o devido processo legal.",
    "A privação da liberdade não elimina a dignidade nem os direitos não atingidos pela condenação ou custódia.",
    "A tortura e o tratamento desumano ou degradante são proibidos.",
    "A realização de um direito pode depender da efetivação de outros direitos."
  ],
  "answer": 3,
  "explain": "Os direitos humanos se relacionam e se reforçam mutuamente."
},
{
  "id": 503,
  "discipline": "Direitos Humanos",
  "topic": "Dignidade da pessoa humana",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente dignidade da pessoa humana?",
  "options": [
    "Os direitos civis, políticos, econômicos, sociais e culturais formam um conjunto integrado.",
    "Exerce funções contenciosa e consultiva no sistema interamericano.",
    "É fundamento da República Federativa do Brasil.",
    "É protegida, mas pode sujeitar-se a responsabilidades ulteriores previstas em lei e necessárias à proteção de direitos de terceiros."
  ],
  "answer": 2,
  "explain": "Está prevista no art. 1º, III, da Constituição."
},
{
  "id": 504,
  "discipline": "Direitos Humanos",
  "topic": "Proibição da tortura",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de proibição da tortura.",
  "options": [
    "É protegido pela Constituição e pelos instrumentos internacionais de direitos humanos.",
    "A tortura e o tratamento desumano ou degradante são proibidos.",
    "A proteção internacional do refugiado decorre de critérios legais e internacionais próprios.",
    "A Convenção Americana sobre Direitos Humanos foi adotada em 1969 e entrou em vigor internacionalmente em 1978."
  ],
  "answer": 1,
  "explain": "A proibição está na Constituição e em tratados internacionais."
},
{
  "id": 505,
  "discipline": "Direitos Humanos",
  "topic": "Pacto de San José da Costa Rica",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de pacto de san josé da costa rica.",
  "options": [
    "A Convenção Americana sobre Direitos Humanos foi adotada em 1969 e entrou em vigor internacionalmente em 1978.",
    "A realização de um direito pode depender da efetivação de outros direitos.",
    "Ninguém será privado da liberdade ou de seus bens sem o devido processo legal.",
    "A privação da liberdade não elimina a dignidade nem os direitos não atingidos pela condenação ou custódia."
  ],
  "answer": 0,
  "explain": "É tratado regional de proteção dos direitos humanos."
},
{
  "id": 506,
  "discipline": "Direitos Humanos",
  "topic": "Comissão Interamericana",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente comissão interamericana?",
  "options": [
    "A Convenção Americana sobre Direitos Humanos foi adotada em 1969 e entrou em vigor internacionalmente em 1978.",
    "É protegida, mas pode sujeitar-se a responsabilidades ulteriores previstas em lei e necessárias à proteção de direitos de terceiros.",
    "Os direitos civis, políticos, econômicos, sociais e culturais formam um conjunto integrado.",
    "Recebe petições, examina admissibilidade e mérito e pode submeter casos à Corte Interamericana, conforme a Convenção."
  ],
  "answer": 3,
  "explain": "A Comissão integra o sistema interamericano de direitos humanos."
},
{
  "id": 507,
  "discipline": "Direitos Humanos",
  "topic": "Corte Interamericana",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de corte interamericana.",
  "options": [
    "A proteção internacional do refugiado decorre de critérios legais e internacionais próprios.",
    "A tortura e o tratamento desumano ou degradante são proibidos.",
    "Exerce funções contenciosa e consultiva no sistema interamericano.",
    "Os direitos humanos devem ser assegurados sem distinções incompatíveis com os tratados e a Constituição."
  ],
  "answer": 2,
  "explain": "Sua jurisdição contenciosa depende do reconhecimento estatal nos termos da Convenção."
},
{
  "id": 508,
  "discipline": "Direitos Humanos",
  "topic": "Devido processo legal",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de devido processo legal.",
  "options": [
    "Exerce funções contenciosa e consultiva no sistema interamericano.",
    "Ninguém será privado da liberdade ou de seus bens sem o devido processo legal.",
    "Toda pessoa acusada de delito tem direito a que se presuma sua inocência enquanto não se comprove legalmente sua culpa.",
    "A realização de um direito pode depender da efetivação de outros direitos."
  ],
  "answer": 1,
  "explain": "Garantia do art. 5º, LIV, da Constituição."
},
{
  "id": 509,
  "discipline": "Direitos Humanos",
  "topic": "Igualdade e não discriminação",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente igualdade e não discriminação?",
  "options": [
    "Os direitos humanos devem ser assegurados sem distinções incompatíveis com os tratados e a Constituição.",
    "Os direitos humanos são atribuídos a todas as pessoas, sem discriminação.",
    "A Convenção Americana sobre Direitos Humanos foi adotada em 1969 e entrou em vigor internacionalmente em 1978.",
    "É protegida, mas pode sujeitar-se a responsabilidades ulteriores previstas em lei e necessárias à proteção de direitos de terceiros."
  ],
  "answer": 0,
  "explain": "A não discriminação é princípio transversal de proteção."
},
{
  "id": 510,
  "discipline": "Direitos Humanos",
  "topic": "Direito à vida",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de direito à vida.",
  "options": [
    "É fundamento da República Federativa do Brasil.",
    "Ninguém será privado da liberdade ou de seus bens sem o devido processo legal.",
    "A proteção internacional do refugiado decorre de critérios legais e internacionais próprios.",
    "É protegido pela Constituição e pelos instrumentos internacionais de direitos humanos."
  ],
  "answer": 3,
  "explain": "A proteção impõe deveres estatais de respeito e proteção."
},
{
  "id": 511,
  "discipline": "Direitos Humanos",
  "topic": "Liberdade de expressão",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de liberdade de expressão.",
  "options": [
    "Toda pessoa acusada de delito tem direito a que se presuma sua inocência enquanto não se comprove legalmente sua culpa.",
    "A realização de um direito pode depender da efetivação de outros direitos.",
    "É protegida, mas pode sujeitar-se a responsabilidades ulteriores previstas em lei e necessárias à proteção de direitos de terceiros.",
    "Recebe petições, examina admissibilidade e mérito e pode submeter casos à Corte Interamericana, conforme a Convenção."
  ],
  "answer": 2,
  "explain": "A Convenção Americana disciplina a liberdade de pensamento e expressão no art. 13."
},
{
  "id": 512,
  "discipline": "Direitos Humanos",
  "topic": "Presunção de inocência",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente presunção de inocência?",
  "options": [
    "A Convenção Americana sobre Direitos Humanos foi adotada em 1969 e entrou em vigor internacionalmente em 1978.",
    "Toda pessoa acusada de delito tem direito a que se presuma sua inocência enquanto não se comprove legalmente sua culpa.",
    "Os direitos humanos devem ser assegurados sem distinções incompatíveis com os tratados e a Constituição.",
    "Os direitos humanos são atribuídos a todas as pessoas, sem discriminação."
  ],
  "answer": 1,
  "explain": "Prevista no art. 8.2 da Convenção Americana."
},
{
  "id": 513,
  "discipline": "Direitos Humanos",
  "topic": "Direitos das pessoas privadas de liberdade",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de direitos das pessoas privadas de liberdade.",
  "options": [
    "A privação da liberdade não elimina a dignidade nem os direitos não atingidos pela condenação ou custódia.",
    "Toda pessoa acusada de delito tem direito a que se presuma sua inocência enquanto não se comprove legalmente sua culpa.",
    "É fundamento da República Federativa do Brasil.",
    "Ninguém será privado da liberdade ou de seus bens sem o devido processo legal."
  ],
  "answer": 0,
  "explain": "A pessoa presa deve ser tratada com respeito à dignidade inerente ao ser humano."
},
{
  "id": 514,
  "discipline": "Direitos Humanos",
  "topic": "Refúgio",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de refúgio.",
  "options": [
    "Os direitos civis, políticos, econômicos, sociais e culturais formam um conjunto integrado.",
    "Recebe petições, examina admissibilidade e mérito e pode submeter casos à Corte Interamericana, conforme a Convenção.",
    "É protegida, mas pode sujeitar-se a responsabilidades ulteriores previstas em lei e necessárias à proteção de direitos de terceiros.",
    "A proteção internacional do refugiado decorre de critérios legais e internacionais próprios."
  ],
  "answer": 3,
  "explain": "No Brasil, a Lei 9.474/1997 disciplina o reconhecimento da condição de refugiado."
},
{
  "id": 515,
  "discipline": "Direitos Humanos",
  "topic": "Universalidade",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente universalidade?",
  "options": [
    "É protegido pela Constituição e pelos instrumentos internacionais de direitos humanos.",
    "Os direitos civis, políticos, econômicos, sociais e culturais formam um conjunto integrado.",
    "Os direitos humanos são atribuídos a todas as pessoas, sem discriminação.",
    "A Convenção Americana sobre Direitos Humanos foi adotada em 1969 e entrou em vigor internacionalmente em 1978."
  ],
  "answer": 2,
  "explain": "A universalidade é característica central dos direitos humanos."
},
{
  "id": 516,
  "discipline": "Direitos Humanos",
  "topic": "Indivisibilidade",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de indivisibilidade.",
  "options": [
    "A tortura e o tratamento desumano ou degradante são proibidos.",
    "Os direitos civis, políticos, econômicos, sociais e culturais formam um conjunto integrado.",
    "Ninguém será privado da liberdade ou de seus bens sem o devido processo legal.",
    "A privação da liberdade não elimina a dignidade nem os direitos não atingidos pela condenação ou custódia."
  ],
  "answer": 1,
  "explain": "A proteção de uma categoria não elimina a importância das demais."
},
{
  "id": 517,
  "discipline": "Direitos Humanos",
  "topic": "Interdependência",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de interdependência.",
  "options": [
    "A realização de um direito pode depender da efetivação de outros direitos.",
    "É protegida, mas pode sujeitar-se a responsabilidades ulteriores previstas em lei e necessárias à proteção de direitos de terceiros.",
    "Os direitos civis, políticos, econômicos, sociais e culturais formam um conjunto integrado.",
    "Exerce funções contenciosa e consultiva no sistema interamericano."
  ],
  "answer": 0,
  "explain": "Os direitos humanos se relacionam e se reforçam mutuamente."
},
{
  "id": 518,
  "discipline": "Direitos Humanos",
  "topic": "Dignidade da pessoa humana",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente dignidade da pessoa humana?",
  "options": [
    "A proteção internacional do refugiado decorre de critérios legais e internacionais próprios.",
    "A Convenção Americana sobre Direitos Humanos foi adotada em 1969 e entrou em vigor internacionalmente em 1978.",
    "É protegido pela Constituição e pelos instrumentos internacionais de direitos humanos.",
    "É fundamento da República Federativa do Brasil."
  ],
  "answer": 3,
  "explain": "Está prevista no art. 1º, III, da Constituição."
},
{
  "id": 519,
  "discipline": "Direitos Humanos",
  "topic": "Proibição da tortura",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de proibição da tortura.",
  "options": [
    "Ninguém será privado da liberdade ou de seus bens sem o devido processo legal.",
    "A privação da liberdade não elimina a dignidade nem os direitos não atingidos pela condenação ou custódia.",
    "A tortura e o tratamento desumano ou degradante são proibidos.",
    "A realização de um direito pode depender da efetivação de outros direitos."
  ],
  "answer": 2,
  "explain": "A proibição está na Constituição e em tratados internacionais."
},
{
  "id": 520,
  "discipline": "Direitos Humanos",
  "topic": "Pacto de San José da Costa Rica",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de pacto de san josé da costa rica.",
  "options": [
    "Os direitos civis, políticos, econômicos, sociais e culturais formam um conjunto integrado.",
    "A Convenção Americana sobre Direitos Humanos foi adotada em 1969 e entrou em vigor internacionalmente em 1978.",
    "Recebe petições, examina admissibilidade e mérito e pode submeter casos à Corte Interamericana, conforme a Convenção.",
    "É protegida, mas pode sujeitar-se a responsabilidades ulteriores previstas em lei e necessárias à proteção de direitos de terceiros."
  ],
  "answer": 1,
  "explain": "É tratado regional de proteção dos direitos humanos."
},
{
  "id": 521,
  "discipline": "Legislação Especial",
  "topic": "Lei de Drogas — usuário",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente lei de drogas — usuário?",
  "options": [
    "A Lei 9.613/1998 tipifica ocultar ou dissimular a natureza, origem, localização, disposição, movimentação ou propriedade de bens, direitos ou valores provenientes de infração penal.",
    "O art. 28 da Lei 11.343/2006 prevê medidas aplicáveis a quem adquirir, guardar, tiver em depósito, transportar ou trouxer consigo drogas para consumo pessoal, sem pena privativa de liberdade.",
    "O art. 33 da Lei 11.343/2006 tipifica diversas condutas relacionadas à circulação ilícita de drogas.",
    "A Lei 8.072/1990 dispõe sobre crimes hediondos e equiparados, observada a Constituição."
  ],
  "answer": 1,
  "explain": "As medidas incluem advertência, prestação de serviços à comunidade e medida educativa, observada a legislação e a interpretação vinculante aplicável."
},
{
  "id": 522,
  "discipline": "Legislação Especial",
  "topic": "Lei de Drogas — tráfico",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de lei de drogas — tráfico.",
  "options": [
    "O art. 33 da Lei 11.343/2006 tipifica diversas condutas relacionadas à circulação ilícita de drogas.",
    "É meio de obtenção de prova e negócio jurídico processual, nos termos da Lei 12.850/2013.",
    "O Estatuto da Criança e do Adolescente adota a doutrina da proteção integral.",
    "A Lei 12.037/2009 disciplina hipóteses de identificação criminal do civilmente identificado."
  ],
  "answer": 0,
  "explain": "O tipo contém múltiplos verbos e prevê pena de reclusão e multa."
},
{
  "id": 523,
  "discipline": "Legislação Especial",
  "topic": "Associação para o tráfico",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de associação para o tráfico.",
  "options": [
    "A Lei 10.826/2003 disciplina registro, posse e comercialização de armas de fogo e munição, além de definir crimes.",
    "A Lei 9.296/1996 regulamenta a interceptação de comunicações telefônicas para prova em investigação criminal e em instrução processual penal.",
    "A Lei 12.850/2013 define organização criminosa com associação de quatro ou mais pessoas, estruturalmente ordenada e caracterizada pela divisão de tarefas, com objetivo de obter vantagem mediante infrações penais com pena máxima superior a quatro anos ou de caráter transnacional.",
    "O art. 35 da Lei de Drogas exige associação de duas ou mais pessoas para o fim de praticar, reiteradamente ou não, crimes previstos nos arts. 33, caput e § 1º, e 34."
  ],
  "answer": 3,
  "explain": "A estabilidade e permanência são exigidas pela jurisprudência para caracterizar o vínculo associativo."
},
{
  "id": 524,
  "discipline": "Legislação Especial",
  "topic": "Organização criminosa",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente organização criminosa?",
  "options": [
    "O art. 28 da Lei 11.343/2006 prevê medidas aplicáveis a quem adquirir, guardar, tiver em depósito, transportar ou trouxer consigo drogas para consumo pessoal, sem pena privativa de liberdade.",
    "A Lei 8.072/1990 dispõe sobre crimes hediondos e equiparados, observada a Constituição.",
    "A Lei 12.850/2013 define organização criminosa com associação de quatro ou mais pessoas, estruturalmente ordenada e caracterizada pela divisão de tarefas, com objetivo de obter vantagem mediante infrações penais com pena máxima superior a quatro anos ou de caráter transnacional.",
    "A Lei 9.455/1997 define os crimes de tortura e estabelece consequências penais e funcionais."
  ],
  "answer": 2,
  "explain": "É a definição do art. 1º, § 1º, da Lei 12.850/2013."
},
{
  "id": 525,
  "discipline": "Legislação Especial",
  "topic": "Colaboração premiada",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de colaboração premiada.",
  "options": [
    "O Estatuto da Criança e do Adolescente adota a doutrina da proteção integral.",
    "É meio de obtenção de prova e negócio jurídico processual, nos termos da Lei 12.850/2013.",
    "A Lei 8.429/1992, com alterações posteriores, disciplina atos de improbidade administrativa e respectivas sanções.",
    "A Lei 12.850/2013 define organização criminosa com associação de quatro ou mais pessoas, estruturalmente ordenada e caracterizada pela divisão de tarefas, com objetivo de obter vantagem mediante infrações penais com pena máxima superior a quatro anos ou de caráter transnacional."
  ],
  "answer": 1,
  "explain": "A colaboração exige voluntariedade e controle judicial de legalidade, regularidade e voluntariedade."
},
{
  "id": 526,
  "discipline": "Legislação Especial",
  "topic": "Abuso de autoridade",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de abuso de autoridade.",
  "options": [
    "A Lei 13.869/2019 define crimes de abuso de autoridade praticados por agente público no exercício de suas funções ou a pretexto de exercê-las.",
    "O art. 33 da Lei 11.343/2006 tipifica diversas condutas relacionadas à circulação ilícita de drogas.",
    "A Lei 10.826/2003 disciplina registro, posse e comercialização de armas de fogo e munição, além de definir crimes.",
    "A Lei 9.296/1996 regulamenta a interceptação de comunicações telefônicas para prova em investigação criminal e em instrução processual penal."
  ],
  "answer": 0,
  "explain": "A lei exige finalidade específica prevista no art. 1º, § 1º."
},
{
  "id": 527,
  "discipline": "Legislação Especial",
  "topic": "Crimes hediondos",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente crimes hediondos?",
  "options": [
    "É meio de obtenção de prova e negócio jurídico processual, nos termos da Lei 12.850/2013.",
    "A Lei 9.455/1997 define os crimes de tortura e estabelece consequências penais e funcionais.",
    "O art. 28 da Lei 11.343/2006 prevê medidas aplicáveis a quem adquirir, guardar, tiver em depósito, transportar ou trouxer consigo drogas para consumo pessoal, sem pena privativa de liberdade.",
    "A Lei 8.072/1990 dispõe sobre crimes hediondos e equiparados, observada a Constituição."
  ],
  "answer": 3,
  "explain": "Tortura, tráfico ilícito de entorpecentes e terrorismo recebem tratamento constitucional equiparado para determinados efeitos."
},
{
  "id": 528,
  "discipline": "Legislação Especial",
  "topic": "Estatuto do Desarmamento",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de estatuto do desarmamento.",
  "options": [
    "A Lei 8.429/1992, com alterações posteriores, disciplina atos de improbidade administrativa e respectivas sanções.",
    "A Lei 12.850/2013 define organização criminosa com associação de quatro ou mais pessoas, estruturalmente ordenada e caracterizada pela divisão de tarefas, com objetivo de obter vantagem mediante infrações penais com pena máxima superior a quatro anos ou de caráter transnacional.",
    "A Lei 10.826/2003 disciplina registro, posse e comercialização de armas de fogo e munição, além de definir crimes.",
    "A Lei 11.340/2006 cria mecanismos para coibir e prevenir a violência doméstica e familiar contra a mulher."
  ],
  "answer": 2,
  "explain": "A lei distingue, entre outras figuras, posse irregular e porte ilegal."
},
{
  "id": 529,
  "discipline": "Legislação Especial",
  "topic": "Lei Maria da Penha",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de lei maria da penha.",
  "options": [
    "A Lei 8.072/1990 dispõe sobre crimes hediondos e equiparados, observada a Constituição.",
    "A Lei 11.340/2006 cria mecanismos para coibir e prevenir a violência doméstica e familiar contra a mulher.",
    "A Lei 9.613/1998 tipifica ocultar ou dissimular a natureza, origem, localização, disposição, movimentação ou propriedade de bens, direitos ou valores provenientes de infração penal.",
    "O art. 33 da Lei 11.343/2006 tipifica diversas condutas relacionadas à circulação ilícita de drogas."
  ],
  "answer": 1,
  "explain": "A lei prevê medidas protetivas de urgência e instrumentos de assistência e proteção."
},
{
  "id": 530,
  "discipline": "Legislação Especial",
  "topic": "ECA — proteção integral",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente eca — proteção integral?",
  "options": [
    "O Estatuto da Criança e do Adolescente adota a doutrina da proteção integral.",
    "A Lei 12.037/2009 disciplina hipóteses de identificação criminal do civilmente identificado.",
    "É meio de obtenção de prova e negócio jurídico processual, nos termos da Lei 12.850/2013.",
    "A Lei 9.455/1997 define os crimes de tortura e estabelece consequências penais e funcionais."
  ],
  "answer": 0,
  "explain": "Crianças e adolescentes são sujeitos de direitos e recebem proteção especial."
},
{
  "id": 531,
  "discipline": "Legislação Especial",
  "topic": "Lei de Tortura",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de lei de tortura.",
  "options": [
    "O art. 35 da Lei de Drogas exige associação de duas ou mais pessoas para o fim de praticar, reiteradamente ou não, crimes previstos nos arts. 33, caput e § 1º, e 34.",
    "A Lei 10.826/2003 disciplina registro, posse e comercialização de armas de fogo e munição, além de definir crimes.",
    "A Lei 8.429/1992, com alterações posteriores, disciplina atos de improbidade administrativa e respectivas sanções.",
    "A Lei 9.455/1997 define os crimes de tortura e estabelece consequências penais e funcionais."
  ],
  "answer": 3,
  "explain": "A lei prevê modalidades próprias, inclusive tortura-prova, tortura para provocar ação ou omissão criminosa e tortura discriminatória."
},
{
  "id": 532,
  "discipline": "Legislação Especial",
  "topic": "Lavagem de dinheiro",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de lavagem de dinheiro.",
  "options": [
    "A Lei 9.455/1997 define os crimes de tortura e estabelece consequências penais e funcionais.",
    "O art. 33 da Lei 11.343/2006 tipifica diversas condutas relacionadas à circulação ilícita de drogas.",
    "A Lei 9.613/1998 tipifica ocultar ou dissimular a natureza, origem, localização, disposição, movimentação ou propriedade de bens, direitos ou valores provenientes de infração penal.",
    "A Lei 13.869/2019 define crimes de abuso de autoridade praticados por agente público no exercício de suas funções ou a pretexto de exercê-las."
  ],
  "answer": 2,
  "explain": "A lei também prevê mecanismos de prevenção e comunicação de operações suspeitas."
},
{
  "id": 533,
  "discipline": "Legislação Especial",
  "topic": "Lei de Interceptação Telefônica",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente lei de interceptação telefônica?",
  "options": [
    "É meio de obtenção de prova e negócio jurídico processual, nos termos da Lei 12.850/2013.",
    "A Lei 9.296/1996 regulamenta a interceptação de comunicações telefônicas para prova em investigação criminal e em instrução processual penal.",
    "A Lei 11.340/2006 cria mecanismos para coibir e prevenir a violência doméstica e familiar contra a mulher.",
    "A Lei 12.037/2009 disciplina hipóteses de identificação criminal do civilmente identificado."
  ],
  "answer": 1,
  "explain": "Exige ordem judicial e os requisitos legais; não é admitida para infração penal punida, no máximo, com detenção."
},
{
  "id": 534,
  "discipline": "Legislação Especial",
  "topic": "Lei de Improbidade Administrativa",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de lei de improbidade administrativa.",
  "options": [
    "A Lei 8.429/1992, com alterações posteriores, disciplina atos de improbidade administrativa e respectivas sanções.",
    "A Lei 9.613/1998 tipifica ocultar ou dissimular a natureza, origem, localização, disposição, movimentação ou propriedade de bens, direitos ou valores provenientes de infração penal.",
    "O art. 35 da Lei de Drogas exige associação de duas ou mais pessoas para o fim de praticar, reiteradamente ou não, crimes previstos nos arts. 33, caput e § 1º, e 34.",
    "A Lei 10.826/2003 disciplina registro, posse e comercialização de armas de fogo e munição, além de definir crimes."
  ],
  "answer": 0,
  "explain": "A responsabilização exige os elementos subjetivos e objetivos previstos na legislação vigente."
},
{
  "id": 535,
  "discipline": "Legislação Especial",
  "topic": "Identificação criminal",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de identificação criminal.",
  "options": [
    "O art. 28 da Lei 11.343/2006 prevê medidas aplicáveis a quem adquirir, guardar, tiver em depósito, transportar ou trouxer consigo drogas para consumo pessoal, sem pena privativa de liberdade.",
    "A Lei 13.869/2019 define crimes de abuso de autoridade praticados por agente público no exercício de suas funções ou a pretexto de exercê-las.",
    "A Lei 9.455/1997 define os crimes de tortura e estabelece consequências penais e funcionais.",
    "A Lei 12.037/2009 disciplina hipóteses de identificação criminal do civilmente identificado."
  ],
  "answer": 3,
  "explain": "A identificação criminal é excepcional nas hipóteses legais."
},
{
  "id": 536,
  "discipline": "Legislação Especial",
  "topic": "Lei de Drogas — usuário",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente lei de drogas — usuário?",
  "options": [
    "O Estatuto da Criança e do Adolescente adota a doutrina da proteção integral.",
    "A Lei 12.037/2009 disciplina hipóteses de identificação criminal do civilmente identificado.",
    "O art. 28 da Lei 11.343/2006 prevê medidas aplicáveis a quem adquirir, guardar, tiver em depósito, transportar ou trouxer consigo drogas para consumo pessoal, sem pena privativa de liberdade.",
    "É meio de obtenção de prova e negócio jurídico processual, nos termos da Lei 12.850/2013."
  ],
  "answer": 2,
  "explain": "As medidas incluem advertência, prestação de serviços à comunidade e medida educativa, observada a legislação e a interpretação vinculante aplicável."
},
{
  "id": 537,
  "discipline": "Legislação Especial",
  "topic": "Lei de Drogas — tráfico",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de lei de drogas — tráfico.",
  "options": [
    "A Lei 12.850/2013 define organização criminosa com associação de quatro ou mais pessoas, estruturalmente ordenada e caracterizada pela divisão de tarefas, com objetivo de obter vantagem mediante infrações penais com pena máxima superior a quatro anos ou de caráter transnacional.",
    "O art. 33 da Lei 11.343/2006 tipifica diversas condutas relacionadas à circulação ilícita de drogas.",
    "A Lei 10.826/2003 disciplina registro, posse e comercialização de armas de fogo e munição, além de definir crimes.",
    "A Lei 9.296/1996 regulamenta a interceptação de comunicações telefônicas para prova em investigação criminal e em instrução processual penal."
  ],
  "answer": 1,
  "explain": "O tipo contém múltiplos verbos e prevê pena de reclusão e multa."
},
{
  "id": 538,
  "discipline": "Legislação Especial",
  "topic": "Associação para o tráfico",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de associação para o tráfico.",
  "options": [
    "O art. 35 da Lei de Drogas exige associação de duas ou mais pessoas para o fim de praticar, reiteradamente ou não, crimes previstos nos arts. 33, caput e § 1º, e 34.",
    "A Lei 9.455/1997 define os crimes de tortura e estabelece consequências penais e funcionais.",
    "O art. 28 da Lei 11.343/2006 prevê medidas aplicáveis a quem adquirir, guardar, tiver em depósito, transportar ou trouxer consigo drogas para consumo pessoal, sem pena privativa de liberdade.",
    "A Lei 8.072/1990 dispõe sobre crimes hediondos e equiparados, observada a Constituição."
  ],
  "answer": 0,
  "explain": "A estabilidade e permanência são exigidas pela jurisprudência para caracterizar o vínculo associativo."
},
{
  "id": 539,
  "discipline": "Legislação Especial",
  "topic": "Organização criminosa",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente organização criminosa?",
  "options": [
    "A Lei 8.429/1992, com alterações posteriores, disciplina atos de improbidade administrativa e respectivas sanções.",
    "É meio de obtenção de prova e negócio jurídico processual, nos termos da Lei 12.850/2013.",
    "O Estatuto da Criança e do Adolescente adota a doutrina da proteção integral.",
    "A Lei 12.850/2013 define organização criminosa com associação de quatro ou mais pessoas, estruturalmente ordenada e caracterizada pela divisão de tarefas, com objetivo de obter vantagem mediante infrações penais com pena máxima superior a quatro anos ou de caráter transnacional."
  ],
  "answer": 3,
  "explain": "É a definição do art. 1º, § 1º, da Lei 12.850/2013."
},
{
  "id": 540,
  "discipline": "Legislação Especial",
  "topic": "Colaboração premiada",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de colaboração premiada.",
  "options": [
    "A Lei 10.826/2003 disciplina registro, posse e comercialização de armas de fogo e munição, além de definir crimes.",
    "A Lei 9.296/1996 regulamenta a interceptação de comunicações telefônicas para prova em investigação criminal e em instrução processual penal.",
    "É meio de obtenção de prova e negócio jurídico processual, nos termos da Lei 12.850/2013.",
    "O art. 33 da Lei 11.343/2006 tipifica diversas condutas relacionadas à circulação ilícita de drogas."
  ],
  "answer": 2,
  "explain": "A colaboração exige voluntariedade e controle judicial de legalidade, regularidade e voluntariedade."
},
{
  "id": 541,
  "discipline": "Legislação Especial",
  "topic": "Abuso de autoridade",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de abuso de autoridade.",
  "options": [
    "O art. 28 da Lei 11.343/2006 prevê medidas aplicáveis a quem adquirir, guardar, tiver em depósito, transportar ou trouxer consigo drogas para consumo pessoal, sem pena privativa de liberdade.",
    "A Lei 13.869/2019 define crimes de abuso de autoridade praticados por agente público no exercício de suas funções ou a pretexto de exercê-las.",
    "É meio de obtenção de prova e negócio jurídico processual, nos termos da Lei 12.850/2013.",
    "A Lei 9.455/1997 define os crimes de tortura e estabelece consequências penais e funcionais."
  ],
  "answer": 1,
  "explain": "A lei exige finalidade específica prevista no art. 1º, § 1º."
},
{
  "id": 542,
  "discipline": "Legislação Especial",
  "topic": "Crimes hediondos",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente crimes hediondos?",
  "options": [
    "A Lei 8.072/1990 dispõe sobre crimes hediondos e equiparados, observada a Constituição.",
    "A Lei 11.340/2006 cria mecanismos para coibir e prevenir a violência doméstica e familiar contra a mulher.",
    "A Lei 8.429/1992, com alterações posteriores, disciplina atos de improbidade administrativa e respectivas sanções.",
    "A Lei 12.850/2013 define organização criminosa com associação de quatro ou mais pessoas, estruturalmente ordenada e caracterizada pela divisão de tarefas, com objetivo de obter vantagem mediante infrações penais com pena máxima superior a quatro anos ou de caráter transnacional."
  ],
  "answer": 0,
  "explain": "Tortura, tráfico ilícito de entorpecentes e terrorismo recebem tratamento constitucional equiparado para determinados efeitos."
},
{
  "id": 543,
  "discipline": "Legislação Especial",
  "topic": "Estatuto do Desarmamento",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de estatuto do desarmamento.",
  "options": [
    "A Lei 9.613/1998 tipifica ocultar ou dissimular a natureza, origem, localização, disposição, movimentação ou propriedade de bens, direitos ou valores provenientes de infração penal.",
    "O art. 33 da Lei 11.343/2006 tipifica diversas condutas relacionadas à circulação ilícita de drogas.",
    "A Lei 8.072/1990 dispõe sobre crimes hediondos e equiparados, observada a Constituição.",
    "A Lei 10.826/2003 disciplina registro, posse e comercialização de armas de fogo e munição, além de definir crimes."
  ],
  "answer": 3,
  "explain": "A lei distingue, entre outras figuras, posse irregular e porte ilegal."
},
{
  "id": 544,
  "discipline": "Legislação Especial",
  "topic": "Lei Maria da Penha",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de lei maria da penha.",
  "options": [
    "É meio de obtenção de prova e negócio jurídico processual, nos termos da Lei 12.850/2013.",
    "A Lei 9.455/1997 define os crimes de tortura e estabelece consequências penais e funcionais.",
    "A Lei 11.340/2006 cria mecanismos para coibir e prevenir a violência doméstica e familiar contra a mulher.",
    "A Lei 12.037/2009 disciplina hipóteses de identificação criminal do civilmente identificado."
  ],
  "answer": 2,
  "explain": "A lei prevê medidas protetivas de urgência e instrumentos de assistência e proteção."
},
{
  "id": 545,
  "discipline": "Legislação Especial",
  "topic": "ECA — proteção integral",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente eca — proteção integral?",
  "options": [
    "A Lei 8.429/1992, com alterações posteriores, disciplina atos de improbidade administrativa e respectivas sanções.",
    "O Estatuto da Criança e do Adolescente adota a doutrina da proteção integral.",
    "O art. 35 da Lei de Drogas exige associação de duas ou mais pessoas para o fim de praticar, reiteradamente ou não, crimes previstos nos arts. 33, caput e § 1º, e 34.",
    "A Lei 10.826/2003 disciplina registro, posse e comercialização de armas de fogo e munição, além de definir crimes."
  ],
  "answer": 1,
  "explain": "Crianças e adolescentes são sujeitos de direitos e recebem proteção especial."
},
{
  "id": 546,
  "discipline": "Legislação Especial",
  "topic": "Lei de Tortura",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de lei de tortura.",
  "options": [
    "A Lei 9.455/1997 define os crimes de tortura e estabelece consequências penais e funcionais.",
    "A Lei 13.869/2019 define crimes de abuso de autoridade praticados por agente público no exercício de suas funções ou a pretexto de exercê-las.",
    "A Lei 9.613/1998 tipifica ocultar ou dissimular a natureza, origem, localização, disposição, movimentação ou propriedade de bens, direitos ou valores provenientes de infração penal.",
    "O art. 33 da Lei 11.343/2006 tipifica diversas condutas relacionadas à circulação ilícita de drogas."
  ],
  "answer": 0,
  "explain": "A lei prevê modalidades próprias, inclusive tortura-prova, tortura para provocar ação ou omissão criminosa e tortura discriminatória."
},
{
  "id": 547,
  "discipline": "Legislação Especial",
  "topic": "Lavagem de dinheiro",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de lavagem de dinheiro.",
  "options": [
    "A Lei 11.340/2006 cria mecanismos para coibir e prevenir a violência doméstica e familiar contra a mulher.",
    "A Lei 12.037/2009 disciplina hipóteses de identificação criminal do civilmente identificado.",
    "É meio de obtenção de prova e negócio jurídico processual, nos termos da Lei 12.850/2013.",
    "A Lei 9.613/1998 tipifica ocultar ou dissimular a natureza, origem, localização, disposição, movimentação ou propriedade de bens, direitos ou valores provenientes de infração penal."
  ],
  "answer": 3,
  "explain": "A lei também prevê mecanismos de prevenção e comunicação de operações suspeitas."
},
{
  "id": 548,
  "discipline": "Legislação Especial",
  "topic": "Lei de Interceptação Telefônica",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente lei de interceptação telefônica?",
  "options": [
    "O art. 35 da Lei de Drogas exige associação de duas ou mais pessoas para o fim de praticar, reiteradamente ou não, crimes previstos nos arts. 33, caput e § 1º, e 34.",
    "A Lei 10.826/2003 disciplina registro, posse e comercialização de armas de fogo e munição, além de definir crimes.",
    "A Lei 9.296/1996 regulamenta a interceptação de comunicações telefônicas para prova em investigação criminal e em instrução processual penal.",
    "A Lei 9.613/1998 tipifica ocultar ou dissimular a natureza, origem, localização, disposição, movimentação ou propriedade de bens, direitos ou valores provenientes de infração penal."
  ],
  "answer": 2,
  "explain": "Exige ordem judicial e os requisitos legais; não é admitida para infração penal punida, no máximo, com detenção."
},
{
  "id": 549,
  "discipline": "Legislação Especial",
  "topic": "Lei de Improbidade Administrativa",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de lei de improbidade administrativa.",
  "options": [
    "A Lei 9.455/1997 define os crimes de tortura e estabelece consequências penais e funcionais.",
    "A Lei 8.429/1992, com alterações posteriores, disciplina atos de improbidade administrativa e respectivas sanções.",
    "O art. 28 da Lei 11.343/2006 prevê medidas aplicáveis a quem adquirir, guardar, tiver em depósito, transportar ou trouxer consigo drogas para consumo pessoal, sem pena privativa de liberdade.",
    "A Lei 13.869/2019 define crimes de abuso de autoridade praticados por agente público no exercício de suas funções ou a pretexto de exercê-las."
  ],
  "answer": 1,
  "explain": "A responsabilização exige os elementos subjetivos e objetivos previstos na legislação vigente."
},
{
  "id": 550,
  "discipline": "Legislação Especial",
  "topic": "Identificação criminal",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de identificação criminal.",
  "options": [
    "A Lei 12.037/2009 disciplina hipóteses de identificação criminal do civilmente identificado.",
    "A Lei 12.850/2013 define organização criminosa com associação de quatro ou mais pessoas, estruturalmente ordenada e caracterizada pela divisão de tarefas, com objetivo de obter vantagem mediante infrações penais com pena máxima superior a quatro anos ou de caráter transnacional.",
    "A Lei 11.340/2006 cria mecanismos para coibir e prevenir a violência doméstica e familiar contra a mulher.",
    "A Lei 8.429/1992, com alterações posteriores, disciplina atos de improbidade administrativa e respectivas sanções."
  ],
  "answer": 0,
  "explain": "A identificação criminal é excepcional nas hipóteses legais."
},
{
  "id": 551,
  "discipline": "Legislação Especial",
  "topic": "Lei de Drogas — usuário",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente lei de drogas — usuário?",
  "options": [
    "A Lei 10.826/2003 disciplina registro, posse e comercialização de armas de fogo e munição, além de definir crimes.",
    "A Lei 9.296/1996 regulamenta a interceptação de comunicações telefônicas para prova em investigação criminal e em instrução processual penal.",
    "A Lei 12.850/2013 define organização criminosa com associação de quatro ou mais pessoas, estruturalmente ordenada e caracterizada pela divisão de tarefas, com objetivo de obter vantagem mediante infrações penais com pena máxima superior a quatro anos ou de caráter transnacional.",
    "O art. 28 da Lei 11.343/2006 prevê medidas aplicáveis a quem adquirir, guardar, tiver em depósito, transportar ou trouxer consigo drogas para consumo pessoal, sem pena privativa de liberdade."
  ],
  "answer": 3,
  "explain": "As medidas incluem advertência, prestação de serviços à comunidade e medida educativa, observada a legislação e a interpretação vinculante aplicável."
},
{
  "id": 552,
  "discipline": "Legislação Especial",
  "topic": "Lei de Drogas — tráfico",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de lei de drogas — tráfico.",
  "options": [
    "O art. 28 da Lei 11.343/2006 prevê medidas aplicáveis a quem adquirir, guardar, tiver em depósito, transportar ou trouxer consigo drogas para consumo pessoal, sem pena privativa de liberdade.",
    "A Lei 8.072/1990 dispõe sobre crimes hediondos e equiparados, observada a Constituição.",
    "O art. 33 da Lei 11.343/2006 tipifica diversas condutas relacionadas à circulação ilícita de drogas.",
    "A Lei 9.455/1997 define os crimes de tortura e estabelece consequências penais e funcionais."
  ],
  "answer": 2,
  "explain": "O tipo contém múltiplos verbos e prevê pena de reclusão e multa."
},
{
  "id": 553,
  "discipline": "Legislação Especial",
  "topic": "Associação para o tráfico",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de associação para o tráfico.",
  "options": [
    "O Estatuto da Criança e do Adolescente adota a doutrina da proteção integral.",
    "O art. 35 da Lei de Drogas exige associação de duas ou mais pessoas para o fim de praticar, reiteradamente ou não, crimes previstos nos arts. 33, caput e § 1º, e 34.",
    "A Lei 8.429/1992, com alterações posteriores, disciplina atos de improbidade administrativa e respectivas sanções.",
    "É meio de obtenção de prova e negócio jurídico processual, nos termos da Lei 12.850/2013."
  ],
  "answer": 1,
  "explain": "A estabilidade e permanência são exigidas pela jurisprudência para caracterizar o vínculo associativo."
},
{
  "id": 554,
  "discipline": "Legislação Especial",
  "topic": "Organização criminosa",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente organização criminosa?",
  "options": [
    "A Lei 12.850/2013 define organização criminosa com associação de quatro ou mais pessoas, estruturalmente ordenada e caracterizada pela divisão de tarefas, com objetivo de obter vantagem mediante infrações penais com pena máxima superior a quatro anos ou de caráter transnacional.",
    "O art. 33 da Lei 11.343/2006 tipifica diversas condutas relacionadas à circulação ilícita de drogas.",
    "A Lei 10.826/2003 disciplina registro, posse e comercialização de armas de fogo e munição, além de definir crimes.",
    "A Lei 9.296/1996 regulamenta a interceptação de comunicações telefônicas para prova em investigação criminal e em instrução processual penal."
  ],
  "answer": 0,
  "explain": "É a definição do art. 1º, § 1º, da Lei 12.850/2013."
},
{
  "id": 555,
  "discipline": "Legislação Especial",
  "topic": "Colaboração premiada",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de colaboração premiada.",
  "options": [
    "A Lei 13.869/2019 define crimes de abuso de autoridade praticados por agente público no exercício de suas funções ou a pretexto de exercê-las.",
    "A Lei 9.455/1997 define os crimes de tortura e estabelece consequências penais e funcionais.",
    "O art. 28 da Lei 11.343/2006 prevê medidas aplicáveis a quem adquirir, guardar, tiver em depósito, transportar ou trouxer consigo drogas para consumo pessoal, sem pena privativa de liberdade.",
    "É meio de obtenção de prova e negócio jurídico processual, nos termos da Lei 12.850/2013."
  ],
  "answer": 3,
  "explain": "A colaboração exige voluntariedade e controle judicial de legalidade, regularidade e voluntariedade."
},
{
  "id": 556,
  "discipline": "Legislação Especial",
  "topic": "Abuso de autoridade",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de abuso de autoridade.",
  "options": [
    "A Lei 8.429/1992, com alterações posteriores, disciplina atos de improbidade administrativa e respectivas sanções.",
    "A Lei 12.850/2013 define organização criminosa com associação de quatro ou mais pessoas, estruturalmente ordenada e caracterizada pela divisão de tarefas, com objetivo de obter vantagem mediante infrações penais com pena máxima superior a quatro anos ou de caráter transnacional.",
    "A Lei 13.869/2019 define crimes de abuso de autoridade praticados por agente público no exercício de suas funções ou a pretexto de exercê-las.",
    "A Lei 11.340/2006 cria mecanismos para coibir e prevenir a violência doméstica e familiar contra a mulher."
  ],
  "answer": 2,
  "explain": "A lei exige finalidade específica prevista no art. 1º, § 1º."
},
{
  "id": 557,
  "discipline": "Legislação Especial",
  "topic": "Crimes hediondos",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente crimes hediondos?",
  "options": [
    "A Lei 10.826/2003 disciplina registro, posse e comercialização de armas de fogo e munição, além de definir crimes.",
    "A Lei 8.072/1990 dispõe sobre crimes hediondos e equiparados, observada a Constituição.",
    "A Lei 9.613/1998 tipifica ocultar ou dissimular a natureza, origem, localização, disposição, movimentação ou propriedade de bens, direitos ou valores provenientes de infração penal.",
    "O art. 33 da Lei 11.343/2006 tipifica diversas condutas relacionadas à circulação ilícita de drogas."
  ],
  "answer": 1,
  "explain": "Tortura, tráfico ilícito de entorpecentes e terrorismo recebem tratamento constitucional equiparado para determinados efeitos."
},
{
  "id": 558,
  "discipline": "Legislação Especial",
  "topic": "Estatuto do Desarmamento",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de estatuto do desarmamento.",
  "options": [
    "A Lei 10.826/2003 disciplina registro, posse e comercialização de armas de fogo e munição, além de definir crimes.",
    "A Lei 12.037/2009 disciplina hipóteses de identificação criminal do civilmente identificado.",
    "É meio de obtenção de prova e negócio jurídico processual, nos termos da Lei 12.850/2013.",
    "A Lei 9.455/1997 define os crimes de tortura e estabelece consequências penais e funcionais."
  ],
  "answer": 0,
  "explain": "A lei distingue, entre outras figuras, posse irregular e porte ilegal."
},
{
  "id": 559,
  "discipline": "Legislação Especial",
  "topic": "Lei Maria da Penha",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de lei maria da penha.",
  "options": [
    "O art. 35 da Lei de Drogas exige associação de duas ou mais pessoas para o fim de praticar, reiteradamente ou não, crimes previstos nos arts. 33, caput e § 1º, e 34.",
    "A Lei 10.826/2003 disciplina registro, posse e comercialização de armas de fogo e munição, além de definir crimes.",
    "A Lei 8.429/1992, com alterações posteriores, disciplina atos de improbidade administrativa e respectivas sanções.",
    "A Lei 11.340/2006 cria mecanismos para coibir e prevenir a violência doméstica e familiar contra a mulher."
  ],
  "answer": 3,
  "explain": "A lei prevê medidas protetivas de urgência e instrumentos de assistência e proteção."
},
{
  "id": 560,
  "discipline": "Legislação Especial",
  "topic": "ECA — proteção integral",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente eca — proteção integral?",
  "options": [
    "A Lei 9.613/1998 tipifica ocultar ou dissimular a natureza, origem, localização, disposição, movimentação ou propriedade de bens, direitos ou valores provenientes de infração penal.",
    "O art. 33 da Lei 11.343/2006 tipifica diversas condutas relacionadas à circulação ilícita de drogas.",
    "O Estatuto da Criança e do Adolescente adota a doutrina da proteção integral.",
    "A Lei 13.869/2019 define crimes de abuso de autoridade praticados por agente público no exercício de suas funções ou a pretexto de exercê-las."
  ],
  "answer": 2,
  "explain": "Crianças e adolescentes são sujeitos de direitos e recebem proteção especial."
},
{
  "id": 561,
  "discipline": "Legislação Especial",
  "topic": "Lei de Tortura",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de lei de tortura.",
  "options": [
    "É meio de obtenção de prova e negócio jurídico processual, nos termos da Lei 12.850/2013.",
    "A Lei 9.455/1997 define os crimes de tortura e estabelece consequências penais e funcionais.",
    "A Lei 11.340/2006 cria mecanismos para coibir e prevenir a violência doméstica e familiar contra a mulher.",
    "A Lei 12.037/2009 disciplina hipóteses de identificação criminal do civilmente identificado."
  ],
  "answer": 1,
  "explain": "A lei prevê modalidades próprias, inclusive tortura-prova, tortura para provocar ação ou omissão criminosa e tortura discriminatória."
},
{
  "id": 562,
  "discipline": "Legislação Especial",
  "topic": "Lavagem de dinheiro",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de lavagem de dinheiro.",
  "options": [
    "A Lei 9.613/1998 tipifica ocultar ou dissimular a natureza, origem, localização, disposição, movimentação ou propriedade de bens, direitos ou valores provenientes de infração penal.",
    "A Lei 9.296/1996 regulamenta a interceptação de comunicações telefônicas para prova em investigação criminal e em instrução processual penal.",
    "O art. 35 da Lei de Drogas exige associação de duas ou mais pessoas para o fim de praticar, reiteradamente ou não, crimes previstos nos arts. 33, caput e § 1º, e 34.",
    "A Lei 10.826/2003 disciplina registro, posse e comercialização de armas de fogo e munição, além de definir crimes."
  ],
  "answer": 0,
  "explain": "A lei também prevê mecanismos de prevenção e comunicação de operações suspeitas."
},
{
  "id": 563,
  "discipline": "Legislação Especial",
  "topic": "Lei de Interceptação Telefônica",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente lei de interceptação telefônica?",
  "options": [
    "O art. 28 da Lei 11.343/2006 prevê medidas aplicáveis a quem adquirir, guardar, tiver em depósito, transportar ou trouxer consigo drogas para consumo pessoal, sem pena privativa de liberdade.",
    "A Lei 13.869/2019 define crimes de abuso de autoridade praticados por agente público no exercício de suas funções ou a pretexto de exercê-las.",
    "A Lei 9.455/1997 define os crimes de tortura e estabelece consequências penais e funcionais.",
    "A Lei 9.296/1996 regulamenta a interceptação de comunicações telefônicas para prova em investigação criminal e em instrução processual penal."
  ],
  "answer": 3,
  "explain": "Exige ordem judicial e os requisitos legais; não é admitida para infração penal punida, no máximo, com detenção."
},
{
  "id": 564,
  "discipline": "Legislação Especial",
  "topic": "Lei de Improbidade Administrativa",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de lei de improbidade administrativa.",
  "options": [
    "A Lei 11.340/2006 cria mecanismos para coibir e prevenir a violência doméstica e familiar contra a mulher.",
    "A Lei 12.037/2009 disciplina hipóteses de identificação criminal do civilmente identificado.",
    "A Lei 8.429/1992, com alterações posteriores, disciplina atos de improbidade administrativa e respectivas sanções.",
    "A Lei 12.850/2013 define organização criminosa com associação de quatro ou mais pessoas, estruturalmente ordenada e caracterizada pela divisão de tarefas, com objetivo de obter vantagem mediante infrações penais com pena máxima superior a quatro anos ou de caráter transnacional."
  ],
  "answer": 2,
  "explain": "A responsabilização exige os elementos subjetivos e objetivos previstos na legislação vigente."
},
{
  "id": 565,
  "discipline": "Legislação Especial",
  "topic": "Identificação criminal",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de identificação criminal.",
  "options": [
    "O art. 35 da Lei de Drogas exige associação de duas ou mais pessoas para o fim de praticar, reiteradamente ou não, crimes previstos nos arts. 33, caput e § 1º, e 34.",
    "A Lei 12.037/2009 disciplina hipóteses de identificação criminal do civilmente identificado.",
    "A Lei 8.072/1990 dispõe sobre crimes hediondos e equiparados, observada a Constituição.",
    "A Lei 9.613/1998 tipifica ocultar ou dissimular a natureza, origem, localização, disposição, movimentação ou propriedade de bens, direitos ou valores provenientes de infração penal."
  ],
  "answer": 1,
  "explain": "A identificação criminal é excepcional nas hipóteses legais."
},
{
  "id": 566,
  "discipline": "Legislação Especial",
  "topic": "Lei de Drogas — usuário",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente lei de drogas — usuário?",
  "options": [
    "O art. 28 da Lei 11.343/2006 prevê medidas aplicáveis a quem adquirir, guardar, tiver em depósito, transportar ou trouxer consigo drogas para consumo pessoal, sem pena privativa de liberdade.",
    "A Lei 9.455/1997 define os crimes de tortura e estabelece consequências penais e funcionais.",
    "O art. 33 da Lei 11.343/2006 tipifica diversas condutas relacionadas à circulação ilícita de drogas.",
    "A Lei 8.072/1990 dispõe sobre crimes hediondos e equiparados, observada a Constituição."
  ],
  "answer": 0,
  "explain": "As medidas incluem advertência, prestação de serviços à comunidade e medida educativa, observada a legislação e a interpretação vinculante aplicável."
},
{
  "id": 567,
  "discipline": "Legislação Especial",
  "topic": "Lei de Drogas — tráfico",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de lei de drogas — tráfico.",
  "options": [
    "A Lei 8.429/1992, com alterações posteriores, disciplina atos de improbidade administrativa e respectivas sanções.",
    "É meio de obtenção de prova e negócio jurídico processual, nos termos da Lei 12.850/2013.",
    "O Estatuto da Criança e do Adolescente adota a doutrina da proteção integral.",
    "O art. 33 da Lei 11.343/2006 tipifica diversas condutas relacionadas à circulação ilícita de drogas."
  ],
  "answer": 3,
  "explain": "O tipo contém múltiplos verbos e prevê pena de reclusão e multa."
},
{
  "id": 568,
  "discipline": "Legislação Especial",
  "topic": "Associação para o tráfico",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de associação para o tráfico.",
  "options": [
    "A Lei 10.826/2003 disciplina registro, posse e comercialização de armas de fogo e munição, além de definir crimes.",
    "A Lei 9.296/1996 regulamenta a interceptação de comunicações telefônicas para prova em investigação criminal e em instrução processual penal.",
    "O art. 35 da Lei de Drogas exige associação de duas ou mais pessoas para o fim de praticar, reiteradamente ou não, crimes previstos nos arts. 33, caput e § 1º, e 34.",
    "O art. 33 da Lei 11.343/2006 tipifica diversas condutas relacionadas à circulação ilícita de drogas."
  ],
  "answer": 2,
  "explain": "A estabilidade e permanência são exigidas pela jurisprudência para caracterizar o vínculo associativo."
},
{
  "id": 569,
  "discipline": "Legislação Especial",
  "topic": "Organização criminosa",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente organização criminosa?",
  "options": [
    "O art. 28 da Lei 11.343/2006 prevê medidas aplicáveis a quem adquirir, guardar, tiver em depósito, transportar ou trouxer consigo drogas para consumo pessoal, sem pena privativa de liberdade.",
    "A Lei 12.850/2013 define organização criminosa com associação de quatro ou mais pessoas, estruturalmente ordenada e caracterizada pela divisão de tarefas, com objetivo de obter vantagem mediante infrações penais com pena máxima superior a quatro anos ou de caráter transnacional.",
    "A Lei 13.869/2019 define crimes de abuso de autoridade praticados por agente público no exercício de suas funções ou a pretexto de exercê-las.",
    "A Lei 9.455/1997 define os crimes de tortura e estabelece consequências penais e funcionais."
  ],
  "answer": 1,
  "explain": "É a definição do art. 1º, § 1º, da Lei 12.850/2013."
},
{
  "id": 570,
  "discipline": "Legislação Especial",
  "topic": "Colaboração premiada",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de colaboração premiada.",
  "options": [
    "É meio de obtenção de prova e negócio jurídico processual, nos termos da Lei 12.850/2013.",
    "A Lei 11.340/2006 cria mecanismos para coibir e prevenir a violência doméstica e familiar contra a mulher.",
    "A Lei 8.429/1992, com alterações posteriores, disciplina atos de improbidade administrativa e respectivas sanções.",
    "A Lei 12.850/2013 define organização criminosa com associação de quatro ou mais pessoas, estruturalmente ordenada e caracterizada pela divisão de tarefas, com objetivo de obter vantagem mediante infrações penais com pena máxima superior a quatro anos ou de caráter transnacional."
  ],
  "answer": 0,
  "explain": "A colaboração exige voluntariedade e controle judicial de legalidade, regularidade e voluntariedade."
},
{
  "id": 571,
  "discipline": "Legislação Especial",
  "topic": "Abuso de autoridade",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de abuso de autoridade.",
  "options": [
    "A Lei 9.613/1998 tipifica ocultar ou dissimular a natureza, origem, localização, disposição, movimentação ou propriedade de bens, direitos ou valores provenientes de infração penal.",
    "O art. 33 da Lei 11.343/2006 tipifica diversas condutas relacionadas à circulação ilícita de drogas.",
    "A Lei 10.826/2003 disciplina registro, posse e comercialização de armas de fogo e munição, além de definir crimes.",
    "A Lei 13.869/2019 define crimes de abuso de autoridade praticados por agente público no exercício de suas funções ou a pretexto de exercê-las."
  ],
  "answer": 3,
  "explain": "A lei exige finalidade específica prevista no art. 1º, § 1º."
},
{
  "id": 572,
  "discipline": "Legislação Especial",
  "topic": "Crimes hediondos",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente crimes hediondos?",
  "options": [
    "É meio de obtenção de prova e negócio jurídico processual, nos termos da Lei 12.850/2013.",
    "A Lei 9.455/1997 define os crimes de tortura e estabelece consequências penais e funcionais.",
    "A Lei 8.072/1990 dispõe sobre crimes hediondos e equiparados, observada a Constituição.",
    "A Lei 12.037/2009 disciplina hipóteses de identificação criminal do civilmente identificado."
  ],
  "answer": 2,
  "explain": "Tortura, tráfico ilícito de entorpecentes e terrorismo recebem tratamento constitucional equiparado para determinados efeitos."
},
{
  "id": 573,
  "discipline": "Legislação Especial",
  "topic": "Estatuto do Desarmamento",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de estatuto do desarmamento.",
  "options": [
    "A Lei 8.429/1992, com alterações posteriores, disciplina atos de improbidade administrativa e respectivas sanções.",
    "A Lei 10.826/2003 disciplina registro, posse e comercialização de armas de fogo e munição, além de definir crimes.",
    "O art. 35 da Lei de Drogas exige associação de duas ou mais pessoas para o fim de praticar, reiteradamente ou não, crimes previstos nos arts. 33, caput e § 1º, e 34.",
    "A Lei 11.340/2006 cria mecanismos para coibir e prevenir a violência doméstica e familiar contra a mulher."
  ],
  "answer": 1,
  "explain": "A lei distingue, entre outras figuras, posse irregular e porte ilegal."
},
{
  "id": 574,
  "discipline": "Legislação Especial",
  "topic": "Lei Maria da Penha",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de lei maria da penha.",
  "options": [
    "A Lei 11.340/2006 cria mecanismos para coibir e prevenir a violência doméstica e familiar contra a mulher.",
    "A Lei 13.869/2019 define crimes de abuso de autoridade praticados por agente público no exercício de suas funções ou a pretexto de exercê-las.",
    "A Lei 9.613/1998 tipifica ocultar ou dissimular a natureza, origem, localização, disposição, movimentação ou propriedade de bens, direitos ou valores provenientes de infração penal.",
    "O art. 33 da Lei 11.343/2006 tipifica diversas condutas relacionadas à circulação ilícita de drogas."
  ],
  "answer": 0,
  "explain": "A lei prevê medidas protetivas de urgência e instrumentos de assistência e proteção."
},
{
  "id": 575,
  "discipline": "Legislação Especial",
  "topic": "ECA — proteção integral",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente eca — proteção integral?",
  "options": [
    "A Lei 11.340/2006 cria mecanismos para coibir e prevenir a violência doméstica e familiar contra a mulher.",
    "A Lei 12.037/2009 disciplina hipóteses de identificação criminal do civilmente identificado.",
    "É meio de obtenção de prova e negócio jurídico processual, nos termos da Lei 12.850/2013.",
    "O Estatuto da Criança e do Adolescente adota a doutrina da proteção integral."
  ],
  "answer": 3,
  "explain": "Crianças e adolescentes são sujeitos de direitos e recebem proteção especial."
},
{
  "id": 576,
  "discipline": "Legislação Especial",
  "topic": "Lei de Tortura",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de lei de tortura.",
  "options": [
    "O art. 35 da Lei de Drogas exige associação de duas ou mais pessoas para o fim de praticar, reiteradamente ou não, crimes previstos nos arts. 33, caput e § 1º, e 34.",
    "A Lei 10.826/2003 disciplina registro, posse e comercialização de armas de fogo e munição, além de definir crimes.",
    "A Lei 9.455/1997 define os crimes de tortura e estabelece consequências penais e funcionais.",
    "A Lei 9.296/1996 regulamenta a interceptação de comunicações telefônicas para prova em investigação criminal e em instrução processual penal."
  ],
  "answer": 2,
  "explain": "A lei prevê modalidades próprias, inclusive tortura-prova, tortura para provocar ação ou omissão criminosa e tortura discriminatória."
},
{
  "id": 577,
  "discipline": "Legislação Especial",
  "topic": "Lavagem de dinheiro",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de lavagem de dinheiro.",
  "options": [
    "A Lei 9.455/1997 define os crimes de tortura e estabelece consequências penais e funcionais.",
    "A Lei 9.613/1998 tipifica ocultar ou dissimular a natureza, origem, localização, disposição, movimentação ou propriedade de bens, direitos ou valores provenientes de infração penal.",
    "O art. 28 da Lei 11.343/2006 prevê medidas aplicáveis a quem adquirir, guardar, tiver em depósito, transportar ou trouxer consigo drogas para consumo pessoal, sem pena privativa de liberdade.",
    "A Lei 13.869/2019 define crimes de abuso de autoridade praticados por agente público no exercício de suas funções ou a pretexto de exercê-las."
  ],
  "answer": 1,
  "explain": "A lei também prevê mecanismos de prevenção e comunicação de operações suspeitas."
},
{
  "id": 578,
  "discipline": "Legislação Especial",
  "topic": "Lei de Interceptação Telefônica",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente lei de interceptação telefônica?",
  "options": [
    "A Lei 9.296/1996 regulamenta a interceptação de comunicações telefônicas para prova em investigação criminal e em instrução processual penal.",
    "A Lei 12.850/2013 define organização criminosa com associação de quatro ou mais pessoas, estruturalmente ordenada e caracterizada pela divisão de tarefas, com objetivo de obter vantagem mediante infrações penais com pena máxima superior a quatro anos ou de caráter transnacional.",
    "A Lei 11.340/2006 cria mecanismos para coibir e prevenir a violência doméstica e familiar contra a mulher.",
    "A Lei 12.037/2009 disciplina hipóteses de identificação criminal do civilmente identificado."
  ],
  "answer": 0,
  "explain": "Exige ordem judicial e os requisitos legais; não é admitida para infração penal punida, no máximo, com detenção."
},
{
  "id": 579,
  "discipline": "Legislação Especial",
  "topic": "Lei de Improbidade Administrativa",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de lei de improbidade administrativa.",
  "options": [
    "A Lei 8.072/1990 dispõe sobre crimes hediondos e equiparados, observada a Constituição.",
    "A Lei 9.613/1998 tipifica ocultar ou dissimular a natureza, origem, localização, disposição, movimentação ou propriedade de bens, direitos ou valores provenientes de infração penal.",
    "O art. 35 da Lei de Drogas exige associação de duas ou mais pessoas para o fim de praticar, reiteradamente ou não, crimes previstos nos arts. 33, caput e § 1º, e 34.",
    "A Lei 8.429/1992, com alterações posteriores, disciplina atos de improbidade administrativa e respectivas sanções."
  ],
  "answer": 3,
  "explain": "A responsabilização exige os elementos subjetivos e objetivos previstos na legislação vigente."
},
{
  "id": 580,
  "discipline": "Legislação Especial",
  "topic": "Identificação criminal",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de identificação criminal.",
  "options": [
    "O art. 28 da Lei 11.343/2006 prevê medidas aplicáveis a quem adquirir, guardar, tiver em depósito, transportar ou trouxer consigo drogas para consumo pessoal, sem pena privativa de liberdade.",
    "A Lei 13.869/2019 define crimes de abuso de autoridade praticados por agente público no exercício de suas funções ou a pretexto de exercê-las.",
    "A Lei 12.037/2009 disciplina hipóteses de identificação criminal do civilmente identificado.",
    "O Estatuto da Criança e do Adolescente adota a doutrina da proteção integral."
  ],
  "answer": 2,
  "explain": "A identificação criminal é excepcional nas hipóteses legais."
},
{
  "id": 581,
  "discipline": "Legislação Especial",
  "topic": "Lei de Drogas — usuário",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente lei de drogas — usuário?",
  "options": [
    "O Estatuto da Criança e do Adolescente adota a doutrina da proteção integral.",
    "O art. 28 da Lei 11.343/2006 prevê medidas aplicáveis a quem adquirir, guardar, tiver em depósito, transportar ou trouxer consigo drogas para consumo pessoal, sem pena privativa de liberdade.",
    "A Lei 8.429/1992, com alterações posteriores, disciplina atos de improbidade administrativa e respectivas sanções.",
    "É meio de obtenção de prova e negócio jurídico processual, nos termos da Lei 12.850/2013."
  ],
  "answer": 1,
  "explain": "As medidas incluem advertência, prestação de serviços à comunidade e medida educativa, observada a legislação e a interpretação vinculante aplicável."
},
{
  "id": 582,
  "discipline": "Legislação Especial",
  "topic": "Lei de Drogas — tráfico",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de lei de drogas — tráfico.",
  "options": [
    "O art. 33 da Lei 11.343/2006 tipifica diversas condutas relacionadas à circulação ilícita de drogas.",
    "O art. 35 da Lei de Drogas exige associação de duas ou mais pessoas para o fim de praticar, reiteradamente ou não, crimes previstos nos arts. 33, caput e § 1º, e 34.",
    "A Lei 10.826/2003 disciplina registro, posse e comercialização de armas de fogo e munição, além de definir crimes.",
    "A Lei 9.296/1996 regulamenta a interceptação de comunicações telefônicas para prova em investigação criminal e em instrução processual penal."
  ],
  "answer": 0,
  "explain": "O tipo contém múltiplos verbos e prevê pena de reclusão e multa."
},
{
  "id": 583,
  "discipline": "Legislação Especial",
  "topic": "Associação para o tráfico",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de associação para o tráfico.",
  "options": [
    "A Lei 13.869/2019 define crimes de abuso de autoridade praticados por agente público no exercício de suas funções ou a pretexto de exercê-las.",
    "A Lei 9.455/1997 define os crimes de tortura e estabelece consequências penais e funcionais.",
    "O art. 28 da Lei 11.343/2006 prevê medidas aplicáveis a quem adquirir, guardar, tiver em depósito, transportar ou trouxer consigo drogas para consumo pessoal, sem pena privativa de liberdade.",
    "O art. 35 da Lei de Drogas exige associação de duas ou mais pessoas para o fim de praticar, reiteradamente ou não, crimes previstos nos arts. 33, caput e § 1º, e 34."
  ],
  "answer": 3,
  "explain": "A estabilidade e permanência são exigidas pela jurisprudência para caracterizar o vínculo associativo."
},
{
  "id": 584,
  "discipline": "Legislação Especial",
  "topic": "Organização criminosa",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente organização criminosa?",
  "options": [
    "A Lei 8.429/1992, com alterações posteriores, disciplina atos de improbidade administrativa e respectivas sanções.",
    "É meio de obtenção de prova e negócio jurídico processual, nos termos da Lei 12.850/2013.",
    "A Lei 12.850/2013 define organização criminosa com associação de quatro ou mais pessoas, estruturalmente ordenada e caracterizada pela divisão de tarefas, com objetivo de obter vantagem mediante infrações penais com pena máxima superior a quatro anos ou de caráter transnacional.",
    "A Lei 11.340/2006 cria mecanismos para coibir e prevenir a violência doméstica e familiar contra a mulher."
  ],
  "answer": 2,
  "explain": "É a definição do art. 1º, § 1º, da Lei 12.850/2013."
},
{
  "id": 585,
  "discipline": "Legislação Especial",
  "topic": "Colaboração premiada",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de colaboração premiada.",
  "options": [
    "A Lei 10.826/2003 disciplina registro, posse e comercialização de armas de fogo e munição, além de definir crimes.",
    "É meio de obtenção de prova e negócio jurídico processual, nos termos da Lei 12.850/2013.",
    "A Lei 9.613/1998 tipifica ocultar ou dissimular a natureza, origem, localização, disposição, movimentação ou propriedade de bens, direitos ou valores provenientes de infração penal.",
    "O art. 33 da Lei 11.343/2006 tipifica diversas condutas relacionadas à circulação ilícita de drogas."
  ],
  "answer": 1,
  "explain": "A colaboração exige voluntariedade e controle judicial de legalidade, regularidade e voluntariedade."
},
{
  "id": 586,
  "discipline": "Legislação Especial",
  "topic": "Abuso de autoridade",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de abuso de autoridade.",
  "options": [
    "A Lei 13.869/2019 define crimes de abuso de autoridade praticados por agente público no exercício de suas funções ou a pretexto de exercê-las.",
    "A Lei 12.037/2009 disciplina hipóteses de identificação criminal do civilmente identificado.",
    "É meio de obtenção de prova e negócio jurídico processual, nos termos da Lei 12.850/2013.",
    "A Lei 9.455/1997 define os crimes de tortura e estabelece consequências penais e funcionais."
  ],
  "answer": 0,
  "explain": "A lei exige finalidade específica prevista no art. 1º, § 1º."
},
{
  "id": 587,
  "discipline": "Legislação Especial",
  "topic": "Crimes hediondos",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente crimes hediondos?",
  "options": [
    "O art. 35 da Lei de Drogas exige associação de duas ou mais pessoas para o fim de praticar, reiteradamente ou não, crimes previstos nos arts. 33, caput e § 1º, e 34.",
    "A Lei 11.340/2006 cria mecanismos para coibir e prevenir a violência doméstica e familiar contra a mulher.",
    "A Lei 8.429/1992, com alterações posteriores, disciplina atos de improbidade administrativa e respectivas sanções.",
    "A Lei 8.072/1990 dispõe sobre crimes hediondos e equiparados, observada a Constituição."
  ],
  "answer": 3,
  "explain": "Tortura, tráfico ilícito de entorpecentes e terrorismo recebem tratamento constitucional equiparado para determinados efeitos."
},
{
  "id": 588,
  "discipline": "Legislação Especial",
  "topic": "Estatuto do Desarmamento",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de estatuto do desarmamento.",
  "options": [
    "A Lei 9.613/1998 tipifica ocultar ou dissimular a natureza, origem, localização, disposição, movimentação ou propriedade de bens, direitos ou valores provenientes de infração penal.",
    "O art. 33 da Lei 11.343/2006 tipifica diversas condutas relacionadas à circulação ilícita de drogas.",
    "A Lei 10.826/2003 disciplina registro, posse e comercialização de armas de fogo e munição, além de definir crimes.",
    "A Lei 13.869/2019 define crimes de abuso de autoridade praticados por agente público no exercício de suas funções ou a pretexto de exercê-las."
  ],
  "answer": 2,
  "explain": "A lei distingue, entre outras figuras, posse irregular e porte ilegal."
},
{
  "id": 589,
  "discipline": "Legislação Especial",
  "topic": "Lei Maria da Penha",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de lei maria da penha.",
  "options": [
    "É meio de obtenção de prova e negócio jurídico processual, nos termos da Lei 12.850/2013.",
    "A Lei 11.340/2006 cria mecanismos para coibir e prevenir a violência doméstica e familiar contra a mulher.",
    "O Estatuto da Criança e do Adolescente adota a doutrina da proteção integral.",
    "A Lei 12.037/2009 disciplina hipóteses de identificação criminal do civilmente identificado."
  ],
  "answer": 1,
  "explain": "A lei prevê medidas protetivas de urgência e instrumentos de assistência e proteção."
},
{
  "id": 590,
  "discipline": "Legislação Especial",
  "topic": "ECA — proteção integral",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente eca — proteção integral?",
  "options": [
    "O Estatuto da Criança e do Adolescente adota a doutrina da proteção integral.",
    "A Lei 9.296/1996 regulamenta a interceptação de comunicações telefônicas para prova em investigação criminal e em instrução processual penal.",
    "O art. 35 da Lei de Drogas exige associação de duas ou mais pessoas para o fim de praticar, reiteradamente ou não, crimes previstos nos arts. 33, caput e § 1º, e 34.",
    "A Lei 10.826/2003 disciplina registro, posse e comercialização de armas de fogo e munição, além de definir crimes."
  ],
  "answer": 0,
  "explain": "Crianças e adolescentes são sujeitos de direitos e recebem proteção especial."
},
{
  "id": 591,
  "discipline": "Legislação Especial",
  "topic": "Lei de Tortura",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de lei de tortura.",
  "options": [
    "O art. 28 da Lei 11.343/2006 prevê medidas aplicáveis a quem adquirir, guardar, tiver em depósito, transportar ou trouxer consigo drogas para consumo pessoal, sem pena privativa de liberdade.",
    "A Lei 13.869/2019 define crimes de abuso de autoridade praticados por agente público no exercício de suas funções ou a pretexto de exercê-las.",
    "A Lei 9.613/1998 tipifica ocultar ou dissimular a natureza, origem, localização, disposição, movimentação ou propriedade de bens, direitos ou valores provenientes de infração penal.",
    "A Lei 9.455/1997 define os crimes de tortura e estabelece consequências penais e funcionais."
  ],
  "answer": 3,
  "explain": "A lei prevê modalidades próprias, inclusive tortura-prova, tortura para provocar ação ou omissão criminosa e tortura discriminatória."
},
{
  "id": 592,
  "discipline": "Legislação Especial",
  "topic": "Lavagem de dinheiro",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de lavagem de dinheiro.",
  "options": [
    "A Lei 11.340/2006 cria mecanismos para coibir e prevenir a violência doméstica e familiar contra a mulher.",
    "A Lei 12.037/2009 disciplina hipóteses de identificação criminal do civilmente identificado.",
    "A Lei 9.613/1998 tipifica ocultar ou dissimular a natureza, origem, localização, disposição, movimentação ou propriedade de bens, direitos ou valores provenientes de infração penal.",
    "A Lei 12.850/2013 define organização criminosa com associação de quatro ou mais pessoas, estruturalmente ordenada e caracterizada pela divisão de tarefas, com objetivo de obter vantagem mediante infrações penais com pena máxima superior a quatro anos ou de caráter transnacional."
  ],
  "answer": 2,
  "explain": "A lei também prevê mecanismos de prevenção e comunicação de operações suspeitas."
},
{
  "id": 593,
  "discipline": "Legislação Especial",
  "topic": "Lei de Interceptação Telefônica",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente lei de interceptação telefônica?",
  "options": [
    "O art. 35 da Lei de Drogas exige associação de duas ou mais pessoas para o fim de praticar, reiteradamente ou não, crimes previstos nos arts. 33, caput e § 1º, e 34.",
    "A Lei 9.296/1996 regulamenta a interceptação de comunicações telefônicas para prova em investigação criminal e em instrução processual penal.",
    "A Lei 8.072/1990 dispõe sobre crimes hediondos e equiparados, observada a Constituição.",
    "A Lei 9.613/1998 tipifica ocultar ou dissimular a natureza, origem, localização, disposição, movimentação ou propriedade de bens, direitos ou valores provenientes de infração penal."
  ],
  "answer": 1,
  "explain": "Exige ordem judicial e os requisitos legais; não é admitida para infração penal punida, no máximo, com detenção."
},
{
  "id": 594,
  "discipline": "Legislação Especial",
  "topic": "Lei de Improbidade Administrativa",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de lei de improbidade administrativa.",
  "options": [
    "A Lei 8.429/1992, com alterações posteriores, disciplina atos de improbidade administrativa e respectivas sanções.",
    "O Estatuto da Criança e do Adolescente adota a doutrina da proteção integral.",
    "O art. 28 da Lei 11.343/2006 prevê medidas aplicáveis a quem adquirir, guardar, tiver em depósito, transportar ou trouxer consigo drogas para consumo pessoal, sem pena privativa de liberdade.",
    "A Lei 13.869/2019 define crimes de abuso de autoridade praticados por agente público no exercício de suas funções ou a pretexto de exercê-las."
  ],
  "answer": 0,
  "explain": "A responsabilização exige os elementos subjetivos e objetivos previstos na legislação vigente."
},
{
  "id": 595,
  "discipline": "Legislação Especial",
  "topic": "Identificação criminal",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de identificação criminal.",
  "options": [
    "A Lei 9.296/1996 regulamenta a interceptação de comunicações telefônicas para prova em investigação criminal e em instrução processual penal.",
    "A Lei 12.850/2013 define organização criminosa com associação de quatro ou mais pessoas, estruturalmente ordenada e caracterizada pela divisão de tarefas, com objetivo de obter vantagem mediante infrações penais com pena máxima superior a quatro anos ou de caráter transnacional.",
    "A Lei 11.340/2006 cria mecanismos para coibir e prevenir a violência doméstica e familiar contra a mulher.",
    "A Lei 12.037/2009 disciplina hipóteses de identificação criminal do civilmente identificado."
  ],
  "answer": 3,
  "explain": "A identificação criminal é excepcional nas hipóteses legais."
},
{
  "id": 596,
  "discipline": "Legislação Especial",
  "topic": "Lei de Drogas — usuário",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente lei de drogas — usuário?",
  "options": [
    "A Lei 10.826/2003 disciplina registro, posse e comercialização de armas de fogo e munição, além de definir crimes.",
    "A Lei 9.296/1996 regulamenta a interceptação de comunicações telefônicas para prova em investigação criminal e em instrução processual penal.",
    "O art. 28 da Lei 11.343/2006 prevê medidas aplicáveis a quem adquirir, guardar, tiver em depósito, transportar ou trouxer consigo drogas para consumo pessoal, sem pena privativa de liberdade.",
    "O art. 35 da Lei de Drogas exige associação de duas ou mais pessoas para o fim de praticar, reiteradamente ou não, crimes previstos nos arts. 33, caput e § 1º, e 34."
  ],
  "answer": 2,
  "explain": "As medidas incluem advertência, prestação de serviços à comunidade e medida educativa, observada a legislação e a interpretação vinculante aplicável."
},
{
  "id": 597,
  "discipline": "Legislação Especial",
  "topic": "Lei de Drogas — tráfico",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de lei de drogas — tráfico.",
  "options": [
    "O art. 28 da Lei 11.343/2006 prevê medidas aplicáveis a quem adquirir, guardar, tiver em depósito, transportar ou trouxer consigo drogas para consumo pessoal, sem pena privativa de liberdade.",
    "O art. 33 da Lei 11.343/2006 tipifica diversas condutas relacionadas à circulação ilícita de drogas.",
    "A Lei 13.869/2019 define crimes de abuso de autoridade praticados por agente público no exercício de suas funções ou a pretexto de exercê-las.",
    "A Lei 9.455/1997 define os crimes de tortura e estabelece consequências penais e funcionais."
  ],
  "answer": 1,
  "explain": "O tipo contém múltiplos verbos e prevê pena de reclusão e multa."
},
{
  "id": 598,
  "discipline": "Legislação Especial",
  "topic": "Associação para o tráfico",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de associação para o tráfico.",
  "options": [
    "O art. 35 da Lei de Drogas exige associação de duas ou mais pessoas para o fim de praticar, reiteradamente ou não, crimes previstos nos arts. 33, caput e § 1º, e 34.",
    "A Lei 11.340/2006 cria mecanismos para coibir e prevenir a violência doméstica e familiar contra a mulher.",
    "A Lei 8.429/1992, com alterações posteriores, disciplina atos de improbidade administrativa e respectivas sanções.",
    "É meio de obtenção de prova e negócio jurídico processual, nos termos da Lei 12.850/2013."
  ],
  "answer": 0,
  "explain": "A estabilidade e permanência são exigidas pela jurisprudência para caracterizar o vínculo associativo."
},
{
  "id": 599,
  "discipline": "Legislação Especial",
  "topic": "Organização criminosa",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente organização criminosa?",
  "options": [
    "A Lei 9.613/1998 tipifica ocultar ou dissimular a natureza, origem, localização, disposição, movimentação ou propriedade de bens, direitos ou valores provenientes de infração penal.",
    "O art. 33 da Lei 11.343/2006 tipifica diversas condutas relacionadas à circulação ilícita de drogas.",
    "A Lei 10.826/2003 disciplina registro, posse e comercialização de armas de fogo e munição, além de definir crimes.",
    "A Lei 12.850/2013 define organização criminosa com associação de quatro ou mais pessoas, estruturalmente ordenada e caracterizada pela divisão de tarefas, com objetivo de obter vantagem mediante infrações penais com pena máxima superior a quatro anos ou de caráter transnacional."
  ],
  "answer": 3,
  "explain": "É a definição do art. 1º, § 1º, da Lei 12.850/2013."
},
{
  "id": 600,
  "discipline": "Legislação Especial",
  "topic": "Colaboração premiada",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de colaboração premiada.",
  "options": [
    "A Lei 13.869/2019 define crimes de abuso de autoridade praticados por agente público no exercício de suas funções ou a pretexto de exercê-las.",
    "A Lei 9.455/1997 define os crimes de tortura e estabelece consequências penais e funcionais.",
    "É meio de obtenção de prova e negócio jurídico processual, nos termos da Lei 12.850/2013.",
    "A Lei 12.037/2009 disciplina hipóteses de identificação criminal do civilmente identificado."
  ],
  "answer": 2,
  "explain": "A colaboração exige voluntariedade e controle judicial de legalidade, regularidade e voluntariedade."
},
{
  "id": 601,
  "discipline": "Legislação Especial",
  "topic": "Abuso de autoridade",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de abuso de autoridade.",
  "options": [
    "A Lei 8.429/1992, com alterações posteriores, disciplina atos de improbidade administrativa e respectivas sanções.",
    "A Lei 13.869/2019 define crimes de abuso de autoridade praticados por agente público no exercício de suas funções ou a pretexto de exercê-las.",
    "O art. 35 da Lei de Drogas exige associação de duas ou mais pessoas para o fim de praticar, reiteradamente ou não, crimes previstos nos arts. 33, caput e § 1º, e 34.",
    "A Lei 11.340/2006 cria mecanismos para coibir e prevenir a violência doméstica e familiar contra a mulher."
  ],
  "answer": 1,
  "explain": "A lei exige finalidade específica prevista no art. 1º, § 1º."
},
{
  "id": 602,
  "discipline": "Legislação Especial",
  "topic": "Crimes hediondos",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente crimes hediondos?",
  "options": [
    "A Lei 8.072/1990 dispõe sobre crimes hediondos e equiparados, observada a Constituição.",
    "A Lei 13.869/2019 define crimes de abuso de autoridade praticados por agente público no exercício de suas funções ou a pretexto de exercê-las.",
    "A Lei 9.613/1998 tipifica ocultar ou dissimular a natureza, origem, localização, disposição, movimentação ou propriedade de bens, direitos ou valores provenientes de infração penal.",
    "O art. 33 da Lei 11.343/2006 tipifica diversas condutas relacionadas à circulação ilícita de drogas."
  ],
  "answer": 0,
  "explain": "Tortura, tráfico ilícito de entorpecentes e terrorismo recebem tratamento constitucional equiparado para determinados efeitos."
},
{
  "id": 603,
  "discipline": "Legislação Especial",
  "topic": "Estatuto do Desarmamento",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de estatuto do desarmamento.",
  "options": [
    "O Estatuto da Criança e do Adolescente adota a doutrina da proteção integral.",
    "A Lei 12.037/2009 disciplina hipóteses de identificação criminal do civilmente identificado.",
    "É meio de obtenção de prova e negócio jurídico processual, nos termos da Lei 12.850/2013.",
    "A Lei 10.826/2003 disciplina registro, posse e comercialização de armas de fogo e munição, além de definir crimes."
  ],
  "answer": 3,
  "explain": "A lei distingue, entre outras figuras, posse irregular e porte ilegal."
},
{
  "id": 604,
  "discipline": "Legislação Especial",
  "topic": "Lei Maria da Penha",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de lei maria da penha.",
  "options": [
    "O art. 35 da Lei de Drogas exige associação de duas ou mais pessoas para o fim de praticar, reiteradamente ou não, crimes previstos nos arts. 33, caput e § 1º, e 34.",
    "A Lei 10.826/2003 disciplina registro, posse e comercialização de armas de fogo e munição, além de definir crimes.",
    "A Lei 11.340/2006 cria mecanismos para coibir e prevenir a violência doméstica e familiar contra a mulher.",
    "A Lei 9.296/1996 regulamenta a interceptação de comunicações telefônicas para prova em investigação criminal e em instrução processual penal."
  ],
  "answer": 2,
  "explain": "A lei prevê medidas protetivas de urgência e instrumentos de assistência e proteção."
},
{
  "id": 605,
  "discipline": "Legislação Especial",
  "topic": "ECA — proteção integral",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente eca — proteção integral?",
  "options": [
    "A Lei 9.613/1998 tipifica ocultar ou dissimular a natureza, origem, localização, disposição, movimentação ou propriedade de bens, direitos ou valores provenientes de infração penal.",
    "O Estatuto da Criança e do Adolescente adota a doutrina da proteção integral.",
    "O art. 28 da Lei 11.343/2006 prevê medidas aplicáveis a quem adquirir, guardar, tiver em depósito, transportar ou trouxer consigo drogas para consumo pessoal, sem pena privativa de liberdade.",
    "A Lei 13.869/2019 define crimes de abuso de autoridade praticados por agente público no exercício de suas funções ou a pretexto de exercê-las."
  ],
  "answer": 1,
  "explain": "Crianças e adolescentes são sujeitos de direitos e recebem proteção especial."
},
{
  "id": 606,
  "discipline": "Legislação Especial",
  "topic": "Lei de Tortura",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de lei de tortura.",
  "options": [
    "A Lei 9.455/1997 define os crimes de tortura e estabelece consequências penais e funcionais.",
    "A Lei 12.850/2013 define organização criminosa com associação de quatro ou mais pessoas, estruturalmente ordenada e caracterizada pela divisão de tarefas, com objetivo de obter vantagem mediante infrações penais com pena máxima superior a quatro anos ou de caráter transnacional.",
    "A Lei 11.340/2006 cria mecanismos para coibir e prevenir a violência doméstica e familiar contra a mulher.",
    "A Lei 12.037/2009 disciplina hipóteses de identificação criminal do civilmente identificado."
  ],
  "answer": 0,
  "explain": "A lei prevê modalidades próprias, inclusive tortura-prova, tortura para provocar ação ou omissão criminosa e tortura discriminatória."
},
{
  "id": 607,
  "discipline": "Legislação Especial",
  "topic": "Lavagem de dinheiro",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de lavagem de dinheiro.",
  "options": [
    "A Lei 8.072/1990 dispõe sobre crimes hediondos e equiparados, observada a Constituição.",
    "A Lei 9.296/1996 regulamenta a interceptação de comunicações telefônicas para prova em investigação criminal e em instrução processual penal.",
    "O art. 35 da Lei de Drogas exige associação de duas ou mais pessoas para o fim de praticar, reiteradamente ou não, crimes previstos nos arts. 33, caput e § 1º, e 34.",
    "A Lei 9.613/1998 tipifica ocultar ou dissimular a natureza, origem, localização, disposição, movimentação ou propriedade de bens, direitos ou valores provenientes de infração penal."
  ],
  "answer": 3,
  "explain": "A lei também prevê mecanismos de prevenção e comunicação de operações suspeitas."
},
{
  "id": 608,
  "discipline": "Legislação Especial",
  "topic": "Lei de Interceptação Telefônica",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente lei de interceptação telefônica?",
  "options": [
    "O art. 28 da Lei 11.343/2006 prevê medidas aplicáveis a quem adquirir, guardar, tiver em depósito, transportar ou trouxer consigo drogas para consumo pessoal, sem pena privativa de liberdade.",
    "A Lei 13.869/2019 define crimes de abuso de autoridade praticados por agente público no exercício de suas funções ou a pretexto de exercê-las.",
    "A Lei 9.296/1996 regulamenta a interceptação de comunicações telefônicas para prova em investigação criminal e em instrução processual penal.",
    "O Estatuto da Criança e do Adolescente adota a doutrina da proteção integral."
  ],
  "answer": 2,
  "explain": "Exige ordem judicial e os requisitos legais; não é admitida para infração penal punida, no máximo, com detenção."
},
{
  "id": 609,
  "discipline": "Legislação Especial",
  "topic": "Lei de Improbidade Administrativa",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de lei de improbidade administrativa.",
  "options": [
    "A Lei 11.340/2006 cria mecanismos para coibir e prevenir a violência doméstica e familiar contra a mulher.",
    "A Lei 8.429/1992, com alterações posteriores, disciplina atos de improbidade administrativa e respectivas sanções.",
    "A Lei 9.296/1996 regulamenta a interceptação de comunicações telefônicas para prova em investigação criminal e em instrução processual penal.",
    "A Lei 12.850/2013 define organização criminosa com associação de quatro ou mais pessoas, estruturalmente ordenada e caracterizada pela divisão de tarefas, com objetivo de obter vantagem mediante infrações penais com pena máxima superior a quatro anos ou de caráter transnacional."
  ],
  "answer": 1,
  "explain": "A responsabilização exige os elementos subjetivos e objetivos previstos na legislação vigente."
},
{
  "id": 610,
  "discipline": "Legislação Especial",
  "topic": "Identificação criminal",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de identificação criminal.",
  "options": [
    "A Lei 12.037/2009 disciplina hipóteses de identificação criminal do civilmente identificado.",
    "O art. 33 da Lei 11.343/2006 tipifica diversas condutas relacionadas à circulação ilícita de drogas.",
    "A Lei 8.072/1990 dispõe sobre crimes hediondos e equiparados, observada a Constituição.",
    "A Lei 9.613/1998 tipifica ocultar ou dissimular a natureza, origem, localização, disposição, movimentação ou propriedade de bens, direitos ou valores provenientes de infração penal."
  ],
  "answer": 0,
  "explain": "A identificação criminal é excepcional nas hipóteses legais."
},
{
  "id": 611,
  "discipline": "Legislação Especial",
  "topic": "Lei de Drogas — usuário",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente lei de drogas — usuário?",
  "options": [
    "A Lei 13.869/2019 define crimes de abuso de autoridade praticados por agente público no exercício de suas funções ou a pretexto de exercê-las.",
    "A Lei 9.455/1997 define os crimes de tortura e estabelece consequências penais e funcionais.",
    "O art. 33 da Lei 11.343/2006 tipifica diversas condutas relacionadas à circulação ilícita de drogas.",
    "O art. 28 da Lei 11.343/2006 prevê medidas aplicáveis a quem adquirir, guardar, tiver em depósito, transportar ou trouxer consigo drogas para consumo pessoal, sem pena privativa de liberdade."
  ],
  "answer": 3,
  "explain": "As medidas incluem advertência, prestação de serviços à comunidade e medida educativa, observada a legislação e a interpretação vinculante aplicável."
},
{
  "id": 612,
  "discipline": "Legislação Especial",
  "topic": "Lei de Drogas — tráfico",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de lei de drogas — tráfico.",
  "options": [
    "A Lei 8.429/1992, com alterações posteriores, disciplina atos de improbidade administrativa e respectivas sanções.",
    "É meio de obtenção de prova e negócio jurídico processual, nos termos da Lei 12.850/2013.",
    "O art. 33 da Lei 11.343/2006 tipifica diversas condutas relacionadas à circulação ilícita de drogas.",
    "A Lei 11.340/2006 cria mecanismos para coibir e prevenir a violência doméstica e familiar contra a mulher."
  ],
  "answer": 2,
  "explain": "O tipo contém múltiplos verbos e prevê pena de reclusão e multa."
},
{
  "id": 613,
  "discipline": "Língua Portuguesa",
  "topic": "Interpretação textual",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente interpretação textual?",
  "options": [
    "É o emprego da palavra em seu sentido literal ou básico.",
    "Artigos, adjetivos, pronomes e numerais concordam com o substantivo a que se referem, conforme as regras gramaticais.",
    "Na voz passiva analítica, o sujeito recebe a ação verbal e a construção normalmente utiliza verbo ser mais particípio.",
    "A compreensão global de um texto exige relacionar informações explícitas e inferências autorizadas pelo contexto."
  ],
  "answer": 3,
  "explain": "A interpretação não pode contrariar o que o texto efetivamente afirma."
},
{
  "id": 614,
  "discipline": "Língua Portuguesa",
  "topic": "Denotação",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de denotação.",
  "options": [
    "A vírgula separa termos e orações segundo a estrutura sintática e os efeitos de sentido, não devendo separar sujeito e verbo em ordem direta.",
    "Sinonímia, antonímia, polissemia e ambiguidade são fenômenos relacionados ao significado.",
    "É o emprego da palavra em seu sentido literal ou básico.",
    "É a relação de sentido e compatibilidade lógica entre as partes do texto."
  ],
  "answer": 2,
  "explain": "O sentido denotativo se opõe ao uso figurado ou conotativo."
},
{
  "id": 615,
  "discipline": "Língua Portuguesa",
  "topic": "Conotação",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de conotação.",
  "options": [
    "Ocorre quando um elemento retoma ou antecipa outro elemento do texto.",
    "É o emprego da palavra em sentido figurado, associado a valores expressivos ou contextuais.",
    "Estuda a relação entre o verbo e seus complementos, inclusive a exigência ou não de preposição.",
    "São orações que exercem função sintática em relação a outra oração ou termo."
  ],
  "answer": 1,
  "explain": "O contexto determina o sentido conotativo."
},
{
  "id": 616,
  "discipline": "Língua Portuguesa",
  "topic": "Coesão referencial",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente coesão referencial?",
  "options": [
    "Ocorre quando um elemento retoma ou antecipa outro elemento do texto.",
    "A posição do pronome oblíquo átono pode ser proclítica, mesoclítica ou enclítica.",
    "A compreensão global de um texto exige relacionar informações explícitas e inferências autorizadas pelo contexto.",
    "Artigos, adjetivos, pronomes e numerais concordam com o substantivo a que se referem, conforme as regras gramaticais."
  ],
  "answer": 0,
  "explain": "Pronomes, expressões nominais e advérbios podem estabelecer referenciação."
},
{
  "id": 617,
  "discipline": "Língua Portuguesa",
  "topic": "Coerência",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de coerência.",
  "options": [
    "A acentuação gráfica segue regras relacionadas à tonicidade e à estrutura das palavras.",
    "Ocorre quando um elemento retoma ou antecipa outro elemento do texto.",
    "A vírgula separa termos e orações segundo a estrutura sintática e os efeitos de sentido, não devendo separar sujeito e verbo em ordem direta.",
    "É a relação de sentido e compatibilidade lógica entre as partes do texto."
  ],
  "answer": 3,
  "explain": "A coerência depende de fatores linguísticos e contextuais."
},
{
  "id": 618,
  "discipline": "Língua Portuguesa",
  "topic": "Concordância verbal",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de concordância verbal.",
  "options": [
    "Estuda a relação entre o verbo e seus complementos, inclusive a exigência ou não de preposição.",
    "São orações que exercem função sintática em relação a outra oração ou termo.",
    "O verbo concorda em número e pessoa com o sujeito, observadas as regras específicas.",
    "É o emprego da palavra em seu sentido literal ou básico."
  ],
  "answer": 2,
  "explain": "A identificação correta do núcleo do sujeito é essencial."
},
{
  "id": 619,
  "discipline": "Língua Portuguesa",
  "topic": "Concordância nominal",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente concordância nominal?",
  "options": [
    "A compreensão global de um texto exige relacionar informações explícitas e inferências autorizadas pelo contexto.",
    "Artigos, adjetivos, pronomes e numerais concordam com o substantivo a que se referem, conforme as regras gramaticais.",
    "É a relação de sentido e compatibilidade lógica entre as partes do texto.",
    "A posição do pronome oblíquo átono pode ser proclítica, mesoclítica ou enclítica."
  ],
  "answer": 1,
  "explain": "A concordância nominal apresenta casos gerais e especiais."
},
{
  "id": 620,
  "discipline": "Língua Portuguesa",
  "topic": "Regência verbal",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de regência verbal.",
  "options": [
    "Estuda a relação entre o verbo e seus complementos, inclusive a exigência ou não de preposição.",
    "É a fusão da preposição a com o artigo feminino a ou com pronomes iniciados por a, conforme o contexto.",
    "A acentuação gráfica segue regras relacionadas à tonicidade e à estrutura das palavras.",
    "Ocorre quando um elemento retoma ou antecipa outro elemento do texto."
  ],
  "answer": 0,
  "explain": "A regência pode alterar o sentido e a correção da frase."
},
{
  "id": 621,
  "discipline": "Língua Portuguesa",
  "topic": "Crase",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de crase.",
  "options": [
    "Na voz passiva analítica, o sujeito recebe a ação verbal e a construção normalmente utiliza verbo ser mais particípio.",
    "É o emprego da palavra em seu sentido literal ou básico.",
    "Artigos, adjetivos, pronomes e numerais concordam com o substantivo a que se referem, conforme as regras gramaticais.",
    "É a fusão da preposição a com o artigo feminino a ou com pronomes iniciados por a, conforme o contexto."
  ],
  "answer": 3,
  "explain": "O acento grave marca a ocorrência da crase."
},
{
  "id": 622,
  "discipline": "Língua Portuguesa",
  "topic": "Pontuação",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente pontuação?",
  "options": [
    "É a relação de sentido e compatibilidade lógica entre as partes do texto.",
    "A posição do pronome oblíquo átono pode ser proclítica, mesoclítica ou enclítica.",
    "A vírgula separa termos e orações segundo a estrutura sintática e os efeitos de sentido, não devendo separar sujeito e verbo em ordem direta.",
    "Sinonímia, antonímia, polissemia e ambiguidade são fenômenos relacionados ao significado."
  ],
  "answer": 2,
  "explain": "A pontuação inadequada pode alterar a interpretação."
},
{
  "id": 623,
  "discipline": "Língua Portuguesa",
  "topic": "Colocação pronominal",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de colocação pronominal.",
  "options": [
    "A acentuação gráfica segue regras relacionadas à tonicidade e à estrutura das palavras.",
    "A posição do pronome oblíquo átono pode ser proclítica, mesoclítica ou enclítica.",
    "É o emprego da palavra em sentido figurado, associado a valores expressivos ou contextuais.",
    "Estuda a relação entre o verbo e seus complementos, inclusive a exigência ou não de preposição."
  ],
  "answer": 1,
  "explain": "A norma-padrão estabelece fatores de atração e restrições."
},
{
  "id": 624,
  "discipline": "Língua Portuguesa",
  "topic": "Voz passiva",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de voz passiva.",
  "options": [
    "Na voz passiva analítica, o sujeito recebe a ação verbal e a construção normalmente utiliza verbo ser mais particípio.",
    "O verbo concorda em número e pessoa com o sujeito, observadas as regras específicas.",
    "A posição do pronome oblíquo átono pode ser proclítica, mesoclítica ou enclítica.",
    "É o emprego da palavra em seu sentido literal ou básico."
  ],
  "answer": 0,
  "explain": "A transformação entre vozes deve preservar o sentido e os tempos verbais."
},
{
  "id": 625,
  "discipline": "Língua Portuguesa",
  "topic": "Orações subordinadas",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente orações subordinadas?",
  "options": [
    "É a fusão da preposição a com o artigo feminino a ou com pronomes iniciados por a, conforme o contexto.",
    "Sinonímia, antonímia, polissemia e ambiguidade são fenômenos relacionados ao significado.",
    "É a relação de sentido e compatibilidade lógica entre as partes do texto.",
    "São orações que exercem função sintática em relação a outra oração ou termo."
  ],
  "answer": 3,
  "explain": "Podem ser substantivas, adjetivas ou adverbiais."
},
{
  "id": 626,
  "discipline": "Língua Portuguesa",
  "topic": "Acentuação",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de acentuação.",
  "options": [
    "É o emprego da palavra em sentido figurado, associado a valores expressivos ou contextuais.",
    "Estuda a relação entre o verbo e seus complementos, inclusive a exigência ou não de preposição.",
    "A acentuação gráfica segue regras relacionadas à tonicidade e à estrutura das palavras.",
    "Na voz passiva analítica, o sujeito recebe a ação verbal e a construção normalmente utiliza verbo ser mais particípio."
  ],
  "answer": 2,
  "explain": "É necessário distinguir oxítonas, paroxítonas, proparoxítonas e casos especiais."
},
{
  "id": 627,
  "discipline": "Língua Portuguesa",
  "topic": "Semântica",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de semântica.",
  "options": [
    "A posição do pronome oblíquo átono pode ser proclítica, mesoclítica ou enclítica.",
    "Sinonímia, antonímia, polissemia e ambiguidade são fenômenos relacionados ao significado.",
    "A compreensão global de um texto exige relacionar informações explícitas e inferências autorizadas pelo contexto.",
    "O verbo concorda em número e pessoa com o sujeito, observadas as regras específicas."
  ],
  "answer": 1,
  "explain": "O contexto é decisivo para determinar o sentido de uma expressão."
},
{
  "id": 628,
  "discipline": "Língua Portuguesa",
  "topic": "Interpretação textual",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente interpretação textual?",
  "options": [
    "A compreensão global de um texto exige relacionar informações explícitas e inferências autorizadas pelo contexto.",
    "É a relação de sentido e compatibilidade lógica entre as partes do texto.",
    "A vírgula separa termos e orações segundo a estrutura sintática e os efeitos de sentido, não devendo separar sujeito e verbo em ordem direta.",
    "Sinonímia, antonímia, polissemia e ambiguidade são fenômenos relacionados ao significado."
  ],
  "answer": 0,
  "explain": "A interpretação não pode contrariar o que o texto efetivamente afirma."
},
{
  "id": 629,
  "discipline": "Língua Portuguesa",
  "topic": "Denotação",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de denotação.",
  "options": [
    "Estuda a relação entre o verbo e seus complementos, inclusive a exigência ou não de preposição.",
    "São orações que exercem função sintática em relação a outra oração ou termo.",
    "Ocorre quando um elemento retoma ou antecipa outro elemento do texto.",
    "É o emprego da palavra em seu sentido literal ou básico."
  ],
  "answer": 3,
  "explain": "O sentido denotativo se opõe ao uso figurado ou conotativo."
},
{
  "id": 630,
  "discipline": "Língua Portuguesa",
  "topic": "Conotação",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de conotação.",
  "options": [
    "A compreensão global de um texto exige relacionar informações explícitas e inferências autorizadas pelo contexto.",
    "Artigos, adjetivos, pronomes e numerais concordam com o substantivo a que se referem, conforme as regras gramaticais.",
    "É o emprego da palavra em sentido figurado, associado a valores expressivos ou contextuais.",
    "A posição do pronome oblíquo átono pode ser proclítica, mesoclítica ou enclítica."
  ],
  "answer": 2,
  "explain": "O contexto determina o sentido conotativo."
},
{
  "id": 631,
  "discipline": "Língua Portuguesa",
  "topic": "Coesão referencial",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente coesão referencial?",
  "options": [
    "A vírgula separa termos e orações segundo a estrutura sintática e os efeitos de sentido, não devendo separar sujeito e verbo em ordem direta.",
    "Ocorre quando um elemento retoma ou antecipa outro elemento do texto.",
    "A acentuação gráfica segue regras relacionadas à tonicidade e à estrutura das palavras.",
    "É a relação de sentido e compatibilidade lógica entre as partes do texto."
  ],
  "answer": 1,
  "explain": "Pronomes, expressões nominais e advérbios podem estabelecer referenciação."
},
{
  "id": 632,
  "discipline": "Língua Portuguesa",
  "topic": "Coerência",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de coerência.",
  "options": [
    "É a relação de sentido e compatibilidade lógica entre as partes do texto.",
    "É o emprego da palavra em seu sentido literal ou básico.",
    "Estuda a relação entre o verbo e seus complementos, inclusive a exigência ou não de preposição.",
    "São orações que exercem função sintática em relação a outra oração ou termo."
  ],
  "answer": 0,
  "explain": "A coerência depende de fatores linguísticos e contextuais."
},
{
  "id": 633,
  "discipline": "Língua Portuguesa",
  "topic": "Concordância verbal",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de concordância verbal.",
  "options": [
    "É a relação de sentido e compatibilidade lógica entre as partes do texto.",
    "A posição do pronome oblíquo átono pode ser proclítica, mesoclítica ou enclítica.",
    "A compreensão global de um texto exige relacionar informações explícitas e inferências autorizadas pelo contexto.",
    "O verbo concorda em número e pessoa com o sujeito, observadas as regras específicas."
  ],
  "answer": 3,
  "explain": "A identificação correta do núcleo do sujeito é essencial."
},
{
  "id": 634,
  "discipline": "Língua Portuguesa",
  "topic": "Concordância nominal",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente concordância nominal?",
  "options": [
    "A acentuação gráfica segue regras relacionadas à tonicidade e à estrutura das palavras.",
    "Ocorre quando um elemento retoma ou antecipa outro elemento do texto.",
    "Artigos, adjetivos, pronomes e numerais concordam com o substantivo a que se referem, conforme as regras gramaticais.",
    "É a fusão da preposição a com o artigo feminino a ou com pronomes iniciados por a, conforme o contexto."
  ],
  "answer": 2,
  "explain": "A concordância nominal apresenta casos gerais e especiais."
},
{
  "id": 635,
  "discipline": "Língua Portuguesa",
  "topic": "Regência verbal",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de regência verbal.",
  "options": [
    "Artigos, adjetivos, pronomes e numerais concordam com o substantivo a que se referem, conforme as regras gramaticais.",
    "Estuda a relação entre o verbo e seus complementos, inclusive a exigência ou não de preposição.",
    "Na voz passiva analítica, o sujeito recebe a ação verbal e a construção normalmente utiliza verbo ser mais particípio.",
    "É o emprego da palavra em seu sentido literal ou básico."
  ],
  "answer": 1,
  "explain": "A regência pode alterar o sentido e a correção da frase."
},
{
  "id": 636,
  "discipline": "Língua Portuguesa",
  "topic": "Crase",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de crase.",
  "options": [
    "É a fusão da preposição a com o artigo feminino a ou com pronomes iniciados por a, conforme o contexto.",
    "Sinonímia, antonímia, polissemia e ambiguidade são fenômenos relacionados ao significado.",
    "É a relação de sentido e compatibilidade lógica entre as partes do texto.",
    "A posição do pronome oblíquo átono pode ser proclítica, mesoclítica ou enclítica."
  ],
  "answer": 0,
  "explain": "O acento grave marca a ocorrência da crase."
},
{
  "id": 637,
  "discipline": "Língua Portuguesa",
  "topic": "Pontuação",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente pontuação?",
  "options": [
    "É o emprego da palavra em sentido figurado, associado a valores expressivos ou contextuais.",
    "Estuda a relação entre o verbo e seus complementos, inclusive a exigência ou não de preposição.",
    "A acentuação gráfica segue regras relacionadas à tonicidade e à estrutura das palavras.",
    "A vírgula separa termos e orações segundo a estrutura sintática e os efeitos de sentido, não devendo separar sujeito e verbo em ordem direta."
  ],
  "answer": 3,
  "explain": "A pontuação inadequada pode alterar a interpretação."
},
{
  "id": 638,
  "discipline": "Língua Portuguesa",
  "topic": "Colocação pronominal",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de colocação pronominal.",
  "options": [
    "Na voz passiva analítica, o sujeito recebe a ação verbal e a construção normalmente utiliza verbo ser mais particípio.",
    "É o emprego da palavra em seu sentido literal ou básico.",
    "A posição do pronome oblíquo átono pode ser proclítica, mesoclítica ou enclítica.",
    "O verbo concorda em número e pessoa com o sujeito, observadas as regras específicas."
  ],
  "answer": 2,
  "explain": "A norma-padrão estabelece fatores de atração e restrições."
},
{
  "id": 639,
  "discipline": "Língua Portuguesa",
  "topic": "Voz passiva",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de voz passiva.",
  "options": [
    "É a relação de sentido e compatibilidade lógica entre as partes do texto.",
    "Na voz passiva analítica, o sujeito recebe a ação verbal e a construção normalmente utiliza verbo ser mais particípio.",
    "É a fusão da preposição a com o artigo feminino a ou com pronomes iniciados por a, conforme o contexto.",
    "Sinonímia, antonímia, polissemia e ambiguidade são fenômenos relacionados ao significado."
  ],
  "answer": 1,
  "explain": "A transformação entre vozes deve preservar o sentido e os tempos verbais."
},
{
  "id": 640,
  "discipline": "Língua Portuguesa",
  "topic": "Orações subordinadas",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente orações subordinadas?",
  "options": [
    "São orações que exercem função sintática em relação a outra oração ou termo.",
    "Na voz passiva analítica, o sujeito recebe a ação verbal e a construção normalmente utiliza verbo ser mais particípio.",
    "É o emprego da palavra em sentido figurado, associado a valores expressivos ou contextuais.",
    "Estuda a relação entre o verbo e seus complementos, inclusive a exigência ou não de preposição."
  ],
  "answer": 0,
  "explain": "Podem ser substantivas, adjetivas ou adverbiais."
},
{
  "id": 641,
  "discipline": "Língua Portuguesa",
  "topic": "Acentuação",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de acentuação.",
  "options": [
    "A compreensão global de um texto exige relacionar informações explícitas e inferências autorizadas pelo contexto.",
    "O verbo concorda em número e pessoa com o sujeito, observadas as regras específicas.",
    "A posição do pronome oblíquo átono pode ser proclítica, mesoclítica ou enclítica.",
    "A acentuação gráfica segue regras relacionadas à tonicidade e à estrutura das palavras."
  ],
  "answer": 3,
  "explain": "É necessário distinguir oxítonas, paroxítonas, proparoxítonas e casos especiais."
},
{
  "id": 642,
  "discipline": "Língua Portuguesa",
  "topic": "Semântica",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de semântica.",
  "options": [
    "É a fusão da preposição a com o artigo feminino a ou com pronomes iniciados por a, conforme o contexto.",
    "A acentuação gráfica segue regras relacionadas à tonicidade e à estrutura das palavras.",
    "Sinonímia, antonímia, polissemia e ambiguidade são fenômenos relacionados ao significado.",
    "Ocorre quando um elemento retoma ou antecipa outro elemento do texto."
  ],
  "answer": 2,
  "explain": "O contexto é decisivo para determinar o sentido de uma expressão."
},
{
  "id": 643,
  "discipline": "Língua Portuguesa",
  "topic": "Interpretação textual",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente interpretação textual?",
  "options": [
    "Ocorre quando um elemento retoma ou antecipa outro elemento do texto.",
    "A compreensão global de um texto exige relacionar informações explícitas e inferências autorizadas pelo contexto.",
    "Estuda a relação entre o verbo e seus complementos, inclusive a exigência ou não de preposição.",
    "São orações que exercem função sintática em relação a outra oração ou termo."
  ],
  "answer": 1,
  "explain": "A interpretação não pode contrariar o que o texto efetivamente afirma."
},
{
  "id": 644,
  "discipline": "Língua Portuguesa",
  "topic": "Denotação",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de denotação.",
  "options": [
    "É o emprego da palavra em seu sentido literal ou básico.",
    "A posição do pronome oblíquo átono pode ser proclítica, mesoclítica ou enclítica.",
    "A compreensão global de um texto exige relacionar informações explícitas e inferências autorizadas pelo contexto.",
    "Artigos, adjetivos, pronomes e numerais concordam com o substantivo a que se referem, conforme as regras gramaticais."
  ],
  "answer": 0,
  "explain": "O sentido denotativo se opõe ao uso figurado ou conotativo."
},
{
  "id": 645,
  "discipline": "Língua Portuguesa",
  "topic": "Conotação",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de conotação.",
  "options": [
    "A acentuação gráfica segue regras relacionadas à tonicidade e à estrutura das palavras.",
    "É a relação de sentido e compatibilidade lógica entre as partes do texto.",
    "A vírgula separa termos e orações segundo a estrutura sintática e os efeitos de sentido, não devendo separar sujeito e verbo em ordem direta.",
    "É o emprego da palavra em sentido figurado, associado a valores expressivos ou contextuais."
  ],
  "answer": 3,
  "explain": "O contexto determina o sentido conotativo."
},
{
  "id": 646,
  "discipline": "Língua Portuguesa",
  "topic": "Coesão referencial",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente coesão referencial?",
  "options": [
    "Estuda a relação entre o verbo e seus complementos, inclusive a exigência ou não de preposição.",
    "São orações que exercem função sintática em relação a outra oração ou termo.",
    "Ocorre quando um elemento retoma ou antecipa outro elemento do texto.",
    "É o emprego da palavra em seu sentido literal ou básico."
  ],
  "answer": 2,
  "explain": "Pronomes, expressões nominais e advérbios podem estabelecer referenciação."
},
{
  "id": 647,
  "discipline": "Língua Portuguesa",
  "topic": "Coerência",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de coerência.",
  "options": [
    "A compreensão global de um texto exige relacionar informações explícitas e inferências autorizadas pelo contexto.",
    "É a relação de sentido e compatibilidade lógica entre as partes do texto.",
    "O verbo concorda em número e pessoa com o sujeito, observadas as regras específicas.",
    "A posição do pronome oblíquo átono pode ser proclítica, mesoclítica ou enclítica."
  ],
  "answer": 1,
  "explain": "A coerência depende de fatores linguísticos e contextuais."
},
{
  "id": 648,
  "discipline": "Língua Portuguesa",
  "topic": "Concordância verbal",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de concordância verbal.",
  "options": [
    "O verbo concorda em número e pessoa com o sujeito, observadas as regras específicas.",
    "É a fusão da preposição a com o artigo feminino a ou com pronomes iniciados por a, conforme o contexto.",
    "A acentuação gráfica segue regras relacionadas à tonicidade e à estrutura das palavras.",
    "Ocorre quando um elemento retoma ou antecipa outro elemento do texto."
  ],
  "answer": 0,
  "explain": "A identificação correta do núcleo do sujeito é essencial."
},
{
  "id": 649,
  "discipline": "Língua Portuguesa",
  "topic": "Concordância nominal",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente concordância nominal?",
  "options": [
    "Na voz passiva analítica, o sujeito recebe a ação verbal e a construção normalmente utiliza verbo ser mais particípio.",
    "É o emprego da palavra em seu sentido literal ou básico.",
    "Estuda a relação entre o verbo e seus complementos, inclusive a exigência ou não de preposição.",
    "Artigos, adjetivos, pronomes e numerais concordam com o substantivo a que se referem, conforme as regras gramaticais."
  ],
  "answer": 3,
  "explain": "A concordância nominal apresenta casos gerais e especiais."
},
{
  "id": 650,
  "discipline": "Língua Portuguesa",
  "topic": "Regência verbal",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de regência verbal.",
  "options": [
    "É a relação de sentido e compatibilidade lógica entre as partes do texto.",
    "A posição do pronome oblíquo átono pode ser proclítica, mesoclítica ou enclítica.",
    "Estuda a relação entre o verbo e seus complementos, inclusive a exigência ou não de preposição.",
    "Sinonímia, antonímia, polissemia e ambiguidade são fenômenos relacionados ao significado."
  ],
  "answer": 2,
  "explain": "A regência pode alterar o sentido e a correção da frase."
},
{
  "id": 651,
  "discipline": "Língua Portuguesa",
  "topic": "Crase",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de crase.",
  "options": [
    "A acentuação gráfica segue regras relacionadas à tonicidade e à estrutura das palavras.",
    "É a fusão da preposição a com o artigo feminino a ou com pronomes iniciados por a, conforme o contexto.",
    "É o emprego da palavra em sentido figurado, associado a valores expressivos ou contextuais.",
    "Estuda a relação entre o verbo e seus complementos, inclusive a exigência ou não de preposição."
  ],
  "answer": 1,
  "explain": "O acento grave marca a ocorrência da crase."
},
{
  "id": 652,
  "discipline": "Língua Portuguesa",
  "topic": "Pontuação",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente pontuação?",
  "options": [
    "A vírgula separa termos e orações segundo a estrutura sintática e os efeitos de sentido, não devendo separar sujeito e verbo em ordem direta.",
    "O verbo concorda em número e pessoa com o sujeito, observadas as regras específicas.",
    "Na voz passiva analítica, o sujeito recebe a ação verbal e a construção normalmente utiliza verbo ser mais particípio.",
    "É o emprego da palavra em seu sentido literal ou básico."
  ],
  "answer": 0,
  "explain": "A pontuação inadequada pode alterar a interpretação."
},
{
  "id": 653,
  "discipline": "Língua Portuguesa",
  "topic": "Colocação pronominal",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de colocação pronominal.",
  "options": [
    "É a fusão da preposição a com o artigo feminino a ou com pronomes iniciados por a, conforme o contexto.",
    "Sinonímia, antonímia, polissemia e ambiguidade são fenômenos relacionados ao significado.",
    "É a relação de sentido e compatibilidade lógica entre as partes do texto.",
    "A posição do pronome oblíquo átono pode ser proclítica, mesoclítica ou enclítica."
  ],
  "answer": 3,
  "explain": "A norma-padrão estabelece fatores de atração e restrições."
},
{
  "id": 654,
  "discipline": "Língua Portuguesa",
  "topic": "Voz passiva",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de voz passiva.",
  "options": [
    "É o emprego da palavra em sentido figurado, associado a valores expressivos ou contextuais.",
    "Estuda a relação entre o verbo e seus complementos, inclusive a exigência ou não de preposição.",
    "Na voz passiva analítica, o sujeito recebe a ação verbal e a construção normalmente utiliza verbo ser mais particípio.",
    "São orações que exercem função sintática em relação a outra oração ou termo."
  ],
  "answer": 2,
  "explain": "A transformação entre vozes deve preservar o sentido e os tempos verbais."
},
{
  "id": 655,
  "discipline": "Língua Portuguesa",
  "topic": "Orações subordinadas",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente orações subordinadas?",
  "options": [
    "A posição do pronome oblíquo átono pode ser proclítica, mesoclítica ou enclítica.",
    "São orações que exercem função sintática em relação a outra oração ou termo.",
    "A compreensão global de um texto exige relacionar informações explícitas e inferências autorizadas pelo contexto.",
    "O verbo concorda em número e pessoa com o sujeito, observadas as regras específicas."
  ],
  "answer": 1,
  "explain": "Podem ser substantivas, adjetivas ou adverbiais."
},
{
  "id": 656,
  "discipline": "Língua Portuguesa",
  "topic": "Acentuação",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de acentuação.",
  "options": [
    "A acentuação gráfica segue regras relacionadas à tonicidade e à estrutura das palavras.",
    "Ocorre quando um elemento retoma ou antecipa outro elemento do texto.",
    "É a fusão da preposição a com o artigo feminino a ou com pronomes iniciados por a, conforme o contexto.",
    "Sinonímia, antonímia, polissemia e ambiguidade são fenômenos relacionados ao significado."
  ],
  "answer": 0,
  "explain": "É necessário distinguir oxítonas, paroxítonas, proparoxítonas e casos especiais."
},
{
  "id": 657,
  "discipline": "Língua Portuguesa",
  "topic": "Semântica",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de semântica.",
  "options": [
    "Artigos, adjetivos, pronomes e numerais concordam com o substantivo a que se referem, conforme as regras gramaticais.",
    "Na voz passiva analítica, o sujeito recebe a ação verbal e a construção normalmente utiliza verbo ser mais particípio.",
    "É o emprego da palavra em sentido figurado, associado a valores expressivos ou contextuais.",
    "Sinonímia, antonímia, polissemia e ambiguidade são fenômenos relacionados ao significado."
  ],
  "answer": 3,
  "explain": "O contexto é decisivo para determinar o sentido de uma expressão."
},
{
  "id": 658,
  "discipline": "Língua Portuguesa",
  "topic": "Interpretação textual",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente interpretação textual?",
  "options": [
    "É o emprego da palavra em seu sentido literal ou básico.",
    "Artigos, adjetivos, pronomes e numerais concordam com o substantivo a que se referem, conforme as regras gramaticais.",
    "A compreensão global de um texto exige relacionar informações explícitas e inferências autorizadas pelo contexto.",
    "A posição do pronome oblíquo átono pode ser proclítica, mesoclítica ou enclítica."
  ],
  "answer": 2,
  "explain": "A interpretação não pode contrariar o que o texto efetivamente afirma."
},
{
  "id": 659,
  "discipline": "Língua Portuguesa",
  "topic": "Denotação",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de denotação.",
  "options": [
    "A vírgula separa termos e orações segundo a estrutura sintática e os efeitos de sentido, não devendo separar sujeito e verbo em ordem direta.",
    "É o emprego da palavra em seu sentido literal ou básico.",
    "A acentuação gráfica segue regras relacionadas à tonicidade e à estrutura das palavras.",
    "É a relação de sentido e compatibilidade lógica entre as partes do texto."
  ],
  "answer": 1,
  "explain": "O sentido denotativo se opõe ao uso figurado ou conotativo."
},
{
  "id": 660,
  "discipline": "Língua Portuguesa",
  "topic": "Conotação",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de conotação.",
  "options": [
    "É o emprego da palavra em sentido figurado, associado a valores expressivos ou contextuais.",
    "É o emprego da palavra em seu sentido literal ou básico.",
    "Estuda a relação entre o verbo e seus complementos, inclusive a exigência ou não de preposição.",
    "São orações que exercem função sintática em relação a outra oração ou termo."
  ],
  "answer": 0,
  "explain": "O contexto determina o sentido conotativo."
},
{
  "id": 661,
  "discipline": "Língua Portuguesa",
  "topic": "Coesão referencial",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente coesão referencial?",
  "options": [
    "O verbo concorda em número e pessoa com o sujeito, observadas as regras específicas.",
    "A posição do pronome oblíquo átono pode ser proclítica, mesoclítica ou enclítica.",
    "A compreensão global de um texto exige relacionar informações explícitas e inferências autorizadas pelo contexto.",
    "Ocorre quando um elemento retoma ou antecipa outro elemento do texto."
  ],
  "answer": 3,
  "explain": "Pronomes, expressões nominais e advérbios podem estabelecer referenciação."
},
{
  "id": 662,
  "discipline": "Língua Portuguesa",
  "topic": "Coerência",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de coerência.",
  "options": [
    "A acentuação gráfica segue regras relacionadas à tonicidade e à estrutura das palavras.",
    "Ocorre quando um elemento retoma ou antecipa outro elemento do texto.",
    "É a relação de sentido e compatibilidade lógica entre as partes do texto.",
    "É a fusão da preposição a com o artigo feminino a ou com pronomes iniciados por a, conforme o contexto."
  ],
  "answer": 2,
  "explain": "A coerência depende de fatores linguísticos e contextuais."
},
{
  "id": 663,
  "discipline": "Língua Portuguesa",
  "topic": "Concordância verbal",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de concordância verbal.",
  "options": [
    "Estuda a relação entre o verbo e seus complementos, inclusive a exigência ou não de preposição.",
    "O verbo concorda em número e pessoa com o sujeito, observadas as regras específicas.",
    "Na voz passiva analítica, o sujeito recebe a ação verbal e a construção normalmente utiliza verbo ser mais particípio.",
    "É o emprego da palavra em seu sentido literal ou básico."
  ],
  "answer": 1,
  "explain": "A identificação correta do núcleo do sujeito é essencial."
},
{
  "id": 664,
  "discipline": "Língua Portuguesa",
  "topic": "Concordância nominal",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente concordância nominal?",
  "options": [
    "Artigos, adjetivos, pronomes e numerais concordam com o substantivo a que se referem, conforme as regras gramaticais.",
    "Sinonímia, antonímia, polissemia e ambiguidade são fenômenos relacionados ao significado.",
    "É a relação de sentido e compatibilidade lógica entre as partes do texto.",
    "A posição do pronome oblíquo átono pode ser proclítica, mesoclítica ou enclítica."
  ],
  "answer": 0,
  "explain": "A concordância nominal apresenta casos gerais e especiais."
},
{
  "id": 665,
  "discipline": "Língua Portuguesa",
  "topic": "Regência verbal",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de regência verbal.",
  "options": [
    "É o emprego da palavra em sentido figurado, associado a valores expressivos ou contextuais.",
    "É a fusão da preposição a com o artigo feminino a ou com pronomes iniciados por a, conforme o contexto.",
    "A acentuação gráfica segue regras relacionadas à tonicidade e à estrutura das palavras.",
    "Estuda a relação entre o verbo e seus complementos, inclusive a exigência ou não de preposição."
  ],
  "answer": 3,
  "explain": "A regência pode alterar o sentido e a correção da frase."
},
{
  "id": 666,
  "discipline": "Língua Portuguesa",
  "topic": "Crase",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de crase.",
  "options": [
    "Na voz passiva analítica, o sujeito recebe a ação verbal e a construção normalmente utiliza verbo ser mais particípio.",
    "É o emprego da palavra em seu sentido literal ou básico.",
    "É a fusão da preposição a com o artigo feminino a ou com pronomes iniciados por a, conforme o contexto.",
    "O verbo concorda em número e pessoa com o sujeito, observadas as regras específicas."
  ],
  "answer": 2,
  "explain": "O acento grave marca a ocorrência da crase."
},
{
  "id": 667,
  "discipline": "Língua Portuguesa",
  "topic": "Pontuação",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente pontuação?",
  "options": [
    "É a relação de sentido e compatibilidade lógica entre as partes do texto.",
    "A vírgula separa termos e orações segundo a estrutura sintática e os efeitos de sentido, não devendo separar sujeito e verbo em ordem direta.",
    "É a fusão da preposição a com o artigo feminino a ou com pronomes iniciados por a, conforme o contexto.",
    "Sinonímia, antonímia, polissemia e ambiguidade são fenômenos relacionados ao significado."
  ],
  "answer": 1,
  "explain": "A pontuação inadequada pode alterar a interpretação."
},
{
  "id": 668,
  "discipline": "Língua Portuguesa",
  "topic": "Colocação pronominal",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de colocação pronominal.",
  "options": [
    "A posição do pronome oblíquo átono pode ser proclítica, mesoclítica ou enclítica.",
    "São orações que exercem função sintática em relação a outra oração ou termo.",
    "É o emprego da palavra em sentido figurado, associado a valores expressivos ou contextuais.",
    "Estuda a relação entre o verbo e seus complementos, inclusive a exigência ou não de preposição."
  ],
  "answer": 0,
  "explain": "A norma-padrão estabelece fatores de atração e restrições."
},
{
  "id": 669,
  "discipline": "Língua Portuguesa",
  "topic": "Voz passiva",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de voz passiva.",
  "options": [
    "A compreensão global de um texto exige relacionar informações explícitas e inferências autorizadas pelo contexto.",
    "O verbo concorda em número e pessoa com o sujeito, observadas as regras específicas.",
    "A posição do pronome oblíquo átono pode ser proclítica, mesoclítica ou enclítica.",
    "Na voz passiva analítica, o sujeito recebe a ação verbal e a construção normalmente utiliza verbo ser mais particípio."
  ],
  "answer": 3,
  "explain": "A transformação entre vozes deve preservar o sentido e os tempos verbais."
},
{
  "id": 670,
  "discipline": "Língua Portuguesa",
  "topic": "Orações subordinadas",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente orações subordinadas?",
  "options": [
    "É a fusão da preposição a com o artigo feminino a ou com pronomes iniciados por a, conforme o contexto.",
    "Sinonímia, antonímia, polissemia e ambiguidade são fenômenos relacionados ao significado.",
    "São orações que exercem função sintática em relação a outra oração ou termo.",
    "Ocorre quando um elemento retoma ou antecipa outro elemento do texto."
  ],
  "answer": 2,
  "explain": "Podem ser substantivas, adjetivas ou adverbiais."
},
{
  "id": 671,
  "discipline": "Língua Portuguesa",
  "topic": "Acentuação",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de acentuação.",
  "options": [
    "É o emprego da palavra em sentido figurado, associado a valores expressivos ou contextuais.",
    "A acentuação gráfica segue regras relacionadas à tonicidade e à estrutura das palavras.",
    "Artigos, adjetivos, pronomes e numerais concordam com o substantivo a que se referem, conforme as regras gramaticais.",
    "Na voz passiva analítica, o sujeito recebe a ação verbal e a construção normalmente utiliza verbo ser mais particípio."
  ],
  "answer": 1,
  "explain": "É necessário distinguir oxítonas, paroxítonas, proparoxítonas e casos especiais."
},
{
  "id": 672,
  "discipline": "Língua Portuguesa",
  "topic": "Semântica",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de semântica.",
  "options": [
    "Sinonímia, antonímia, polissemia e ambiguidade são fenômenos relacionados ao significado.",
    "A vírgula separa termos e orações segundo a estrutura sintática e os efeitos de sentido, não devendo separar sujeito e verbo em ordem direta.",
    "A compreensão global de um texto exige relacionar informações explícitas e inferências autorizadas pelo contexto.",
    "O verbo concorda em número e pessoa com o sujeito, observadas as regras específicas."
  ],
  "answer": 0,
  "explain": "O contexto é decisivo para determinar o sentido de uma expressão."
},
{
  "id": 673,
  "discipline": "Língua Portuguesa",
  "topic": "Interpretação textual",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente interpretação textual?",
  "options": [
    "A acentuação gráfica segue regras relacionadas à tonicidade e à estrutura das palavras.",
    "É a relação de sentido e compatibilidade lógica entre as partes do texto.",
    "A vírgula separa termos e orações segundo a estrutura sintática e os efeitos de sentido, não devendo separar sujeito e verbo em ordem direta.",
    "A compreensão global de um texto exige relacionar informações explícitas e inferências autorizadas pelo contexto."
  ],
  "answer": 3,
  "explain": "A interpretação não pode contrariar o que o texto efetivamente afirma."
},
{
  "id": 674,
  "discipline": "Língua Portuguesa",
  "topic": "Denotação",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de denotação.",
  "options": [
    "Estuda a relação entre o verbo e seus complementos, inclusive a exigência ou não de preposição.",
    "São orações que exercem função sintática em relação a outra oração ou termo.",
    "É o emprego da palavra em seu sentido literal ou básico.",
    "É o emprego da palavra em sentido figurado, associado a valores expressivos ou contextuais."
  ],
  "answer": 2,
  "explain": "O sentido denotativo se opõe ao uso figurado ou conotativo."
},
{
  "id": 675,
  "discipline": "Língua Portuguesa",
  "topic": "Conotação",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de conotação.",
  "options": [
    "A compreensão global de um texto exige relacionar informações explícitas e inferências autorizadas pelo contexto.",
    "É o emprego da palavra em sentido figurado, associado a valores expressivos ou contextuais.",
    "O verbo concorda em número e pessoa com o sujeito, observadas as regras específicas.",
    "A posição do pronome oblíquo átono pode ser proclítica, mesoclítica ou enclítica."
  ],
  "answer": 1,
  "explain": "O contexto determina o sentido conotativo."
},
{
  "id": 676,
  "discipline": "Língua Portuguesa",
  "topic": "Coesão referencial",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente coesão referencial?",
  "options": [
    "Ocorre quando um elemento retoma ou antecipa outro elemento do texto.",
    "É a fusão da preposição a com o artigo feminino a ou com pronomes iniciados por a, conforme o contexto.",
    "A acentuação gráfica segue regras relacionadas à tonicidade e à estrutura das palavras.",
    "É a relação de sentido e compatibilidade lógica entre as partes do texto."
  ],
  "answer": 0,
  "explain": "Pronomes, expressões nominais e advérbios podem estabelecer referenciação."
},
{
  "id": 677,
  "discipline": "Língua Portuguesa",
  "topic": "Coerência",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de coerência.",
  "options": [
    "Na voz passiva analítica, o sujeito recebe a ação verbal e a construção normalmente utiliza verbo ser mais particípio.",
    "É o emprego da palavra em seu sentido literal ou básico.",
    "Estuda a relação entre o verbo e seus complementos, inclusive a exigência ou não de preposição.",
    "É a relação de sentido e compatibilidade lógica entre as partes do texto."
  ],
  "answer": 3,
  "explain": "A coerência depende de fatores linguísticos e contextuais."
},
{
  "id": 678,
  "discipline": "Língua Portuguesa",
  "topic": "Concordância verbal",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de concordância verbal.",
  "options": [
    "É a relação de sentido e compatibilidade lógica entre as partes do texto.",
    "A posição do pronome oblíquo átono pode ser proclítica, mesoclítica ou enclítica.",
    "O verbo concorda em número e pessoa com o sujeito, observadas as regras específicas.",
    "Sinonímia, antonímia, polissemia e ambiguidade são fenômenos relacionados ao significado."
  ],
  "answer": 2,
  "explain": "A identificação correta do núcleo do sujeito é essencial."
},
{
  "id": 679,
  "discipline": "Língua Portuguesa",
  "topic": "Concordância nominal",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente concordância nominal?",
  "options": [
    "A acentuação gráfica segue regras relacionadas à tonicidade e à estrutura das palavras.",
    "Artigos, adjetivos, pronomes e numerais concordam com o substantivo a que se referem, conforme as regras gramaticais.",
    "É o emprego da palavra em sentido figurado, associado a valores expressivos ou contextuais.",
    "É a fusão da preposição a com o artigo feminino a ou com pronomes iniciados por a, conforme o contexto."
  ],
  "answer": 1,
  "explain": "A concordância nominal apresenta casos gerais e especiais."
},
{
  "id": 680,
  "discipline": "Língua Portuguesa",
  "topic": "Regência verbal",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de regência verbal.",
  "options": [
    "Estuda a relação entre o verbo e seus complementos, inclusive a exigência ou não de preposição.",
    "O verbo concorda em número e pessoa com o sujeito, observadas as regras específicas.",
    "Na voz passiva analítica, o sujeito recebe a ação verbal e a construção normalmente utiliza verbo ser mais particípio.",
    "É o emprego da palavra em seu sentido literal ou básico."
  ],
  "answer": 0,
  "explain": "A regência pode alterar o sentido e a correção da frase."
},
{
  "id": 681,
  "discipline": "Língua Portuguesa",
  "topic": "Crase",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de crase.",
  "options": [
    "A vírgula separa termos e orações segundo a estrutura sintática e os efeitos de sentido, não devendo separar sujeito e verbo em ordem direta.",
    "Sinonímia, antonímia, polissemia e ambiguidade são fenômenos relacionados ao significado.",
    "É a relação de sentido e compatibilidade lógica entre as partes do texto.",
    "É a fusão da preposição a com o artigo feminino a ou com pronomes iniciados por a, conforme o contexto."
  ],
  "answer": 3,
  "explain": "O acento grave marca a ocorrência da crase."
},
{
  "id": 682,
  "discipline": "Língua Portuguesa",
  "topic": "Pontuação",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente pontuação?",
  "options": [
    "É o emprego da palavra em sentido figurado, associado a valores expressivos ou contextuais.",
    "Estuda a relação entre o verbo e seus complementos, inclusive a exigência ou não de preposição.",
    "A vírgula separa termos e orações segundo a estrutura sintática e os efeitos de sentido, não devendo separar sujeito e verbo em ordem direta.",
    "São orações que exercem função sintática em relação a outra oração ou termo."
  ],
  "answer": 2,
  "explain": "A pontuação inadequada pode alterar a interpretação."
},
{
  "id": 683,
  "discipline": "Língua Portuguesa",
  "topic": "Colocação pronominal",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de colocação pronominal.",
  "options": [
    "Na voz passiva analítica, o sujeito recebe a ação verbal e a construção normalmente utiliza verbo ser mais particípio.",
    "A posição do pronome oblíquo átono pode ser proclítica, mesoclítica ou enclítica.",
    "A compreensão global de um texto exige relacionar informações explícitas e inferências autorizadas pelo contexto.",
    "O verbo concorda em número e pessoa com o sujeito, observadas as regras específicas."
  ],
  "answer": 1,
  "explain": "A norma-padrão estabelece fatores de atração e restrições."
},
{
  "id": 684,
  "discipline": "Língua Portuguesa",
  "topic": "Voz passiva",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de voz passiva.",
  "options": [
    "Na voz passiva analítica, o sujeito recebe a ação verbal e a construção normalmente utiliza verbo ser mais particípio.",
    "Ocorre quando um elemento retoma ou antecipa outro elemento do texto.",
    "É a fusão da preposição a com o artigo feminino a ou com pronomes iniciados por a, conforme o contexto.",
    "Sinonímia, antonímia, polissemia e ambiguidade são fenômenos relacionados ao significado."
  ],
  "answer": 0,
  "explain": "A transformação entre vozes deve preservar o sentido e os tempos verbais."
},
{
  "id": 685,
  "discipline": "Língua Portuguesa",
  "topic": "Orações subordinadas",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente orações subordinadas?",
  "options": [
    "Artigos, adjetivos, pronomes e numerais concordam com o substantivo a que se referem, conforme as regras gramaticais.",
    "Na voz passiva analítica, o sujeito recebe a ação verbal e a construção normalmente utiliza verbo ser mais particípio.",
    "É o emprego da palavra em sentido figurado, associado a valores expressivos ou contextuais.",
    "São orações que exercem função sintática em relação a outra oração ou termo."
  ],
  "answer": 3,
  "explain": "Podem ser substantivas, adjetivas ou adverbiais."
},
{
  "id": 686,
  "discipline": "Língua Portuguesa",
  "topic": "Acentuação",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de acentuação.",
  "options": [
    "A compreensão global de um texto exige relacionar informações explícitas e inferências autorizadas pelo contexto.",
    "O verbo concorda em número e pessoa com o sujeito, observadas as regras específicas.",
    "A acentuação gráfica segue regras relacionadas à tonicidade e à estrutura das palavras.",
    "A vírgula separa termos e orações segundo a estrutura sintática e os efeitos de sentido, não devendo separar sujeito e verbo em ordem direta."
  ],
  "answer": 2,
  "explain": "É necessário distinguir oxítonas, paroxítonas, proparoxítonas e casos especiais."
},
{
  "id": 687,
  "discipline": "Língua Portuguesa",
  "topic": "Semântica",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de semântica.",
  "options": [
    "É a fusão da preposição a com o artigo feminino a ou com pronomes iniciados por a, conforme o contexto.",
    "Sinonímia, antonímia, polissemia e ambiguidade são fenômenos relacionados ao significado.",
    "São orações que exercem função sintática em relação a outra oração ou termo.",
    "Ocorre quando um elemento retoma ou antecipa outro elemento do texto."
  ],
  "answer": 1,
  "explain": "O contexto é decisivo para determinar o sentido de uma expressão."
},
{
  "id": 688,
  "discipline": "Língua Portuguesa",
  "topic": "Interpretação textual",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente interpretação textual?",
  "options": [
    "A compreensão global de um texto exige relacionar informações explícitas e inferências autorizadas pelo contexto.",
    "É o emprego da palavra em sentido figurado, associado a valores expressivos ou contextuais.",
    "Estuda a relação entre o verbo e seus complementos, inclusive a exigência ou não de preposição.",
    "São orações que exercem função sintática em relação a outra oração ou termo."
  ],
  "answer": 0,
  "explain": "A interpretação não pode contrariar o que o texto efetivamente afirma."
},
{
  "id": 689,
  "discipline": "Língua Portuguesa",
  "topic": "Denotação",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de denotação.",
  "options": [
    "O verbo concorda em número e pessoa com o sujeito, observadas as regras específicas.",
    "A posição do pronome oblíquo átono pode ser proclítica, mesoclítica ou enclítica.",
    "A compreensão global de um texto exige relacionar informações explícitas e inferências autorizadas pelo contexto.",
    "É o emprego da palavra em seu sentido literal ou básico."
  ],
  "answer": 3,
  "explain": "O sentido denotativo se opõe ao uso figurado ou conotativo."
},
{
  "id": 690,
  "discipline": "Língua Portuguesa",
  "topic": "Conotação",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de conotação.",
  "options": [
    "A acentuação gráfica segue regras relacionadas à tonicidade e à estrutura das palavras.",
    "É a relação de sentido e compatibilidade lógica entre as partes do texto.",
    "É o emprego da palavra em sentido figurado, associado a valores expressivos ou contextuais.",
    "É a fusão da preposição a com o artigo feminino a ou com pronomes iniciados por a, conforme o contexto."
  ],
  "answer": 2,
  "explain": "O contexto determina o sentido conotativo."
},
{
  "id": 691,
  "discipline": "Língua Portuguesa",
  "topic": "Coesão referencial",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente coesão referencial?",
  "options": [
    "Estuda a relação entre o verbo e seus complementos, inclusive a exigência ou não de preposição.",
    "Ocorre quando um elemento retoma ou antecipa outro elemento do texto.",
    "Na voz passiva analítica, o sujeito recebe a ação verbal e a construção normalmente utiliza verbo ser mais particípio.",
    "É o emprego da palavra em seu sentido literal ou básico."
  ],
  "answer": 1,
  "explain": "Pronomes, expressões nominais e advérbios podem estabelecer referenciação."
},
{
  "id": 692,
  "discipline": "Língua Portuguesa",
  "topic": "Coerência",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de coerência.",
  "options": [
    "É a relação de sentido e compatibilidade lógica entre as partes do texto.",
    "Sinonímia, antonímia, polissemia e ambiguidade são fenômenos relacionados ao significado.",
    "O verbo concorda em número e pessoa com o sujeito, observadas as regras específicas.",
    "A posição do pronome oblíquo átono pode ser proclítica, mesoclítica ou enclítica."
  ],
  "answer": 0,
  "explain": "A coerência depende de fatores linguísticos e contextuais."
},
{
  "id": 693,
  "discipline": "Língua Portuguesa",
  "topic": "Concordância verbal",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de concordância verbal.",
  "options": [
    "É o emprego da palavra em sentido figurado, associado a valores expressivos ou contextuais.",
    "É a fusão da preposição a com o artigo feminino a ou com pronomes iniciados por a, conforme o contexto.",
    "A acentuação gráfica segue regras relacionadas à tonicidade e à estrutura das palavras.",
    "O verbo concorda em número e pessoa com o sujeito, observadas as regras específicas."
  ],
  "answer": 3,
  "explain": "A identificação correta do núcleo do sujeito é essencial."
},
{
  "id": 694,
  "discipline": "Língua Portuguesa",
  "topic": "Concordância nominal",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente concordância nominal?",
  "options": [
    "Na voz passiva analítica, o sujeito recebe a ação verbal e a construção normalmente utiliza verbo ser mais particípio.",
    "É o emprego da palavra em seu sentido literal ou básico.",
    "Artigos, adjetivos, pronomes e numerais concordam com o substantivo a que se referem, conforme as regras gramaticais.",
    "O verbo concorda em número e pessoa com o sujeito, observadas as regras específicas."
  ],
  "answer": 2,
  "explain": "A concordância nominal apresenta casos gerais e especiais."
},
{
  "id": 695,
  "discipline": "Língua Portuguesa",
  "topic": "Regência verbal",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de regência verbal.",
  "options": [
    "É a relação de sentido e compatibilidade lógica entre as partes do texto.",
    "Estuda a relação entre o verbo e seus complementos, inclusive a exigência ou não de preposição.",
    "A vírgula separa termos e orações segundo a estrutura sintática e os efeitos de sentido, não devendo separar sujeito e verbo em ordem direta.",
    "Sinonímia, antonímia, polissemia e ambiguidade são fenômenos relacionados ao significado."
  ],
  "answer": 1,
  "explain": "A regência pode alterar o sentido e a correção da frase."
},
{
  "id": 696,
  "discipline": "Língua Portuguesa",
  "topic": "Crase",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de crase.",
  "options": [
    "É a fusão da preposição a com o artigo feminino a ou com pronomes iniciados por a, conforme o contexto.",
    "São orações que exercem função sintática em relação a outra oração ou termo.",
    "É o emprego da palavra em sentido figurado, associado a valores expressivos ou contextuais.",
    "Estuda a relação entre o verbo e seus complementos, inclusive a exigência ou não de preposição."
  ],
  "answer": 0,
  "explain": "O acento grave marca a ocorrência da crase."
},
{
  "id": 697,
  "discipline": "Língua Portuguesa",
  "topic": "Pontuação",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente pontuação?",
  "options": [
    "A compreensão global de um texto exige relacionar informações explícitas e inferências autorizadas pelo contexto.",
    "O verbo concorda em número e pessoa com o sujeito, observadas as regras específicas.",
    "Na voz passiva analítica, o sujeito recebe a ação verbal e a construção normalmente utiliza verbo ser mais particípio.",
    "A vírgula separa termos e orações segundo a estrutura sintática e os efeitos de sentido, não devendo separar sujeito e verbo em ordem direta."
  ],
  "answer": 3,
  "explain": "A pontuação inadequada pode alterar a interpretação."
},
{
  "id": 698,
  "discipline": "Língua Portuguesa",
  "topic": "Colocação pronominal",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de colocação pronominal.",
  "options": [
    "É a fusão da preposição a com o artigo feminino a ou com pronomes iniciados por a, conforme o contexto.",
    "Sinonímia, antonímia, polissemia e ambiguidade são fenômenos relacionados ao significado.",
    "A posição do pronome oblíquo átono pode ser proclítica, mesoclítica ou enclítica.",
    "Ocorre quando um elemento retoma ou antecipa outro elemento do texto."
  ],
  "answer": 2,
  "explain": "A norma-padrão estabelece fatores de atração e restrições."
},
{
  "id": 699,
  "discipline": "Língua Portuguesa",
  "topic": "Voz passiva",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de voz passiva.",
  "options": [
    "É o emprego da palavra em sentido figurado, associado a valores expressivos ou contextuais.",
    "Na voz passiva analítica, o sujeito recebe a ação verbal e a construção normalmente utiliza verbo ser mais particípio.",
    "Artigos, adjetivos, pronomes e numerais concordam com o substantivo a que se referem, conforme as regras gramaticais.",
    "São orações que exercem função sintática em relação a outra oração ou termo."
  ],
  "answer": 1,
  "explain": "A transformação entre vozes deve preservar o sentido e os tempos verbais."
},
{
  "id": 700,
  "discipline": "Língua Portuguesa",
  "topic": "Orações subordinadas",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente orações subordinadas?",
  "options": [
    "São orações que exercem função sintática em relação a outra oração ou termo.",
    "A vírgula separa termos e orações segundo a estrutura sintática e os efeitos de sentido, não devendo separar sujeito e verbo em ordem direta.",
    "A compreensão global de um texto exige relacionar informações explícitas e inferências autorizadas pelo contexto.",
    "O verbo concorda em número e pessoa com o sujeito, observadas as regras específicas."
  ],
  "answer": 0,
  "explain": "Podem ser substantivas, adjetivas ou adverbiais."
},
{
  "id": 701,
  "discipline": "Língua Portuguesa",
  "topic": "Acentuação",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de acentuação.",
  "options": [
    "São orações que exercem função sintática em relação a outra oração ou termo.",
    "Ocorre quando um elemento retoma ou antecipa outro elemento do texto.",
    "É a fusão da preposição a com o artigo feminino a ou com pronomes iniciados por a, conforme o contexto.",
    "A acentuação gráfica segue regras relacionadas à tonicidade e à estrutura das palavras."
  ],
  "answer": 3,
  "explain": "É necessário distinguir oxítonas, paroxítonas, proparoxítonas e casos especiais."
},
{
  "id": 702,
  "discipline": "Língua Portuguesa",
  "topic": "Semântica",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de semântica.",
  "options": [
    "Artigos, adjetivos, pronomes e numerais concordam com o substantivo a que se referem, conforme as regras gramaticais.",
    "Na voz passiva analítica, o sujeito recebe a ação verbal e a construção normalmente utiliza verbo ser mais particípio.",
    "Sinonímia, antonímia, polissemia e ambiguidade são fenômenos relacionados ao significado.",
    "É o emprego da palavra em seu sentido literal ou básico."
  ],
  "answer": 2,
  "explain": "O contexto é decisivo para determinar o sentido de uma expressão."
},
{
  "id": 703,
  "discipline": "Língua Portuguesa",
  "topic": "Interpretação textual",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente interpretação textual?",
  "options": [
    "É o emprego da palavra em seu sentido literal ou básico.",
    "A compreensão global de um texto exige relacionar informações explícitas e inferências autorizadas pelo contexto.",
    "O verbo concorda em número e pessoa com o sujeito, observadas as regras específicas.",
    "A posição do pronome oblíquo átono pode ser proclítica, mesoclítica ou enclítica."
  ],
  "answer": 1,
  "explain": "A interpretação não pode contrariar o que o texto efetivamente afirma."
},
{
  "id": 704,
  "discipline": "Língua Portuguesa",
  "topic": "Denotação",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de denotação.",
  "options": [
    "É o emprego da palavra em seu sentido literal ou básico.",
    "É a fusão da preposição a com o artigo feminino a ou com pronomes iniciados por a, conforme o contexto.",
    "A acentuação gráfica segue regras relacionadas à tonicidade e à estrutura das palavras.",
    "É a relação de sentido e compatibilidade lógica entre as partes do texto."
  ],
  "answer": 0,
  "explain": "O sentido denotativo se opõe ao uso figurado ou conotativo."
},
{
  "id": 705,
  "discipline": "Língua Portuguesa",
  "topic": "Conotação",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de conotação.",
  "options": [
    "Na voz passiva analítica, o sujeito recebe a ação verbal e a construção normalmente utiliza verbo ser mais particípio.",
    "É o emprego da palavra em seu sentido literal ou básico.",
    "Estuda a relação entre o verbo e seus complementos, inclusive a exigência ou não de preposição.",
    "É o emprego da palavra em sentido figurado, associado a valores expressivos ou contextuais."
  ],
  "answer": 3,
  "explain": "O contexto determina o sentido conotativo."
},
{
  "id": 706,
  "discipline": "Língua Portuguesa",
  "topic": "Coesão referencial",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente coesão referencial?",
  "options": [
    "O verbo concorda em número e pessoa com o sujeito, observadas as regras específicas.",
    "A posição do pronome oblíquo átono pode ser proclítica, mesoclítica ou enclítica.",
    "Ocorre quando um elemento retoma ou antecipa outro elemento do texto.",
    "Sinonímia, antonímia, polissemia e ambiguidade são fenômenos relacionados ao significado."
  ],
  "answer": 2,
  "explain": "Pronomes, expressões nominais e advérbios podem estabelecer referenciação."
},
{
  "id": 707,
  "discipline": "Língua Portuguesa",
  "topic": "Coerência",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de coerência.",
  "options": [
    "A acentuação gráfica segue regras relacionadas à tonicidade e à estrutura das palavras.",
    "É a relação de sentido e compatibilidade lógica entre as partes do texto.",
    "É o emprego da palavra em sentido figurado, associado a valores expressivos ou contextuais.",
    "É a fusão da preposição a com o artigo feminino a ou com pronomes iniciados por a, conforme o contexto."
  ],
  "answer": 1,
  "explain": "A coerência depende de fatores linguísticos e contextuais."
},
{
  "id": 708,
  "discipline": "Língua Portuguesa",
  "topic": "Concordância verbal",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de concordância verbal.",
  "options": [
    "O verbo concorda em número e pessoa com o sujeito, observadas as regras específicas.",
    "Artigos, adjetivos, pronomes e numerais concordam com o substantivo a que se referem, conforme as regras gramaticais.",
    "Na voz passiva analítica, o sujeito recebe a ação verbal e a construção normalmente utiliza verbo ser mais particípio.",
    "É o emprego da palavra em seu sentido literal ou básico."
  ],
  "answer": 0,
  "explain": "A identificação correta do núcleo do sujeito é essencial."
},
{
  "id": 709,
  "discipline": "Informática",
  "topic": "Hardware",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente hardware?",
  "options": [
    "Copia os dados alterados desde o último backup realizado, seja ele completo ou incremental.",
    "É a parte física do computador, formada por componentes e dispositivos.",
    "É o conjunto de programas e instruções executados pelo computador.",
    "É software malicioso desenvolvido para comprometer sistemas, dados ou dispositivos."
  ],
  "answer": 1,
  "explain": "Teclado, memória RAM, processador e monitor são exemplos de hardware."
},
{
  "id": 710,
  "discipline": "Informática",
  "topic": "Software",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de software.",
  "options": [
    "É o conjunto de programas e instruções executados pelo computador.",
    "Gerencia recursos de hardware e oferece serviços para execução de programas.",
    "Exige dois ou mais fatores de categorias distintas para confirmar a identidade.",
    "Permite acesso sob demanda a recursos computacionais por meio de rede."
  ],
  "answer": 0,
  "explain": "Sistemas operacionais e aplicativos são exemplos de software."
},
{
  "id": 711,
  "discipline": "Informática",
  "topic": "Memória RAM",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de memória ram.",
  "options": [
    "É malware que bloqueia acesso a dados ou sistemas, frequentemente por criptografia, e exige pagamento para suposta liberação.",
    "É um programa utilizado para acessar e interpretar recursos da web.",
    "Utiliza memória flash e não possui partes móveis como os discos rígidos tradicionais.",
    "É memória volátil utilizada para armazenar temporariamente dados e instruções em uso."
  ],
  "answer": 3,
  "explain": "Seu conteúdo normalmente é perdido quando o equipamento é desligado."
},
{
  "id": 712,
  "discipline": "Informática",
  "topic": "Armazenamento SSD",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente armazenamento ssd?",
  "options": [
    "É a parte física do computador, formada por componentes e dispositivos.",
    "É software malicioso desenvolvido para comprometer sistemas, dados ou dispositivos.",
    "Utiliza memória flash e não possui partes móveis como os discos rígidos tradicionais.",
    "Transforma informação em formato protegido, acessível mediante chave ou mecanismo apropriado."
  ],
  "answer": 2,
  "explain": "Em geral, oferece menor latência e maior velocidade de acesso que HDDs."
},
{
  "id": 713,
  "discipline": "Informática",
  "topic": "Sistema operacional",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de sistema operacional.",
  "options": [
    "Exige dois ou mais fatores de categorias distintas para confirmar a identidade.",
    "Gerencia recursos de hardware e oferece serviços para execução de programas.",
    "É um pequeno dado armazenado pelo navegador a pedido de um site.",
    "Utiliza memória flash e não possui partes móveis como os discos rígidos tradicionais."
  ],
  "answer": 1,
  "explain": "Windows, Linux, Android e macOS são exemplos."
},
{
  "id": 714,
  "discipline": "Informática",
  "topic": "Phishing",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de phishing.",
  "options": [
    "É uma técnica de fraude que tenta induzir a vítima a revelar dados ou executar ações por meio de mensagens ou páginas falsas.",
    "É o conjunto de programas e instruções executados pelo computador.",
    "É malware que bloqueia acesso a dados ou sistemas, frequentemente por criptografia, e exige pagamento para suposta liberação.",
    "É um programa utilizado para acessar e interpretar recursos da web."
  ],
  "answer": 0,
  "explain": "A prevenção inclui verificar remetentes, endereços e solicitações inesperadas."
},
{
  "id": 715,
  "discipline": "Informática",
  "topic": "Malware",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente malware?",
  "options": [
    "Gerencia recursos de hardware e oferece serviços para execução de programas.",
    "Transforma informação em formato protegido, acessível mediante chave ou mecanismo apropriado.",
    "É a parte física do computador, formada por componentes e dispositivos.",
    "É software malicioso desenvolvido para comprometer sistemas, dados ou dispositivos."
  ],
  "answer": 3,
  "explain": "Vírus, worms, trojans e ransomware são categorias de malware."
},
{
  "id": 716,
  "discipline": "Informática",
  "topic": "Ransomware",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de ransomware.",
  "options": [
    "É um pequeno dado armazenado pelo navegador a pedido de um site.",
    "Utiliza memória flash e não possui partes móveis como os discos rígidos tradicionais.",
    "É malware que bloqueia acesso a dados ou sistemas, frequentemente por criptografia, e exige pagamento para suposta liberação.",
    "Monitora e controla tráfego de rede conforme regras de segurança."
  ],
  "answer": 2,
  "explain": "Backups isolados e medidas de segurança reduzem o impacto."
},
{
  "id": 717,
  "discipline": "Informática",
  "topic": "Firewall",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de firewall.",
  "options": [
    "É software malicioso desenvolvido para comprometer sistemas, dados ou dispositivos.",
    "Monitora e controla tráfego de rede conforme regras de segurança.",
    "Copia os dados alterados desde o último backup realizado, seja ele completo ou incremental.",
    "É o conjunto de programas e instruções executados pelo computador."
  ],
  "answer": 1,
  "explain": "Pode ser implementado em software, hardware ou ambos."
},
{
  "id": 718,
  "discipline": "Informática",
  "topic": "Autenticação multifator",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente autenticação multifator?",
  "options": [
    "Exige dois ou mais fatores de categorias distintas para confirmar a identidade.",
    "Permite acesso sob demanda a recursos computacionais por meio de rede.",
    "Gerencia recursos de hardware e oferece serviços para execução de programas.",
    "Transforma informação em formato protegido, acessível mediante chave ou mecanismo apropriado."
  ],
  "answer": 0,
  "explain": "Combina, por exemplo, algo que a pessoa sabe, possui ou é."
},
{
  "id": 719,
  "discipline": "Informática",
  "topic": "Criptografia",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de criptografia.",
  "options": [
    "É memória volátil utilizada para armazenar temporariamente dados e instruções em uso.",
    "É malware que bloqueia acesso a dados ou sistemas, frequentemente por criptografia, e exige pagamento para suposta liberação.",
    "É um pequeno dado armazenado pelo navegador a pedido de um site.",
    "Transforma informação em formato protegido, acessível mediante chave ou mecanismo apropriado."
  ],
  "answer": 3,
  "explain": "É utilizada para confidencialidade e, em sistemas adequados, pode apoiar integridade e autenticação."
},
{
  "id": 720,
  "discipline": "Informática",
  "topic": "Backup incremental",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de backup incremental.",
  "options": [
    "Transforma informação em formato protegido, acessível mediante chave ou mecanismo apropriado.",
    "É o conjunto de programas e instruções executados pelo computador.",
    "Copia os dados alterados desde o último backup realizado, seja ele completo ou incremental.",
    "É uma técnica de fraude que tenta induzir a vítima a revelar dados ou executar ações por meio de mensagens ou páginas falsas."
  ],
  "answer": 2,
  "explain": "A restauração pode exigir o backup completo e a sequência de incrementais."
},
{
  "id": 721,
  "discipline": "Informática",
  "topic": "Navegador",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente navegador?",
  "options": [
    "Gerencia recursos de hardware e oferece serviços para execução de programas.",
    "É um programa utilizado para acessar e interpretar recursos da web.",
    "Monitora e controla tráfego de rede conforme regras de segurança.",
    "Permite acesso sob demanda a recursos computacionais por meio de rede."
  ],
  "answer": 1,
  "explain": "Exemplos incluem Chrome, Firefox, Edge e Safari."
},
{
  "id": 722,
  "discipline": "Informática",
  "topic": "Cookie",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de cookie.",
  "options": [
    "É um pequeno dado armazenado pelo navegador a pedido de um site.",
    "Copia os dados alterados desde o último backup realizado, seja ele completo ou incremental.",
    "É memória volátil utilizada para armazenar temporariamente dados e instruções em uso.",
    "É malware que bloqueia acesso a dados ou sistemas, frequentemente por criptografia, e exige pagamento para suposta liberação."
  ],
  "answer": 0,
  "explain": "Pode manter sessões e preferências, entre outras finalidades."
},
{
  "id": 723,
  "discipline": "Informática",
  "topic": "Computação em nuvem",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de computação em nuvem.",
  "options": [
    "É a parte física do computador, formada por componentes e dispositivos.",
    "É uma técnica de fraude que tenta induzir a vítima a revelar dados ou executar ações por meio de mensagens ou páginas falsas.",
    "Transforma informação em formato protegido, acessível mediante chave ou mecanismo apropriado.",
    "Permite acesso sob demanda a recursos computacionais por meio de rede."
  ],
  "answer": 3,
  "explain": "Modelos comuns incluem IaaS, PaaS e SaaS."
},
{
  "id": 724,
  "discipline": "Informática",
  "topic": "Hardware",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente hardware?",
  "options": [
    "Exige dois ou mais fatores de categorias distintas para confirmar a identidade.",
    "Permite acesso sob demanda a recursos computacionais por meio de rede.",
    "É a parte física do computador, formada por componentes e dispositivos.",
    "Gerencia recursos de hardware e oferece serviços para execução de programas."
  ],
  "answer": 2,
  "explain": "Teclado, memória RAM, processador e monitor são exemplos de hardware."
},
{
  "id": 725,
  "discipline": "Informática",
  "topic": "Software",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de software.",
  "options": [
    "Utiliza memória flash e não possui partes móveis como os discos rígidos tradicionais.",
    "É o conjunto de programas e instruções executados pelo computador.",
    "É malware que bloqueia acesso a dados ou sistemas, frequentemente por criptografia, e exige pagamento para suposta liberação.",
    "É um programa utilizado para acessar e interpretar recursos da web."
  ],
  "answer": 1,
  "explain": "Sistemas operacionais e aplicativos são exemplos de software."
},
{
  "id": 726,
  "discipline": "Informática",
  "topic": "Memória RAM",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de memória ram.",
  "options": [
    "É memória volátil utilizada para armazenar temporariamente dados e instruções em uso.",
    "Transforma informação em formato protegido, acessível mediante chave ou mecanismo apropriado.",
    "É a parte física do computador, formada por componentes e dispositivos.",
    "É software malicioso desenvolvido para comprometer sistemas, dados ou dispositivos."
  ],
  "answer": 0,
  "explain": "Seu conteúdo normalmente é perdido quando o equipamento é desligado."
},
{
  "id": 727,
  "discipline": "Informática",
  "topic": "Armazenamento SSD",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente armazenamento ssd?",
  "options": [
    "É um pequeno dado armazenado pelo navegador a pedido de um site.",
    "Gerencia recursos de hardware e oferece serviços para execução de programas.",
    "Exige dois ou mais fatores de categorias distintas para confirmar a identidade.",
    "Utiliza memória flash e não possui partes móveis como os discos rígidos tradicionais."
  ],
  "answer": 3,
  "explain": "Em geral, oferece menor latência e maior velocidade de acesso que HDDs."
},
{
  "id": 728,
  "discipline": "Informática",
  "topic": "Sistema operacional",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de sistema operacional.",
  "options": [
    "É malware que bloqueia acesso a dados ou sistemas, frequentemente por criptografia, e exige pagamento para suposta liberação.",
    "É um programa utilizado para acessar e interpretar recursos da web.",
    "Gerencia recursos de hardware e oferece serviços para execução de programas.",
    "É o conjunto de programas e instruções executados pelo computador."
  ],
  "answer": 2,
  "explain": "Windows, Linux, Android e macOS são exemplos."
},
{
  "id": 729,
  "discipline": "Informática",
  "topic": "Phishing",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de phishing.",
  "options": [
    "É a parte física do computador, formada por componentes e dispositivos.",
    "É uma técnica de fraude que tenta induzir a vítima a revelar dados ou executar ações por meio de mensagens ou páginas falsas.",
    "Gerencia recursos de hardware e oferece serviços para execução de programas.",
    "Transforma informação em formato protegido, acessível mediante chave ou mecanismo apropriado."
  ],
  "answer": 1,
  "explain": "A prevenção inclui verificar remetentes, endereços e solicitações inesperadas."
},
{
  "id": 730,
  "discipline": "Informática",
  "topic": "Malware",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente malware?",
  "options": [
    "É software malicioso desenvolvido para comprometer sistemas, dados ou dispositivos.",
    "Monitora e controla tráfego de rede conforme regras de segurança.",
    "É um pequeno dado armazenado pelo navegador a pedido de um site.",
    "Utiliza memória flash e não possui partes móveis como os discos rígidos tradicionais."
  ],
  "answer": 0,
  "explain": "Vírus, worms, trojans e ransomware são categorias de malware."
},
{
  "id": 731,
  "discipline": "Informática",
  "topic": "Ransomware",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de ransomware.",
  "options": [
    "Copia os dados alterados desde o último backup realizado, seja ele completo ou incremental.",
    "É o conjunto de programas e instruções executados pelo computador.",
    "É software malicioso desenvolvido para comprometer sistemas, dados ou dispositivos.",
    "É malware que bloqueia acesso a dados ou sistemas, frequentemente por criptografia, e exige pagamento para suposta liberação."
  ],
  "answer": 3,
  "explain": "Backups isolados e medidas de segurança reduzem o impacto."
},
{
  "id": 732,
  "discipline": "Informática",
  "topic": "Firewall",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de firewall.",
  "options": [
    "Gerencia recursos de hardware e oferece serviços para execução de programas.",
    "Transforma informação em formato protegido, acessível mediante chave ou mecanismo apropriado.",
    "Monitora e controla tráfego de rede conforme regras de segurança.",
    "Permite acesso sob demanda a recursos computacionais por meio de rede."
  ],
  "answer": 2,
  "explain": "Pode ser implementado em software, hardware ou ambos."
},
{
  "id": 733,
  "discipline": "Informática",
  "topic": "Autenticação multifator",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente autenticação multifator?",
  "options": [
    "É um pequeno dado armazenado pelo navegador a pedido de um site.",
    "Exige dois ou mais fatores de categorias distintas para confirmar a identidade.",
    "É memória volátil utilizada para armazenar temporariamente dados e instruções em uso.",
    "É malware que bloqueia acesso a dados ou sistemas, frequentemente por criptografia, e exige pagamento para suposta liberação."
  ],
  "answer": 1,
  "explain": "Combina, por exemplo, algo que a pessoa sabe, possui ou é."
},
{
  "id": 734,
  "discipline": "Informática",
  "topic": "Criptografia",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de criptografia.",
  "options": [
    "Transforma informação em formato protegido, acessível mediante chave ou mecanismo apropriado.",
    "É uma técnica de fraude que tenta induzir a vítima a revelar dados ou executar ações por meio de mensagens ou páginas falsas.",
    "Copia os dados alterados desde o último backup realizado, seja ele completo ou incremental.",
    "É o conjunto de programas e instruções executados pelo computador."
  ],
  "answer": 0,
  "explain": "É utilizada para confidencialidade e, em sistemas adequados, pode apoiar integridade e autenticação."
},
{
  "id": 735,
  "discipline": "Informática",
  "topic": "Backup incremental",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de backup incremental.",
  "options": [
    "Monitora e controla tráfego de rede conforme regras de segurança.",
    "Permite acesso sob demanda a recursos computacionais por meio de rede.",
    "Gerencia recursos de hardware e oferece serviços para execução de programas.",
    "Copia os dados alterados desde o último backup realizado, seja ele completo ou incremental."
  ],
  "answer": 3,
  "explain": "A restauração pode exigir o backup completo e a sequência de incrementais."
},
{
  "id": 736,
  "discipline": "Informática",
  "topic": "Navegador",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente navegador?",
  "options": [
    "É memória volátil utilizada para armazenar temporariamente dados e instruções em uso.",
    "É malware que bloqueia acesso a dados ou sistemas, frequentemente por criptografia, e exige pagamento para suposta liberação.",
    "É um programa utilizado para acessar e interpretar recursos da web.",
    "Copia os dados alterados desde o último backup realizado, seja ele completo ou incremental."
  ],
  "answer": 2,
  "explain": "Exemplos incluem Chrome, Firefox, Edge e Safari."
},
{
  "id": 737,
  "discipline": "Informática",
  "topic": "Cookie",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de cookie.",
  "options": [
    "Transforma informação em formato protegido, acessível mediante chave ou mecanismo apropriado.",
    "É um pequeno dado armazenado pelo navegador a pedido de um site.",
    "É a parte física do computador, formada por componentes e dispositivos.",
    "É uma técnica de fraude que tenta induzir a vítima a revelar dados ou executar ações por meio de mensagens ou páginas falsas."
  ],
  "answer": 1,
  "explain": "Pode manter sessões e preferências, entre outras finalidades."
},
{
  "id": 738,
  "discipline": "Informática",
  "topic": "Computação em nuvem",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de computação em nuvem.",
  "options": [
    "Permite acesso sob demanda a recursos computacionais por meio de rede.",
    "Utiliza memória flash e não possui partes móveis como os discos rígidos tradicionais.",
    "Monitora e controla tráfego de rede conforme regras de segurança.",
    "É um pequeno dado armazenado pelo navegador a pedido de um site."
  ],
  "answer": 0,
  "explain": "Modelos comuns incluem IaaS, PaaS e SaaS."
},
{
  "id": 739,
  "discipline": "Informática",
  "topic": "Hardware",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente hardware?",
  "options": [
    "É malware que bloqueia acesso a dados ou sistemas, frequentemente por criptografia, e exige pagamento para suposta liberação.",
    "É um programa utilizado para acessar e interpretar recursos da web.",
    "Utiliza memória flash e não possui partes móveis como os discos rígidos tradicionais.",
    "É a parte física do computador, formada por componentes e dispositivos."
  ],
  "answer": 3,
  "explain": "Teclado, memória RAM, processador e monitor são exemplos de hardware."
},
{
  "id": 740,
  "discipline": "Informática",
  "topic": "Software",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de software.",
  "options": [
    "É a parte física do computador, formada por componentes e dispositivos.",
    "É software malicioso desenvolvido para comprometer sistemas, dados ou dispositivos.",
    "É o conjunto de programas e instruções executados pelo computador.",
    "Transforma informação em formato protegido, acessível mediante chave ou mecanismo apropriado."
  ],
  "answer": 2,
  "explain": "Sistemas operacionais e aplicativos são exemplos de software."
},
{
  "id": 741,
  "discipline": "Informática",
  "topic": "Memória RAM",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de memória ram.",
  "options": [
    "Exige dois ou mais fatores de categorias distintas para confirmar a identidade.",
    "É memória volátil utilizada para armazenar temporariamente dados e instruções em uso.",
    "É um pequeno dado armazenado pelo navegador a pedido de um site.",
    "Gerencia recursos de hardware e oferece serviços para execução de programas."
  ],
  "answer": 1,
  "explain": "Seu conteúdo normalmente é perdido quando o equipamento é desligado."
},
{
  "id": 742,
  "discipline": "Informática",
  "topic": "Armazenamento SSD",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente armazenamento ssd?",
  "options": [
    "Utiliza memória flash e não possui partes móveis como os discos rígidos tradicionais.",
    "É o conjunto de programas e instruções executados pelo computador.",
    "É malware que bloqueia acesso a dados ou sistemas, frequentemente por criptografia, e exige pagamento para suposta liberação.",
    "É um programa utilizado para acessar e interpretar recursos da web."
  ],
  "answer": 0,
  "explain": "Em geral, oferece menor latência e maior velocidade de acesso que HDDs."
},
{
  "id": 743,
  "discipline": "Informática",
  "topic": "Sistema operacional",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de sistema operacional.",
  "options": [
    "É uma técnica de fraude que tenta induzir a vítima a revelar dados ou executar ações por meio de mensagens ou páginas falsas.",
    "Transforma informação em formato protegido, acessível mediante chave ou mecanismo apropriado.",
    "É a parte física do computador, formada por componentes e dispositivos.",
    "Gerencia recursos de hardware e oferece serviços para execução de programas."
  ],
  "answer": 3,
  "explain": "Windows, Linux, Android e macOS são exemplos."
},
{
  "id": 744,
  "discipline": "Informática",
  "topic": "Phishing",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de phishing.",
  "options": [
    "É um pequeno dado armazenado pelo navegador a pedido de um site.",
    "Utiliza memória flash e não possui partes móveis como os discos rígidos tradicionais.",
    "É uma técnica de fraude que tenta induzir a vítima a revelar dados ou executar ações por meio de mensagens ou páginas falsas.",
    "Monitora e controla tráfego de rede conforme regras de segurança."
  ],
  "answer": 2,
  "explain": "A prevenção inclui verificar remetentes, endereços e solicitações inesperadas."
},
{
  "id": 745,
  "discipline": "Informática",
  "topic": "Malware",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente malware?",
  "options": [
    "É malware que bloqueia acesso a dados ou sistemas, frequentemente por criptografia, e exige pagamento para suposta liberação.",
    "É software malicioso desenvolvido para comprometer sistemas, dados ou dispositivos.",
    "Copia os dados alterados desde o último backup realizado, seja ele completo ou incremental.",
    "É o conjunto de programas e instruções executados pelo computador."
  ],
  "answer": 1,
  "explain": "Vírus, worms, trojans e ransomware são categorias de malware."
},
{
  "id": 746,
  "discipline": "Informática",
  "topic": "Ransomware",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de ransomware.",
  "options": [
    "É malware que bloqueia acesso a dados ou sistemas, frequentemente por criptografia, e exige pagamento para suposta liberação.",
    "Permite acesso sob demanda a recursos computacionais por meio de rede.",
    "Gerencia recursos de hardware e oferece serviços para execução de programas.",
    "Transforma informação em formato protegido, acessível mediante chave ou mecanismo apropriado."
  ],
  "answer": 0,
  "explain": "Backups isolados e medidas de segurança reduzem o impacto."
},
{
  "id": 747,
  "discipline": "Informática",
  "topic": "Firewall",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de firewall.",
  "options": [
    "É memória volátil utilizada para armazenar temporariamente dados e instruções em uso.",
    "É malware que bloqueia acesso a dados ou sistemas, frequentemente por criptografia, e exige pagamento para suposta liberação.",
    "É um pequeno dado armazenado pelo navegador a pedido de um site.",
    "Monitora e controla tráfego de rede conforme regras de segurança."
  ],
  "answer": 3,
  "explain": "Pode ser implementado em software, hardware ou ambos."
},
{
  "id": 748,
  "discipline": "Informática",
  "topic": "Autenticação multifator",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente autenticação multifator?",
  "options": [
    "Copia os dados alterados desde o último backup realizado, seja ele completo ou incremental.",
    "É o conjunto de programas e instruções executados pelo computador.",
    "Exige dois ou mais fatores de categorias distintas para confirmar a identidade.",
    "É uma técnica de fraude que tenta induzir a vítima a revelar dados ou executar ações por meio de mensagens ou páginas falsas."
  ],
  "answer": 2,
  "explain": "Combina, por exemplo, algo que a pessoa sabe, possui ou é."
},
{
  "id": 749,
  "discipline": "Informática",
  "topic": "Criptografia",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de criptografia.",
  "options": [
    "Gerencia recursos de hardware e oferece serviços para execução de programas.",
    "Transforma informação em formato protegido, acessível mediante chave ou mecanismo apropriado.",
    "Monitora e controla tráfego de rede conforme regras de segurança.",
    "Permite acesso sob demanda a recursos computacionais por meio de rede."
  ],
  "answer": 1,
  "explain": "É utilizada para confidencialidade e, em sistemas adequados, pode apoiar integridade e autenticação."
},
{
  "id": 750,
  "discipline": "Informática",
  "topic": "Backup incremental",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de backup incremental.",
  "options": [
    "Copia os dados alterados desde o último backup realizado, seja ele completo ou incremental.",
    "É um programa utilizado para acessar e interpretar recursos da web.",
    "É memória volátil utilizada para armazenar temporariamente dados e instruções em uso.",
    "É malware que bloqueia acesso a dados ou sistemas, frequentemente por criptografia, e exige pagamento para suposta liberação."
  ],
  "answer": 0,
  "explain": "A restauração pode exigir o backup completo e a sequência de incrementais."
},
{
  "id": 751,
  "discipline": "Informática",
  "topic": "Navegador",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente navegador?",
  "options": [
    "É a parte física do computador, formada por componentes e dispositivos.",
    "É uma técnica de fraude que tenta induzir a vítima a revelar dados ou executar ações por meio de mensagens ou páginas falsas.",
    "Transforma informação em formato protegido, acessível mediante chave ou mecanismo apropriado.",
    "É um programa utilizado para acessar e interpretar recursos da web."
  ],
  "answer": 3,
  "explain": "Exemplos incluem Chrome, Firefox, Edge e Safari."
},
{
  "id": 752,
  "discipline": "Informática",
  "topic": "Cookie",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de cookie.",
  "options": [
    "Monitora e controla tráfego de rede conforme regras de segurança.",
    "Permite acesso sob demanda a recursos computacionais por meio de rede.",
    "É um pequeno dado armazenado pelo navegador a pedido de um site.",
    "Utiliza memória flash e não possui partes móveis como os discos rígidos tradicionais."
  ],
  "answer": 2,
  "explain": "Pode manter sessões e preferências, entre outras finalidades."
},
{
  "id": 753,
  "discipline": "Informática",
  "topic": "Computação em nuvem",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de computação em nuvem.",
  "options": [
    "É memória volátil utilizada para armazenar temporariamente dados e instruções em uso.",
    "Permite acesso sob demanda a recursos computacionais por meio de rede.",
    "É software malicioso desenvolvido para comprometer sistemas, dados ou dispositivos.",
    "Copia os dados alterados desde o último backup realizado, seja ele completo ou incremental."
  ],
  "answer": 1,
  "explain": "Modelos comuns incluem IaaS, PaaS e SaaS."
},
{
  "id": 754,
  "discipline": "Informática",
  "topic": "Hardware",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente hardware?",
  "options": [
    "É a parte física do computador, formada por componentes e dispositivos.",
    "Transforma informação em formato protegido, acessível mediante chave ou mecanismo apropriado.",
    "É o conjunto de programas e instruções executados pelo computador.",
    "É software malicioso desenvolvido para comprometer sistemas, dados ou dispositivos."
  ],
  "answer": 0,
  "explain": "Teclado, memória RAM, processador e monitor são exemplos de hardware."
},
{
  "id": 755,
  "discipline": "Informática",
  "topic": "Software",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de software.",
  "options": [
    "É um pequeno dado armazenado pelo navegador a pedido de um site.",
    "Gerencia recursos de hardware e oferece serviços para execução de programas.",
    "Exige dois ou mais fatores de categorias distintas para confirmar a identidade.",
    "É o conjunto de programas e instruções executados pelo computador."
  ],
  "answer": 3,
  "explain": "Sistemas operacionais e aplicativos são exemplos de software."
},
{
  "id": 756,
  "discipline": "Informática",
  "topic": "Memória RAM",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de memória ram.",
  "options": [
    "É malware que bloqueia acesso a dados ou sistemas, frequentemente por criptografia, e exige pagamento para suposta liberação.",
    "É um programa utilizado para acessar e interpretar recursos da web.",
    "É memória volátil utilizada para armazenar temporariamente dados e instruções em uso.",
    "É o conjunto de programas e instruções executados pelo computador."
  ],
  "answer": 2,
  "explain": "Seu conteúdo normalmente é perdido quando o equipamento é desligado."
},
{
  "id": 757,
  "discipline": "Informática",
  "topic": "Armazenamento SSD",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente armazenamento ssd?",
  "options": [
    "É a parte física do computador, formada por componentes e dispositivos.",
    "Utiliza memória flash e não possui partes móveis como os discos rígidos tradicionais.",
    "É uma técnica de fraude que tenta induzir a vítima a revelar dados ou executar ações por meio de mensagens ou páginas falsas.",
    "Transforma informação em formato protegido, acessível mediante chave ou mecanismo apropriado."
  ],
  "answer": 1,
  "explain": "Em geral, oferece menor latência e maior velocidade de acesso que HDDs."
},
{
  "id": 758,
  "discipline": "Informática",
  "topic": "Sistema operacional",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de sistema operacional.",
  "options": [
    "Gerencia recursos de hardware e oferece serviços para execução de programas.",
    "Monitora e controla tráfego de rede conforme regras de segurança.",
    "É um pequeno dado armazenado pelo navegador a pedido de um site.",
    "Utiliza memória flash e não possui partes móveis como os discos rígidos tradicionais."
  ],
  "answer": 0,
  "explain": "Windows, Linux, Android e macOS são exemplos."
},
{
  "id": 759,
  "discipline": "Informática",
  "topic": "Phishing",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de phishing.",
  "options": [
    "Copia os dados alterados desde o último backup realizado, seja ele completo ou incremental.",
    "É o conjunto de programas e instruções executados pelo computador.",
    "É malware que bloqueia acesso a dados ou sistemas, frequentemente por criptografia, e exige pagamento para suposta liberação.",
    "É uma técnica de fraude que tenta induzir a vítima a revelar dados ou executar ações por meio de mensagens ou páginas falsas."
  ],
  "answer": 3,
  "explain": "A prevenção inclui verificar remetentes, endereços e solicitações inesperadas."
},
{
  "id": 760,
  "discipline": "Informática",
  "topic": "Malware",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente malware?",
  "options": [
    "Gerencia recursos de hardware e oferece serviços para execução de programas.",
    "Transforma informação em formato protegido, acessível mediante chave ou mecanismo apropriado.",
    "É software malicioso desenvolvido para comprometer sistemas, dados ou dispositivos.",
    "Permite acesso sob demanda a recursos computacionais por meio de rede."
  ],
  "answer": 2,
  "explain": "Vírus, worms, trojans e ransomware são categorias de malware."
},
{
  "id": 761,
  "discipline": "Informática",
  "topic": "Ransomware",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de ransomware.",
  "options": [
    "É um pequeno dado armazenado pelo navegador a pedido de um site.",
    "É malware que bloqueia acesso a dados ou sistemas, frequentemente por criptografia, e exige pagamento para suposta liberação.",
    "É memória volátil utilizada para armazenar temporariamente dados e instruções em uso.",
    "Monitora e controla tráfego de rede conforme regras de segurança."
  ],
  "answer": 1,
  "explain": "Backups isolados e medidas de segurança reduzem o impacto."
},
{
  "id": 762,
  "discipline": "Informática",
  "topic": "Firewall",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de firewall.",
  "options": [
    "Monitora e controla tráfego de rede conforme regras de segurança.",
    "É uma técnica de fraude que tenta induzir a vítima a revelar dados ou executar ações por meio de mensagens ou páginas falsas.",
    "Copia os dados alterados desde o último backup realizado, seja ele completo ou incremental.",
    "É o conjunto de programas e instruções executados pelo computador."
  ],
  "answer": 0,
  "explain": "Pode ser implementado em software, hardware ou ambos."
},
{
  "id": 763,
  "discipline": "Informática",
  "topic": "Autenticação multifator",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente autenticação multifator?",
  "options": [
    "Monitora e controla tráfego de rede conforme regras de segurança.",
    "Permite acesso sob demanda a recursos computacionais por meio de rede.",
    "Gerencia recursos de hardware e oferece serviços para execução de programas.",
    "Exige dois ou mais fatores de categorias distintas para confirmar a identidade."
  ],
  "answer": 3,
  "explain": "Combina, por exemplo, algo que a pessoa sabe, possui ou é."
},
{
  "id": 764,
  "discipline": "Informática",
  "topic": "Criptografia",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de criptografia.",
  "options": [
    "É memória volátil utilizada para armazenar temporariamente dados e instruções em uso.",
    "É malware que bloqueia acesso a dados ou sistemas, frequentemente por criptografia, e exige pagamento para suposta liberação.",
    "Transforma informação em formato protegido, acessível mediante chave ou mecanismo apropriado.",
    "É um programa utilizado para acessar e interpretar recursos da web."
  ],
  "answer": 2,
  "explain": "É utilizada para confidencialidade e, em sistemas adequados, pode apoiar integridade e autenticação."
},
{
  "id": 765,
  "discipline": "Informática",
  "topic": "Backup incremental",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de backup incremental.",
  "options": [
    "Transforma informação em formato protegido, acessível mediante chave ou mecanismo apropriado.",
    "Copia os dados alterados desde o último backup realizado, seja ele completo ou incremental.",
    "É a parte física do computador, formada por componentes e dispositivos.",
    "É uma técnica de fraude que tenta induzir a vítima a revelar dados ou executar ações por meio de mensagens ou páginas falsas."
  ],
  "answer": 1,
  "explain": "A restauração pode exigir o backup completo e a sequência de incrementais."
},
{
  "id": 766,
  "discipline": "Informática",
  "topic": "Navegador",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente navegador?",
  "options": [
    "É um programa utilizado para acessar e interpretar recursos da web.",
    "Utiliza memória flash e não possui partes móveis como os discos rígidos tradicionais.",
    "Monitora e controla tráfego de rede conforme regras de segurança.",
    "Permite acesso sob demanda a recursos computacionais por meio de rede."
  ],
  "answer": 0,
  "explain": "Exemplos incluem Chrome, Firefox, Edge e Safari."
},
{
  "id": 767,
  "discipline": "Informática",
  "topic": "Cookie",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de cookie.",
  "options": [
    "É software malicioso desenvolvido para comprometer sistemas, dados ou dispositivos.",
    "Copia os dados alterados desde o último backup realizado, seja ele completo ou incremental.",
    "É memória volátil utilizada para armazenar temporariamente dados e instruções em uso.",
    "É um pequeno dado armazenado pelo navegador a pedido de um site."
  ],
  "answer": 3,
  "explain": "Pode manter sessões e preferências, entre outras finalidades."
},
{
  "id": 768,
  "discipline": "Informática",
  "topic": "Computação em nuvem",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de computação em nuvem.",
  "options": [
    "É a parte física do computador, formada por componentes e dispositivos.",
    "É uma técnica de fraude que tenta induzir a vítima a revelar dados ou executar ações por meio de mensagens ou páginas falsas.",
    "Permite acesso sob demanda a recursos computacionais por meio de rede.",
    "Exige dois ou mais fatores de categorias distintas para confirmar a identidade."
  ],
  "answer": 2,
  "explain": "Modelos comuns incluem IaaS, PaaS e SaaS."
},
{
  "id": 769,
  "discipline": "Informática",
  "topic": "Hardware",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente hardware?",
  "options": [
    "Exige dois ou mais fatores de categorias distintas para confirmar a identidade.",
    "É a parte física do computador, formada por componentes e dispositivos.",
    "É um pequeno dado armazenado pelo navegador a pedido de um site.",
    "Gerencia recursos de hardware e oferece serviços para execução de programas."
  ],
  "answer": 1,
  "explain": "Teclado, memória RAM, processador e monitor são exemplos de hardware."
},
{
  "id": 770,
  "discipline": "Informática",
  "topic": "Software",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de software.",
  "options": [
    "É o conjunto de programas e instruções executados pelo computador.",
    "É memória volátil utilizada para armazenar temporariamente dados e instruções em uso.",
    "É malware que bloqueia acesso a dados ou sistemas, frequentemente por criptografia, e exige pagamento para suposta liberação.",
    "É um programa utilizado para acessar e interpretar recursos da web."
  ],
  "answer": 0,
  "explain": "Sistemas operacionais e aplicativos são exemplos de software."
},
{
  "id": 771,
  "discipline": "Informática",
  "topic": "Memória RAM",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de memória ram.",
  "options": [
    "É uma técnica de fraude que tenta induzir a vítima a revelar dados ou executar ações por meio de mensagens ou páginas falsas.",
    "Transforma informação em formato protegido, acessível mediante chave ou mecanismo apropriado.",
    "É a parte física do computador, formada por componentes e dispositivos.",
    "É memória volátil utilizada para armazenar temporariamente dados e instruções em uso."
  ],
  "answer": 3,
  "explain": "Seu conteúdo normalmente é perdido quando o equipamento é desligado."
},
{
  "id": 772,
  "discipline": "Informática",
  "topic": "Armazenamento SSD",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente armazenamento ssd?",
  "options": [
    "É um pequeno dado armazenado pelo navegador a pedido de um site.",
    "Gerencia recursos de hardware e oferece serviços para execução de programas.",
    "Utiliza memória flash e não possui partes móveis como os discos rígidos tradicionais.",
    "Monitora e controla tráfego de rede conforme regras de segurança."
  ],
  "answer": 2,
  "explain": "Em geral, oferece menor latência e maior velocidade de acesso que HDDs."
},
{
  "id": 773,
  "discipline": "Informática",
  "topic": "Sistema operacional",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de sistema operacional.",
  "options": [
    "É malware que bloqueia acesso a dados ou sistemas, frequentemente por criptografia, e exige pagamento para suposta liberação.",
    "Gerencia recursos de hardware e oferece serviços para execução de programas.",
    "Copia os dados alterados desde o último backup realizado, seja ele completo ou incremental.",
    "É o conjunto de programas e instruções executados pelo computador."
  ],
  "answer": 1,
  "explain": "Windows, Linux, Android e macOS são exemplos."
},
{
  "id": 774,
  "discipline": "Informática",
  "topic": "Phishing",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de phishing.",
  "options": [
    "É uma técnica de fraude que tenta induzir a vítima a revelar dados ou executar ações por meio de mensagens ou páginas falsas.",
    "Permite acesso sob demanda a recursos computacionais por meio de rede.",
    "Gerencia recursos de hardware e oferece serviços para execução de programas.",
    "Transforma informação em formato protegido, acessível mediante chave ou mecanismo apropriado."
  ],
  "answer": 0,
  "explain": "A prevenção inclui verificar remetentes, endereços e solicitações inesperadas."
},
{
  "id": 775,
  "discipline": "Informática",
  "topic": "Malware",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente malware?",
  "options": [
    "É memória volátil utilizada para armazenar temporariamente dados e instruções em uso.",
    "Monitora e controla tráfego de rede conforme regras de segurança.",
    "É um pequeno dado armazenado pelo navegador a pedido de um site.",
    "É software malicioso desenvolvido para comprometer sistemas, dados ou dispositivos."
  ],
  "answer": 3,
  "explain": "Vírus, worms, trojans e ransomware são categorias de malware."
},
{
  "id": 776,
  "discipline": "Informática",
  "topic": "Ransomware",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de ransomware.",
  "options": [
    "Copia os dados alterados desde o último backup realizado, seja ele completo ou incremental.",
    "É o conjunto de programas e instruções executados pelo computador.",
    "É malware que bloqueia acesso a dados ou sistemas, frequentemente por criptografia, e exige pagamento para suposta liberação.",
    "É uma técnica de fraude que tenta induzir a vítima a revelar dados ou executar ações por meio de mensagens ou páginas falsas."
  ],
  "answer": 2,
  "explain": "Backups isolados e medidas de segurança reduzem o impacto."
},
{
  "id": 777,
  "discipline": "Informática",
  "topic": "Firewall",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de firewall.",
  "options": [
    "Gerencia recursos de hardware e oferece serviços para execução de programas.",
    "Monitora e controla tráfego de rede conforme regras de segurança.",
    "Exige dois ou mais fatores de categorias distintas para confirmar a identidade.",
    "Permite acesso sob demanda a recursos computacionais por meio de rede."
  ],
  "answer": 1,
  "explain": "Pode ser implementado em software, hardware ou ambos."
},
{
  "id": 778,
  "discipline": "Informática",
  "topic": "Autenticação multifator",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente autenticação multifator?",
  "options": [
    "Exige dois ou mais fatores de categorias distintas para confirmar a identidade.",
    "É um programa utilizado para acessar e interpretar recursos da web.",
    "É memória volátil utilizada para armazenar temporariamente dados e instruções em uso.",
    "É malware que bloqueia acesso a dados ou sistemas, frequentemente por criptografia, e exige pagamento para suposta liberação."
  ],
  "answer": 0,
  "explain": "Combina, por exemplo, algo que a pessoa sabe, possui ou é."
},
{
  "id": 779,
  "discipline": "Informática",
  "topic": "Criptografia",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de criptografia.",
  "options": [
    "É a parte física do computador, formada por componentes e dispositivos.",
    "É uma técnica de fraude que tenta induzir a vítima a revelar dados ou executar ações por meio de mensagens ou páginas falsas.",
    "Copia os dados alterados desde o último backup realizado, seja ele completo ou incremental.",
    "Transforma informação em formato protegido, acessível mediante chave ou mecanismo apropriado."
  ],
  "answer": 3,
  "explain": "É utilizada para confidencialidade e, em sistemas adequados, pode apoiar integridade e autenticação."
},
{
  "id": 780,
  "discipline": "Informática",
  "topic": "Backup incremental",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de backup incremental.",
  "options": [
    "Monitora e controla tráfego de rede conforme regras de segurança.",
    "Permite acesso sob demanda a recursos computacionais por meio de rede.",
    "Copia os dados alterados desde o último backup realizado, seja ele completo ou incremental.",
    "Utiliza memória flash e não possui partes móveis como os discos rígidos tradicionais."
  ],
  "answer": 2,
  "explain": "A restauração pode exigir o backup completo e a sequência de incrementais."
},
{
  "id": 781,
  "discipline": "Informática",
  "topic": "Navegador",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente navegador?",
  "options": [
    "É memória volátil utilizada para armazenar temporariamente dados e instruções em uso.",
    "É um programa utilizado para acessar e interpretar recursos da web.",
    "É software malicioso desenvolvido para comprometer sistemas, dados ou dispositivos.",
    "Copia os dados alterados desde o último backup realizado, seja ele completo ou incremental."
  ],
  "answer": 1,
  "explain": "Exemplos incluem Chrome, Firefox, Edge e Safari."
},
{
  "id": 782,
  "discipline": "Informática",
  "topic": "Cookie",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de cookie.",
  "options": [
    "É um pequeno dado armazenado pelo navegador a pedido de um site.",
    "Exige dois ou mais fatores de categorias distintas para confirmar a identidade.",
    "É a parte física do computador, formada por componentes e dispositivos.",
    "É uma técnica de fraude que tenta induzir a vítima a revelar dados ou executar ações por meio de mensagens ou páginas falsas."
  ],
  "answer": 0,
  "explain": "Pode manter sessões e preferências, entre outras finalidades."
},
{
  "id": 783,
  "discipline": "Informática",
  "topic": "Computação em nuvem",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de computação em nuvem.",
  "options": [
    "É um programa utilizado para acessar e interpretar recursos da web.",
    "Utiliza memória flash e não possui partes móveis como os discos rígidos tradicionais.",
    "Monitora e controla tráfego de rede conforme regras de segurança.",
    "Permite acesso sob demanda a recursos computacionais por meio de rede."
  ],
  "answer": 3,
  "explain": "Modelos comuns incluem IaaS, PaaS e SaaS."
},
{
  "id": 784,
  "discipline": "Informática",
  "topic": "Hardware",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente hardware?",
  "options": [
    "É malware que bloqueia acesso a dados ou sistemas, frequentemente por criptografia, e exige pagamento para suposta liberação.",
    "É um programa utilizado para acessar e interpretar recursos da web.",
    "É a parte física do computador, formada por componentes e dispositivos.",
    "É memória volátil utilizada para armazenar temporariamente dados e instruções em uso."
  ],
  "answer": 2,
  "explain": "Teclado, memória RAM, processador e monitor são exemplos de hardware."
},
{
  "id": 785,
  "discipline": "Informática",
  "topic": "Software",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de software.",
  "options": [
    "É a parte física do computador, formada por componentes e dispositivos.",
    "É o conjunto de programas e instruções executados pelo computador.",
    "É uma técnica de fraude que tenta induzir a vítima a revelar dados ou executar ações por meio de mensagens ou páginas falsas.",
    "Transforma informação em formato protegido, acessível mediante chave ou mecanismo apropriado."
  ],
  "answer": 1,
  "explain": "Sistemas operacionais e aplicativos são exemplos de software."
},
{
  "id": 786,
  "discipline": "Informática",
  "topic": "Memória RAM",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de memória ram.",
  "options": [
    "É memória volátil utilizada para armazenar temporariamente dados e instruções em uso.",
    "Monitora e controla tráfego de rede conforme regras de segurança.",
    "É um pequeno dado armazenado pelo navegador a pedido de um site.",
    "Gerencia recursos de hardware e oferece serviços para execução de programas."
  ],
  "answer": 0,
  "explain": "Seu conteúdo normalmente é perdido quando o equipamento é desligado."
},
{
  "id": 787,
  "discipline": "Informática",
  "topic": "Armazenamento SSD",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente armazenamento ssd?",
  "options": [
    "Copia os dados alterados desde o último backup realizado, seja ele completo ou incremental.",
    "É o conjunto de programas e instruções executados pelo computador.",
    "É malware que bloqueia acesso a dados ou sistemas, frequentemente por criptografia, e exige pagamento para suposta liberação.",
    "Utiliza memória flash e não possui partes móveis como os discos rígidos tradicionais."
  ],
  "answer": 3,
  "explain": "Em geral, oferece menor latência e maior velocidade de acesso que HDDs."
},
{
  "id": 788,
  "discipline": "Informática",
  "topic": "Sistema operacional",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de sistema operacional.",
  "options": [
    "É uma técnica de fraude que tenta induzir a vítima a revelar dados ou executar ações por meio de mensagens ou páginas falsas.",
    "Transforma informação em formato protegido, acessível mediante chave ou mecanismo apropriado.",
    "Gerencia recursos de hardware e oferece serviços para execução de programas.",
    "Permite acesso sob demanda a recursos computacionais por meio de rede."
  ],
  "answer": 2,
  "explain": "Windows, Linux, Android e macOS são exemplos."
},
{
  "id": 789,
  "discipline": "Informática",
  "topic": "Phishing",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de phishing.",
  "options": [
    "É um pequeno dado armazenado pelo navegador a pedido de um site.",
    "É uma técnica de fraude que tenta induzir a vítima a revelar dados ou executar ações por meio de mensagens ou páginas falsas.",
    "É memória volátil utilizada para armazenar temporariamente dados e instruções em uso.",
    "Monitora e controla tráfego de rede conforme regras de segurança."
  ],
  "answer": 1,
  "explain": "A prevenção inclui verificar remetentes, endereços e solicitações inesperadas."
},
{
  "id": 790,
  "discipline": "Informática",
  "topic": "Malware",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente malware?",
  "options": [
    "É software malicioso desenvolvido para comprometer sistemas, dados ou dispositivos.",
    "É uma técnica de fraude que tenta induzir a vítima a revelar dados ou executar ações por meio de mensagens ou páginas falsas.",
    "Copia os dados alterados desde o último backup realizado, seja ele completo ou incremental.",
    "É o conjunto de programas e instruções executados pelo computador."
  ],
  "answer": 0,
  "explain": "Vírus, worms, trojans e ransomware são categorias de malware."
},
{
  "id": 791,
  "discipline": "Informática",
  "topic": "Ransomware",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de ransomware.",
  "options": [
    "Exige dois ou mais fatores de categorias distintas para confirmar a identidade.",
    "Permite acesso sob demanda a recursos computacionais por meio de rede.",
    "Gerencia recursos de hardware e oferece serviços para execução de programas.",
    "É malware que bloqueia acesso a dados ou sistemas, frequentemente por criptografia, e exige pagamento para suposta liberação."
  ],
  "answer": 3,
  "explain": "Backups isolados e medidas de segurança reduzem o impacto."
},
{
  "id": 792,
  "discipline": "Informática",
  "topic": "Firewall",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de firewall.",
  "options": [
    "É memória volátil utilizada para armazenar temporariamente dados e instruções em uso.",
    "É malware que bloqueia acesso a dados ou sistemas, frequentemente por criptografia, e exige pagamento para suposta liberação.",
    "Monitora e controla tráfego de rede conforme regras de segurança.",
    "É um programa utilizado para acessar e interpretar recursos da web."
  ],
  "answer": 2,
  "explain": "Pode ser implementado em software, hardware ou ambos."
},
{
  "id": 793,
  "discipline": "Informática",
  "topic": "Autenticação multifator",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente autenticação multifator?",
  "options": [
    "Copia os dados alterados desde o último backup realizado, seja ele completo ou incremental.",
    "Exige dois ou mais fatores de categorias distintas para confirmar a identidade.",
    "É a parte física do computador, formada por componentes e dispositivos.",
    "É uma técnica de fraude que tenta induzir a vítima a revelar dados ou executar ações por meio de mensagens ou páginas falsas."
  ],
  "answer": 1,
  "explain": "Combina, por exemplo, algo que a pessoa sabe, possui ou é."
},
{
  "id": 794,
  "discipline": "Informática",
  "topic": "Criptografia",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de criptografia.",
  "options": [
    "Transforma informação em formato protegido, acessível mediante chave ou mecanismo apropriado.",
    "Utiliza memória flash e não possui partes móveis como os discos rígidos tradicionais.",
    "Monitora e controla tráfego de rede conforme regras de segurança.",
    "Permite acesso sob demanda a recursos computacionais por meio de rede."
  ],
  "answer": 0,
  "explain": "É utilizada para confidencialidade e, em sistemas adequados, pode apoiar integridade e autenticação."
},
{
  "id": 795,
  "discipline": "Informática",
  "topic": "Backup incremental",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de backup incremental.",
  "options": [
    "É software malicioso desenvolvido para comprometer sistemas, dados ou dispositivos.",
    "É um programa utilizado para acessar e interpretar recursos da web.",
    "É memória volátil utilizada para armazenar temporariamente dados e instruções em uso.",
    "Copia os dados alterados desde o último backup realizado, seja ele completo ou incremental."
  ],
  "answer": 3,
  "explain": "A restauração pode exigir o backup completo e a sequência de incrementais."
},
{
  "id": 796,
  "discipline": "Informática",
  "topic": "Navegador",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente navegador?",
  "options": [
    "É a parte física do computador, formada por componentes e dispositivos.",
    "É uma técnica de fraude que tenta induzir a vítima a revelar dados ou executar ações por meio de mensagens ou páginas falsas.",
    "É um programa utilizado para acessar e interpretar recursos da web.",
    "Exige dois ou mais fatores de categorias distintas para confirmar a identidade."
  ],
  "answer": 2,
  "explain": "Exemplos incluem Chrome, Firefox, Edge e Safari."
},
{
  "id": 797,
  "discipline": "Informática",
  "topic": "Cookie",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de cookie.",
  "options": [
    "Monitora e controla tráfego de rede conforme regras de segurança.",
    "É um pequeno dado armazenado pelo navegador a pedido de um site.",
    "É um programa utilizado para acessar e interpretar recursos da web.",
    "Utiliza memória flash e não possui partes móveis como os discos rígidos tradicionais."
  ],
  "answer": 1,
  "explain": "Pode manter sessões e preferências, entre outras finalidades."
},
{
  "id": 798,
  "discipline": "Informática",
  "topic": "Computação em nuvem",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de computação em nuvem.",
  "options": [
    "Permite acesso sob demanda a recursos computacionais por meio de rede.",
    "É o conjunto de programas e instruções executados pelo computador.",
    "É software malicioso desenvolvido para comprometer sistemas, dados ou dispositivos.",
    "Copia os dados alterados desde o último backup realizado, seja ele completo ou incremental."
  ],
  "answer": 0,
  "explain": "Modelos comuns incluem IaaS, PaaS e SaaS."
},
{
  "id": 799,
  "discipline": "Informática",
  "topic": "Hardware",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente hardware?",
  "options": [
    "É uma técnica de fraude que tenta induzir a vítima a revelar dados ou executar ações por meio de mensagens ou páginas falsas.",
    "Transforma informação em formato protegido, acessível mediante chave ou mecanismo apropriado.",
    "É o conjunto de programas e instruções executados pelo computador.",
    "É a parte física do computador, formada por componentes e dispositivos."
  ],
  "answer": 3,
  "explain": "Teclado, memória RAM, processador e monitor são exemplos de hardware."
},
{
  "id": 800,
  "discipline": "Informática",
  "topic": "Software",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de software.",
  "options": [
    "É um pequeno dado armazenado pelo navegador a pedido de um site.",
    "Gerencia recursos de hardware e oferece serviços para execução de programas.",
    "É o conjunto de programas e instruções executados pelo computador.",
    "Monitora e controla tráfego de rede conforme regras de segurança."
  ],
  "answer": 2,
  "explain": "Sistemas operacionais e aplicativos são exemplos de software."
},
{
  "id": 801,
  "discipline": "Informática",
  "topic": "Memória RAM",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de memória ram.",
  "options": [
    "É malware que bloqueia acesso a dados ou sistemas, frequentemente por criptografia, e exige pagamento para suposta liberação.",
    "É memória volátil utilizada para armazenar temporariamente dados e instruções em uso.",
    "Copia os dados alterados desde o último backup realizado, seja ele completo ou incremental.",
    "É o conjunto de programas e instruções executados pelo computador."
  ],
  "answer": 1,
  "explain": "Seu conteúdo normalmente é perdido quando o equipamento é desligado."
},
{
  "id": 802,
  "discipline": "Informática",
  "topic": "Armazenamento SSD",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente armazenamento ssd?",
  "options": [
    "Utiliza memória flash e não possui partes móveis como os discos rígidos tradicionais.",
    "Permite acesso sob demanda a recursos computacionais por meio de rede.",
    "É uma técnica de fraude que tenta induzir a vítima a revelar dados ou executar ações por meio de mensagens ou páginas falsas.",
    "Transforma informação em formato protegido, acessível mediante chave ou mecanismo apropriado."
  ],
  "answer": 0,
  "explain": "Em geral, oferece menor latência e maior velocidade de acesso que HDDs."
},
{
  "id": 803,
  "discipline": "Informática",
  "topic": "Sistema operacional",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de sistema operacional.",
  "options": [
    "É memória volátil utilizada para armazenar temporariamente dados e instruções em uso.",
    "Monitora e controla tráfego de rede conforme regras de segurança.",
    "É um pequeno dado armazenado pelo navegador a pedido de um site.",
    "Gerencia recursos de hardware e oferece serviços para execução de programas."
  ],
  "answer": 3,
  "explain": "Windows, Linux, Android e macOS são exemplos."
},
{
  "id": 804,
  "discipline": "Informática",
  "topic": "Phishing",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de phishing.",
  "options": [
    "Copia os dados alterados desde o último backup realizado, seja ele completo ou incremental.",
    "É o conjunto de programas e instruções executados pelo computador.",
    "É uma técnica de fraude que tenta induzir a vítima a revelar dados ou executar ações por meio de mensagens ou páginas falsas.",
    "É software malicioso desenvolvido para comprometer sistemas, dados ou dispositivos."
  ],
  "answer": 2,
  "explain": "A prevenção inclui verificar remetentes, endereços e solicitações inesperadas."
},
{
  "id": 805,
  "discipline": "Informática",
  "topic": "Malware",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente malware?",
  "options": [
    "Gerencia recursos de hardware e oferece serviços para execução de programas.",
    "É software malicioso desenvolvido para comprometer sistemas, dados ou dispositivos.",
    "Exige dois ou mais fatores de categorias distintas para confirmar a identidade.",
    "Permite acesso sob demanda a recursos computacionais por meio de rede."
  ],
  "answer": 1,
  "explain": "Vírus, worms, trojans e ransomware são categorias de malware."
},
{
  "id": 806,
  "discipline": "Raciocínio Lógico",
  "topic": "Proposição",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente proposição?",
  "options": [
    "A proposição p e q é verdadeira somente quando ambas as proposições são verdadeiras.",
    "A condicional p → q é equivalente a ¬p ∨ q.",
    "É a soma dos valores dividida pela quantidade de valores.",
    "É uma sentença declarativa à qual se pode atribuir valor lógico verdadeiro ou falso."
  ],
  "answer": 3,
  "explain": "Perguntas, ordens e sentenças abertas não são proposições."
},
{
  "id": 807,
  "discipline": "Raciocínio Lógico",
  "topic": "Conjunção",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de conjunção.",
  "options": [
    "É uma razão de denominador 100.",
    "O princípio fundamental da contagem multiplica o número de possibilidades de etapas sucessivas independentes.",
    "A proposição p e q é verdadeira somente quando ambas as proposições são verdadeiras.",
    "A proposição p se e somente se q é verdadeira quando p e q têm o mesmo valor lógico."
  ],
  "answer": 2,
  "explain": "O conectivo é representado por ∧."
},
{
  "id": 808,
  "discipline": "Raciocínio Lógico",
  "topic": "Disjunção inclusiva",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de disjunção inclusiva.",
  "options": [
    "A proposição se p, então q é falsa apenas quando p é verdadeira e q é falsa.",
    "A proposição p ou q é falsa somente quando ambas são falsas.",
    "A negação de uma conjunção equivale à disjunção das negações; a negação de uma disjunção equivale à conjunção das negações.",
    "Em espaço amostral equiprovável, é a razão entre o número de casos favoráveis e o número de casos possíveis."
  ],
  "answer": 1,
  "explain": "O conectivo é representado por ∨."
},
{
  "id": 809,
  "discipline": "Raciocínio Lógico",
  "topic": "Condicional",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente condicional?",
  "options": [
    "A proposição se p, então q é falsa apenas quando p é verdadeira e q é falsa.",
    "É método para resolver problemas de proporcionalidade direta ou inversa.",
    "É uma sentença declarativa à qual se pode atribuir valor lógico verdadeiro ou falso.",
    "A condicional p → q é equivalente a ¬p ∨ q."
  ],
  "answer": 0,
  "explain": "O conectivo é representado por →."
},
{
  "id": 810,
  "discipline": "Raciocínio Lógico",
  "topic": "Bicondicional",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de bicondicional.",
  "options": [
    "É uma lista ordenada de termos que pode obedecer a uma regra de formação.",
    "A proposição se p, então q é falsa apenas quando p é verdadeira e q é falsa.",
    "É uma razão de denominador 100.",
    "A proposição p se e somente se q é verdadeira quando p e q têm o mesmo valor lógico."
  ],
  "answer": 3,
  "explain": "O conectivo é representado por ↔."
},
{
  "id": 811,
  "discipline": "Raciocínio Lógico",
  "topic": "Negação",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de negação.",
  "options": [
    "A negação de uma conjunção equivale à disjunção das negações; a negação de uma disjunção equivale à conjunção das negações.",
    "Em espaço amostral equiprovável, é a razão entre o número de casos favoráveis e o número de casos possíveis.",
    "A negação de uma proposição inverte seu valor lógico.",
    "A proposição p e q é verdadeira somente quando ambas as proposições são verdadeiras."
  ],
  "answer": 2,
  "explain": "Se p é verdadeira, não p é falsa, e vice-versa."
},
{
  "id": 812,
  "discipline": "Raciocínio Lógico",
  "topic": "Equivalência da condicional",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente equivalência da condicional?",
  "options": [
    "É uma sentença declarativa à qual se pode atribuir valor lógico verdadeiro ou falso.",
    "A condicional p → q é equivalente a ¬p ∨ q.",
    "A proposição p se e somente se q é verdadeira quando p e q têm o mesmo valor lógico.",
    "É método para resolver problemas de proporcionalidade direta ou inversa."
  ],
  "answer": 1,
  "explain": "Essa equivalência é útil para simplificação lógica."
},
{
  "id": 813,
  "discipline": "Raciocínio Lógico",
  "topic": "Leis de De Morgan",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de leis de de morgan.",
  "options": [
    "A negação de uma conjunção equivale à disjunção das negações; a negação de uma disjunção equivale à conjunção das negações.",
    "A união reúne elementos pertencentes a pelo menos um dos conjuntos; a interseção reúne os elementos comuns.",
    "É uma lista ordenada de termos que pode obedecer a uma regra de formação.",
    "A proposição se p, então q é falsa apenas quando p é verdadeira e q é falsa."
  ],
  "answer": 0,
  "explain": "Formalmente: ¬(p ∧ q) = ¬p ∨ ¬q e ¬(p ∨ q) = ¬p ∧ ¬q."
},
{
  "id": 814,
  "discipline": "Raciocínio Lógico",
  "topic": "Conjuntos",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de conjuntos.",
  "options": [
    "É a soma dos valores dividida pela quantidade de valores.",
    "A proposição p e q é verdadeira somente quando ambas as proposições são verdadeiras.",
    "A condicional p → q é equivalente a ¬p ∨ q.",
    "A união reúne elementos pertencentes a pelo menos um dos conjuntos; a interseção reúne os elementos comuns."
  ],
  "answer": 3,
  "explain": "Os diagramas de Venn auxiliam na visualização."
},
{
  "id": 815,
  "discipline": "Raciocínio Lógico",
  "topic": "Porcentagem",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente porcentagem?",
  "options": [
    "A proposição p se e somente se q é verdadeira quando p e q têm o mesmo valor lógico.",
    "É método para resolver problemas de proporcionalidade direta ou inversa.",
    "É uma razão de denominador 100.",
    "O princípio fundamental da contagem multiplica o número de possibilidades de etapas sucessivas independentes."
  ],
  "answer": 2,
  "explain": "Para calcular x% de um valor, multiplica-se o valor por x/100."
},
{
  "id": 816,
  "discipline": "Raciocínio Lógico",
  "topic": "Regra de três",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de regra de três.",
  "options": [
    "É uma lista ordenada de termos que pode obedecer a uma regra de formação.",
    "É método para resolver problemas de proporcionalidade direta ou inversa.",
    "A proposição p ou q é falsa somente quando ambas são falsas.",
    "A negação de uma conjunção equivale à disjunção das negações; a negação de uma disjunção equivale à conjunção das negações."
  ],
  "answer": 1,
  "explain": "A relação entre grandezas deve ser identificada antes de montar a proporção."
},
{
  "id": 817,
  "discipline": "Raciocínio Lógico",
  "topic": "Média aritmética",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de média aritmética.",
  "options": [
    "É a soma dos valores dividida pela quantidade de valores.",
    "A negação de uma proposição inverte seu valor lógico.",
    "É método para resolver problemas de proporcionalidade direta ou inversa.",
    "A proposição p e q é verdadeira somente quando ambas as proposições são verdadeiras."
  ],
  "answer": 0,
  "explain": "A média simples atribui o mesmo peso a cada observação."
},
{
  "id": 818,
  "discipline": "Raciocínio Lógico",
  "topic": "Probabilidade",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente probabilidade?",
  "options": [
    "A união reúne elementos pertencentes a pelo menos um dos conjuntos; a interseção reúne os elementos comuns.",
    "O princípio fundamental da contagem multiplica o número de possibilidades de etapas sucessivas independentes.",
    "A proposição p se e somente se q é verdadeira quando p e q têm o mesmo valor lógico.",
    "Em espaço amostral equiprovável, é a razão entre o número de casos favoráveis e o número de casos possíveis."
  ],
  "answer": 3,
  "explain": "A probabilidade varia de zero a um."
},
{
  "id": 819,
  "discipline": "Raciocínio Lógico",
  "topic": "Sequência numérica",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de sequência numérica.",
  "options": [
    "A proposição p ou q é falsa somente quando ambas são falsas.",
    "A negação de uma conjunção equivale à disjunção das negações; a negação de uma disjunção equivale à conjunção das negações.",
    "É uma lista ordenada de termos que pode obedecer a uma regra de formação.",
    "É a soma dos valores dividida pela quantidade de valores."
  ],
  "answer": 2,
  "explain": "Identificar diferenças, razões ou padrões é etapa inicial da resolução."
},
{
  "id": 820,
  "discipline": "Raciocínio Lógico",
  "topic": "Análise combinatória",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de análise combinatória.",
  "options": [
    "É método para resolver problemas de proporcionalidade direta ou inversa.",
    "O princípio fundamental da contagem multiplica o número de possibilidades de etapas sucessivas independentes.",
    "É uma sentença declarativa à qual se pode atribuir valor lógico verdadeiro ou falso.",
    "A negação de uma proposição inverte seu valor lógico."
  ],
  "answer": 1,
  "explain": "A ordem e a possibilidade de repetição definem a técnica adequada."
},
{
  "id": 821,
  "discipline": "Raciocínio Lógico",
  "topic": "Proposição",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente proposição?",
  "options": [
    "É uma sentença declarativa à qual se pode atribuir valor lógico verdadeiro ou falso.",
    "A proposição p se e somente se q é verdadeira quando p e q têm o mesmo valor lógico.",
    "É uma razão de denominador 100.",
    "O princípio fundamental da contagem multiplica o número de possibilidades de etapas sucessivas independentes."
  ],
  "answer": 0,
  "explain": "Perguntas, ordens e sentenças abertas não são proposições."
},
{
  "id": 822,
  "discipline": "Raciocínio Lógico",
  "topic": "Conjunção",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de conjunção.",
  "options": [
    "A negação de uma conjunção equivale à disjunção das negações; a negação de uma disjunção equivale à conjunção das negações.",
    "Em espaço amostral equiprovável, é a razão entre o número de casos favoráveis e o número de casos possíveis.",
    "A proposição se p, então q é falsa apenas quando p é verdadeira e q é falsa.",
    "A proposição p e q é verdadeira somente quando ambas as proposições são verdadeiras."
  ],
  "answer": 3,
  "explain": "O conectivo é representado por ∧."
},
{
  "id": 823,
  "discipline": "Raciocínio Lógico",
  "topic": "Disjunção inclusiva",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de disjunção inclusiva.",
  "options": [
    "É uma sentença declarativa à qual se pode atribuir valor lógico verdadeiro ou falso.",
    "A condicional p → q é equivalente a ¬p ∨ q.",
    "A proposição p ou q é falsa somente quando ambas são falsas.",
    "É método para resolver problemas de proporcionalidade direta ou inversa."
  ],
  "answer": 2,
  "explain": "O conectivo é representado por ∨."
},
{
  "id": 824,
  "discipline": "Raciocínio Lógico",
  "topic": "Condicional",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente condicional?",
  "options": [
    "É uma razão de denominador 100.",
    "A proposição se p, então q é falsa apenas quando p é verdadeira e q é falsa.",
    "É uma lista ordenada de termos que pode obedecer a uma regra de formação.",
    "A proposição p se e somente se q é verdadeira quando p e q têm o mesmo valor lógico."
  ],
  "answer": 1,
  "explain": "O conectivo é representado por →."
},
{
  "id": 825,
  "discipline": "Raciocínio Lógico",
  "topic": "Bicondicional",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de bicondicional.",
  "options": [
    "A proposição p se e somente se q é verdadeira quando p e q têm o mesmo valor lógico.",
    "A proposição p e q é verdadeira somente quando ambas as proposições são verdadeiras.",
    "A negação de uma conjunção equivale à disjunção das negações; a negação de uma disjunção equivale à conjunção das negações.",
    "Em espaço amostral equiprovável, é a razão entre o número de casos favoráveis e o número de casos possíveis."
  ],
  "answer": 0,
  "explain": "O conectivo é representado por ↔."
},
{
  "id": 826,
  "discipline": "Raciocínio Lógico",
  "topic": "Negação",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de negação.",
  "options": [
    "A proposição p se e somente se q é verdadeira quando p e q têm o mesmo valor lógico.",
    "É método para resolver problemas de proporcionalidade direta ou inversa.",
    "É uma sentença declarativa à qual se pode atribuir valor lógico verdadeiro ou falso.",
    "A negação de uma proposição inverte seu valor lógico."
  ],
  "answer": 3,
  "explain": "Se p é verdadeira, não p é falsa, e vice-versa."
},
{
  "id": 827,
  "discipline": "Raciocínio Lógico",
  "topic": "Equivalência da condicional",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente equivalência da condicional?",
  "options": [
    "É uma lista ordenada de termos que pode obedecer a uma regra de formação.",
    "A proposição se p, então q é falsa apenas quando p é verdadeira e q é falsa.",
    "A condicional p → q é equivalente a ¬p ∨ q.",
    "A união reúne elementos pertencentes a pelo menos um dos conjuntos; a interseção reúne os elementos comuns."
  ],
  "answer": 2,
  "explain": "Essa equivalência é útil para simplificação lógica."
},
{
  "id": 828,
  "discipline": "Raciocínio Lógico",
  "topic": "Leis de De Morgan",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de leis de de morgan.",
  "options": [
    "A condicional p → q é equivalente a ¬p ∨ q.",
    "A negação de uma conjunção equivale à disjunção das negações; a negação de uma disjunção equivale à conjunção das negações.",
    "É a soma dos valores dividida pela quantidade de valores.",
    "A proposição p e q é verdadeira somente quando ambas as proposições são verdadeiras."
  ],
  "answer": 1,
  "explain": "Formalmente: ¬(p ∧ q) = ¬p ∨ ¬q e ¬(p ∨ q) = ¬p ∧ ¬q."
},
{
  "id": 829,
  "discipline": "Raciocínio Lógico",
  "topic": "Conjuntos",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de conjuntos.",
  "options": [
    "A união reúne elementos pertencentes a pelo menos um dos conjuntos; a interseção reúne os elementos comuns.",
    "O princípio fundamental da contagem multiplica o número de possibilidades de etapas sucessivas independentes.",
    "A proposição p se e somente se q é verdadeira quando p e q têm o mesmo valor lógico.",
    "É método para resolver problemas de proporcionalidade direta ou inversa."
  ],
  "answer": 0,
  "explain": "Os diagramas de Venn auxiliam na visualização."
},
{
  "id": 830,
  "discipline": "Raciocínio Lógico",
  "topic": "Porcentagem",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente porcentagem?",
  "options": [
    "A proposição p ou q é falsa somente quando ambas são falsas.",
    "A negação de uma conjunção equivale à disjunção das negações; a negação de uma disjunção equivale à conjunção das negações.",
    "É uma lista ordenada de termos que pode obedecer a uma regra de formação.",
    "É uma razão de denominador 100."
  ],
  "answer": 3,
  "explain": "Para calcular x% de um valor, multiplica-se o valor por x/100."
},
{
  "id": 831,
  "discipline": "Raciocínio Lógico",
  "topic": "Regra de três",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de regra de três.",
  "options": [
    "É a soma dos valores dividida pela quantidade de valores.",
    "A proposição p e q é verdadeira somente quando ambas as proposições são verdadeiras.",
    "É método para resolver problemas de proporcionalidade direta ou inversa.",
    "A negação de uma proposição inverte seu valor lógico."
  ],
  "answer": 2,
  "explain": "A relação entre grandezas deve ser identificada antes de montar a proporção."
},
{
  "id": 832,
  "discipline": "Raciocínio Lógico",
  "topic": "Média aritmética",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de média aritmética.",
  "options": [
    "A proposição p se e somente se q é verdadeira quando p e q têm o mesmo valor lógico.",
    "É a soma dos valores dividida pela quantidade de valores.",
    "A união reúne elementos pertencentes a pelo menos um dos conjuntos; a interseção reúne os elementos comuns.",
    "O princípio fundamental da contagem multiplica o número de possibilidades de etapas sucessivas independentes."
  ],
  "answer": 1,
  "explain": "A média simples atribui o mesmo peso a cada observação."
},
{
  "id": 833,
  "discipline": "Raciocínio Lógico",
  "topic": "Probabilidade",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente probabilidade?",
  "options": [
    "Em espaço amostral equiprovável, é a razão entre o número de casos favoráveis e o número de casos possíveis.",
    "É a soma dos valores dividida pela quantidade de valores.",
    "A proposição p ou q é falsa somente quando ambas são falsas.",
    "A negação de uma conjunção equivale à disjunção das negações; a negação de uma disjunção equivale à conjunção das negações."
  ],
  "answer": 0,
  "explain": "A probabilidade varia de zero a um."
},
{
  "id": 834,
  "discipline": "Raciocínio Lógico",
  "topic": "Sequência numérica",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de sequência numérica.",
  "options": [
    "É uma sentença declarativa à qual se pode atribuir valor lógico verdadeiro ou falso.",
    "A negação de uma proposição inverte seu valor lógico.",
    "É método para resolver problemas de proporcionalidade direta ou inversa.",
    "É uma lista ordenada de termos que pode obedecer a uma regra de formação."
  ],
  "answer": 3,
  "explain": "Identificar diferenças, razões ou padrões é etapa inicial da resolução."
},
{
  "id": 835,
  "discipline": "Raciocínio Lógico",
  "topic": "Análise combinatória",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de análise combinatória.",
  "options": [
    "A união reúne elementos pertencentes a pelo menos um dos conjuntos; a interseção reúne os elementos comuns.",
    "É uma lista ordenada de termos que pode obedecer a uma regra de formação.",
    "O princípio fundamental da contagem multiplica o número de possibilidades de etapas sucessivas independentes.",
    "A proposição se p, então q é falsa apenas quando p é verdadeira e q é falsa."
  ],
  "answer": 2,
  "explain": "A ordem e a possibilidade de repetição definem a técnica adequada."
},
{
  "id": 836,
  "discipline": "Raciocínio Lógico",
  "topic": "Proposição",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente proposição?",
  "options": [
    "A proposição se p, então q é falsa apenas quando p é verdadeira e q é falsa.",
    "É uma sentença declarativa à qual se pode atribuir valor lógico verdadeiro ou falso.",
    "A negação de uma conjunção equivale à disjunção das negações; a negação de uma disjunção equivale à conjunção das negações.",
    "Em espaço amostral equiprovável, é a razão entre o número de casos favoráveis e o número de casos possíveis."
  ],
  "answer": 1,
  "explain": "Perguntas, ordens e sentenças abertas não são proposições."
},
{
  "id": 837,
  "discipline": "Raciocínio Lógico",
  "topic": "Conjunção",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de conjunção.",
  "options": [
    "A proposição p e q é verdadeira somente quando ambas as proposições são verdadeiras.",
    "É método para resolver problemas de proporcionalidade direta ou inversa.",
    "É uma sentença declarativa à qual se pode atribuir valor lógico verdadeiro ou falso.",
    "A condicional p → q é equivalente a ¬p ∨ q."
  ],
  "answer": 0,
  "explain": "O conectivo é representado por ∧."
},
{
  "id": 838,
  "discipline": "Raciocínio Lógico",
  "topic": "Disjunção inclusiva",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de disjunção inclusiva.",
  "options": [
    "É uma lista ordenada de termos que pode obedecer a uma regra de formação.",
    "A proposição p se e somente se q é verdadeira quando p e q têm o mesmo valor lógico.",
    "É uma razão de denominador 100.",
    "A proposição p ou q é falsa somente quando ambas são falsas."
  ],
  "answer": 3,
  "explain": "O conectivo é representado por ∨."
},
{
  "id": 839,
  "discipline": "Raciocínio Lógico",
  "topic": "Condicional",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente condicional?",
  "options": [
    "A negação de uma conjunção equivale à disjunção das negações; a negação de uma disjunção equivale à conjunção das negações.",
    "Em espaço amostral equiprovável, é a razão entre o número de casos favoráveis e o número de casos possíveis.",
    "A proposição se p, então q é falsa apenas quando p é verdadeira e q é falsa.",
    "A proposição p e q é verdadeira somente quando ambas as proposições são verdadeiras."
  ],
  "answer": 2,
  "explain": "O conectivo é representado por →."
},
{
  "id": 840,
  "discipline": "Raciocínio Lógico",
  "topic": "Bicondicional",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de bicondicional.",
  "options": [
    "É uma sentença declarativa à qual se pode atribuir valor lógico verdadeiro ou falso.",
    "A proposição p se e somente se q é verdadeira quando p e q têm o mesmo valor lógico.",
    "A negação de uma proposição inverte seu valor lógico.",
    "É método para resolver problemas de proporcionalidade direta ou inversa."
  ],
  "answer": 1,
  "explain": "O conectivo é representado por ↔."
},
{
  "id": 841,
  "discipline": "Raciocínio Lógico",
  "topic": "Negação",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de negação.",
  "options": [
    "A negação de uma proposição inverte seu valor lógico.",
    "A união reúne elementos pertencentes a pelo menos um dos conjuntos; a interseção reúne os elementos comuns.",
    "É uma lista ordenada de termos que pode obedecer a uma regra de formação.",
    "A proposição se p, então q é falsa apenas quando p é verdadeira e q é falsa."
  ],
  "answer": 0,
  "explain": "Se p é verdadeira, não p é falsa, e vice-versa."
},
{
  "id": 842,
  "discipline": "Raciocínio Lógico",
  "topic": "Equivalência da condicional",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente equivalência da condicional?",
  "options": [
    "É a soma dos valores dividida pela quantidade de valores.",
    "A proposição p e q é verdadeira somente quando ambas as proposições são verdadeiras.",
    "A negação de uma conjunção equivale à disjunção das negações; a negação de uma disjunção equivale à conjunção das negações.",
    "A condicional p → q é equivalente a ¬p ∨ q."
  ],
  "answer": 3,
  "explain": "Essa equivalência é útil para simplificação lógica."
},
{
  "id": 843,
  "discipline": "Raciocínio Lógico",
  "topic": "Leis de De Morgan",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de leis de de morgan.",
  "options": [
    "A proposição p se e somente se q é verdadeira quando p e q têm o mesmo valor lógico.",
    "É método para resolver problemas de proporcionalidade direta ou inversa.",
    "A negação de uma conjunção equivale à disjunção das negações; a negação de uma disjunção equivale à conjunção das negações.",
    "O princípio fundamental da contagem multiplica o número de possibilidades de etapas sucessivas independentes."
  ],
  "answer": 2,
  "explain": "Formalmente: ¬(p ∧ q) = ¬p ∨ ¬q e ¬(p ∨ q) = ¬p ∧ ¬q."
},
{
  "id": 844,
  "discipline": "Raciocínio Lógico",
  "topic": "Conjuntos",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de conjuntos.",
  "options": [
    "É uma lista ordenada de termos que pode obedecer a uma regra de formação.",
    "A união reúne elementos pertencentes a pelo menos um dos conjuntos; a interseção reúne os elementos comuns.",
    "A proposição p ou q é falsa somente quando ambas são falsas.",
    "A negação de uma conjunção equivale à disjunção das negações; a negação de uma disjunção equivale à conjunção das negações."
  ],
  "answer": 1,
  "explain": "Os diagramas de Venn auxiliam na visualização."
},
{
  "id": 845,
  "discipline": "Raciocínio Lógico",
  "topic": "Porcentagem",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente porcentagem?",
  "options": [
    "É uma razão de denominador 100.",
    "A negação de uma proposição inverte seu valor lógico.",
    "É a soma dos valores dividida pela quantidade de valores.",
    "A proposição p e q é verdadeira somente quando ambas as proposições são verdadeiras."
  ],
  "answer": 0,
  "explain": "Para calcular x% de um valor, multiplica-se o valor por x/100."
},
{
  "id": 846,
  "discipline": "Raciocínio Lógico",
  "topic": "Regra de três",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de regra de três.",
  "options": [
    "A união reúne elementos pertencentes a pelo menos um dos conjuntos; a interseção reúne os elementos comuns.",
    "O princípio fundamental da contagem multiplica o número de possibilidades de etapas sucessivas independentes.",
    "A proposição p se e somente se q é verdadeira quando p e q têm o mesmo valor lógico.",
    "É método para resolver problemas de proporcionalidade direta ou inversa."
  ],
  "answer": 3,
  "explain": "A relação entre grandezas deve ser identificada antes de montar a proporção."
},
{
  "id": 847,
  "discipline": "Raciocínio Lógico",
  "topic": "Média aritmética",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de média aritmética.",
  "options": [
    "A proposição p ou q é falsa somente quando ambas são falsas.",
    "A negação de uma conjunção equivale à disjunção das negações; a negação de uma disjunção equivale à conjunção das negações.",
    "É a soma dos valores dividida pela quantidade de valores.",
    "Em espaço amostral equiprovável, é a razão entre o número de casos favoráveis e o número de casos possíveis."
  ],
  "answer": 2,
  "explain": "A média simples atribui o mesmo peso a cada observação."
},
{
  "id": 848,
  "discipline": "Raciocínio Lógico",
  "topic": "Probabilidade",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente probabilidade?",
  "options": [
    "É método para resolver problemas de proporcionalidade direta ou inversa.",
    "Em espaço amostral equiprovável, é a razão entre o número de casos favoráveis e o número de casos possíveis.",
    "É uma sentença declarativa à qual se pode atribuir valor lógico verdadeiro ou falso.",
    "A negação de uma proposição inverte seu valor lógico."
  ],
  "answer": 1,
  "explain": "A probabilidade varia de zero a um."
},
{
  "id": 849,
  "discipline": "Raciocínio Lógico",
  "topic": "Sequência numérica",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de sequência numérica.",
  "options": [
    "É uma lista ordenada de termos que pode obedecer a uma regra de formação.",
    "A proposição se p, então q é falsa apenas quando p é verdadeira e q é falsa.",
    "A união reúne elementos pertencentes a pelo menos um dos conjuntos; a interseção reúne os elementos comuns.",
    "O princípio fundamental da contagem multiplica o número de possibilidades de etapas sucessivas independentes."
  ],
  "answer": 0,
  "explain": "Identificar diferenças, razões ou padrões é etapa inicial da resolução."
},
{
  "id": 850,
  "discipline": "Raciocínio Lógico",
  "topic": "Análise combinatória",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de análise combinatória.",
  "options": [
    "A condicional p → q é equivalente a ¬p ∨ q.",
    "É a soma dos valores dividida pela quantidade de valores.",
    "A proposição p ou q é falsa somente quando ambas são falsas.",
    "O princípio fundamental da contagem multiplica o número de possibilidades de etapas sucessivas independentes."
  ],
  "answer": 3,
  "explain": "A ordem e a possibilidade de repetição definem a técnica adequada."
},
{
  "id": 851,
  "discipline": "Raciocínio Lógico",
  "topic": "Proposição",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente proposição?",
  "options": [
    "A proposição p e q é verdadeira somente quando ambas as proposições são verdadeiras.",
    "A condicional p → q é equivalente a ¬p ∨ q.",
    "É uma sentença declarativa à qual se pode atribuir valor lógico verdadeiro ou falso.",
    "É método para resolver problemas de proporcionalidade direta ou inversa."
  ],
  "answer": 2,
  "explain": "Perguntas, ordens e sentenças abertas não são proposições."
},
{
  "id": 852,
  "discipline": "Raciocínio Lógico",
  "topic": "Conjunção",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de conjunção.",
  "options": [
    "É uma razão de denominador 100.",
    "A proposição p e q é verdadeira somente quando ambas as proposições são verdadeiras.",
    "É uma lista ordenada de termos que pode obedecer a uma regra de formação.",
    "A proposição p se e somente se q é verdadeira quando p e q têm o mesmo valor lógico."
  ],
  "answer": 1,
  "explain": "O conectivo é representado por ∧."
},
{
  "id": 853,
  "discipline": "Raciocínio Lógico",
  "topic": "Disjunção inclusiva",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de disjunção inclusiva.",
  "options": [
    "A proposição p ou q é falsa somente quando ambas são falsas.",
    "A proposição p e q é verdadeira somente quando ambas as proposições são verdadeiras.",
    "A negação de uma conjunção equivale à disjunção das negações; a negação de uma disjunção equivale à conjunção das negações.",
    "Em espaço amostral equiprovável, é a razão entre o número de casos favoráveis e o número de casos possíveis."
  ],
  "answer": 0,
  "explain": "O conectivo é representado por ∨."
},
{
  "id": 854,
  "discipline": "Raciocínio Lógico",
  "topic": "Condicional",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente condicional?",
  "options": [
    "A negação de uma proposição inverte seu valor lógico.",
    "É método para resolver problemas de proporcionalidade direta ou inversa.",
    "É uma sentença declarativa à qual se pode atribuir valor lógico verdadeiro ou falso.",
    "A proposição se p, então q é falsa apenas quando p é verdadeira e q é falsa."
  ],
  "answer": 3,
  "explain": "O conectivo é representado por →."
},
{
  "id": 855,
  "discipline": "Raciocínio Lógico",
  "topic": "Bicondicional",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de bicondicional.",
  "options": [
    "É uma lista ordenada de termos que pode obedecer a uma regra de formação.",
    "A proposição se p, então q é falsa apenas quando p é verdadeira e q é falsa.",
    "A proposição p se e somente se q é verdadeira quando p e q têm o mesmo valor lógico.",
    "A união reúne elementos pertencentes a pelo menos um dos conjuntos; a interseção reúne os elementos comuns."
  ],
  "answer": 2,
  "explain": "O conectivo é representado por ↔."
},
{
  "id": 856,
  "discipline": "Raciocínio Lógico",
  "topic": "Negação",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de negação.",
  "options": [
    "A negação de uma conjunção equivale à disjunção das negações; a negação de uma disjunção equivale à conjunção das negações.",
    "A negação de uma proposição inverte seu valor lógico.",
    "É a soma dos valores dividida pela quantidade de valores.",
    "A proposição p e q é verdadeira somente quando ambas as proposições são verdadeiras."
  ],
  "answer": 1,
  "explain": "Se p é verdadeira, não p é falsa, e vice-versa."
},
{
  "id": 857,
  "discipline": "Raciocínio Lógico",
  "topic": "Equivalência da condicional",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente equivalência da condicional?",
  "options": [
    "A condicional p → q é equivalente a ¬p ∨ q.",
    "O princípio fundamental da contagem multiplica o número de possibilidades de etapas sucessivas independentes.",
    "A proposição p se e somente se q é verdadeira quando p e q têm o mesmo valor lógico.",
    "É método para resolver problemas de proporcionalidade direta ou inversa."
  ],
  "answer": 0,
  "explain": "Essa equivalência é útil para simplificação lógica."
},
{
  "id": 858,
  "discipline": "Raciocínio Lógico",
  "topic": "Leis de De Morgan",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de leis de de morgan.",
  "options": [
    "A proposição p ou q é falsa somente quando ambas são falsas.",
    "A união reúne elementos pertencentes a pelo menos um dos conjuntos; a interseção reúne os elementos comuns.",
    "É uma lista ordenada de termos que pode obedecer a uma regra de formação.",
    "A negação de uma conjunção equivale à disjunção das negações; a negação de uma disjunção equivale à conjunção das negações."
  ],
  "answer": 3,
  "explain": "Formalmente: ¬(p ∧ q) = ¬p ∨ ¬q e ¬(p ∨ q) = ¬p ∧ ¬q."
},
{
  "id": 859,
  "discipline": "Raciocínio Lógico",
  "topic": "Conjuntos",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de conjuntos.",
  "options": [
    "É a soma dos valores dividida pela quantidade de valores.",
    "A proposição p e q é verdadeira somente quando ambas as proposições são verdadeiras.",
    "A união reúne elementos pertencentes a pelo menos um dos conjuntos; a interseção reúne os elementos comuns.",
    "A negação de uma proposição inverte seu valor lógico."
  ],
  "answer": 2,
  "explain": "Os diagramas de Venn auxiliam na visualização."
},
{
  "id": 860,
  "discipline": "Raciocínio Lógico",
  "topic": "Porcentagem",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente porcentagem?",
  "options": [
    "A proposição p se e somente se q é verdadeira quando p e q têm o mesmo valor lógico.",
    "É uma razão de denominador 100.",
    "A união reúne elementos pertencentes a pelo menos um dos conjuntos; a interseção reúne os elementos comuns.",
    "O princípio fundamental da contagem multiplica o número de possibilidades de etapas sucessivas independentes."
  ],
  "answer": 1,
  "explain": "Para calcular x% de um valor, multiplica-se o valor por x/100."
},
{
  "id": 861,
  "discipline": "Raciocínio Lógico",
  "topic": "Regra de três",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de regra de três.",
  "options": [
    "É método para resolver problemas de proporcionalidade direta ou inversa.",
    "Em espaço amostral equiprovável, é a razão entre o número de casos favoráveis e o número de casos possíveis.",
    "A proposição p ou q é falsa somente quando ambas são falsas.",
    "A negação de uma conjunção equivale à disjunção das negações; a negação de uma disjunção equivale à conjunção das negações."
  ],
  "answer": 0,
  "explain": "A relação entre grandezas deve ser identificada antes de montar a proporção."
},
{
  "id": 862,
  "discipline": "Raciocínio Lógico",
  "topic": "Média aritmética",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de média aritmética.",
  "options": [
    "É uma sentença declarativa à qual se pode atribuir valor lógico verdadeiro ou falso.",
    "A negação de uma proposição inverte seu valor lógico.",
    "É método para resolver problemas de proporcionalidade direta ou inversa.",
    "É a soma dos valores dividida pela quantidade de valores."
  ],
  "answer": 3,
  "explain": "A média simples atribui o mesmo peso a cada observação."
},
{
  "id": 863,
  "discipline": "Raciocínio Lógico",
  "topic": "Probabilidade",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente probabilidade?",
  "options": [
    "A união reúne elementos pertencentes a pelo menos um dos conjuntos; a interseção reúne os elementos comuns.",
    "O princípio fundamental da contagem multiplica o número de possibilidades de etapas sucessivas independentes.",
    "Em espaço amostral equiprovável, é a razão entre o número de casos favoráveis e o número de casos possíveis.",
    "A proposição se p, então q é falsa apenas quando p é verdadeira e q é falsa."
  ],
  "answer": 2,
  "explain": "A probabilidade varia de zero a um."
},
{
  "id": 864,
  "discipline": "Raciocínio Lógico",
  "topic": "Sequência numérica",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de sequência numérica.",
  "options": [
    "A proposição p ou q é falsa somente quando ambas são falsas.",
    "É uma lista ordenada de termos que pode obedecer a uma regra de formação.",
    "A condicional p → q é equivalente a ¬p ∨ q.",
    "É a soma dos valores dividida pela quantidade de valores."
  ],
  "answer": 1,
  "explain": "Identificar diferenças, razões ou padrões é etapa inicial da resolução."
},
{
  "id": 865,
  "discipline": "Raciocínio Lógico",
  "topic": "Análise combinatória",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de análise combinatória.",
  "options": [
    "O princípio fundamental da contagem multiplica o número de possibilidades de etapas sucessivas independentes.",
    "É uma razão de denominador 100.",
    "É uma sentença declarativa à qual se pode atribuir valor lógico verdadeiro ou falso.",
    "A negação de uma proposição inverte seu valor lógico."
  ],
  "answer": 0,
  "explain": "A ordem e a possibilidade de repetição definem a técnica adequada."
},
{
  "id": 866,
  "discipline": "Raciocínio Lógico",
  "topic": "Proposição",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente proposição?",
  "options": [
    "É uma lista ordenada de termos que pode obedecer a uma regra de formação.",
    "A proposição p se e somente se q é verdadeira quando p e q têm o mesmo valor lógico.",
    "É uma razão de denominador 100.",
    "É uma sentença declarativa à qual se pode atribuir valor lógico verdadeiro ou falso."
  ],
  "answer": 3,
  "explain": "Perguntas, ordens e sentenças abertas não são proposições."
},
{
  "id": 867,
  "discipline": "Raciocínio Lógico",
  "topic": "Conjunção",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de conjunção.",
  "options": [
    "A negação de uma conjunção equivale à disjunção das negações; a negação de uma disjunção equivale à conjunção das negações.",
    "Em espaço amostral equiprovável, é a razão entre o número de casos favoráveis e o número de casos possíveis.",
    "A proposição p e q é verdadeira somente quando ambas as proposições são verdadeiras.",
    "A proposição p ou q é falsa somente quando ambas são falsas."
  ],
  "answer": 2,
  "explain": "O conectivo é representado por ∧."
},
{
  "id": 868,
  "discipline": "Raciocínio Lógico",
  "topic": "Disjunção inclusiva",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de disjunção inclusiva.",
  "options": [
    "É uma sentença declarativa à qual se pode atribuir valor lógico verdadeiro ou falso.",
    "A proposição p ou q é falsa somente quando ambas são falsas.",
    "A negação de uma proposição inverte seu valor lógico.",
    "É método para resolver problemas de proporcionalidade direta ou inversa."
  ],
  "answer": 1,
  "explain": "O conectivo é representado por ∨."
},
{
  "id": 869,
  "discipline": "Raciocínio Lógico",
  "topic": "Condicional",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente condicional?",
  "options": [
    "A proposição se p, então q é falsa apenas quando p é verdadeira e q é falsa.",
    "A união reúne elementos pertencentes a pelo menos um dos conjuntos; a interseção reúne os elementos comuns.",
    "É uma lista ordenada de termos que pode obedecer a uma regra de formação.",
    "A proposição p se e somente se q é verdadeira quando p e q têm o mesmo valor lógico."
  ],
  "answer": 0,
  "explain": "O conectivo é representado por →."
},
{
  "id": 870,
  "discipline": "Raciocínio Lógico",
  "topic": "Bicondicional",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de bicondicional.",
  "options": [
    "É a soma dos valores dividida pela quantidade de valores.",
    "A proposição p e q é verdadeira somente quando ambas as proposições são verdadeiras.",
    "A negação de uma conjunção equivale à disjunção das negações; a negação de uma disjunção equivale à conjunção das negações.",
    "A proposição p se e somente se q é verdadeira quando p e q têm o mesmo valor lógico."
  ],
  "answer": 3,
  "explain": "O conectivo é representado por ↔."
},
{
  "id": 871,
  "discipline": "Raciocínio Lógico",
  "topic": "Negação",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de negação.",
  "options": [
    "A proposição p se e somente se q é verdadeira quando p e q têm o mesmo valor lógico.",
    "É método para resolver problemas de proporcionalidade direta ou inversa.",
    "A negação de uma proposição inverte seu valor lógico.",
    "O princípio fundamental da contagem multiplica o número de possibilidades de etapas sucessivas independentes."
  ],
  "answer": 2,
  "explain": "Se p é verdadeira, não p é falsa, e vice-versa."
},
{
  "id": 872,
  "discipline": "Raciocínio Lógico",
  "topic": "Equivalência da condicional",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente equivalência da condicional?",
  "options": [
    "É uma lista ordenada de termos que pode obedecer a uma regra de formação.",
    "A condicional p → q é equivalente a ¬p ∨ q.",
    "A proposição p ou q é falsa somente quando ambas são falsas.",
    "A união reúne elementos pertencentes a pelo menos um dos conjuntos; a interseção reúne os elementos comuns."
  ],
  "answer": 1,
  "explain": "Essa equivalência é útil para simplificação lógica."
},
{
  "id": 873,
  "discipline": "Raciocínio Lógico",
  "topic": "Leis de De Morgan",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de leis de de morgan.",
  "options": [
    "A negação de uma conjunção equivale à disjunção das negações; a negação de uma disjunção equivale à conjunção das negações.",
    "A negação de uma proposição inverte seu valor lógico.",
    "É a soma dos valores dividida pela quantidade de valores.",
    "A proposição p e q é verdadeira somente quando ambas as proposições são verdadeiras."
  ],
  "answer": 0,
  "explain": "Formalmente: ¬(p ∧ q) = ¬p ∨ ¬q e ¬(p ∨ q) = ¬p ∧ ¬q."
},
{
  "id": 874,
  "discipline": "Raciocínio Lógico",
  "topic": "Conjuntos",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de conjuntos.",
  "options": [
    "É uma razão de denominador 100.",
    "O princípio fundamental da contagem multiplica o número de possibilidades de etapas sucessivas independentes.",
    "A proposição p se e somente se q é verdadeira quando p e q têm o mesmo valor lógico.",
    "A união reúne elementos pertencentes a pelo menos um dos conjuntos; a interseção reúne os elementos comuns."
  ],
  "answer": 3,
  "explain": "Os diagramas de Venn auxiliam na visualização."
},
{
  "id": 875,
  "discipline": "Raciocínio Lógico",
  "topic": "Porcentagem",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente porcentagem?",
  "options": [
    "A proposição p ou q é falsa somente quando ambas são falsas.",
    "A negação de uma conjunção equivale à disjunção das negações; a negação de uma disjunção equivale à conjunção das negações.",
    "É uma razão de denominador 100.",
    "Em espaço amostral equiprovável, é a razão entre o número de casos favoráveis e o número de casos possíveis."
  ],
  "answer": 2,
  "explain": "Para calcular x% de um valor, multiplica-se o valor por x/100."
},
{
  "id": 876,
  "discipline": "Raciocínio Lógico",
  "topic": "Regra de três",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de regra de três.",
  "options": [
    "É a soma dos valores dividida pela quantidade de valores.",
    "É método para resolver problemas de proporcionalidade direta ou inversa.",
    "É uma sentença declarativa à qual se pode atribuir valor lógico verdadeiro ou falso.",
    "A negação de uma proposição inverte seu valor lógico."
  ],
  "answer": 1,
  "explain": "A relação entre grandezas deve ser identificada antes de montar a proporção."
},
{
  "id": 877,
  "discipline": "Raciocínio Lógico",
  "topic": "Média aritmética",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de média aritmética.",
  "options": [
    "É a soma dos valores dividida pela quantidade de valores.",
    "A proposição se p, então q é falsa apenas quando p é verdadeira e q é falsa.",
    "A união reúne elementos pertencentes a pelo menos um dos conjuntos; a interseção reúne os elementos comuns.",
    "O princípio fundamental da contagem multiplica o número de possibilidades de etapas sucessivas independentes."
  ],
  "answer": 0,
  "explain": "A média simples atribui o mesmo peso a cada observação."
},
{
  "id": 878,
  "discipline": "Raciocínio Lógico",
  "topic": "Probabilidade",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente probabilidade?",
  "options": [
    "A condicional p → q é equivalente a ¬p ∨ q.",
    "É a soma dos valores dividida pela quantidade de valores.",
    "A proposição p ou q é falsa somente quando ambas são falsas.",
    "Em espaço amostral equiprovável, é a razão entre o número de casos favoráveis e o número de casos possíveis."
  ],
  "answer": 3,
  "explain": "A probabilidade varia de zero a um."
},
{
  "id": 879,
  "discipline": "Raciocínio Lógico",
  "topic": "Sequência numérica",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de sequência numérica.",
  "options": [
    "É uma sentença declarativa à qual se pode atribuir valor lógico verdadeiro ou falso.",
    "A negação de uma proposição inverte seu valor lógico.",
    "É uma lista ordenada de termos que pode obedecer a uma regra de formação.",
    "É uma razão de denominador 100."
  ],
  "answer": 2,
  "explain": "Identificar diferenças, razões ou padrões é etapa inicial da resolução."
},
{
  "id": 880,
  "discipline": "Raciocínio Lógico",
  "topic": "Análise combinatória",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de análise combinatória.",
  "options": [
    "A união reúne elementos pertencentes a pelo menos um dos conjuntos; a interseção reúne os elementos comuns.",
    "O princípio fundamental da contagem multiplica o número de possibilidades de etapas sucessivas independentes.",
    "Em espaço amostral equiprovável, é a razão entre o número de casos favoráveis e o número de casos possíveis.",
    "A proposição se p, então q é falsa apenas quando p é verdadeira e q é falsa."
  ],
  "answer": 1,
  "explain": "A ordem e a possibilidade de repetição definem a técnica adequada."
},
{
  "id": 881,
  "discipline": "Raciocínio Lógico",
  "topic": "Proposição",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente proposição?",
  "options": [
    "É uma sentença declarativa à qual se pode atribuir valor lógico verdadeiro ou falso.",
    "A proposição p ou q é falsa somente quando ambas são falsas.",
    "A negação de uma conjunção equivale à disjunção das negações; a negação de uma disjunção equivale à conjunção das negações.",
    "Em espaço amostral equiprovável, é a razão entre o número de casos favoráveis e o número de casos possíveis."
  ],
  "answer": 0,
  "explain": "Perguntas, ordens e sentenças abertas não são proposições."
},
{
  "id": 882,
  "discipline": "Raciocínio Lógico",
  "topic": "Conjunção",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de conjunção.",
  "options": [
    "A negação de uma proposição inverte seu valor lógico.",
    "É método para resolver problemas de proporcionalidade direta ou inversa.",
    "É uma sentença declarativa à qual se pode atribuir valor lógico verdadeiro ou falso.",
    "A proposição p e q é verdadeira somente quando ambas as proposições são verdadeiras."
  ],
  "answer": 3,
  "explain": "O conectivo é representado por ∧."
},
{
  "id": 883,
  "discipline": "Raciocínio Lógico",
  "topic": "Disjunção inclusiva",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de disjunção inclusiva.",
  "options": [
    "É uma lista ordenada de termos que pode obedecer a uma regra de formação.",
    "A proposição p se e somente se q é verdadeira quando p e q têm o mesmo valor lógico.",
    "A proposição p ou q é falsa somente quando ambas são falsas.",
    "A união reúne elementos pertencentes a pelo menos um dos conjuntos; a interseção reúne os elementos comuns."
  ],
  "answer": 2,
  "explain": "O conectivo é representado por ∨."
},
{
  "id": 884,
  "discipline": "Raciocínio Lógico",
  "topic": "Condicional",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente condicional?",
  "options": [
    "A negação de uma conjunção equivale à disjunção das negações; a negação de uma disjunção equivale à conjunção das negações.",
    "A proposição se p, então q é falsa apenas quando p é verdadeira e q é falsa.",
    "É a soma dos valores dividida pela quantidade de valores.",
    "A proposição p e q é verdadeira somente quando ambas as proposições são verdadeiras."
  ],
  "answer": 1,
  "explain": "O conectivo é representado por →."
},
{
  "id": 885,
  "discipline": "Raciocínio Lógico",
  "topic": "Bicondicional",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de bicondicional.",
  "options": [
    "A proposição p se e somente se q é verdadeira quando p e q têm o mesmo valor lógico.",
    "O princípio fundamental da contagem multiplica o número de possibilidades de etapas sucessivas independentes.",
    "A negação de uma proposição inverte seu valor lógico.",
    "É método para resolver problemas de proporcionalidade direta ou inversa."
  ],
  "answer": 0,
  "explain": "O conectivo é representado por ↔."
},
{
  "id": 886,
  "discipline": "Raciocínio Lógico",
  "topic": "Negação",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de negação.",
  "options": [
    "A proposição p ou q é falsa somente quando ambas são falsas.",
    "A união reúne elementos pertencentes a pelo menos um dos conjuntos; a interseção reúne os elementos comuns.",
    "É uma lista ordenada de termos que pode obedecer a uma regra de formação.",
    "A negação de uma proposição inverte seu valor lógico."
  ],
  "answer": 3,
  "explain": "Se p é verdadeira, não p é falsa, e vice-versa."
},
{
  "id": 887,
  "discipline": "Raciocínio Lógico",
  "topic": "Equivalência da condicional",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente equivalência da condicional?",
  "options": [
    "É a soma dos valores dividida pela quantidade de valores.",
    "A proposição p e q é verdadeira somente quando ambas as proposições são verdadeiras.",
    "A condicional p → q é equivalente a ¬p ∨ q.",
    "A negação de uma proposição inverte seu valor lógico."
  ],
  "answer": 2,
  "explain": "Essa equivalência é útil para simplificação lógica."
},
{
  "id": 888,
  "discipline": "Raciocínio Lógico",
  "topic": "Leis de De Morgan",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de leis de de morgan.",
  "options": [
    "A proposição p se e somente se q é verdadeira quando p e q têm o mesmo valor lógico.",
    "A negação de uma conjunção equivale à disjunção das negações; a negação de uma disjunção equivale à conjunção das negações.",
    "É uma razão de denominador 100.",
    "O princípio fundamental da contagem multiplica o número de possibilidades de etapas sucessivas independentes."
  ],
  "answer": 1,
  "explain": "Formalmente: ¬(p ∧ q) = ¬p ∨ ¬q e ¬(p ∨ q) = ¬p ∧ ¬q."
},
{
  "id": 889,
  "discipline": "Raciocínio Lógico",
  "topic": "Conjuntos",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de conjuntos.",
  "options": [
    "A união reúne elementos pertencentes a pelo menos um dos conjuntos; a interseção reúne os elementos comuns.",
    "Em espaço amostral equiprovável, é a razão entre o número de casos favoráveis e o número de casos possíveis.",
    "A proposição p ou q é falsa somente quando ambas são falsas.",
    "A negação de uma conjunção equivale à disjunção das negações; a negação de uma disjunção equivale à conjunção das negações."
  ],
  "answer": 0,
  "explain": "Os diagramas de Venn auxiliam na visualização."
},
{
  "id": 890,
  "discipline": "Raciocínio Lógico",
  "topic": "Porcentagem",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente porcentagem?",
  "options": [
    "É uma sentença declarativa à qual se pode atribuir valor lógico verdadeiro ou falso.",
    "A negação de uma proposição inverte seu valor lógico.",
    "É a soma dos valores dividida pela quantidade de valores.",
    "É uma razão de denominador 100."
  ],
  "answer": 3,
  "explain": "Para calcular x% de um valor, multiplica-se o valor por x/100."
},
{
  "id": 891,
  "discipline": "Raciocínio Lógico",
  "topic": "Regra de três",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de regra de três.",
  "options": [
    "A união reúne elementos pertencentes a pelo menos um dos conjuntos; a interseção reúne os elementos comuns.",
    "O princípio fundamental da contagem multiplica o número de possibilidades de etapas sucessivas independentes.",
    "É método para resolver problemas de proporcionalidade direta ou inversa.",
    "A proposição se p, então q é falsa apenas quando p é verdadeira e q é falsa."
  ],
  "answer": 2,
  "explain": "A relação entre grandezas deve ser identificada antes de montar a proporção."
},
{
  "id": 892,
  "discipline": "Raciocínio Lógico",
  "topic": "Média aritmética",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de média aritmética.",
  "options": [
    "A proposição p ou q é falsa somente quando ambas são falsas.",
    "É a soma dos valores dividida pela quantidade de valores.",
    "A condicional p → q é equivalente a ¬p ∨ q.",
    "Em espaço amostral equiprovável, é a razão entre o número de casos favoráveis e o número de casos possíveis."
  ],
  "answer": 1,
  "explain": "A média simples atribui o mesmo peso a cada observação."
},
{
  "id": 893,
  "discipline": "Raciocínio Lógico",
  "topic": "Probabilidade",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente probabilidade?",
  "options": [
    "Em espaço amostral equiprovável, é a razão entre o número de casos favoráveis e o número de casos possíveis.",
    "É uma razão de denominador 100.",
    "É uma sentença declarativa à qual se pode atribuir valor lógico verdadeiro ou falso.",
    "A negação de uma proposição inverte seu valor lógico."
  ],
  "answer": 0,
  "explain": "A probabilidade varia de zero a um."
},
{
  "id": 894,
  "discipline": "Raciocínio Lógico",
  "topic": "Sequência numérica",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de sequência numérica.",
  "options": [
    "Em espaço amostral equiprovável, é a razão entre o número de casos favoráveis e o número de casos possíveis.",
    "A proposição se p, então q é falsa apenas quando p é verdadeira e q é falsa.",
    "A união reúne elementos pertencentes a pelo menos um dos conjuntos; a interseção reúne os elementos comuns.",
    "É uma lista ordenada de termos que pode obedecer a uma regra de formação."
  ],
  "answer": 3,
  "explain": "Identificar diferenças, razões ou padrões é etapa inicial da resolução."
},
{
  "id": 895,
  "discipline": "Raciocínio Lógico",
  "topic": "Análise combinatória",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de análise combinatória.",
  "options": [
    "A condicional p → q é equivalente a ¬p ∨ q.",
    "É a soma dos valores dividida pela quantidade de valores.",
    "O princípio fundamental da contagem multiplica o número de possibilidades de etapas sucessivas independentes.",
    "A proposição p e q é verdadeira somente quando ambas as proposições são verdadeiras."
  ],
  "answer": 2,
  "explain": "A ordem e a possibilidade de repetição definem a técnica adequada."
},
{
  "id": 896,
  "discipline": "Raciocínio Lógico",
  "topic": "Proposição",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente proposição?",
  "options": [
    "A proposição p e q é verdadeira somente quando ambas as proposições são verdadeiras.",
    "É uma sentença declarativa à qual se pode atribuir valor lógico verdadeiro ou falso.",
    "A negação de uma proposição inverte seu valor lógico.",
    "É método para resolver problemas de proporcionalidade direta ou inversa."
  ],
  "answer": 1,
  "explain": "Perguntas, ordens e sentenças abertas não são proposições."
},
{
  "id": 897,
  "discipline": "Raciocínio Lógico",
  "topic": "Conjunção",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de conjunção.",
  "options": [
    "A proposição p e q é verdadeira somente quando ambas as proposições são verdadeiras.",
    "A união reúne elementos pertencentes a pelo menos um dos conjuntos; a interseção reúne os elementos comuns.",
    "É uma lista ordenada de termos que pode obedecer a uma regra de formação.",
    "A proposição p se e somente se q é verdadeira quando p e q têm o mesmo valor lógico."
  ],
  "answer": 0,
  "explain": "O conectivo é representado por ∧."
},
{
  "id": 898,
  "discipline": "Raciocínio Lógico",
  "topic": "Disjunção inclusiva",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de disjunção inclusiva.",
  "options": [
    "É a soma dos valores dividida pela quantidade de valores.",
    "A proposição p e q é verdadeira somente quando ambas as proposições são verdadeiras.",
    "A negação de uma conjunção equivale à disjunção das negações; a negação de uma disjunção equivale à conjunção das negações.",
    "A proposição p ou q é falsa somente quando ambas são falsas."
  ],
  "answer": 3,
  "explain": "O conectivo é representado por ∨."
},
{
  "id": 899,
  "discipline": "Raciocínio Lógico",
  "topic": "Condicional",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente condicional?",
  "options": [
    "A negação de uma proposição inverte seu valor lógico.",
    "É método para resolver problemas de proporcionalidade direta ou inversa.",
    "A proposição se p, então q é falsa apenas quando p é verdadeira e q é falsa.",
    "O princípio fundamental da contagem multiplica o número de possibilidades de etapas sucessivas independentes."
  ],
  "answer": 2,
  "explain": "O conectivo é representado por →."
},
{
  "id": 900,
  "discipline": "Raciocínio Lógico",
  "topic": "Bicondicional",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de bicondicional.",
  "options": [
    "É uma lista ordenada de termos que pode obedecer a uma regra de formação.",
    "A proposição p se e somente se q é verdadeira quando p e q têm o mesmo valor lógico.",
    "A proposição p ou q é falsa somente quando ambas são falsas.",
    "A união reúne elementos pertencentes a pelo menos um dos conjuntos; a interseção reúne os elementos comuns."
  ],
  "answer": 1,
  "explain": "O conectivo é representado por ↔."
},
{
  "id": 901,
  "discipline": "Raciocínio Lógico",
  "topic": "Negação",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de negação.",
  "options": [
    "A negação de uma proposição inverte seu valor lógico.",
    "A condicional p → q é equivalente a ¬p ∨ q.",
    "É a soma dos valores dividida pela quantidade de valores.",
    "A proposição p e q é verdadeira somente quando ambas as proposições são verdadeiras."
  ],
  "answer": 0,
  "explain": "Se p é verdadeira, não p é falsa, e vice-versa."
},
{
  "id": 902,
  "discipline": "Raciocínio Lógico",
  "topic": "Equivalência da condicional",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente equivalência da condicional?",
  "options": [
    "É uma razão de denominador 100.",
    "O princípio fundamental da contagem multiplica o número de possibilidades de etapas sucessivas independentes.",
    "A proposição p se e somente se q é verdadeira quando p e q têm o mesmo valor lógico.",
    "A condicional p → q é equivalente a ¬p ∨ q."
  ],
  "answer": 3,
  "explain": "Essa equivalência é útil para simplificação lógica."
},
{
  "id": 903,
  "discipline": "Criminologia",
  "topic": "Objeto da criminologia",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente objeto da criminologia?",
  "options": [
    "A criminologia estuda o crime, o criminoso, a vítima e o controle social.",
    "A criminologia utiliza métodos empíricos e interdisciplinares para estudar fenômenos criminais.",
    "Busca atuar sobre condições sociais amplas associadas à criminalidade, antes da ocorrência do delito.",
    "Sustenta que comportamentos criminosos podem ser aprendidos por interação e comunicação em grupos."
  ],
  "answer": 0,
  "explain": "A abordagem é empírica e interdisciplinar."
},
{
  "id": 904,
  "discipline": "Criminologia",
  "topic": "Método criminológico",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de método criminológico.",
  "options": [
    "É exercido por instituições estatais, como polícia, Ministério Público, Judiciário e sistema prisional.",
    "Enfatiza livre-arbítrio, responsabilidade moral e proporcionalidade da pena.",
    "Corresponde à parcela de delitos que não chega ao conhecimento oficial ou não é registrada pelas instituições.",
    "A criminologia utiliza métodos empíricos e interdisciplinares para estudar fenômenos criminais."
  ],
  "answer": 3,
  "explain": "Observação, pesquisa e análise de dados são instrumentos relevantes."
},
{
  "id": 905,
  "discipline": "Criminologia",
  "topic": "Criminologia e Direito Penal",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de criminologia e direito penal.",
  "options": [
    "Relaciona o comportamento desviante a tensões entre metas culturais e meios institucionalizados, em formulações clássicas.",
    "Estuda a vítima, os processos de vitimização e sua relação com o fenômeno criminal.",
    "A criminologia estuda o fenômeno criminal; o Direito Penal define infrações e consequências jurídicas.",
    "Direciona ações a grupos ou locais com maior exposição a riscos criminais."
  ],
  "answer": 2,
  "explain": "São áreas distintas, embora relacionadas."
},
{
  "id": 906,
  "discipline": "Criminologia",
  "topic": "Vitimologia",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente vitimologia?",
  "options": [
    "Busca atuar sobre condições sociais amplas associadas à criminalidade, antes da ocorrência do delito.",
    "Estuda a vítima, os processos de vitimização e sua relação com o fenômeno criminal.",
    "Busca explicar o crime por fatores individuais e sociais, com enfoque empírico e determinista em suas formulações históricas.",
    "A criminologia estuda o crime, o criminoso, a vítima e o controle social."
  ],
  "answer": 1,
  "explain": "A vítima é um dos objetos tradicionais da criminologia."
},
{
  "id": 907,
  "discipline": "Criminologia",
  "topic": "Controle social formal",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de controle social formal.",
  "options": [
    "É exercido por instituições estatais, como polícia, Ministério Público, Judiciário e sistema prisional.",
    "Analisa como a reação social e a atribuição de rótulos podem influenciar trajetórias desviantes.",
    "Estuda a vítima, os processos de vitimização e sua relação com o fenômeno criminal.",
    "Enfatiza livre-arbítrio, responsabilidade moral e proporcionalidade da pena."
  ],
  "answer": 0,
  "explain": "Opera por normas e mecanismos institucionalizados."
},
{
  "id": 908,
  "discipline": "Criminologia",
  "topic": "Controle social informal",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de controle social informal.",
  "options": [
    "A criminologia utiliza métodos empíricos e interdisciplinares para estudar fenômenos criminais.",
    "Direciona ações a grupos ou locais com maior exposição a riscos criminais.",
    "Relaciona o comportamento desviante a tensões entre metas culturais e meios institucionalizados, em formulações clássicas.",
    "É exercido por instituições e grupos sociais, como família, escola, comunidade e meios de comunicação."
  ],
  "answer": 3,
  "explain": "Atua na socialização e regulação cotidiana de comportamentos."
},
{
  "id": 909,
  "discipline": "Criminologia",
  "topic": "Prevenção primária",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente prevenção primária?",
  "options": [
    "Busca explicar o crime por fatores individuais e sociais, com enfoque empírico e determinista em suas formulações históricas.",
    "A criminologia estuda o crime, o criminoso, a vítima e o controle social.",
    "Busca atuar sobre condições sociais amplas associadas à criminalidade, antes da ocorrência do delito.",
    "É exercido por instituições estatais, como polícia, Ministério Público, Judiciário e sistema prisional."
  ],
  "answer": 2,
  "explain": "Políticas de educação, inclusão e urbanismo podem integrar essa prevenção."
},
{
  "id": 910,
  "discipline": "Criminologia",
  "topic": "Prevenção secundária",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de prevenção secundária.",
  "options": [
    "Estuda a vítima, os processos de vitimização e sua relação com o fenômeno criminal.",
    "Direciona ações a grupos ou locais com maior exposição a riscos criminais.",
    "Busca reduzir reincidência e favorecer reintegração após a prática delitiva.",
    "Analisa como a reação social e a atribuição de rótulos podem influenciar trajetórias desviantes."
  ],
  "answer": 1,
  "explain": "Inclui intervenções focalizadas e estratégias de policiamento orientado."
},
{
  "id": 911,
  "discipline": "Criminologia",
  "topic": "Prevenção terciária",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de prevenção terciária.",
  "options": [
    "Busca reduzir reincidência e favorecer reintegração após a prática delitiva.",
    "Sustenta que comportamentos criminosos podem ser aprendidos por interação e comunicação em grupos.",
    "A criminologia utiliza métodos empíricos e interdisciplinares para estudar fenômenos criminais.",
    "Busca atuar sobre condições sociais amplas associadas à criminalidade, antes da ocorrência do delito."
  ],
  "answer": 0,
  "explain": "Pode envolver execução penal, assistência e programas de reinserção."
},
{
  "id": 912,
  "discipline": "Criminologia",
  "topic": "Escola clássica",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente escola clássica?",
  "options": [
    "Corresponde à parcela de delitos que não chega ao conhecimento oficial ou não é registrada pelas instituições.",
    "É exercido por instituições estatais, como polícia, Ministério Público, Judiciário e sistema prisional.",
    "Busca explicar o crime por fatores individuais e sociais, com enfoque empírico e determinista em suas formulações históricas.",
    "Enfatiza livre-arbítrio, responsabilidade moral e proporcionalidade da pena."
  ],
  "answer": 3,
  "explain": "A escola clássica se opôs a explicações deterministas do delito."
},
{
  "id": 913,
  "discipline": "Criminologia",
  "topic": "Escola positivista",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de escola positivista.",
  "options": [
    "Direciona ações a grupos ou locais com maior exposição a riscos criminais.",
    "Analisa como a reação social e a atribuição de rótulos podem influenciar trajetórias desviantes.",
    "Busca explicar o crime por fatores individuais e sociais, com enfoque empírico e determinista em suas formulações históricas.",
    "A criminologia estuda o fenômeno criminal; o Direito Penal define infrações e consequências jurídicas."
  ],
  "answer": 2,
  "explain": "Lombroso, Ferri e Garofalo são autores associados ao positivismo criminológico."
},
{
  "id": 914,
  "discipline": "Criminologia",
  "topic": "Teoria da associação diferencial",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de teoria da associação diferencial.",
  "options": [
    "A criminologia utiliza métodos empíricos e interdisciplinares para estudar fenômenos criminais.",
    "Sustenta que comportamentos criminosos podem ser aprendidos por interação e comunicação em grupos.",
    "É exercido por instituições e grupos sociais, como família, escola, comunidade e meios de comunicação.",
    "Busca explicar o crime por fatores individuais e sociais, com enfoque empírico e determinista em suas formulações históricas."
  ],
  "answer": 1,
  "explain": "É associada a Edwin Sutherland."
},
{
  "id": 915,
  "discipline": "Criminologia",
  "topic": "Teoria da anomia",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente teoria da anomia?",
  "options": [
    "Relaciona o comportamento desviante a tensões entre metas culturais e meios institucionalizados, em formulações clássicas.",
    "Busca reduzir reincidência e favorecer reintegração após a prática delitiva.",
    "Corresponde à parcela de delitos que não chega ao conhecimento oficial ou não é registrada pelas instituições.",
    "É exercido por instituições estatais, como polícia, Ministério Público, Judiciário e sistema prisional."
  ],
  "answer": 0,
  "explain": "Robert Merton é referência importante."
},
{
  "id": 916,
  "discipline": "Criminologia",
  "topic": "Teoria do etiquetamento",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de teoria do etiquetamento.",
  "options": [
    "Sustenta que comportamentos criminosos podem ser aprendidos por interação e comunicação em grupos.",
    "A criminologia estuda o fenômeno criminal; o Direito Penal define infrações e consequências jurídicas.",
    "Direciona ações a grupos ou locais com maior exposição a riscos criminais.",
    "Analisa como a reação social e a atribuição de rótulos podem influenciar trajetórias desviantes."
  ],
  "answer": 3,
  "explain": "É conhecida como labelling approach."
},
{
  "id": 917,
  "discipline": "Criminologia",
  "topic": "Cifra negra",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de cifra negra.",
  "options": [
    "É exercido por instituições e grupos sociais, como família, escola, comunidade e meios de comunicação.",
    "Busca explicar o crime por fatores individuais e sociais, com enfoque empírico e determinista em suas formulações históricas.",
    "Corresponde à parcela de delitos que não chega ao conhecimento oficial ou não é registrada pelas instituições.",
    "A criminologia estuda o crime, o criminoso, a vítima e o controle social."
  ],
  "answer": 2,
  "explain": "A diferença entre criminalidade real e registrada limita estatísticas oficiais."
},
{
  "id": 918,
  "discipline": "Criminologia",
  "topic": "Objeto da criminologia",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente objeto da criminologia?",
  "options": [
    "Corresponde à parcela de delitos que não chega ao conhecimento oficial ou não é registrada pelas instituições.",
    "A criminologia estuda o crime, o criminoso, a vítima e o controle social.",
    "É exercido por instituições estatais, como polícia, Ministério Público, Judiciário e sistema prisional.",
    "Enfatiza livre-arbítrio, responsabilidade moral e proporcionalidade da pena."
  ],
  "answer": 1,
  "explain": "A abordagem é empírica e interdisciplinar."
},
{
  "id": 919,
  "discipline": "Criminologia",
  "topic": "Método criminológico",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de método criminológico.",
  "options": [
    "A criminologia utiliza métodos empíricos e interdisciplinares para estudar fenômenos criminais.",
    "Direciona ações a grupos ou locais com maior exposição a riscos criminais.",
    "Relaciona o comportamento desviante a tensões entre metas culturais e meios institucionalizados, em formulações clássicas.",
    "Estuda a vítima, os processos de vitimização e sua relação com o fenômeno criminal."
  ],
  "answer": 0,
  "explain": "Observação, pesquisa e análise de dados são instrumentos relevantes."
},
{
  "id": 920,
  "discipline": "Criminologia",
  "topic": "Criminologia e Direito Penal",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de criminologia e direito penal.",
  "options": [
    "Busca explicar o crime por fatores individuais e sociais, com enfoque empírico e determinista em suas formulações históricas.",
    "A criminologia estuda o crime, o criminoso, a vítima e o controle social.",
    "Busca atuar sobre condições sociais amplas associadas à criminalidade, antes da ocorrência do delito.",
    "A criminologia estuda o fenômeno criminal; o Direito Penal define infrações e consequências jurídicas."
  ],
  "answer": 3,
  "explain": "São áreas distintas, embora relacionadas."
},
{
  "id": 921,
  "discipline": "Criminologia",
  "topic": "Vitimologia",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente vitimologia?",
  "options": [
    "É exercido por instituições estatais, como polícia, Ministério Público, Judiciário e sistema prisional.",
    "Enfatiza livre-arbítrio, responsabilidade moral e proporcionalidade da pena.",
    "Estuda a vítima, os processos de vitimização e sua relação com o fenômeno criminal.",
    "Analisa como a reação social e a atribuição de rótulos podem influenciar trajetórias desviantes."
  ],
  "answer": 2,
  "explain": "A vítima é um dos objetos tradicionais da criminologia."
},
{
  "id": 922,
  "discipline": "Criminologia",
  "topic": "Controle social formal",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de controle social formal.",
  "options": [
    "Relaciona o comportamento desviante a tensões entre metas culturais e meios institucionalizados, em formulações clássicas.",
    "É exercido por instituições estatais, como polícia, Ministério Público, Judiciário e sistema prisional.",
    "A criminologia utiliza métodos empíricos e interdisciplinares para estudar fenômenos criminais.",
    "Direciona ações a grupos ou locais com maior exposição a riscos criminais."
  ],
  "answer": 1,
  "explain": "Opera por normas e mecanismos institucionalizados."
},
{
  "id": 923,
  "discipline": "Criminologia",
  "topic": "Controle social informal",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de controle social informal.",
  "options": [
    "É exercido por instituições e grupos sociais, como família, escola, comunidade e meios de comunicação.",
    "É exercido por instituições estatais, como polícia, Ministério Público, Judiciário e sistema prisional.",
    "Busca explicar o crime por fatores individuais e sociais, com enfoque empírico e determinista em suas formulações históricas.",
    "A criminologia estuda o crime, o criminoso, a vítima e o controle social."
  ],
  "answer": 0,
  "explain": "Atua na socialização e regulação cotidiana de comportamentos."
},
{
  "id": 924,
  "discipline": "Criminologia",
  "topic": "Prevenção primária",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente prevenção primária?",
  "options": [
    "Busca reduzir reincidência e favorecer reintegração após a prática delitiva.",
    "Analisa como a reação social e a atribuição de rótulos podem influenciar trajetórias desviantes.",
    "Estuda a vítima, os processos de vitimização e sua relação com o fenômeno criminal.",
    "Busca atuar sobre condições sociais amplas associadas à criminalidade, antes da ocorrência do delito."
  ],
  "answer": 3,
  "explain": "Políticas de educação, inclusão e urbanismo podem integrar essa prevenção."
},
{
  "id": 925,
  "discipline": "Criminologia",
  "topic": "Prevenção secundária",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de prevenção secundária.",
  "options": [
    "A criminologia utiliza métodos empíricos e interdisciplinares para estudar fenômenos criminais.",
    "Busca atuar sobre condições sociais amplas associadas à criminalidade, antes da ocorrência do delito.",
    "Direciona ações a grupos ou locais com maior exposição a riscos criminais.",
    "Sustenta que comportamentos criminosos podem ser aprendidos por interação e comunicação em grupos."
  ],
  "answer": 2,
  "explain": "Inclui intervenções focalizadas e estratégias de policiamento orientado."
},
{
  "id": 926,
  "discipline": "Criminologia",
  "topic": "Prevenção terciária",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de prevenção terciária.",
  "options": [
    "Busca explicar o crime por fatores individuais e sociais, com enfoque empírico e determinista em suas formulações históricas.",
    "Busca reduzir reincidência e favorecer reintegração após a prática delitiva.",
    "Corresponde à parcela de delitos que não chega ao conhecimento oficial ou não é registrada pelas instituições.",
    "É exercido por instituições estatais, como polícia, Ministério Público, Judiciário e sistema prisional."
  ],
  "answer": 1,
  "explain": "Pode envolver execução penal, assistência e programas de reinserção."
},
{
  "id": 927,
  "discipline": "Criminologia",
  "topic": "Escola clássica",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente escola clássica?",
  "options": [
    "Enfatiza livre-arbítrio, responsabilidade moral e proporcionalidade da pena.",
    "A criminologia estuda o fenômeno criminal; o Direito Penal define infrações e consequências jurídicas.",
    "Direciona ações a grupos ou locais com maior exposição a riscos criminais.",
    "Analisa como a reação social e a atribuição de rótulos podem influenciar trajetórias desviantes."
  ],
  "answer": 0,
  "explain": "A escola clássica se opôs a explicações deterministas do delito."
},
{
  "id": 928,
  "discipline": "Criminologia",
  "topic": "Escola positivista",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de escola positivista.",
  "options": [
    "É exercido por instituições e grupos sociais, como família, escola, comunidade e meios de comunicação.",
    "Sustenta que comportamentos criminosos podem ser aprendidos por interação e comunicação em grupos.",
    "A criminologia utiliza métodos empíricos e interdisciplinares para estudar fenômenos criminais.",
    "Busca explicar o crime por fatores individuais e sociais, com enfoque empírico e determinista em suas formulações históricas."
  ],
  "answer": 3,
  "explain": "Lombroso, Ferri e Garofalo são autores associados ao positivismo criminológico."
},
{
  "id": 929,
  "discipline": "Criminologia",
  "topic": "Teoria da associação diferencial",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de teoria da associação diferencial.",
  "options": [
    "Corresponde à parcela de delitos que não chega ao conhecimento oficial ou não é registrada pelas instituições.",
    "É exercido por instituições estatais, como polícia, Ministério Público, Judiciário e sistema prisional.",
    "Sustenta que comportamentos criminosos podem ser aprendidos por interação e comunicação em grupos.",
    "Busca reduzir reincidência e favorecer reintegração após a prática delitiva."
  ],
  "answer": 2,
  "explain": "É associada a Edwin Sutherland."
},
{
  "id": 930,
  "discipline": "Criminologia",
  "topic": "Teoria da anomia",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente teoria da anomia?",
  "options": [
    "Direciona ações a grupos ou locais com maior exposição a riscos criminais.",
    "Relaciona o comportamento desviante a tensões entre metas culturais e meios institucionalizados, em formulações clássicas.",
    "Sustenta que comportamentos criminosos podem ser aprendidos por interação e comunicação em grupos.",
    "A criminologia estuda o fenômeno criminal; o Direito Penal define infrações e consequências jurídicas."
  ],
  "answer": 1,
  "explain": "Robert Merton é referência importante."
},
{
  "id": 931,
  "discipline": "Criminologia",
  "topic": "Teoria do etiquetamento",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de teoria do etiquetamento.",
  "options": [
    "Analisa como a reação social e a atribuição de rótulos podem influenciar trajetórias desviantes.",
    "A criminologia estuda o crime, o criminoso, a vítima e o controle social.",
    "É exercido por instituições e grupos sociais, como família, escola, comunidade e meios de comunicação.",
    "Busca explicar o crime por fatores individuais e sociais, com enfoque empírico e determinista em suas formulações históricas."
  ],
  "answer": 0,
  "explain": "É conhecida como labelling approach."
},
{
  "id": 932,
  "discipline": "Criminologia",
  "topic": "Cifra negra",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de cifra negra.",
  "options": [
    "Estuda a vítima, os processos de vitimização e sua relação com o fenômeno criminal.",
    "Busca reduzir reincidência e favorecer reintegração após a prática delitiva.",
    "Analisa como a reação social e a atribuição de rótulos podem influenciar trajetórias desviantes.",
    "Corresponde à parcela de delitos que não chega ao conhecimento oficial ou não é registrada pelas instituições."
  ],
  "answer": 3,
  "explain": "A diferença entre criminalidade real e registrada limita estatísticas oficiais."
},
{
  "id": 933,
  "discipline": "Criminologia",
  "topic": "Objeto da criminologia",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente objeto da criminologia?",
  "options": [
    "Relaciona o comportamento desviante a tensões entre metas culturais e meios institucionalizados, em formulações clássicas.",
    "Estuda a vítima, os processos de vitimização e sua relação com o fenômeno criminal.",
    "A criminologia estuda o crime, o criminoso, a vítima e o controle social.",
    "Direciona ações a grupos ou locais com maior exposição a riscos criminais."
  ],
  "answer": 2,
  "explain": "A abordagem é empírica e interdisciplinar."
},
{
  "id": 934,
  "discipline": "Criminologia",
  "topic": "Método criminológico",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de método criminológico.",
  "options": [
    "Busca atuar sobre condições sociais amplas associadas à criminalidade, antes da ocorrência do delito.",
    "A criminologia utiliza métodos empíricos e interdisciplinares para estudar fenômenos criminais.",
    "Busca explicar o crime por fatores individuais e sociais, com enfoque empírico e determinista em suas formulações históricas.",
    "A criminologia estuda o crime, o criminoso, a vítima e o controle social."
  ],
  "answer": 1,
  "explain": "Observação, pesquisa e análise de dados são instrumentos relevantes."
},
{
  "id": 935,
  "discipline": "Criminologia",
  "topic": "Criminologia e Direito Penal",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de criminologia e direito penal.",
  "options": [
    "A criminologia estuda o fenômeno criminal; o Direito Penal define infrações e consequências jurídicas.",
    "Analisa como a reação social e a atribuição de rótulos podem influenciar trajetórias desviantes.",
    "É exercido por instituições estatais, como polícia, Ministério Público, Judiciário e sistema prisional.",
    "Enfatiza livre-arbítrio, responsabilidade moral e proporcionalidade da pena."
  ],
  "answer": 0,
  "explain": "São áreas distintas, embora relacionadas."
},
{
  "id": 936,
  "discipline": "Criminologia",
  "topic": "Vitimologia",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente vitimologia?",
  "options": [
    "A criminologia utiliza métodos empíricos e interdisciplinares para estudar fenômenos criminais.",
    "Direciona ações a grupos ou locais com maior exposição a riscos criminais.",
    "Relaciona o comportamento desviante a tensões entre metas culturais e meios institucionalizados, em formulações clássicas.",
    "Estuda a vítima, os processos de vitimização e sua relação com o fenômeno criminal."
  ],
  "answer": 3,
  "explain": "A vítima é um dos objetos tradicionais da criminologia."
},
{
  "id": 937,
  "discipline": "Criminologia",
  "topic": "Controle social formal",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de controle social formal.",
  "options": [
    "Busca explicar o crime por fatores individuais e sociais, com enfoque empírico e determinista em suas formulações históricas.",
    "A criminologia estuda o crime, o criminoso, a vítima e o controle social.",
    "É exercido por instituições estatais, como polícia, Ministério Público, Judiciário e sistema prisional.",
    "É exercido por instituições e grupos sociais, como família, escola, comunidade e meios de comunicação."
  ],
  "answer": 2,
  "explain": "Opera por normas e mecanismos institucionalizados."
},
{
  "id": 938,
  "discipline": "Criminologia",
  "topic": "Controle social informal",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de controle social informal.",
  "options": [
    "Estuda a vítima, os processos de vitimização e sua relação com o fenômeno criminal.",
    "É exercido por instituições e grupos sociais, como família, escola, comunidade e meios de comunicação.",
    "Busca reduzir reincidência e favorecer reintegração após a prática delitiva.",
    "Analisa como a reação social e a atribuição de rótulos podem influenciar trajetórias desviantes."
  ],
  "answer": 1,
  "explain": "Atua na socialização e regulação cotidiana de comportamentos."
},
{
  "id": 939,
  "discipline": "Criminologia",
  "topic": "Prevenção primária",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente prevenção primária?",
  "options": [
    "Busca atuar sobre condições sociais amplas associadas à criminalidade, antes da ocorrência do delito.",
    "Sustenta que comportamentos criminosos podem ser aprendidos por interação e comunicação em grupos.",
    "A criminologia utiliza métodos empíricos e interdisciplinares para estudar fenômenos criminais.",
    "Direciona ações a grupos ou locais com maior exposição a riscos criminais."
  ],
  "answer": 0,
  "explain": "Políticas de educação, inclusão e urbanismo podem integrar essa prevenção."
},
{
  "id": 940,
  "discipline": "Criminologia",
  "topic": "Prevenção secundária",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de prevenção secundária.",
  "options": [
    "Corresponde à parcela de delitos que não chega ao conhecimento oficial ou não é registrada pelas instituições.",
    "É exercido por instituições estatais, como polícia, Ministério Público, Judiciário e sistema prisional.",
    "Busca explicar o crime por fatores individuais e sociais, com enfoque empírico e determinista em suas formulações históricas.",
    "Direciona ações a grupos ou locais com maior exposição a riscos criminais."
  ],
  "answer": 3,
  "explain": "Inclui intervenções focalizadas e estratégias de policiamento orientado."
},
{
  "id": 941,
  "discipline": "Criminologia",
  "topic": "Prevenção terciária",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de prevenção terciária.",
  "options": [
    "Direciona ações a grupos ou locais com maior exposição a riscos criminais.",
    "Analisa como a reação social e a atribuição de rótulos podem influenciar trajetórias desviantes.",
    "Busca reduzir reincidência e favorecer reintegração após a prática delitiva.",
    "A criminologia estuda o fenômeno criminal; o Direito Penal define infrações e consequências jurídicas."
  ],
  "answer": 2,
  "explain": "Pode envolver execução penal, assistência e programas de reinserção."
},
{
  "id": 942,
  "discipline": "Criminologia",
  "topic": "Escola clássica",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente escola clássica?",
  "options": [
    "A criminologia utiliza métodos empíricos e interdisciplinares para estudar fenômenos criminais.",
    "Enfatiza livre-arbítrio, responsabilidade moral e proporcionalidade da pena.",
    "É exercido por instituições e grupos sociais, como família, escola, comunidade e meios de comunicação.",
    "Sustenta que comportamentos criminosos podem ser aprendidos por interação e comunicação em grupos."
  ],
  "answer": 1,
  "explain": "A escola clássica se opôs a explicações deterministas do delito."
},
{
  "id": 943,
  "discipline": "Criminologia",
  "topic": "Escola positivista",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de escola positivista.",
  "options": [
    "Busca explicar o crime por fatores individuais e sociais, com enfoque empírico e determinista em suas formulações históricas.",
    "Busca reduzir reincidência e favorecer reintegração após a prática delitiva.",
    "Corresponde à parcela de delitos que não chega ao conhecimento oficial ou não é registrada pelas instituições.",
    "É exercido por instituições estatais, como polícia, Ministério Público, Judiciário e sistema prisional."
  ],
  "answer": 0,
  "explain": "Lombroso, Ferri e Garofalo são autores associados ao positivismo criminológico."
},
{
  "id": 944,
  "discipline": "Criminologia",
  "topic": "Teoria da associação diferencial",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de teoria da associação diferencial.",
  "options": [
    "Relaciona o comportamento desviante a tensões entre metas culturais e meios institucionalizados, em formulações clássicas.",
    "A criminologia estuda o fenômeno criminal; o Direito Penal define infrações e consequências jurídicas.",
    "Direciona ações a grupos ou locais com maior exposição a riscos criminais.",
    "Sustenta que comportamentos criminosos podem ser aprendidos por interação e comunicação em grupos."
  ],
  "answer": 3,
  "explain": "É associada a Edwin Sutherland."
},
{
  "id": 945,
  "discipline": "Criminologia",
  "topic": "Teoria da anomia",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente teoria da anomia?",
  "options": [
    "É exercido por instituições e grupos sociais, como família, escola, comunidade e meios de comunicação.",
    "Busca explicar o crime por fatores individuais e sociais, com enfoque empírico e determinista em suas formulações históricas.",
    "Relaciona o comportamento desviante a tensões entre metas culturais e meios institucionalizados, em formulações clássicas.",
    "A criminologia estuda o crime, o criminoso, a vítima e o controle social."
  ],
  "answer": 2,
  "explain": "Robert Merton é referência importante."
},
{
  "id": 946,
  "discipline": "Criminologia",
  "topic": "Teoria do etiquetamento",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de teoria do etiquetamento.",
  "options": [
    "Corresponde à parcela de delitos que não chega ao conhecimento oficial ou não é registrada pelas instituições.",
    "Analisa como a reação social e a atribuição de rótulos podem influenciar trajetórias desviantes.",
    "Estuda a vítima, os processos de vitimização e sua relação com o fenômeno criminal.",
    "Busca reduzir reincidência e favorecer reintegração após a prática delitiva."
  ],
  "answer": 1,
  "explain": "É conhecida como labelling approach."
},
{
  "id": 947,
  "discipline": "Criminologia",
  "topic": "Cifra negra",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de cifra negra.",
  "options": [
    "Corresponde à parcela de delitos que não chega ao conhecimento oficial ou não é registrada pelas instituições.",
    "Busca atuar sobre condições sociais amplas associadas à criminalidade, antes da ocorrência do delito.",
    "Sustenta que comportamentos criminosos podem ser aprendidos por interação e comunicação em grupos.",
    "A criminologia estuda o fenômeno criminal; o Direito Penal define infrações e consequências jurídicas."
  ],
  "answer": 0,
  "explain": "A diferença entre criminalidade real e registrada limita estatísticas oficiais."
},
{
  "id": 948,
  "discipline": "Criminologia",
  "topic": "Objeto da criminologia",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente objeto da criminologia?",
  "options": [
    "Busca explicar o crime por fatores individuais e sociais, com enfoque empírico e determinista em suas formulações históricas.",
    "A criminologia utiliza métodos empíricos e interdisciplinares para estudar fenômenos criminais.",
    "Busca atuar sobre condições sociais amplas associadas à criminalidade, antes da ocorrência do delito.",
    "A criminologia estuda o crime, o criminoso, a vítima e o controle social."
  ],
  "answer": 3,
  "explain": "A abordagem é empírica e interdisciplinar."
},
{
  "id": 949,
  "discipline": "Criminologia",
  "topic": "Método criminológico",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de método criminológico.",
  "options": [
    "É exercido por instituições estatais, como polícia, Ministério Público, Judiciário e sistema prisional.",
    "Enfatiza livre-arbítrio, responsabilidade moral e proporcionalidade da pena.",
    "A criminologia utiliza métodos empíricos e interdisciplinares para estudar fenômenos criminais.",
    "Analisa como a reação social e a atribuição de rótulos podem influenciar trajetórias desviantes."
  ],
  "answer": 2,
  "explain": "Observação, pesquisa e análise de dados são instrumentos relevantes."
},
{
  "id": 950,
  "discipline": "Criminologia",
  "topic": "Criminologia e Direito Penal",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de criminologia e direito penal.",
  "options": [
    "Relaciona o comportamento desviante a tensões entre metas culturais e meios institucionalizados, em formulações clássicas.",
    "A criminologia estuda o fenômeno criminal; o Direito Penal define infrações e consequências jurídicas.",
    "A criminologia utiliza métodos empíricos e interdisciplinares para estudar fenômenos criminais.",
    "Direciona ações a grupos ou locais com maior exposição a riscos criminais."
  ],
  "answer": 1,
  "explain": "São áreas distintas, embora relacionadas."
},
{
  "id": 951,
  "discipline": "Criminologia",
  "topic": "Vitimologia",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente vitimologia?",
  "options": [
    "Estuda a vítima, os processos de vitimização e sua relação com o fenômeno criminal.",
    "É exercido por instituições e grupos sociais, como família, escola, comunidade e meios de comunicação.",
    "Busca explicar o crime por fatores individuais e sociais, com enfoque empírico e determinista em suas formulações históricas.",
    "A criminologia estuda o crime, o criminoso, a vítima e o controle social."
  ],
  "answer": 0,
  "explain": "A vítima é um dos objetos tradicionais da criminologia."
},
{
  "id": 952,
  "discipline": "Criminologia",
  "topic": "Controle social formal",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de controle social formal.",
  "options": [
    "Busca reduzir reincidência e favorecer reintegração após a prática delitiva.",
    "Analisa como a reação social e a atribuição de rótulos podem influenciar trajetórias desviantes.",
    "Estuda a vítima, os processos de vitimização e sua relação com o fenômeno criminal.",
    "É exercido por instituições estatais, como polícia, Ministério Público, Judiciário e sistema prisional."
  ],
  "answer": 3,
  "explain": "Opera por normas e mecanismos institucionalizados."
},
{
  "id": 953,
  "discipline": "Criminologia",
  "topic": "Controle social informal",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de controle social informal.",
  "options": [
    "A criminologia utiliza métodos empíricos e interdisciplinares para estudar fenômenos criminais.",
    "Direciona ações a grupos ou locais com maior exposição a riscos criminais.",
    "É exercido por instituições e grupos sociais, como família, escola, comunidade e meios de comunicação.",
    "Sustenta que comportamentos criminosos podem ser aprendidos por interação e comunicação em grupos."
  ],
  "answer": 2,
  "explain": "Atua na socialização e regulação cotidiana de comportamentos."
},
{
  "id": 954,
  "discipline": "Criminologia",
  "topic": "Prevenção primária",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente prevenção primária?",
  "options": [
    "Busca explicar o crime por fatores individuais e sociais, com enfoque empírico e determinista em suas formulações históricas.",
    "Busca atuar sobre condições sociais amplas associadas à criminalidade, antes da ocorrência do delito.",
    "Corresponde à parcela de delitos que não chega ao conhecimento oficial ou não é registrada pelas instituições.",
    "É exercido por instituições estatais, como polícia, Ministério Público, Judiciário e sistema prisional."
  ],
  "answer": 1,
  "explain": "Políticas de educação, inclusão e urbanismo podem integrar essa prevenção."
},
{
  "id": 955,
  "discipline": "Criminologia",
  "topic": "Prevenção secundária",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de prevenção secundária.",
  "options": [
    "Direciona ações a grupos ou locais com maior exposição a riscos criminais.",
    "A criminologia estuda o fenômeno criminal; o Direito Penal define infrações e consequências jurídicas.",
    "Busca reduzir reincidência e favorecer reintegração após a prática delitiva.",
    "Analisa como a reação social e a atribuição de rótulos podem influenciar trajetórias desviantes."
  ],
  "answer": 0,
  "explain": "Inclui intervenções focalizadas e estratégias de policiamento orientado."
},
{
  "id": 956,
  "discipline": "Criminologia",
  "topic": "Prevenção terciária",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de prevenção terciária.",
  "options": [
    "É exercido por instituições e grupos sociais, como família, escola, comunidade e meios de comunicação.",
    "Sustenta que comportamentos criminosos podem ser aprendidos por interação e comunicação em grupos.",
    "A criminologia utiliza métodos empíricos e interdisciplinares para estudar fenômenos criminais.",
    "Busca reduzir reincidência e favorecer reintegração após a prática delitiva."
  ],
  "answer": 3,
  "explain": "Pode envolver execução penal, assistência e programas de reinserção."
},
{
  "id": 957,
  "discipline": "Criminologia",
  "topic": "Escola clássica",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente escola clássica?",
  "options": [
    "Corresponde à parcela de delitos que não chega ao conhecimento oficial ou não é registrada pelas instituições.",
    "É exercido por instituições estatais, como polícia, Ministério Público, Judiciário e sistema prisional.",
    "Enfatiza livre-arbítrio, responsabilidade moral e proporcionalidade da pena.",
    "Busca reduzir reincidência e favorecer reintegração após a prática delitiva."
  ],
  "answer": 2,
  "explain": "A escola clássica se opôs a explicações deterministas do delito."
},
{
  "id": 958,
  "discipline": "Criminologia",
  "topic": "Escola positivista",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de escola positivista.",
  "options": [
    "Direciona ações a grupos ou locais com maior exposição a riscos criminais.",
    "Busca explicar o crime por fatores individuais e sociais, com enfoque empírico e determinista em suas formulações históricas.",
    "Relaciona o comportamento desviante a tensões entre metas culturais e meios institucionalizados, em formulações clássicas.",
    "A criminologia estuda o fenômeno criminal; o Direito Penal define infrações e consequências jurídicas."
  ],
  "answer": 1,
  "explain": "Lombroso, Ferri e Garofalo são autores associados ao positivismo criminológico."
},
{
  "id": 959,
  "discipline": "Criminologia",
  "topic": "Teoria da associação diferencial",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de teoria da associação diferencial.",
  "options": [
    "Sustenta que comportamentos criminosos podem ser aprendidos por interação e comunicação em grupos.",
    "A criminologia estuda o crime, o criminoso, a vítima e o controle social.",
    "É exercido por instituições e grupos sociais, como família, escola, comunidade e meios de comunicação.",
    "Busca explicar o crime por fatores individuais e sociais, com enfoque empírico e determinista em suas formulações históricas."
  ],
  "answer": 0,
  "explain": "É associada a Edwin Sutherland."
},
{
  "id": 960,
  "discipline": "Criminologia",
  "topic": "Teoria da anomia",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente teoria da anomia?",
  "options": [
    "Estuda a vítima, os processos de vitimização e sua relação com o fenômeno criminal.",
    "Busca reduzir reincidência e favorecer reintegração após a prática delitiva.",
    "Corresponde à parcela de delitos que não chega ao conhecimento oficial ou não é registrada pelas instituições.",
    "Relaciona o comportamento desviante a tensões entre metas culturais e meios institucionalizados, em formulações clássicas."
  ],
  "answer": 3,
  "explain": "Robert Merton é referência importante."
},
{
  "id": 961,
  "discipline": "Criminologia",
  "topic": "Teoria do etiquetamento",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de teoria do etiquetamento.",
  "options": [
    "Sustenta que comportamentos criminosos podem ser aprendidos por interação e comunicação em grupos.",
    "A criminologia estuda o fenômeno criminal; o Direito Penal define infrações e consequências jurídicas.",
    "Analisa como a reação social e a atribuição de rótulos podem influenciar trajetórias desviantes.",
    "Busca atuar sobre condições sociais amplas associadas à criminalidade, antes da ocorrência do delito."
  ],
  "answer": 2,
  "explain": "É conhecida como labelling approach."
},
{
  "id": 962,
  "discipline": "Criminologia",
  "topic": "Cifra negra",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de cifra negra.",
  "options": [
    "É exercido por instituições e grupos sociais, como família, escola, comunidade e meios de comunicação.",
    "Corresponde à parcela de delitos que não chega ao conhecimento oficial ou não é registrada pelas instituições.",
    "Enfatiza livre-arbítrio, responsabilidade moral e proporcionalidade da pena.",
    "A criminologia estuda o crime, o criminoso, a vítima e o controle social."
  ],
  "answer": 1,
  "explain": "A diferença entre criminalidade real e registrada limita estatísticas oficiais."
},
{
  "id": 963,
  "discipline": "Criminologia",
  "topic": "Objeto da criminologia",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente objeto da criminologia?",
  "options": [
    "A criminologia estuda o crime, o criminoso, a vítima e o controle social.",
    "Analisa como a reação social e a atribuição de rótulos podem influenciar trajetórias desviantes.",
    "É exercido por instituições estatais, como polícia, Ministério Público, Judiciário e sistema prisional.",
    "Enfatiza livre-arbítrio, responsabilidade moral e proporcionalidade da pena."
  ],
  "answer": 0,
  "explain": "A abordagem é empírica e interdisciplinar."
},
{
  "id": 964,
  "discipline": "Criminologia",
  "topic": "Método criminológico",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de método criminológico.",
  "options": [
    "A criminologia estuda o fenômeno criminal; o Direito Penal define infrações e consequências jurídicas.",
    "Direciona ações a grupos ou locais com maior exposição a riscos criminais.",
    "Relaciona o comportamento desviante a tensões entre metas culturais e meios institucionalizados, em formulações clássicas.",
    "A criminologia utiliza métodos empíricos e interdisciplinares para estudar fenômenos criminais."
  ],
  "answer": 3,
  "explain": "Observação, pesquisa e análise de dados são instrumentos relevantes."
},
{
  "id": 965,
  "discipline": "Criminologia",
  "topic": "Criminologia e Direito Penal",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de criminologia e direito penal.",
  "options": [
    "Busca explicar o crime por fatores individuais e sociais, com enfoque empírico e determinista em suas formulações históricas.",
    "A criminologia estuda o crime, o criminoso, a vítima e o controle social.",
    "A criminologia estuda o fenômeno criminal; o Direito Penal define infrações e consequências jurídicas.",
    "É exercido por instituições e grupos sociais, como família, escola, comunidade e meios de comunicação."
  ],
  "answer": 2,
  "explain": "São áreas distintas, embora relacionadas."
},
{
  "id": 966,
  "discipline": "Criminologia",
  "topic": "Vitimologia",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente vitimologia?",
  "options": [
    "É exercido por instituições estatais, como polícia, Ministério Público, Judiciário e sistema prisional.",
    "Estuda a vítima, os processos de vitimização e sua relação com o fenômeno criminal.",
    "Busca reduzir reincidência e favorecer reintegração após a prática delitiva.",
    "Analisa como a reação social e a atribuição de rótulos podem influenciar trajetórias desviantes."
  ],
  "answer": 1,
  "explain": "A vítima é um dos objetos tradicionais da criminologia."
},
{
  "id": 967,
  "discipline": "Criminologia",
  "topic": "Controle social formal",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de controle social formal.",
  "options": [
    "É exercido por instituições estatais, como polícia, Ministério Público, Judiciário e sistema prisional.",
    "Sustenta que comportamentos criminosos podem ser aprendidos por interação e comunicação em grupos.",
    "A criminologia utiliza métodos empíricos e interdisciplinares para estudar fenômenos criminais.",
    "Direciona ações a grupos ou locais com maior exposição a riscos criminais."
  ],
  "answer": 0,
  "explain": "Opera por normas e mecanismos institucionalizados."
},
{
  "id": 968,
  "discipline": "Criminologia",
  "topic": "Controle social informal",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de controle social informal.",
  "options": [
    "Corresponde à parcela de delitos que não chega ao conhecimento oficial ou não é registrada pelas instituições.",
    "É exercido por instituições estatais, como polícia, Ministério Público, Judiciário e sistema prisional.",
    "Busca explicar o crime por fatores individuais e sociais, com enfoque empírico e determinista em suas formulações históricas.",
    "É exercido por instituições e grupos sociais, como família, escola, comunidade e meios de comunicação."
  ],
  "answer": 3,
  "explain": "Atua na socialização e regulação cotidiana de comportamentos."
},
{
  "id": 969,
  "discipline": "Criminologia",
  "topic": "Prevenção primária",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente prevenção primária?",
  "options": [
    "Busca reduzir reincidência e favorecer reintegração após a prática delitiva.",
    "Analisa como a reação social e a atribuição de rótulos podem influenciar trajetórias desviantes.",
    "Busca atuar sobre condições sociais amplas associadas à criminalidade, antes da ocorrência do delito.",
    "A criminologia estuda o fenômeno criminal; o Direito Penal define infrações e consequências jurídicas."
  ],
  "answer": 2,
  "explain": "Políticas de educação, inclusão e urbanismo podem integrar essa prevenção."
},
{
  "id": 970,
  "discipline": "Criminologia",
  "topic": "Prevenção secundária",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de prevenção secundária.",
  "options": [
    "A criminologia utiliza métodos empíricos e interdisciplinares para estudar fenômenos criminais.",
    "Direciona ações a grupos ou locais com maior exposição a riscos criminais.",
    "É exercido por instituições e grupos sociais, como família, escola, comunidade e meios de comunicação.",
    "Sustenta que comportamentos criminosos podem ser aprendidos por interação e comunicação em grupos."
  ],
  "answer": 1,
  "explain": "Inclui intervenções focalizadas e estratégias de policiamento orientado."
},
{
  "id": 971,
  "discipline": "Criminologia",
  "topic": "Prevenção terciária",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de prevenção terciária.",
  "options": [
    "Busca reduzir reincidência e favorecer reintegração após a prática delitiva.",
    "Enfatiza livre-arbítrio, responsabilidade moral e proporcionalidade da pena.",
    "Corresponde à parcela de delitos que não chega ao conhecimento oficial ou não é registrada pelas instituições.",
    "É exercido por instituições estatais, como polícia, Ministério Público, Judiciário e sistema prisional."
  ],
  "answer": 0,
  "explain": "Pode envolver execução penal, assistência e programas de reinserção."
},
{
  "id": 972,
  "discipline": "Criminologia",
  "topic": "Escola clássica",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente escola clássica?",
  "options": [
    "Relaciona o comportamento desviante a tensões entre metas culturais e meios institucionalizados, em formulações clássicas.",
    "A criminologia estuda o fenômeno criminal; o Direito Penal define infrações e consequências jurídicas.",
    "Direciona ações a grupos ou locais com maior exposição a riscos criminais.",
    "Enfatiza livre-arbítrio, responsabilidade moral e proporcionalidade da pena."
  ],
  "answer": 3,
  "explain": "A escola clássica se opôs a explicações deterministas do delito."
},
{
  "id": 973,
  "discipline": "Criminologia",
  "topic": "Escola positivista",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de escola positivista.",
  "options": [
    "É exercido por instituições e grupos sociais, como família, escola, comunidade e meios de comunicação.",
    "Sustenta que comportamentos criminosos podem ser aprendidos por interação e comunicação em grupos.",
    "Busca explicar o crime por fatores individuais e sociais, com enfoque empírico e determinista em suas formulações históricas.",
    "A criminologia estuda o crime, o criminoso, a vítima e o controle social."
  ],
  "answer": 2,
  "explain": "Lombroso, Ferri e Garofalo são autores associados ao positivismo criminológico."
},
{
  "id": 974,
  "discipline": "Criminologia",
  "topic": "Teoria da associação diferencial",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de teoria da associação diferencial.",
  "options": [
    "Corresponde à parcela de delitos que não chega ao conhecimento oficial ou não é registrada pelas instituições.",
    "Sustenta que comportamentos criminosos podem ser aprendidos por interação e comunicação em grupos.",
    "Estuda a vítima, os processos de vitimização e sua relação com o fenômeno criminal.",
    "Busca reduzir reincidência e favorecer reintegração após a prática delitiva."
  ],
  "answer": 1,
  "explain": "É associada a Edwin Sutherland."
},
{
  "id": 975,
  "discipline": "Criminologia",
  "topic": "Teoria da anomia",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente teoria da anomia?",
  "options": [
    "Relaciona o comportamento desviante a tensões entre metas culturais e meios institucionalizados, em formulações clássicas.",
    "Busca atuar sobre condições sociais amplas associadas à criminalidade, antes da ocorrência do delito.",
    "Sustenta que comportamentos criminosos podem ser aprendidos por interação e comunicação em grupos.",
    "A criminologia estuda o fenômeno criminal; o Direito Penal define infrações e consequências jurídicas."
  ],
  "answer": 0,
  "explain": "Robert Merton é referência importante."
},
{
  "id": 976,
  "discipline": "Criminologia",
  "topic": "Teoria do etiquetamento",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de teoria do etiquetamento.",
  "options": [
    "Enfatiza livre-arbítrio, responsabilidade moral e proporcionalidade da pena.",
    "A criminologia estuda o crime, o criminoso, a vítima e o controle social.",
    "É exercido por instituições e grupos sociais, como família, escola, comunidade e meios de comunicação.",
    "Analisa como a reação social e a atribuição de rótulos podem influenciar trajetórias desviantes."
  ],
  "answer": 3,
  "explain": "É conhecida como labelling approach."
},
{
  "id": 977,
  "discipline": "Criminologia",
  "topic": "Cifra negra",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de cifra negra.",
  "options": [
    "Estuda a vítima, os processos de vitimização e sua relação com o fenômeno criminal.",
    "Busca reduzir reincidência e favorecer reintegração após a prática delitiva.",
    "Corresponde à parcela de delitos que não chega ao conhecimento oficial ou não é registrada pelas instituições.",
    "Relaciona o comportamento desviante a tensões entre metas culturais e meios institucionalizados, em formulações clássicas."
  ],
  "answer": 2,
  "explain": "A diferença entre criminalidade real e registrada limita estatísticas oficiais."
},
{
  "id": 978,
  "discipline": "Criminologia",
  "topic": "Objeto da criminologia",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente objeto da criminologia?",
  "options": [
    "Relaciona o comportamento desviante a tensões entre metas culturais e meios institucionalizados, em formulações clássicas.",
    "A criminologia estuda o crime, o criminoso, a vítima e o controle social.",
    "A criminologia estuda o fenômeno criminal; o Direito Penal define infrações e consequências jurídicas.",
    "Direciona ações a grupos ou locais com maior exposição a riscos criminais."
  ],
  "answer": 1,
  "explain": "A abordagem é empírica e interdisciplinar."
},
{
  "id": 979,
  "discipline": "Criminologia",
  "topic": "Método criminológico",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de método criminológico.",
  "options": [
    "A criminologia utiliza métodos empíricos e interdisciplinares para estudar fenômenos criminais.",
    "É exercido por instituições e grupos sociais, como família, escola, comunidade e meios de comunicação.",
    "Busca explicar o crime por fatores individuais e sociais, com enfoque empírico e determinista em suas formulações históricas.",
    "A criminologia estuda o crime, o criminoso, a vítima e o controle social."
  ],
  "answer": 0,
  "explain": "Observação, pesquisa e análise de dados são instrumentos relevantes."
},
{
  "id": 980,
  "discipline": "Criminologia",
  "topic": "Criminologia e Direito Penal",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de criminologia e direito penal.",
  "options": [
    "Busca reduzir reincidência e favorecer reintegração após a prática delitiva.",
    "Analisa como a reação social e a atribuição de rótulos podem influenciar trajetórias desviantes.",
    "É exercido por instituições estatais, como polícia, Ministério Público, Judiciário e sistema prisional.",
    "A criminologia estuda o fenômeno criminal; o Direito Penal define infrações e consequências jurídicas."
  ],
  "answer": 3,
  "explain": "São áreas distintas, embora relacionadas."
},
{
  "id": 981,
  "discipline": "Criminologia",
  "topic": "Vitimologia",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente vitimologia?",
  "options": [
    "A criminologia utiliza métodos empíricos e interdisciplinares para estudar fenômenos criminais.",
    "Direciona ações a grupos ou locais com maior exposição a riscos criminais.",
    "Estuda a vítima, os processos de vitimização e sua relação com o fenômeno criminal.",
    "Sustenta que comportamentos criminosos podem ser aprendidos por interação e comunicação em grupos."
  ],
  "answer": 2,
  "explain": "A vítima é um dos objetos tradicionais da criminologia."
},
{
  "id": 982,
  "discipline": "Criminologia",
  "topic": "Controle social formal",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de controle social formal.",
  "options": [
    "Busca explicar o crime por fatores individuais e sociais, com enfoque empírico e determinista em suas formulações históricas.",
    "É exercido por instituições estatais, como polícia, Ministério Público, Judiciário e sistema prisional.",
    "Corresponde à parcela de delitos que não chega ao conhecimento oficial ou não é registrada pelas instituições.",
    "É exercido por instituições e grupos sociais, como família, escola, comunidade e meios de comunicação."
  ],
  "answer": 1,
  "explain": "Opera por normas e mecanismos institucionalizados."
},
{
  "id": 983,
  "discipline": "Criminologia",
  "topic": "Controle social informal",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de controle social informal.",
  "options": [
    "É exercido por instituições e grupos sociais, como família, escola, comunidade e meios de comunicação.",
    "A criminologia estuda o fenômeno criminal; o Direito Penal define infrações e consequências jurídicas.",
    "Busca reduzir reincidência e favorecer reintegração após a prática delitiva.",
    "Analisa como a reação social e a atribuição de rótulos podem influenciar trajetórias desviantes."
  ],
  "answer": 0,
  "explain": "Atua na socialização e regulação cotidiana de comportamentos."
},
{
  "id": 984,
  "discipline": "Criminologia",
  "topic": "Prevenção primária",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente prevenção primária?",
  "options": [
    "É exercido por instituições e grupos sociais, como família, escola, comunidade e meios de comunicação.",
    "Sustenta que comportamentos criminosos podem ser aprendidos por interação e comunicação em grupos.",
    "A criminologia utiliza métodos empíricos e interdisciplinares para estudar fenômenos criminais.",
    "Busca atuar sobre condições sociais amplas associadas à criminalidade, antes da ocorrência do delito."
  ],
  "answer": 3,
  "explain": "Políticas de educação, inclusão e urbanismo podem integrar essa prevenção."
},
{
  "id": 985,
  "discipline": "Criminologia",
  "topic": "Prevenção secundária",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de prevenção secundária.",
  "options": [
    "Corresponde à parcela de delitos que não chega ao conhecimento oficial ou não é registrada pelas instituições.",
    "É exercido por instituições estatais, como polícia, Ministério Público, Judiciário e sistema prisional.",
    "Direciona ações a grupos ou locais com maior exposição a riscos criminais.",
    "Enfatiza livre-arbítrio, responsabilidade moral e proporcionalidade da pena."
  ],
  "answer": 2,
  "explain": "Inclui intervenções focalizadas e estratégias de policiamento orientado."
},
{
  "id": 986,
  "discipline": "Criminologia",
  "topic": "Prevenção terciária",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de prevenção terciária.",
  "options": [
    "Direciona ações a grupos ou locais com maior exposição a riscos criminais.",
    "Busca reduzir reincidência e favorecer reintegração após a prática delitiva.",
    "Relaciona o comportamento desviante a tensões entre metas culturais e meios institucionalizados, em formulações clássicas.",
    "A criminologia estuda o fenômeno criminal; o Direito Penal define infrações e consequências jurídicas."
  ],
  "answer": 1,
  "explain": "Pode envolver execução penal, assistência e programas de reinserção."
},
{
  "id": 987,
  "discipline": "Criminologia",
  "topic": "Escola clássica",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente escola clássica?",
  "options": [
    "Enfatiza livre-arbítrio, responsabilidade moral e proporcionalidade da pena.",
    "A criminologia estuda o crime, o criminoso, a vítima e o controle social.",
    "É exercido por instituições e grupos sociais, como família, escola, comunidade e meios de comunicação.",
    "Sustenta que comportamentos criminosos podem ser aprendidos por interação e comunicação em grupos."
  ],
  "answer": 0,
  "explain": "A escola clássica se opôs a explicações deterministas do delito."
},
{
  "id": 988,
  "discipline": "Criminologia",
  "topic": "Escola positivista",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de escola positivista.",
  "options": [
    "Estuda a vítima, os processos de vitimização e sua relação com o fenômeno criminal.",
    "Busca reduzir reincidência e favorecer reintegração após a prática delitiva.",
    "Corresponde à parcela de delitos que não chega ao conhecimento oficial ou não é registrada pelas instituições.",
    "Busca explicar o crime por fatores individuais e sociais, com enfoque empírico e determinista em suas formulações históricas."
  ],
  "answer": 3,
  "explain": "Lombroso, Ferri e Garofalo são autores associados ao positivismo criminológico."
},
{
  "id": 989,
  "discipline": "Criminologia",
  "topic": "Teoria da associação diferencial",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de teoria da associação diferencial.",
  "options": [
    "Relaciona o comportamento desviante a tensões entre metas culturais e meios institucionalizados, em formulações clássicas.",
    "A criminologia estuda o fenômeno criminal; o Direito Penal define infrações e consequências jurídicas.",
    "Sustenta que comportamentos criminosos podem ser aprendidos por interação e comunicação em grupos.",
    "Busca atuar sobre condições sociais amplas associadas à criminalidade, antes da ocorrência do delito."
  ],
  "answer": 2,
  "explain": "É associada a Edwin Sutherland."
},
{
  "id": 990,
  "discipline": "Criminologia",
  "topic": "Teoria da anomia",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Em Direito, qual alternativa descreve corretamente teoria da anomia?",
  "options": [
    "É exercido por instituições e grupos sociais, como família, escola, comunidade e meios de comunicação.",
    "Relaciona o comportamento desviante a tensões entre metas culturais e meios institucionalizados, em formulações clássicas.",
    "Enfatiza livre-arbítrio, responsabilidade moral e proporcionalidade da pena.",
    "A criminologia estuda o crime, o criminoso, a vítima e o controle social."
  ],
  "answer": 1,
  "explain": "Robert Merton é referência importante."
},
{
  "id": 991,
  "discipline": "Criminologia",
  "topic": "Teoria do etiquetamento",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Assinale a afirmação correta a respeito de teoria do etiquetamento.",
  "options": [
    "Analisa como a reação social e a atribuição de rótulos podem influenciar trajetórias desviantes.",
    "Relaciona o comportamento desviante a tensões entre metas culturais e meios institucionalizados, em formulações clássicas.",
    "Estuda a vítima, os processos de vitimização e sua relação com o fenômeno criminal.",
    "Busca reduzir reincidência e favorecer reintegração após a prática delitiva."
  ],
  "answer": 0,
  "explain": "É conhecida como labelling approach."
},
{
  "id": 992,
  "discipline": "Criminologia",
  "topic": "Cifra negra",
  "board": "FGV",
  "level": "Médio",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de cifra negra.",
  "options": [
    "A criminologia utiliza métodos empíricos e interdisciplinares para estudar fenômenos criminais.",
    "Busca atuar sobre condições sociais amplas associadas à criminalidade, antes da ocorrência do delito.",
    "Sustenta que comportamentos criminosos podem ser aprendidos por interação e comunicação em grupos.",
    "Corresponde à parcela de delitos que não chega ao conhecimento oficial ou não é registrada pelas instituições."
  ],
  "answer": 3,
  "explain": "A diferença entre criminalidade real e registrada limita estatísticas oficiais."
},
{
  "id": 993,
  "discipline": "Criminologia",
  "topic": "Objeto da criminologia",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente objeto da criminologia?",
  "options": [
    "Busca explicar o crime por fatores individuais e sociais, com enfoque empírico e determinista em suas formulações históricas.",
    "A criminologia utiliza métodos empíricos e interdisciplinares para estudar fenômenos criminais.",
    "A criminologia estuda o crime, o criminoso, a vítima e o controle social.",
    "É exercido por instituições e grupos sociais, como família, escola, comunidade e meios de comunicação."
  ],
  "answer": 2,
  "explain": "A abordagem é empírica e interdisciplinar."
},
{
  "id": 994,
  "discipline": "Criminologia",
  "topic": "Método criminológico",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Assinale a afirmação correta a respeito de método criminológico.",
  "options": [
    "É exercido por instituições estatais, como polícia, Ministério Público, Judiciário e sistema prisional.",
    "A criminologia utiliza métodos empíricos e interdisciplinares para estudar fenômenos criminais.",
    "Busca reduzir reincidência e favorecer reintegração após a prática delitiva.",
    "Analisa como a reação social e a atribuição de rótulos podem influenciar trajetórias desviantes."
  ],
  "answer": 1,
  "explain": "Observação, pesquisa e análise de dados são instrumentos relevantes."
},
{
  "id": 995,
  "discipline": "Criminologia",
  "topic": "Criminologia e Direito Penal",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de criminologia e direito penal.",
  "options": [
    "A criminologia estuda o fenômeno criminal; o Direito Penal define infrações e consequências jurídicas.",
    "Sustenta que comportamentos criminosos podem ser aprendidos por interação e comunicação em grupos.",
    "A criminologia utiliza métodos empíricos e interdisciplinares para estudar fenômenos criminais.",
    "Direciona ações a grupos ou locais com maior exposição a riscos criminais."
  ],
  "answer": 0,
  "explain": "São áreas distintas, embora relacionadas."
},
{
  "id": 996,
  "discipline": "Criminologia",
  "topic": "Vitimologia",
  "board": "FGV",
  "level": "Médio",
  "text": "Em Direito, qual alternativa descreve corretamente vitimologia?",
  "options": [
    "Corresponde à parcela de delitos que não chega ao conhecimento oficial ou não é registrada pelas instituições.",
    "É exercido por instituições e grupos sociais, como família, escola, comunidade e meios de comunicação.",
    "Busca explicar o crime por fatores individuais e sociais, com enfoque empírico e determinista em suas formulações históricas.",
    "Estuda a vítima, os processos de vitimização e sua relação com o fenômeno criminal."
  ],
  "answer": 3,
  "explain": "A vítima é um dos objetos tradicionais da criminologia."
},
{
  "id": 997,
  "discipline": "Criminologia",
  "topic": "Controle social formal",
  "board": "Instituto AOCP",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de controle social formal.",
  "options": [
    "Busca reduzir reincidência e favorecer reintegração após a prática delitiva.",
    "Analisa como a reação social e a atribuição de rótulos podem influenciar trajetórias desviantes.",
    "É exercido por instituições estatais, como polícia, Ministério Público, Judiciário e sistema prisional.",
    "A criminologia estuda o fenômeno criminal; o Direito Penal define infrações e consequências jurídicas."
  ],
  "answer": 2,
  "explain": "Opera por normas e mecanismos institucionalizados."
},
{
  "id": 998,
  "discipline": "Criminologia",
  "topic": "Controle social informal",
  "board": "Vunesp",
  "level": "Difícil",
  "text": "Para fins de revisão de concursos policiais, identifique a definição correta de controle social informal.",
  "options": [
    "A criminologia utiliza métodos empíricos e interdisciplinares para estudar fenômenos criminais.",
    "É exercido por instituições e grupos sociais, como família, escola, comunidade e meios de comunicação.",
    "Busca atuar sobre condições sociais amplas associadas à criminalidade, antes da ocorrência do delito.",
    "Sustenta que comportamentos criminosos podem ser aprendidos por interação e comunicação em grupos."
  ],
  "answer": 1,
  "explain": "Atua na socialização e regulação cotidiana de comportamentos."
},
{
  "id": 999,
  "discipline": "Criminologia",
  "topic": "Prevenção primária",
  "board": "Cebraspe",
  "level": "Fácil",
  "text": "Em Direito, qual alternativa descreve corretamente prevenção primária?",
  "options": [
    "Busca atuar sobre condições sociais amplas associadas à criminalidade, antes da ocorrência do delito.",
    "Enfatiza livre-arbítrio, responsabilidade moral e proporcionalidade da pena.",
    "Corresponde à parcela de delitos que não chega ao conhecimento oficial ou não é registrada pelas instituições.",
    "É exercido por instituições estatais, como polícia, Ministério Público, Judiciário e sistema prisional."
  ],
  "answer": 0,
  "explain": "Políticas de educação, inclusão e urbanismo podem integrar essa prevenção."
},
{
  "id": 1000,
  "discipline": "Criminologia",
  "topic": "Prevenção secundária",
  "board": "FGV",
  "level": "Médio",
  "text": "Assinale a afirmação correta a respeito de prevenção secundária.",
  "options": [
    "Relaciona o comportamento desviante a tensões entre metas culturais e meios institucionalizados, em formulações clássicas.",
    "A criminologia estuda o fenômeno criminal; o Direito Penal define infrações e consequências jurídicas.",
    "Busca reduzir reincidência e favorecer reintegração após a prática delitiva.",
    "Direciona ações a grupos ou locais com maior exposição a riscos criminais."
  ],
  "answer": 3,
  "explain": "Inclui intervenções focalizadas e estratégias de policiamento orientado."
}
];
const $=id=>document.getElementById(id);
const storeKey="qpolice-v1";
let history=JSON.parse(localStorage.getItem(storeKey)||"[]"), queue=[], index=0, locked=false, streak=0;
function save(){localStorage.setItem(storeKey,JSON.stringify(history));renderStats()}
function unique(field){return [...new Set(questions.map(q=>q[field]))].sort()}
function fillSelect(id,values,all){const el=$(id);el.innerHTML=`<option value="">${all}</option>`+values.map(v=>`<option>${v}</option>`).join("")}
fillSelect("discipline",unique("discipline"),"Todas");fillSelect("topic",unique("topic"),"Todos");fillSelect("board",unique("board"),"Todas");$("bankCount").textContent=`${questions.length} questões`;
$("discipline").addEventListener("change",()=>{const d=$("discipline").value;fillSelect("topic",unique("topic").filter(t=>!d||questions.some(q=>q.discipline===d&&q.topic===t)),"Todos")});
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".tab,.view").forEach(x=>x.classList.remove("active"));b.classList.add("active");$(b.dataset.tab).classList.add("active")}));
$("start").onclick=()=>{queue=questions.filter(q=>(!$("discipline").value||q.discipline===$("discipline").value)&&(!$("topic").value||q.topic===$("topic").value)&&(!$("board").value||q.board===$("board").value)&&(!$("level").value||q.level===$("level").value));if(!queue.length){alert("Nenhuma questão encontrada com esses filtros.");return}queue.sort(()=>Math.random()-.5);index=0;$("quiz").classList.remove("hidden");showQuestion();$("quiz").scrollIntoView({behavior:"smooth",block:"start"})};
function showQuestion(){locked=false;const q=queue[index];$("qcount").textContent=`Questão ${index+1} de ${queue.length}`;$("qlevel").textContent=q.level;$("qsubject").textContent=`${q.discipline} • ${q.topic} • ${q.board}`;$("qtext").textContent=q.text;$("answers").innerHTML="";$("feedback").className="feedback hidden";$("next").classList.add("hidden");q.options.forEach((a,i)=>{const b=document.createElement("button");b.className="answer";b.textContent=`${String.fromCharCode(65+i)}) ${a}`;b.onclick=()=>answer(i);$("answers").appendChild(b)})}
function answer(choice){if(locked)return;locked=true;const q=queue[index],ok=choice===q.answer;document.querySelectorAll(".answer").forEach((b,i)=>{b.disabled=true;if(i===q.answer)b.classList.add("correct");if(i===choice&&!ok)b.classList.add("wrong")});history.push({id:q.id,discipline:q.discipline,correct:ok,at:Date.now()});streak=ok?streak+1:0;save();$("feedback").className=`feedback ${ok?"good":"bad"}`;$("feedback").innerHTML=`<b>${ok?"Resposta correta!":"Resposta incorreta."}</b><br>${q.explain}`;$("next").textContent=index===queue.length-1?"Finalizar treino":"Próxima questão";$("next").classList.remove("hidden")}
$("next").onclick=()=>{index++;if(index<queue.length)showQuestion();else{$("quiz").classList.add("hidden");alert("Treino concluído! Confira seu desempenho na aba Meu desempenho.");document.querySelector('[data-tab="painel"]').click()}};
function renderStats(){const n=history.length,h=history.filter(x=>x.correct).length;$("total").textContent=n;$("hits").textContent=n?Math.round(h/n*100)+"%":"0%";$("streak").textContent=streak;$("overall").textContent=n?Math.round(h/n*100)+"%":"0%";const ds=unique("discipline");$("disciplineStats").innerHTML=ds.map(d=>{const a=history.filter(x=>x.discipline===d),p=a.length?Math.round(a.filter(x=>x.correct).length/a.length*100):0;return `<div class="statline"><div><span>${d}</span><span>${a.length?p+"%":"—"}</span></div><div class="bar"><span style="width:${p}%"></span></div></div>`}).join("");const goal=+$("goal").value;const weak=ds.map(d=>{const a=history.filter(x=>x.discipline===d);return {d,p:a.length?a.filter(x=>x.correct).length/a.length*100:null,n:a.length}}).filter(x=>x.n&&x.p<goal).sort((a,b)=>a.p-b.p);$("coach").textContent=!n?"Responda algumas questões para receber recomendações de estudo.":weak.length?`Priorize ${weak[0].d}: seu aproveitamento está em ${Math.round(weak[0].p)}%, abaixo da sua meta de ${goal}%. Revise a teoria e resolva mais questões desse assunto.`:`Bom trabalho! Seu desempenho está dentro da meta de ${goal}%. Continue revisando para manter a consistência.`}
$("goal").oninput=()=>{$("goalLabel").textContent=$("goal").value+"%";renderStats()};
$("reset").onclick=()=>{if(confirm("Apagar todo o histórico salvo neste aparelho?")){history=[];streak=0;save()}};
renderStats();
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").then(()=>{$("network").textContent="● Pronto para offline"}).catch(()=>{$("network").textContent="● Modo online"}));
window.addEventListener("online",()=>{$("network").textContent="● Online"});window.addEventListener("offline",()=>{$("network").textContent="● Offline"});
