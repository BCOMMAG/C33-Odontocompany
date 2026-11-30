export interface FAQItem {
  question: string;
  answer: string;
  category: "Geral" | "Convênios & Pagamento" | "Tratamentos" | "Localização";
}

export const FAQS_DATA: FAQItem[] = [
  {
    category: "Convênios & Pagamento",
    question: "A OdontoCompany Lapa atende pelo convênio UNIMED?",
    answer: "Sim! Temos parceria com a Unimed Odonto. Basta apresentar o número da sua carteirinha digital no momento do agendamento ou na recepção para ter acesso aos procedimentos cobertos pelo seu plano com toda comodidade e sem burocracia.",
  },
  {
    category: "Convênios & Pagamento",
    question: "Quais são as formas de pagamento para procedimentos particulares?",
    answer: "Oferecemos condições especiais e facilitadas para que o tratamento caiba com tranquilidade no seu bolso: parcelamento em até 12x ou 24x no cartão de crédito, condições especiais no carnê próprio da clínica, Pix e desconto para pagamento à vista.",
  },
  {
    category: "Geral",
    question: "Como funciona a primeira avaliação na clínica?",
    answer: "A avaliação é realizada por um cirurgião-dentista da equipe do Dr. Nathan. Realizamos uma anamnese completa, exame clínico detalhado com câmera intraoral e, caso necessário, solicitamos exames radiográficos para montar um plano de tratamento personalizado para o seu caso.",
  },
  {
    category: "Localização",
    question: "Onde fica a clínica e qual o ponto de referência na Lapa?",
    answer: "Estamos localizados dentro do Terminal Rodoviário José Ribas (Avenida Manoel Pedro, 1741, Centro), no segundo andar. A localização é de facílimo acesso para quem está no Centro da Lapa ou vem de ônibus dos bairros e cidades vizinhas.",
  },
  {
    category: "Geral",
    question: "Qual o horário de funcionamento da clínica?",
    answer: "Funcionamos de segunda a sexta-feira das 08:00 às 20:00 (horário estendido para atender quem trabalha durante o dia) e aos sábados das 08:00 às 12:00. Domingos e feriados nacionais permanecemos fechados.",
  },
  {
    category: "Tratamentos",
    question: "Tenho muito medo de dentista. Como vocês tratam pacientes ansiosos?",
    answer: "Nossa clínica foi planejada para desmistificar o medo do consultório odontológico. Toda a equipe é treinada em atendimento humanizado, empático e sem dor. Utilizamos anestésicos de alta tecnologia com efeito rápido e ambiente relaxante com ar-condicionado e música suave.",
  },
  {
    category: "Tratamentos",
    question: "É possível colocar implante dentário mesmo tendo pouco osso?",
    answer: "Sim! Atualmente existem técnicas modernas de enxerto ósseo e implantes de dimensões específicas que permitem restabelecer o suporte necessário para receber implantes com estabilidade e segurança.",
  },
  {
    category: "Convênios & Pagamento",
    question: "Posso usar a Unimed para uma parte e parcelar o restante no carnê ou cartão?",
    answer: "Sim! Se o seu plano Unimed Odonto cobre a parte clínica preventiva ou cirúrgica e você deseja realizar um procedimento estético complementar (como lentes de contato dental ou alinhadores transparentes), você pode utilizar a cobertura do convênio e parcelar a parte particular com condições exclusivas.",
  },
];
