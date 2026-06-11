export type PartnerCategory =
  | 'CTEM'
  | 'Data Security'
  | 'Perimeter & Network'
  | 'Endpoint'
  | 'Vulnerability Management'
  | 'Blockchain & Identity'

export interface Partner {
  name: string
  logo: string
  category: PartnerCategory
  description: string
  website?: string
}

export const PARTNERS: Partner[] = [
  { name: 'Check Point', logo: '/logos/partners/check-point.png', category: 'Perimeter & Network', description: 'Unified threat prevention across network, cloud, and mobile.' },
  { name: 'F5', logo: '/logos/partners/f5.png', category: 'Perimeter & Network', description: 'Application delivery, load balancing, web acceleration, and SSL offload.' },
  { name: 'Fortinet', logo: '/logos/partners/fortinet.png', category: 'Perimeter & Network', description: 'Next-generation firewalls, SD-WAN, and integrated security fabric.' },
  { name: 'Cisco', logo: '/logos/partners/cisco.png', category: 'Perimeter & Network', description: 'Network infrastructure, secure access, and unified communications.' },
  { name: 'Palo Alto Networks', logo: '/logos/partners/palo-alto.png', category: 'Perimeter & Network', description: 'Next-generation firewall, Prisma Cloud, and Cortex XDR.' },
  { name: 'Sophos', logo: '/logos/partners/sophos.png', category: 'Endpoint', description: 'Endpoint protection, EDR, and managed threat response.' },
  { name: 'Armis', logo: '/logos/partners/armis.png', category: 'Endpoint', description: 'Asset intelligence and OT/IoT device security.' },
  { name: 'NETSCOUT / Arbor', logo: '/logos/partners/netscout.png', category: 'Perimeter & Network', description: 'DDoS protection and network performance monitoring.' },
  { name: 'Forcepoint', logo: '/logos/partners/forcepoint.png', category: 'Endpoint', description: 'Data loss prevention, CASB, and user behaviour analytics.' },
  { name: 'Kali Linux', logo: '/logos/partners/kali-linux.png', category: 'Vulnerability Management', description: 'Penetration testing and security research platform.' },
  { name: 'Acunetix', logo: '/logos/partners/acunetix.png', category: 'Vulnerability Management', description: 'Web application vulnerability scanning.' },
  { name: 'Rapid7', logo: '/logos/partners/rapid7.png', category: 'Vulnerability Management', description: 'Vulnerability management, threat intelligence, and SIEM.' },
  { name: 'Tenable / Nessus', logo: '/logos/partners/tenable.png', category: 'Vulnerability Management', description: 'Continuous vulnerability assessment across all assets.' },
  { name: 'UltraRed', logo: '/logos/partners/ultrared.png', category: 'CTEM', description: 'Continuous Threat Exposure Management - 100% attacker point of view, zero false positives.' },
  { name: 'Fortanix', logo: '/logos/partners/fortanix.png', category: 'Data Security', description: 'Data security management, confidential computing, and HSM-as-a-service.' },
  { name: 'Quantumbridge', logo: '/logos/partners/quantumbridge.png', category: 'Blockchain & Identity', description: 'Blockchain identity and digital trust infrastructure.' },
]

export const PARTNER_CATEGORIES: PartnerCategory[] = [
  'CTEM',
  'Data Security',
  'Perimeter & Network',
  'Endpoint',
  'Vulnerability Management',
  'Blockchain & Identity',
]
