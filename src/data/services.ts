export const ENTERPRISE_SECURITY = {
  pillar1: {
    title: 'Infrastructure / Systems & Applications View',
    categories: [
      {
        title: 'Application Security & Threat Management',
        items: ['CTEM', 'Perimeter Security', 'Cloud Security', 'Application Security', 'Anti-Malware Web/Email', 'Anti-DoS/DDoS', 'APTs & Sandboxing', 'Strong Authentication'],
      },
      {
        title: 'Application Performance & Business Continuity',
        items: ['LAN/WAN/WLAN Design', 'LLB & GLB', 'WAN & Web Acceleration', 'SSL Off-Load'],
      },
      {
        title: 'Data Security & Fraud Detection',
        items: ['Data Security', 'File & Directory Security', 'DLP', 'Anti-Fraud'],
      },
      {
        title: 'Security Assessments',
        items: ['Pentesting & Threat Exposure Assessment', 'Vulnerability & Patch Management', 'Networking Security'],
      },
    ],
  },
  pillar2: {
    title: 'User Access View - End User Security',
    categories: [
      {
        title: 'End-Point & Mobility',
        items: ['End Point Security', 'Mobile Devices Security', 'VPN/Remote Access/SASE', 'Strong Authentication'],
      },
      {
        title: 'User Security',
        items: ['Phishing Campaigns', 'Ransomware Awareness', 'CyberThreats Acknowledgement'],
      },
      {
        title: 'Awareness & Training',
        items: ['Security Awareness', 'End-User Training'],
      },
      {
        title: 'End-User Empowerment',
        items: ['Security Behaviour Posture'],
      },
    ],
  },
  pillar3: {
    title: 'Edge Technologies - Emerging Security',
    categories: [
      {
        title: 'IoT Security',
        items: ['Monitoring', 'Network Segregation', 'Strong Encryption', 'Strong Authentication', 'Vulnerability Management', 'Behavioural Analysis'],
      },
      {
        title: 'SDN',
        items: ['Design', 'Management', 'Provisioning', 'Automation'],
      },
      {
        title: 'Blockchain',
        items: ['Validation & Authentication', 'Business Applicability', 'User Applicability', 'Custom Tailored Solutions'],
      },
      {
        title: 'Quantum Computing',
        items: ['Security Challenges', 'Post-Quantum Cryptography', 'Quantum-Safe Architecture'],
      },
    ],
  },
}

export const CTEM_DETAILS = {
  poweredBy: 'UltraRed',
  attackLandscape: {
    targeted: {
      title: 'Targeted Attack',
      steps: ['Threat Actor', 'Reconaissance', 'Choose Attack Vector', 'Develop/Buy Exploit', 'Deploy/Attack', 'Breach / Infiltration'],
    },
    sprayAndPray: {
      title: 'Spray & Pray',
      steps: ['Threat Actor', 'Public CVEs / Exploits', 'Exploitation', 'Breach / Infiltration'],
    },
  },
  differentiation: 'Traditional penetration tests are point-in-time and manual. CTEM is continuous, automated, and always validates from the attacker\'s perspective.',
}
