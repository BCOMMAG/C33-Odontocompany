export interface TeamMember {
  id: string;
  name: string;
  role: string;
  credentials: string;
  image: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "dr-bruno",
    name: "Dr. Bruno Mendes Lurezovoski",
    role: "Clínico Geral",
    credentials:
      "Graduado em Odontologia, aperfeiçoamento em prótese e cirurgia oral menor. Técnico em Prótese Dentária.",
    image: "/Equipe/dr-bruno.webp",
  },
  {
    id: "dra-camila",
    name: "Dra. Camila Ziemann",
    role: "Ortodontista",
    credentials:
      "Graduada pelo Centro Universitário de União da Vitória (UNIUV). Especialista em Ortodontia e Dentística pelo Instituto Orofacial das Américas (IOA).",
    image: "/Equipe/dra-camila.webp",
  },
  {
    id: "dra-luiza",
    name: "Dra. Luiza Coelho Ramos",
    role: "Clínico Geral",
    credentials:
      "Graduada pela Universidade Positivo (UP). Capacitada em Cirurgia Oral Menor pela MFT Summer School.",
    image: "/Equipe/dra-luiza.webp",
  },
  {
    id: "thomas-laus",
    name: "Thomas Laus Pereira",
    role: "Técnico em Prótese Dentária",
    credentials:
      "Especialista na confecção e acabamento técnico de próteses dentárias com foco em estética e funcionalidade.",
    image: "/Equipe/thomas-laus.webp",
  },
  {
    id: "bruno-machado",
    name: "Bruno Machado",
    role: "Gerente / Supervisor",
    credentials:
      "Coordenação geral, planejamento de atendimento e acompanhamento da jornada dos pacientes na unidade Lapa.",
    image: "/Equipe/bruno-machado.webp",
  },
  {
    id: "cleison-furmann",
    name: "Cleison Furmann",
    role: "Recepcionista",
    credentials:
      "Acolhimento presencial e digital, agendamentos e liberação facilitada de guias pelo convênio UNIMED.",
    image: "/Equipe/cleison-furmann.webp",
  },
];
