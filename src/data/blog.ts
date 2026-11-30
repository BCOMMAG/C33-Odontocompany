export interface BlogPost {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  readTime: string;
  category: string;
  coverImage: string;
  isCarousel?: boolean;
  slides?: { title: string; desc: string; img: string }[];
  summary: string;
  content: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "5-motivos-para-voce-fechar-o-seu-tratamento-agora",
    title: "5 motivos para você fechar o seu tratamento agora",
    subtitle: "Seu sorriso merece sair dos planos! Descubra por que dar o primeiro passo hoje faz toda a diferença.",
    date: "29 de Novembro, 2026",
    readTime: "3 min de leitura",
    category: "Motivação & Saúde",
    coverImage: "/Blog/5 motivos para voce fechar o seu tratamento agora/1.webp",
    isCarousel: true,
    slides: [
      {
        title: "5 Motivos para você fechar seu tratamento agora",
        desc: "Seu sorriso merece sair dos planos! Arraste para o lado e veja como transformar sua saúde.",
        img: "/Blog/5 motivos para voce fechar o seu tratamento agora/1.webp",
      },
      {
        title: "01. Voltar a sorrir com confiança",
        desc: "Nas fotos, nas conversas e nos momentos que você quer aproveitar sem esconder os dentes.",
        img: "/Blog/5 motivos para voce fechar o seu tratamento agora/2.webp",
      },
      {
        title: "02. Cuidar do que você vem adiando",
        desc: "Aquele incômodo merece atenção. Entenda o que seu sorriso precisa antes que um pequeno problema se agrave.",
        img: "/Blog/5 motivos para voce fechar o seu tratamento agora/3.webp",
      },
      {
        title: "03. Pensar além da estética",
        desc: "Conforto para mastigar e cuidado com a saúde bucal também fazem parte dessa decisão fundamental.",
        img: "/Blog/5 motivos para voce fechar o seu tratamento agora/4.webp",
      },
      {
        title: "04. Ter um plano para o seu sorriso",
        desc: "Conheça as etapas e as opções indicadas para você após a avaliação com nossa equipe de especialistas.",
        img: "/Blog/5 motivos para voce fechar o seu tratamento agora/5.webp",
      },
      {
        title: "05. Se organizar para começar",
        desc: "Converse com nossa equipe sobre valores e formas de pagamento flexíveis para planejar seu tratamento com tranquilidade.",
        img: "/Blog/5 motivos para voce fechar o seu tratamento agora/6.webp",
      },
    ],
    summary: "Descubra os 5 principais motivos que levaram milhares de pessoas na Lapa a conquistarem o sorriso dos sonhos com a OdontoCompany.",
    content: [
      "Quantas vezes você já evitou sorrir em uma foto, colocou a mão na frente da boca ao dar uma gargalhada ou adiou uma consulta odontológica por medo ou falta de planejamento?",
      "Na OdontoCompany Lapa, vemos diariamente histórias de pacientes que chegam receosos e, poucos meses depois, têm suas vidas completamente transformadas pelo poder de um sorriso saudável.",
      "1. Voltar a sorrir com confiança: Sorrir sem medo impacta diretamente sua vida social, profissional e afetiva. Um sorriso harmonioso transmite segurança e vitalidade.",
      "2. Cuidar do que você vem adiando: Dentes cariados, inflamações ou dentes ausentes nunca se resolvem sozinhos com o tempo. Quanto antes você tratar, mais simples, rápido e econômico será o procedimento.",
      "3. Conforto na mastigação e saúde do corpo: A mastigação correta é o primeiro passo de uma boa digestão. Dentes bem posicionados evitam dores de cabeça, desgaste na mandíbula e dores musculares.",
      "4. Um plano claro sob medida: Você não precisa adivinhar o que fazer. Na sua avaliação inicial com a equipe do Dr. Nathan, você recebe um diagnóstico completo com câmera intraoral e radiografias, entendendo exatamente cada etapa.",
      "5. Condições que cabem no bolso: Com planos acessíveis, parcelamento no carnê e cobertura Unimed Odonto, cuidar da saúde bucal nunca foi tão viável na Lapa.",
    ],
  },
  {
    slug: "leva-menos-de-3-minutos-e-te-salva-de-um-monte-de-problemas",
    title: "Leva menos de 3 minutos e te salva de um monte de problemas",
    subtitle: "Dê um zoom: é bem onde a escova não alcança que a cárie e a gengivite começam.",
    date: "25 de Novembro, 2026",
    readTime: "2 min de leitura",
    category: "Prevenção Diária",
    coverImage: "/Blog/Leva menos de 3 minutos e te salva de um monte de problemas/capa.webp",
    summary: "O fio dental é o maior aliado da sua saúde bucal. Saiba por que escovar os dentes sem usar fio dental deixa 40% das superfícies sujas.",
    content: [
      "Muitas pessoas acreditam que apenas uma boa escovação com pasta dental é suficiente para garantir um sorriso 100% limpo. Porém, a ciência odontológica comprova: as cerdas da escova alcançam apenas 60% das superfícies dos seus dentes.",
      "Os outros 40% ficam exatamente nos espaços interdentais — o contato apertado entre um dente e outro. É ali que resíduos microscópicos de alimentos e bactérias se acumulam sem ser perturbados.",
      "Com o passar das horas, essas bactérias fermentam, produzem ácidos que desmineralizam o esmalte (gerando cáries interproximais, que são silenciosas e difíceis de ver a olho nu) e inflamam a gengiva, causando sangramento e gengivite.",
      "Passar o fio dental diariamente leva menos de 3 minutos antes de dormir e evita restaurações complexas, tratamentos de canal e mau hálito crônico.",
      "Dica da OdontoCompany Lapa: Não passe o fio com força contra a gengiva para não machucá-la. 'Abrace' a lateral de cada dente em formato de C e deslize suavemente para cima, removendo a placa com delicadeza.",
    ],
  },
  {
    slug: "placa-bacteriana-perigo-invisivel-saude-bucal",
    title: "Placa Bacteriana: O que você precisa saber para proteger seu sorriso",
    subtitle: "Entenda por que ela se forma diariamente e como prevenir cáries, mau hálito e doenças periodontais.",
    date: "20 de Novembro, 2026",
    readTime: "3 min de leitura",
    category: "Saúde Bucal",
    coverImage: "/Blog/placa-bacteriana.webp",
    summary: "A placa bacteriana é uma película invisível e pegajosa que se forma continuamente sobre os dentes. Saiba como ela atua e como removê-la.",
    content: [
      "Você sabia que a placa bacteriana é uma das principais causas de cáries, mau hálito e doenças na gengiva?",
      "Ela se forma diariamente sobre os dentes e, quando não é removida corretamente, pode trazer sérios prejuízos para a sua saúde bucal.",
      "A placa nada mais é do que uma película biofilme pegajosa e incolor composta por bactérias e restos de açúcares da alimentação. Se permanecer sobre a superfície dentária por mais de 48 horas, ela começa a mineralizar em contato com a saliva, transformando-se em tártaro (cálculo dental) — que só pode ser removido no consultório odontológico com instrumentos ultrassônicos.",
      "Na OdontoCompany, contamos com profissionais preparados para avaliar, prevenir e tratar os problemas causados pela placa bacteriana, devolvendo mais saúde e confiança ao seu sorriso.",
      "Não espere a dor aparecer para cuidar dos seus dentes. Agende sua avaliação preventiva e mantenha seu sorriso sempre saudável!",
    ],
  },
  {
    slug: "implantes-dentarios-recupere-sua-mastigacao",
    title: "Implantes Dentários: Recupere sua mastigação e autoconfiança sem medo",
    subtitle: "Esqueça dentaduras instáveis e o desconforto de mastigar. Conheça a tecnologia de carga imediata.",
    date: "15 de Novembro, 2026",
    readTime: "4 min de leitura",
    category: "Implantes & Próteses",
    coverImage: "/Blog/implantes.webp",
    summary: "Como a reabilitação oral com implantes de titânio devolve a força de mastigação e rejuvenesce o terço inferior do rosto.",
    content: [
      "Perder um dente vai muito além de uma questão estética. A ausência de elementos dentários faz com que o osso da mandíbula ou maxilar comece a ser reabsorvido pelo organismo, causando o afundamento dos lábios e bochechas e dando um aspecto envelhecido precoce à face.",
      "Além disso, a mastigação fica sobrecarregada em apenas um lado da boca, provocando dores na articulação têmporo-mandibular (ATM) e problemas digestivos.",
      "Os implantes dentários instalados na OdontoCompany Lapa agem como raízes artificiais biocompatíveis que se integram perfeitamente ao osso (osseointegração).",
      "Com planejamento tomográfico 3D, realizamos intervenções de alta precisão com mínimo inchaço pós-operatório e taxas de sucesso superiores a 98%. Venha conversar com nossa equipe e redescobrir o prazer de comer o que você mais gosta!",
    ],
  },
  {
    slug: "aparelho-convencional-vs-alinhadores-invisiveis",
    title: "Aparelho Convencional vs. Alinhadores Invisíveis: Qual o ideal para você?",
    subtitle: "Conheça as vantagens de cada tecnologia e descubra qual modelo melhor se adapta à sua rotina.",
    date: "10 de Novembro, 2026",
    readTime: "4 min de leitura",
    category: "Ortodontia",
    coverImage: "/Blog/alinhadores.webp",
    summary: "Comparativo completo entre aparelhos fixos metálicos, estéticos e alinhadores transparentes na OdontoCompany Lapa.",
    content: [
      "O avanço da ortodontia digital revolucionou o alinhamento dos dentes. Antigamente, quem precisava alinhar o sorriso tinha apenas a opção dos bráquetes metálicos com borrachinhas coloridas. Hoje, o leque de opções é amplo e atende a todas as necessidades e estilos de vida.",
      "Aparelhos Convencionais e Autoligados: São altamente eficientes e corrigem com precisão desde os casos mais simples até as mordidas mais complexas. O modelo autoligado dispensa borrachinhas, diminui o atrito e encurta as visitas ao consultório.",
      "Alinhadores Transparentes: Fabricados em polímero médico de alta precisão, são praticamente invisíveis a curta distância. São removíveis para comer e escovar os dentes, não machucam a boca e são ideais para quem busca total discrição no trabalho ou eventos.",
      "Na OdontoCompany Lapa, realizamos a moldagem digital e apresentamos para você a simulação de como seu sorriso ficará antes mesmo de iniciar o tratamento ortodôntico.",
    ],
  },
  {
    slug: "clareamento-dental-profissional-seguro-sem-dor",
    title: "Clareamento Dental Profissional: Como ter dentes brancos sem sensibilidade",
    subtitle: "Desvendamos os mitos do clareamento e mostramos o passo a passo para um resultado duradouro e seguro.",
    date: "05 de Novembro, 2026",
    readTime: "3 min de leitura",
    category: "Estética Dental",
    coverImage: "/Blog/clareamento.webp",
    summary: "Entenda a diferença entre o clareamento de consultório, a moldeira caseira supervisionada e os perigos das receitas de internet.",
    content: [
      "Com o tempo, o consumo diário de alimentos pigmentados como café, chimarrão, refrigerantes escuros e molhos de tomate impregna microporosidades do esmalte dentário, deixando o sorriso com aspecto amarelado e cansado.",
      "Embora a internet esteja repleta de 'receitas milagrosas' com carvão ativado, bicarbonato e limão, essas substâncias abrasivas agem lixando o esmalte, causando desgaste irreversível e aumento extremo da sensibilidade.",
      "O clareamento realizado na OdontoCompany Lapa é químico e seguro: o gel clareador penetra na estrutura dental quebrando as moléculas de pigmento sem desgastar o dente.",
      "Combinando sessões a laser no consultório com o uso de moldeiras personalizadas e agentes dessensibilizantes de última geração, garantimos dentes muito mais brancos com total conforto e bem-estar.",
    ],
  },
];
