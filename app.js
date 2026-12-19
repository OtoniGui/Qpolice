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
