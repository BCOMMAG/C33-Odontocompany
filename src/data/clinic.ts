export const CLINIC_DATA = {
  name: "OdontoCompany Lapa",
  fullName: "OdontoCompany — Clínica Odontológica Lapa/PR",
  tagline: "Mais de 4 anos transformando sorrisos com excelência e tecnologia na Lapa.",
  experienceYears: 4,
  siteUrl: "https://odontocompanylapapr.pages.dev",
  phone: "(41) 99999-7166",
  phoneRaw: "5541999997166",
  email: "contato@odontocompanylapa.com.br",
  address: {
    locationName: "Terminal Rodoviário José Ribas",
    street: "Avenida Manoel Pedro, 1741, Centro",
    complement: "R. Hipólito Alves de Araújo, 0 — 2º Andar",
    city: "Lapa",
    state: "PR",
    cep: "83750-000",
    fullAddress: "Terminal Rodoviário da Lapa — Av. Manoel Pedro, 1741, Centro, R. Hipólito Alves de Araújo, 0 — Segundo Andar, Lapa - PR, 83750-000",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Terminal+Rodoviario+da+Lapa+Avenida+Manoel+Pedro+1741+Lapa+PR",
    mapsDirectionsUrl: "https://www.google.com/maps/dir/?api=1&destination=OdontoCompany+Lapa+Terminal+Rodoviario+Jose+Ribas+Lapa+PR",
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3596.5393046033107!2d-49.7185!3d-25.6178!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94dd0b95c0000001%3A0x9f2a0b1234567890!2sTerminal%20Rodovi%C3%A1rio%20Jos%C3%A9%20Ribas!5e0!3m2!1spt-BR!2sbr!4v1710000000000",
  },
  openingHours: [
    { day: "Segunda-feira", hours: "08:00 às 20:00" },
    { day: "Terça-feira", hours: "08:00 às 20:00" },
    { day: "Quarta-feira", hours: "08:00 às 20:00" },
    { day: "Quinta-feira", hours: "08:00 às 20:00" },
    { day: "Sexta-feira", hours: "08:00 às 20:00" },
    { day: "Sábado", hours: "08:00 às 12:00" },
    { day: "Domingo", hours: "Fechado" },
  ],
  stats: [
    { label: "Anos de Tradição na Lapa", value: "+4", suffix: "Anos" },
    { label: "Nota no Google Avaliações", value: "4.9", suffix: "★" },
    { label: "Sorrisos Renovados", value: "+12.000", suffix: "" },
    { label: "Profissionais e Especialistas", value: "+15", suffix: "Equipe" },
  ],
  unimed: {
    hasPartnership: true,
    title: "Parceria Oficial UNIMED",
    description: "Atendimento facilitado e cobertura completa para clientes Unimed Odonto. Agende sua consulta informando sua carteirinha digital.",
    benefits: [
      "Consultas de diagnóstico e profilaxia cobertas",
      "Agilidade na liberação de guias e procedimentos",
      "Condições especiais para tratamentos estéticos e implantes",
      "Sem complicação: apresente sua carteirinha digital no WhatsApp",
    ],
  },
  technicalManager: "Dr. Nathan (CRO-PR)",
};

export const getWhatsAppLink = (message?: string) => {
  const defaultMsg = "Olá! Gostaria de agendar uma avaliação na OdontoCompany Lapa.";
  const text = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${CLINIC_DATA.phoneRaw}?text=${text}`;
};
