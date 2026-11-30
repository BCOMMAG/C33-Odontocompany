export interface Treatment {
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  image: string;
  benefits: string[];
  indications: string[];
  faq: { q: string; a: string }[];
}

export const TREATMENTS: Treatment[] = [
  {
    slug: "implantes-dentarios",
    title: "Implantes Dentários & Carga Imediata",
    shortTitle: "Implantes Dentários",
    subtitle: "Recupere o poder de mastigar e a segurança de sorrir com próteses fixas e definitivas.",
    description: "Os implantes dentários representam a solução mais avançada e segura para a substituição de um ou mais dentes perdidos. Na OdontoCompany Lapa, utilizamos titânio biocompatível de altíssima pureza e planejamento digital para procedimentos rápidos, confortáveis e com recuperação acelerada.",
    image: "/tratamentos/trat_implante.webp",
    benefits: [
      "Fixação óssea definitiva que impede a perda óssea facial",
      "Mastigação com a mesma força e firmeza dos dentes naturais",
      "Possibilidade de carga imediata conforme avaliação tomográfica",
      "Estética 100% harmoniosa, imperceptível aos olhos",
    ],
    indications: [
      "Perda de um ou múltiplos dentes",
      "Dificuldade de mastigação com dentaduras móveis",
      "Desejo de abandonar pontes móveis e grampos metálicos",
      "Reabilitação oral completa com protocolo fixo",
    ],
    faq: [
      {
        q: "O procedimento de implante dói?",
        a: "Não. O procedimento é realizado sob anestesia local odontológica de alta eficácia, sendo totalmente indolor e mais tranquilo que uma extração simples.",
      },
      {
        q: "Quanto tempo dura um implante?",
        a: "Com higienização adequada e visitas preventivas regulares à OdontoCompany, os implantes duram décadas ou a vida inteira.",
      },
    ],
  },
  {
    slug: "ortodontia-aparelhos",
    title: "Ortodontia & Alinhadores Invisíveis",
    shortTitle: "Ortodontia & Alinhadores",
    subtitle: "Dentes alinhados, mordida perfeita e um sorriso radiante na velocidade que você precisa.",
    description: "Do tradicional aparelho metálico aos modernos alinhadores transparentes removíveis, a OdontoCompany Lapa oferece o tratamento ortodôntico ideal para crianças, jovens e adultos, corrigindo apinhamentos, espaçamentos e mordidas cruzadas.",
    image: "/tratamentos/trat_invisalign.webp",
    benefits: [
      "Opções com alinhadores transparentes praticamente invisíveis",
      "Aparelhos autoligados com menor tempo total de tratamento",
      "Manutenção programada e acompanhamento digital contínuo",
      "Melhora na respiração, dicção e mastigação",
    ],
    indications: [
      "Dentes tortos, encavalados ou espaçados (diastemas)",
      "Mordida aberta, profunda ou cruzada",
      "Adultos que buscam alinhamento discreto sem metal",
      "Crianças em fase de crescimento ósseo facial",
    ],
    faq: [
      {
        q: "Adultos também podem usar aparelho ortodôntico?",
        a: "Com certeza! Hoje a maioria dos pacientes que procuram alinhadores invisíveis e aparelhos estéticos são adultos em busca de estética e bem-estar.",
      },
      {
        q: "Quanto tempo dura o tratamento?",
        a: "O tempo médio varia de 6 a 18 meses dependendo da complexidade do caso e da disciplina no uso.",
      },
    ],
  },
  {
    slug: "clareamento-dental",
    title: "Clareamento Dental Profissional",
    shortTitle: "Clareamento Dental",
    subtitle: "Sorriso branco, iluminado e uniforme com segurança clínica comprovada.",
    description: "O clareamento realizado na OdontoCompany Lapa combina a eficácia do procedimento em consultório com géis clareadores de fórmula tamponada, que preservam o esmalte dentário e minimizam a sensibilidade.",
    image: "/tratamentos/trat_clareamento.webp",
    benefits: [
      "Remoção de pigmentos profundos de café, chá, vinho e tabaco",
      "Resultado visível logo nas primeiras sessões",
      "Acompanhamento personalizado para controle de sensibilidade",
      "Protocolo seguro que não agride o esmalte dos dentes",
    ],
    indications: [
      "Dentes amarelados ou escurecidos pelo tempo",
      "Eventos especiais (casamentos, formaturas, entrevistas)",
      "Complemento pós-tratamento ortodôntico",
    ],
    faq: [
      {
        q: "O clareamento enfraquece os dentes?",
        a: "Mito. Quando realizado sob supervisão de um dentista com produtos certificados pela ANVISA, os dentes não perdem estrutura nem ficam fracos.",
      },
    ],
  },
  {
    slug: "proteses-dentarias",
    title: "Próteses Dentárias & Reabilitação Oral",
    shortTitle: "Próteses Dentárias",
    subtitle: "Devolva a anatomia, estética e capacidade mastigatória com próteses fixas e flexíveis.",
    description: "Soluções personalizadas em porcelana, resina de alta resistência e zircônia. Desenvolvemos desde coroas unitárias e facetas até próteses totais (protocolos sobre implantes) com estabilidade máxima.",
    image: "/tratamentos/trat_protese_total.webp",
    benefits: [
      "Fixação firme sem risco de deslocamentos involuntários",
      "Harmonização do terço inferior da face, rejuvenescendo o perfil",
      "Materiais nobres com translucidez idêntica ao dente natural",
    ],
    indications: [
      "Dentes amplamente fraturados ou desgastados",
      "Usuários de próteses antigas frouxas ou manchadas",
      "Perda de múltiplos elementos dentários",
    ],
    faq: [
      {
        q: "Como é feita a adaptação à prótese?",
        a: "Nossa equipe realiza moldagens digitais e provas minuciosas de oclusão para garantir conforto desde o primeiro dia de uso.",
      },
    ],
  },
  {
    slug: "endodontia-canal",
    title: "Tratamento de Canal (Endodontia)",
    shortTitle: "Tratamento de Canal",
    subtitle: "Alívio imediato da dor e preservação do dente natural com tecnologia mecanizada.",
    description: "Esqueça o medo do passado: o tratamento de canal moderno na OdontoCompany Lapa é realizado com localizadores apicais e limas rotatórias, garantindo um procedimento rápido, indolor e com máxima taxa de sucesso.",
    image: "/tratamentos/trat_canal.webp",
    benefits: [
      "Eliminação imediata do foco inflamatório e da dor de dente",
      "Preservação da raiz natural sem necessidade de extração",
      "Realizado em sessão única na grande maioria dos casos",
    ],
    indications: [
      "Dor de dente aguda ao mastigar ou com estímulos quentes/frios",
      "Cáries profundas que atingiram a polpa dentária",
      "Traumatismos dentários ou escurecimento pós-pancada",
    ],
    faq: [
      {
        q: "Tratar o canal dói?",
        a: "Não. A anestesia moderna anestesia profundamente a região. O tratamento é o que elimina a dor que o paciente já estava sentindo.",
      },
    ],
  },
  {
    slug: "periodontia-limpeza",
    title: "Periodontia & Prevenção Odontológica",
    shortTitle: "Limpeza & Periodontia",
    subtitle: "Gengivas sadias, remoção de tártaro e proteção contra doenças sistêmicas.",
    description: "A profilaxia clínica e a raspagem periodontal removem placas bacterianas endurecidas (tártaro) e previnem gengivite, sangramento e mau hálito crônico, mantendo as bases de suporte dos dentes saudáveis.",
    image: "/tratamentos/trat_limpeza.webp",
    benefits: [
      "Eliminação do sangramento gengival e hálito puro",
      "Prevenção contra a perda óssea e retração gengival",
      "Remoção de manchas superficiais com ultrassom e jato de bicarbonato",
    ],
    indications: [
      "Sangramento ao escovar ou passar fio dental",
      "Presença de tártaro visível nos dentes inferiores",
      "Manutenção preventiva semestral recomendada pela OMS",
    ],
    faq: [
      {
        q: "De quanto em quanto tempo devo fazer limpeza?",
        a: "O recomendado é a cada 6 meses para prevenir o acúmulo de cálculo e cáries ocultas.",
      },
    ],
  },
  {
    slug: "odontopediatria",
    title: "Odontopediatria Acolhedora",
    shortTitle: "Odontopediatria",
    subtitle: "Cuidado humanizado e lúdico para construir sorrisos saudáveis desde a infância.",
    description: "Atendimento especializado para bebês, crianças e adolescentes em um ambiente sem medo, focado em condicionamento comportamental positivo, prevenção de cáries e orientação aos pais.",
    image: "/tratamentos/trat_odontopediatria.webp",
    benefits: [
      "Consultório acolhedor com abordagem psicológica lúdica",
      "Aplicação de flúor e selantes preventivos",
      "Acompanhamento da troca dos dentes de leite pelos permanentes",
    ],
    indications: [
      "Primeira consulta odontológica do bebê",
      "Prevenção e tratamento de cáries infantis",
      "Avaliação ortodôntica preventiva precoce",
    ],
    faq: [
      {
        q: "Quando levar a criança pela primeira vez ao dentista?",
        a: "Assim que nascem os primeiros dentinhos de leite, por volta dos 6 meses de vida.",
      },
    ],
  },
  {
    slug: "lentes-harmonizacao",
    title: "Facetas em Resina & Estética Dental",
    shortTitle: "Estética & Facetas",
    subtitle: "Transformação da forma, cor e simetria do sorriso em harmonia com seu rosto.",
    description: "Procedimentos estéticos de alta precisão para quem deseja dentes uniformes, fechamento de espaços e rejuvenescimento do sorriso de forma personalizada e natural.",
    image: "/tratamentos/trat_lentes.webp",
    benefits: [
      "Correção rápida de dentes manchados, desgastados ou curtos",
      "Planejamento estético respeitando as proporções do seu rosto",
      "Resultados rápidos com mínimo ou nenhum desgaste dental",
    ],
    indications: [
      "Dentes com formatos irregulares ou lascados",
      "Desejo de um sorriso mais harmônico e uniforme",
    ],
    faq: [
      {
        q: "As facetas mancham com o tempo?",
        a: "As resinas modernas e porcelanas possuem alto polimento e estabilidade de cor ao longo dos anos com a higienização recomendada.",
      },
    ],
  },
];
