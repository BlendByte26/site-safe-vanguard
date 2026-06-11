export interface ClientLogo {
  name: string
  logo: string
}

export interface SectorReference {
  id: string
  sector: string
  sectorPT: string
  clients: string
  clientLogos: ClientLogo[]
  description: string
  descriptionPT: string
  icon: string
}

export const REFERENCES: SectorReference[] = [
  {
    id: 'banking',
    sector: 'Banking',
    sectorPT: 'Banca',
    clients: 'One of the main Portuguese banks',
    clientLogos: [],
    description: 'Critical infrastructure protection, security assessments, and compliance programmes for major financial institutions subject to DORA obligations.',
    descriptionPT: 'Proteção de infraestrutura crítica, avaliações de segurança e programas de conformidade para grandes instituições financeiras sujeitas às obrigações do DORA.',
    icon: 'Landmark',
  },
  {
    id: 'energy',
    sector: 'Energy',
    sectorPT: 'Energia',
    clients: 'CLC',
    clientLogos: [
      { name: 'CLC', logo: '/logos/clients/clc.png' },
    ],
    description: 'OT/ICS security, network segmentation, and NIS2-aligned security programmes for critical energy infrastructure.',
    descriptionPT: 'Segurança OT/ICS, segmentação de rede e programas de segurança alinhados com NIS2 para infraestrutura energética crítica.',
    icon: 'Zap',
  },
  {
    id: 'telcos',
    sector: 'Telecommunications',
    sectorPT: 'Telecomunicações',
    clients: 'Telefonica, NOS',
    clientLogos: [
      { name: 'Telefonica', logo: '/logos/clients/telefonica.png' },
      { name: 'NOS', logo: '/logos/clients/nos.png' },
    ],
    description: 'Perimeter security architecture, CTEM deployments, and large-scale security programmes for national and international telecoms operators.',
    descriptionPT: 'Arquitetura de segurança de perímetro, implementações CTEM e programas de segurança à grande escala para operadores nacionais e internacionais de telecoms.',
    icon: 'Radio',
  },
  {
    id: 'healthcare',
    sector: 'Healthcare',
    sectorPT: 'Saúde',
    clients: 'ANF Group',
    clientLogos: [
      { name: 'ANF Group', logo: '/logos/clients/anf.png' },
    ],
    description: 'Patient data protection, medical device security, RGPD compliance, and security awareness for healthcare networks across Portugal.',
    descriptionPT: 'Proteção de dados de pacientes, segurança de dispositivos médicos, conformidade RGPD e sensibilização de segurança para redes de saúde em Portugal.',
    icon: 'HeartPulse',
  },
  {
    id: 'industry',
    sector: 'Industry & Manufacturing',
    sectorPT: 'Indústria e Manufactura',
    clients: 'Autoeuropa, Unilever, Mitsubishi',
    clientLogos: [
      { name: 'Autoeuropa', logo: '/logos/clients/autoeuropa.png' },
      { name: 'Unilever', logo: '/logos/clients/unilever.png' },
      { name: 'Mitsubishi', logo: '/logos/clients/mitsubishi.png' },
    ],
    description: 'Industrial network security, OT/IT convergence, endpoint protection, and supply chain risk management for global manufacturers operating in Portugal.',
    descriptionPT: 'Segurança de redes industriais, convergência OT/IT, proteção de endpoint e gestão de risco na cadeia de abastecimento para fabricantes globais em Portugal.',
    icon: 'Factory',
  },
  {
    id: 'transport',
    sector: 'Transportation',
    sectorPT: 'Transportes',
    clients: 'Auto-Estradas do Atlântico, NAV',
    clientLogos: [
      { name: 'Auto-Estradas do Atlântico', logo: '/logos/clients/auto-estradas.png' },
      { name: 'NAV', logo: '/logos/clients/nav.png' },
    ],
    description: 'Critical infrastructure security for motorway operators and air navigation service providers - ensuring continuity of national transport systems.',
    descriptionPT: 'Segurança de infraestrutura crítica para operadores de autoestradas e prestadores de serviços de navegação aérea - garantindo a continuidade dos sistemas nacionais de transporte.',
    icon: 'Plane',
  },
  {
    id: 'services',
    sector: 'Services',
    sectorPT: 'Serviços',
    clients: 'LEYA, CTT',
    clientLogos: [
      { name: 'LEYA', logo: '/logos/clients/leya.png' },
      { name: 'CTT', logo: '/logos/clients/ctt.png' },
    ],
    description: 'Security programmes for publishing, media, and postal service organisations - protecting intellectual property and customer data at scale.',
    descriptionPT: 'Programas de segurança para organizações de publicação, media e serviços postais - protegendo propriedade intelectual e dados de clientes à escala.',
    icon: 'BookOpen',
  },
  {
    id: 'smb',
    sector: 'SMB',
    sectorPT: 'PMEs',
    clients: 'Multiple',
    clientLogos: [],
    description: 'Right-sized, cost-effective security programmes for growing Portuguese businesses - enterprise-grade protection without enterprise overhead.',
    descriptionPT: 'Programas de segurança dimensionados e eficientes em custos para empresas portuguesas em crescimento - proteção de nível empresarial sem os custos empresariais.',
    icon: 'Briefcase',
  },
]
