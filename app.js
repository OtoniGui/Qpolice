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
