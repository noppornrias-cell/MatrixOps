import {
  TeamMember,
  ThailandHoliday,
  ProjectTask,
  DocSignOff,
  RaciContact,
  ServerAsset,
  MaintenanceLedgerEntry,
  DepNode,
  DepEdge,
  EnvironmentLock,
  DeploymentLog,
  LivingRunbook,
  SecretWatchItem,
  IncidentTelemetry,
  ChangeRequestEvaluation,
  OffboardingHandover,
  AuditLog5W1H
} from '../types';

export const THAILAND_HOLIDAYS_2026: ThailandHoliday[] = [
  {
    date: '2026-01-01',
    nameEn: "New Year's Day",
    nameTh: 'วันขึ้นปีใหม่',
    isOfficial: true,
    type: 'public_holiday',
    description: 'Official National Holiday'
  },
  {
    date: '2026-03-03',
    nameEn: 'Makha Bucha Day',
    nameTh: 'วันมาฆบูชา',
    isOfficial: true,
    type: 'public_holiday',
    description: 'Buddhist observance holiday'
  },
  {
    date: '2026-04-06',
    nameEn: 'Chakri Memorial Day',
    nameTh: 'วันจักรี',
    isOfficial: true,
    type: 'public_holiday',
    description: 'Commemoration of the founding of the Chakri Dynasty'
  },
  {
    date: '2026-04-13',
    nameEn: 'Songkran Festival Day 1',
    nameTh: 'วันสงกรานต์ (วันมหาสงกรานต์)',
    isOfficial: true,
    type: 'public_holiday',
    description: 'Thai New Year traditional national water festival'
  },
  {
    date: '2026-04-14',
    nameEn: 'Songkran Festival Day 2 (Family Day)',
    nameTh: 'วันสงกรานต์ (วันครอบครัว)',
    isOfficial: true,
    type: 'public_holiday',
    description: 'Songkran Family Day celebration'
  },
  {
    date: '2026-04-15',
    nameEn: 'Songkran Festival Day 3',
    nameTh: 'วันสงกรานต์ (วันผู้สูงอายุ)',
    isOfficial: true,
    type: 'public_holiday',
    description: 'Songkran national holiday'
  },
  {
    date: '2026-05-01',
    nameEn: 'National Labor Day',
    nameTh: 'วันแรงงานแห่งชาติ',
    isOfficial: true,
    type: 'public_holiday',
    description: 'National Worker Holiday'
  },
  {
    date: '2026-05-04',
    nameEn: 'Coronation Day',
    nameTh: 'วันฉัตรมงคล',
    isOfficial: true,
    type: 'public_holiday',
    description: 'Royal Coronation Day'
  },
  {
    date: '2026-05-31',
    nameEn: 'Visakha Bucha Day',
    nameTh: 'วันวิสาขบูชา',
    isOfficial: true,
    type: 'public_holiday',
    description: 'Buddha Day'
  },
  {
    date: '2026-06-03',
    nameEn: "H.M. Queen Suthida's Birthday",
    nameTh: 'วันเฉลิมพระชนมพรรษาสมเด็จพระนางเจ้าฯ พระบรมราชินี',
    isOfficial: true,
    type: 'public_holiday',
    description: 'Royal Birthday observance'
  },
  {
    date: '2026-07-28',
    nameEn: "H.M. King Rama X's Birthday",
    nameTh: 'วันเฉลิมพระชนมพรรษาพระบาทสมเด็จพระเจ้าอยู่หัว',
    isOfficial: true,
    type: 'public_holiday',
    description: 'Royal Birthday observance'
  },
  {
    date: '2026-07-29',
    nameEn: 'Asahna Bucha Day',
    nameTh: 'วันอาสาฬหบูชา',
    isOfficial: true,
    type: 'public_holiday',
    description: 'First sermon of Lord Buddha'
  },
  {
    date: '2026-08-12',
    nameEn: "H.M. Queen Mother's Birthday & National Mother's Day",
    nameTh: 'วันเฉลิมพระชนมพรรษาสมเด็จพระบรมราชชนนีพันปีหลวง และวันแม่แห่งชาติ',
    isOfficial: true,
    type: 'public_holiday',
    description: "Mother's Day Thailand"
  },
  {
    date: '2026-08-28',
    nameEn: 'MatrixOps Tech Hackathon & Recharge Day',
    nameTh: 'วันแฮกกาธอนและพักผ่อนประจำปี (Company Off-day)',
    isOfficial: false,
    type: 'company_offday',
    description: 'Special Company Tech Offsite & Rest Day'
  },
  {
    date: '2026-10-13',
    nameEn: 'King Bhumibol Adulyadej Memorial Day',
    nameTh: 'วันนวมินทรมหาราช',
    isOfficial: true,
    type: 'public_holiday',
    description: 'Passing of King Rama IX commemoration'
  },
  {
    date: '2026-10-23',
    nameEn: 'Chulalongkorn Memorial Day',
    nameTh: 'วันปิยมหาราช',
    isOfficial: true,
    type: 'public_holiday',
    description: 'Commemoration of King Rama V'
  },
  {
    date: '2026-12-05',
    nameEn: "King Bhumibol's Birthday / National Father's Day",
    nameTh: 'วันคล้ายวันพระบรมราชสมภพ ร.9 / วันพ่อแห่งชาติ',
    isOfficial: true,
    type: 'public_holiday',
    description: "Father's Day & National Day"
  },
  {
    date: '2026-12-10',
    nameEn: 'Constitution Day',
    nameTh: 'วันรัฐธรรมนูญ',
    isOfficial: true,
    type: 'public_holiday',
    description: 'Adoption of first permanent constitution'
  },
  {
    date: '2026-12-31',
    nameEn: "New Year's Eve",
    nameTh: 'วันสิ้นปี',
    isOfficial: true,
    type: 'public_holiday',
    description: 'Year-end holiday'
  }
];

export const INITIAL_TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'emp-001',
    name: 'Somchai Prasert',
    nameTh: 'สมชาย ประเสริฐ',
    email: 'somchai.p@matrixops.internal',
    role: 'Tech Lead',
    team: 'Platform & SRE',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    phone: '+66 81-889-1022',
    slack: '@somchai.sre',
    location: 'Bangkok HQ (Silom)',
    baseCapacityHoursPerDay: 8,
    assignedPoints: 34,
    maxPoints: 40,
    leaveDays: ['2026-08-21', '2026-08-22']
  },
  {
    id: 'emp-002',
    name: 'Natthapon Srisuwan',
    nameTh: 'ณัฐพล ศรีสุวรรณ',
    email: 'natthapon.s@matrixops.internal',
    role: 'SRE',
    team: 'Platform & SRE',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    phone: '+66 89-445-9811',
    slack: '@natthapon.ops',
    location: 'Bangkok HQ (Silom)',
    baseCapacityHoursPerDay: 8,
    assignedPoints: 42,
    maxPoints: 38,
    leaveDays: []
  },
  {
    id: 'emp-003',
    name: 'Apinya Rattanakorn',
    nameTh: 'อภิญญา รัตนากร',
    email: 'apinya.r@matrixops.internal',
    role: 'Backend',
    team: 'Loyalty & Points Squad',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    phone: '+66 86-312-5509',
    slack: '@apinya.backend',
    location: 'Bangkok HQ (Silom)',
    baseCapacityHoursPerDay: 8,
    assignedPoints: 36,
    maxPoints: 35,
    leaveDays: ['2026-08-25']
  },
  {
    id: 'emp-004',
    name: 'Kanya Siriporn',
    nameTh: 'กัญญา ศิริพร',
    email: 'kanya.s@matrixops.internal',
    role: 'Database Admin',
    team: 'Data Engineering',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    phone: '+66 82-771-4402',
    slack: '@kanya.dba',
    location: 'Remote (Chiang Mai)',
    baseCapacityHoursPerDay: 8,
    assignedPoints: 28,
    maxPoints: 35,
    leaveDays: []
  },
  {
    id: 'emp-005',
    name: 'Thanawat Wongsuwan',
    nameTh: 'ธนวัฒน์ วงษ์สุวรรณ',
    email: 'thanawat.w@matrixops.internal',
    role: 'Frontend',
    team: 'Loyalty & Points Squad',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    phone: '+66 85-992-3341',
    slack: '@thanawat.fe',
    location: 'Bangkok HQ (Silom)',
    baseCapacityHoursPerDay: 8,
    assignedPoints: 32,
    maxPoints: 35,
    leaveDays: []
  },
  {
    id: 'emp-006',
    name: 'Varinthon Chaiyapruk',
    nameTh: 'วรินทร ชัยพฤกษ์',
    email: 'varinthon.c@matrixops.internal',
    role: 'QA',
    team: 'Quality Assurance',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    phone: '+66 84-118-7722',
    slack: '@varinthon.qa',
    location: 'Bangkok HQ (Silom)',
    baseCapacityHoursPerDay: 8,
    assignedPoints: 30,
    maxPoints: 35,
    leaveDays: ['2026-08-27', '2026-08-28']
  },
  {
    id: 'emp-007',
    name: 'Chatchai Phromthep',
    nameTh: 'ฉัตรชัย พรหมเทพ',
    email: 'chatchai.p@matrixops.internal',
    role: 'SecOps',
    team: 'Cybersecurity & Governance',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
    phone: '+66 87-223-9944',
    slack: '@chatchai.sec',
    location: 'Bangkok HQ (Silom)',
    baseCapacityHoursPerDay: 8,
    assignedPoints: 22,
    maxPoints: 30,
    leaveDays: []
  },
  {
    id: 'emp-008',
    name: 'Pattarapol Kongdee',
    nameTh: 'ภัทรพล คงดี',
    email: 'pattarapol.k@matrixops.internal',
    role: 'DevOps',
    team: 'Platform & SRE',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
    phone: '+66 83-667-2210',
    slack: '@pattarapol.devops',
    location: 'Bangkok HQ (Silom)',
    baseCapacityHoursPerDay: 8,
    assignedPoints: 38,
    maxPoints: 35,
    leaveDays: []
  }
];

export const INITIAL_TASKS_LOYALTY: ProjectTask[] = [
  {
    id: 'TASK-LOYALTY-101',
    projectId: 'PROJ-LOYALTY',
    title: 'Partition loyalty_ledger table by transaction month in PostgreSQL Aurora',
    description: 'Implement range partitioning on loyalty_ledger (120M rows) to optimize monthly reconciliation queries and prevent vacuum bloat.',
    status: 'IN_PROGRESS',
    priority: 'CRITICAL',
    assigneeId: 'emp-004',
    storyPoints: 8,
    techTags: [
      { category: 'DB', value: 'table:loyalty_ledger_partition' },
      { category: 'INFRA', value: 'aurora-pg-16.2' },
      { category: 'DB', value: 'index:btree_customer_id_created_at' }
    ],
    isBlocked: false,
    dbSchemaOrTable: 'loyalty_ledger (Range Partition YYYY_MM)',
    dueDate: '2026-08-25'
  },
  {
    id: 'TASK-LOYALTY-102',
    projectId: 'PROJ-LOYALTY',
    title: 'High-throughput Redemption API with Redis Distributed Lock',
    description: 'Expose POST /v2/points/redeem endpoint with Redlock idempotency lock to prevent double-spending race conditions during flash promo events.',
    status: 'BLOCKED',
    priority: 'HIGH',
    assigneeId: 'emp-003',
    storyPoints: 5,
    techTags: [
      { category: 'API', value: 'POST /v2/points/redeem' },
      { category: 'CACHE', value: 'redis-sentinel-v7' },
      { category: 'SECURITY', value: 'HMAC-SHA256-signature' }
    ],
    isBlocked: true,
    blockedSince: '2026-08-17T09:30:00Z',
    blockerReason: 'Awaiting SecOps cryptographic HSM key rotation policy & API rate limit sign-off from Chatchai (SecOps)',
    blockerOwner: 'Chatchai Phromthep (SecOps)',
    apiEndpoint: 'POST /v2/points/redeem',
    dueDate: '2026-08-24'
  },
  {
    id: 'TASK-LOYALTY-103',
    projectId: 'PROJ-LOYALTY',
    title: 'Real-time Points Accrual Kafka Consumer Worker Scaling',
    description: 'Scale consumer group loyalty-accrual-cg to 12 partitions with dead-letter queue (DLQ) retry topic.',
    status: 'IN_PROGRESS',
    priority: 'HIGH',
    assigneeId: 'emp-003',
    storyPoints: 5,
    techTags: [
      { category: 'QUEUE', value: 'kafka-topic:points.events.v1' },
      { category: 'INFRA', value: 'k8s-deployment:loyalty-worker' }
    ],
    isBlocked: false,
    dueDate: '2026-08-26'
  },
  {
    id: 'TASK-LOYALTY-104',
    projectId: 'PROJ-LOYALTY',
    title: 'Loyalty Tier Status Upgrade WebSocket Push Notification',
    description: 'Trigger instant UI banner push when customer accumulates > 5,000 points and reaches Platinum Tier.',
    status: 'TODO',
    priority: 'MEDIUM',
    assigneeId: 'emp-005',
    storyPoints: 5,
    techTags: [
      { category: 'API', value: 'WS /ws/v1/customer/tiers' },
      { category: 'API', value: 'GET /v2/tiers/current' }
    ],
    isBlocked: false,
    dueDate: '2026-08-29'
  },
  {
    id: 'TASK-LOYALTY-105',
    projectId: 'PROJ-LOYALTY',
    title: 'E2E Automated Load Test for Songkran 50k RPS Flash Spike',
    description: 'Run k6 stress scenarios simulating 50,000 concurrent voucher redemptions on UAT-01.',
    status: 'TODO',
    priority: 'HIGH',
    assigneeId: 'emp-006',
    storyPoints: 5,
    techTags: [
      { category: 'INFRA', value: 'k6-distributed-cluster' },
      { category: 'API', value: 'POST /v2/points/redeem' }
    ],
    isBlocked: false,
    dueDate: '2026-08-30'
  },
  {
    id: 'TASK-LOYALTY-106',
    projectId: 'PROJ-LOYALTY',
    title: 'Kube HPA auto-scaling policy for Loyalty Core Pods',
    description: 'Tune Horizontal Pod Autoscaler target CPU threshold at 65% and memory at 75% with 30s cool-down.',
    status: 'DONE',
    priority: 'MEDIUM',
    assigneeId: 'emp-002',
    storyPoints: 3,
    techTags: [
      { category: 'INFRA', value: 'k8s-hpa:loyalty-core-api' }
    ],
    isBlocked: false,
    dueDate: '2026-08-18'
  }
];

export const INITIAL_DOCS_LOYALTY: DocSignOff[] = [
  {
    id: 'DOC-SRS-082',
    projectId: 'PROJ-LOYALTY',
    docType: 'SRS',
    title: 'SRS-v2.4: Realtime Point Accrual & Tier Settlement Engine Specification',
    version: 'v2.4.0-FINAL',
    author: 'Somchai Prasert (Tech Lead)',
    date: '2026-08-15',
    hash: 'sha256:7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069',
    content: `## 1. System Scope
The NextGen Loyalty Points Engine processes multi-tier transactional points accrual across 850 retail branches and e-commerce checkouts across Thailand with sub-120ms SLA.

## 2. Non-Functional Requirements (NFR)
- **Throughput:** Sustained 8,500 TPS with peak bursts up to 45,000 TPS during double-day flash events (e.g. 9.9, Songkran).
- **Data Integrity:** Strict ACID compliance for points balances using PostgreSQL SERIALIZABLE isolation and WAL replication.
- **RTO / RPO:** RTO < 5 minutes, RPO = 0 (Multi-AZ synchronous replication in AWS ap-southeast-1 Bangkok/Singapore).`,
    status: 'APPROVED',
    approvers: [
      {
        name: 'Somchai Prasert',
        role: 'Tech Lead / SRE',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        status: 'APPROVED',
        signedAt: '2026-08-15 14:22:10 UTC+7',
        comment: 'Architecture verified for 50k RPS peak load resilience.'
      },
      {
        name: 'Kanya Siriporn',
        role: 'Lead DBA',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
        status: 'APPROVED',
        signedAt: '2026-08-15 16:05:40 UTC+7',
        comment: 'Partitioning scheme on loyalty_ledger approved.'
      },
      {
        name: 'Chatchai Phromthep',
        role: 'Head of SecOps',
        avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
        status: 'APPROVED',
        signedAt: '2026-08-16 09:12:00 UTC+7',
        comment: 'PDPA & PCI-DSS compliance checks verified for masked phone numbers.'
      }
    ]
  },
  {
    id: 'DOC-ADR-041',
    projectId: 'PROJ-LOYALTY',
    docType: 'ADR',
    title: 'ADR-041: Redis Sentinel Cluster vs AWS MemoryDB for Distributed Lock Manager',
    version: 'v1.1',
    author: 'Apinya Rattanakorn (Backend)',
    date: '2026-08-18',
    hash: 'sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    content: `## Context
Points redemption requires distributed atomic locking across 24 pod replicas to avoid double redemption of coupon tokens.

## Decision
We choose Redis Sentinel Cluster with Redlock algorithm over AWS MemoryDB due to p99 latency guarantees (< 1.2ms) and native support for Lua scripts for atomic decrement.`,
    status: 'APPROVED',
    approvers: [
      {
        name: 'Somchai Prasert',
        role: 'Tech Lead',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        status: 'APPROVED',
        signedAt: '2026-08-18 11:30:15 UTC+7',
        comment: 'Approved. Proceed with Redis Sentinel v7.2 cluster.'
      },
      {
        name: 'Pattarapol Kongdee',
        role: 'DevOps Lead',
        avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
        status: 'APPROVED',
        signedAt: '2026-08-18 13:45:00 UTC+7',
        comment: 'Terraform modules for Redis Sentinel ready.'
      }
    ]
  },
  {
    id: 'DOC-MOM-109',
    projectId: 'PROJ-LOYALTY',
    docType: 'MOM',
    title: 'MoM: Sprint 44 Technical Alignment & Bank API Cutover Protocol',
    version: 'v1.0',
    author: 'Varinthon Chaiyapruk (QA)',
    date: '2026-08-19',
    hash: 'sha256:9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08',
    content: `## Meeting Minutes: Bank API Cutover
- **Date:** 19 Aug 2026 14:00 - 15:30 (Bangkok Time)
- **Attendees:** Somchai P., Natthapon S., SCB Partner Tech Team, Kanya S.
- **Key Action Items:**
  1. Schedule maintenance window on 28 Aug 02:00 - 04:00 AM.
  2. Implement circuit breaker fallback with 250ms timeout.
  3. Validate database rollback scripts in staging before CAB presentation.`,
    status: 'PENDING_APPROVAL',
    approvers: [
      {
        name: 'Somchai Prasert',
        role: 'Tech Lead',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        status: 'APPROVED',
        signedAt: '2026-08-19 16:10:00 UTC+7',
        comment: 'Summary matches agreed timeline.'
      },
      {
        name: 'Varinthon Chaiyapruk',
        role: 'QA Lead',
        avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
        status: 'APPROVED',
        signedAt: '2026-08-19 16:15:00 UTC+7'
      },
      {
        name: 'Chatchai Phromthep',
        role: 'SecOps',
        avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
        status: 'PENDING'
      }
    ]
  }
];

export const RACI_CONTACTS: RaciContact[] = [
  {
    id: 'raci-01',
    domain: 'Core Loyalty Points & Ledger Database',
    responsible: 'Apinya Rattanakorn (Backend) & Kanya S. (DBA)',
    accountable: 'Somchai Prasert (Tech Lead)',
    consulted: ['Chatchai P. (SecOps)', 'SCB Partner Integration Lead'],
    informed: ['Customer Support Escalation Team', 'Finance Reconciliation Ops'],
    escalationPhone: '+66 81-889-1022 (Somchai P.)',
    slackChannel: '#ops-loyalty-core',
    onCallShift: 'Primary: Natthapon S. | Secondary: Somchai P.'
  },
  {
    id: 'raci-02',
    domain: 'Infrastructure, K8s Ingress & Multi-AZ VPC',
    responsible: 'Pattarapol Kongdee (DevOps)',
    accountable: 'Natthapon Srisuwan (Lead SRE)',
    consulted: ['AWS Solutions Architect BKK', 'Network SecOps'],
    informed: ['All Squad Tech Leads', 'CISO Office'],
    escalationPhone: '+66 89-445-9811 (Natthapon S.)',
    slackChannel: '#infra-alerts-bkk',
    onCallShift: 'Primary: Pattarapol K. | Secondary: Natthapon S.'
  },
  {
    id: 'raci-03',
    domain: 'Security, Encryption Keys & PDPA Governance',
    responsible: 'Chatchai Phromthep (SecOps)',
    accountable: 'Head of Cybersecurity',
    consulted: ['Legal & Compliance Directorate', 'External Auditor'],
    informed: ['All Project Leads', 'Data Protection Officer (DPO)'],
    escalationPhone: '+66 87-223-9944 (Chatchai P.)',
    slackChannel: '#secops-gov-triage',
    onCallShift: '24/7 SecOps NOC Hotline'
  }
];

export const INITIAL_SERVERS: ServerAsset[] = [
  {
    id: 'srv-aws-01',
    hostname: 'bkk-prod-loyalty-api-01.matrixops.internal',
    ip: '13.250.44.110',
    privateIp: '10.240.12.5',
    provider: 'AWS',
    region: 'ap-southeast-1 (Bangkok Outpost)',
    zone: 'ap-southeast-1a',
    os: 'Ubuntu 24.04 LTS (Noble Numbat)',
    kernel: 'Linux 6.8.0-40-generic',
    tier: 'PRODUCTION',
    health: 'HEALTHY',
    cpuCores: 16,
    cpuUsagePercent: 38,
    ramGb: 64,
    ramUsagePercent: 62,
    diskGb: 500,
    diskUsagePercent: 44,
    uptimeDays: 142,
    tags: ['k8s-node', 'loyalty-api', 'tier-prod', 'bkk-zone-a'],
    primaryService: 'Loyalty API Ingress & Core Pods'
  },
  {
    id: 'srv-aws-02',
    hostname: 'bkk-prod-loyalty-db-master.matrixops.internal',
    ip: '13.250.44.112',
    privateIp: '10.240.12.80',
    provider: 'AWS',
    region: 'ap-southeast-1 (Singapore / BKK FastLink)',
    zone: 'ap-southeast-1b',
    os: 'Amazon Linux 2023',
    kernel: 'Linux 6.1.75-99.163.amzn2023',
    tier: 'PRODUCTION',
    health: 'HEALTHY',
    cpuCores: 32,
    cpuUsagePercent: 45,
    ramGb: 128,
    ramUsagePercent: 78,
    diskGb: 2000,
    diskUsagePercent: 71,
    uptimeDays: 210,
    tags: ['aurora-pg', 'master-rw', 'tier-prod', 'nvme-raid10'],
    primaryService: 'Aurora PostgreSQL 16.2 (Primary Master)'
  },
  {
    id: 'srv-gcp-01',
    hostname: 'asia-se1-redis-cluster-01.matrixops.internal',
    ip: '34.87.112.55',
    privateIp: '10.148.0.22',
    provider: 'GCP',
    region: 'asia-southeast1 (Singapore)',
    zone: 'asia-southeast1-a',
    os: 'Debian 12 Bookworm',
    kernel: 'Linux 6.1.0-18-cloud-amd64',
    tier: 'PRODUCTION',
    health: 'HEALTHY',
    cpuCores: 8,
    cpuUsagePercent: 24,
    ramGb: 32,
    ramUsagePercent: 54,
    diskGb: 250,
    diskUsagePercent: 28,
    uptimeDays: 98,
    tags: ['redis-sentinel', 'cache-hot', 'distributed-lock'],
    primaryService: 'Redis Sentinel Cluster (Redlock & Caching)'
  },
  {
    id: 'srv-onprem-01',
    hostname: 'bkk-dc01-kafka-broker-01.matrixops.internal',
    ip: '202.44.18.91',
    privateIp: '192.168.100.11',
    provider: 'ON_PREM_BKK_DC01',
    region: 'Bangkok IDC-1 (Bangkapi)',
    zone: 'Rack-B04',
    os: 'RHEL 9.3 (Plow)',
    kernel: 'Linux 5.14.0-362.8.1.el9_3',
    tier: 'PRODUCTION',
    health: 'WARNING',
    cpuCores: 24,
    cpuUsagePercent: 74,
    ramGb: 96,
    ramUsagePercent: 88,
    diskGb: 4000,
    diskUsagePercent: 83,
    uptimeDays: 315,
    tags: ['kafka-cluster', 'on-prem-dc', 'high-throughput-io'],
    primaryService: 'Apache Kafka Event Bus (points.events.v1)'
  },
  {
    id: 'srv-uat-01',
    hostname: 'bkk-uat-staging-cluster.matrixops.internal',
    ip: '13.250.88.204',
    privateIp: '10.240.50.10',
    provider: 'AWS',
    region: 'ap-southeast-1',
    zone: 'ap-southeast-1a',
    os: 'Ubuntu 24.04 LTS',
    kernel: 'Linux 6.8.0-40-generic',
    tier: 'UAT',
    health: 'HEALTHY',
    cpuCores: 16,
    cpuUsagePercent: 28,
    ramGb: 64,
    ramUsagePercent: 41,
    diskGb: 500,
    diskUsagePercent: 35,
    uptimeDays: 24,
    tags: ['uat-env', 'k8s-qa', 'e2e-testing'],
    primaryService: 'UAT-01 Shared Integration Environment'
  }
];

export const INITIAL_MAINTENANCE_LEDGER: MaintenanceLedgerEntry[] = [
  {
    id: 'MAINT-2026-081',
    serverId: 'srv-aws-02',
    hostname: 'bkk-prod-loyalty-db-master.matrixops.internal',
    type: 'DISK_RESIZE',
    title: 'EBS gp3 NVMe volume expansion from 2TB to 3TB for loyalty_ledger partition',
    scheduledWindow: '2026-08-23 02:00 - 03:00 UTC+7',
    durationMinutes: 45,
    status: 'SCHEDULED',
    engineer: 'Kanya Siriporn (Lead DBA)',
    executionScript: `# 1. Verify filesystem type and block device
df -h /var/lib/postgresql/data
lsblk

# 2. Modify EBS volume via AWS CLI
aws ec2 modify-volume --volume-id vol-0a81742918bbcd --size 3000 --volume-type gp3 --iops 12000 --throughput 500

# 3. Resize filesystem online without downtime
sudo growpart /dev/nvme0n1 1
sudo resize2fs /dev/nvme0n1p1

# 4. Verify post-expansion headroom
df -h /var/lib/postgresql/data`,
    rollbackScript: `# EBS volume downward resize requires snapshot restore:
# 1. Restore from automated pre-maintenance snapshot snapshot-pre-maint-081
# 2. Re-attach volume to target instance mount point`,
    dryRunVerified: true
  },
  {
    id: 'MAINT-2026-080',
    serverId: 'srv-onprem-01',
    hostname: 'bkk-dc01-kafka-broker-01.matrixops.internal',
    type: 'SECURITY_HOTFIX',
    title: 'Kernel & OpenSSH CVE-2026-1184 Vulnerability Patching',
    cveCode: 'CVE-2026-1184 (CVSS 8.8)',
    scheduledWindow: '2026-08-20 03:00 - 03:45 UTC+7',
    durationMinutes: 30,
    status: 'COMPLETED',
    engineer: 'Somchai Prasert (Lead SRE)',
    executionScript: `# Apply security errata for RHEL 9
sudo dnf update -y --security --advisory=RHSA-2026:4112
sudo systemctl restart sshd
sudo systemctl status sshd`,
    rollbackScript: `sudo dnf history undo last -y
sudo systemctl restart sshd`,
    dryRunVerified: true,
    executedAt: '2026-08-20 03:18:44 UTC+7'
  }
];

export const INITIAL_DEP_NODES: DepNode[] = [
  {
    id: 'node-client',
    name: 'End-User Mobile App & POS Terminals',
    category: 'CLIENT',
    status: 'HEALTHY',
    latencyMs: 35,
    errorRate: 0.01,
    throughputRps: 4200,
    x: 60,
    y: 190,
    tier: 'PRODUCTION'
  },
  {
    id: 'node-edge-lb',
    name: 'Cloudflare WAF & Bangkok ALB Ingress',
    category: 'GATEWAY',
    status: 'HEALTHY',
    latencyMs: 12,
    errorRate: 0.02,
    throughputRps: 4200,
    x: 240,
    y: 190,
    tier: 'PRODUCTION'
  },
  {
    id: 'node-auth-svc',
    name: 'IAM & SSO Auth Service',
    category: 'SERVICE',
    status: 'HEALTHY',
    latencyMs: 24,
    errorRate: 0.03,
    throughputRps: 1800,
    x: 440,
    y: 100,
    tier: 'PRODUCTION'
  },
  {
    id: 'node-loyalty-svc',
    name: 'Loyalty & Points Core Engine',
    category: 'SERVICE',
    status: 'HEALTHY',
    latencyMs: 42,
    errorRate: 0.05,
    throughputRps: 2400,
    x: 440,
    y: 280,
    tier: 'PRODUCTION'
  },
  {
    id: 'node-pg-db',
    name: 'PostgreSQL Aurora (Loyalty Ledger)',
    category: 'DATABASE',
    status: 'HEALTHY',
    latencyMs: 8,
    errorRate: 0.0,
    throughputRps: 3100,
    x: 680,
    y: 240,
    tier: 'PRODUCTION'
  },
  {
    id: 'node-redis-cache',
    name: 'Redis Sentinel Cluster (Redlock)',
    category: 'CACHE',
    status: 'HEALTHY',
    latencyMs: 2,
    errorRate: 0.0,
    throughputRps: 5800,
    x: 680,
    y: 120,
    tier: 'PRODUCTION'
  },
  {
    id: 'node-kafka-bus',
    name: 'Kafka Message Bus (BKK DC)',
    category: 'QUEUE',
    status: 'DEGRADED',
    latencyMs: 85,
    errorRate: 0.8,
    throughputRps: 6200,
    x: 680,
    y: 360,
    tier: 'PRODUCTION'
  },
  {
    id: 'node-bank-gw',
    name: 'Partner Bank Payment / SMS API',
    category: 'EXTERNAL_API',
    status: 'HEALTHY',
    latencyMs: 140,
    errorRate: 0.1,
    throughputRps: 650,
    x: 900,
    y: 280,
    tier: 'PRODUCTION'
  }
];

export const INITIAL_DEP_EDGES: DepEdge[] = [
  { id: 'e1', source: 'node-client', target: 'node-edge-lb', protocol: 'HTTP/2', status: 'HEALTHY', latencyMs: 35 },
  { id: 'e2', source: 'node-edge-lb', target: 'node-auth-svc', protocol: 'HTTP/2', status: 'HEALTHY', latencyMs: 12 },
  { id: 'e3', source: 'node-edge-lb', target: 'node-loyalty-svc', protocol: 'HTTP/2', status: 'HEALTHY', latencyMs: 14 },
  { id: 'e4', source: 'node-loyalty-svc', target: 'node-redis-cache', protocol: 'REDIS', status: 'HEALTHY', latencyMs: 2 },
  { id: 'e5', source: 'node-loyalty-svc', target: 'node-pg-db', protocol: 'TCP', status: 'HEALTHY', latencyMs: 8 },
  { id: 'e6', source: 'node-loyalty-svc', target: 'node-kafka-bus', protocol: 'TCP', status: 'SLOW', latencyMs: 85 },
  { id: 'e7', source: 'node-loyalty-svc', target: 'node-bank-gw', protocol: 'HTTP/2', status: 'HEALTHY', latencyMs: 140 }
];

export const INITIAL_ENV_LOCKS: EnvironmentLock[] = [
  {
    id: 'env-uat-01',
    envName: 'UAT-01 (Primary Integration)',
    tier: 'UAT',
    isLocked: true,
    lockedBy: 'Varinthon Chaiyapruk (QA Lead)',
    userAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    purpose: 'Running Sprint 44 Regression Test Suite & Bank SCB Webhook simulation',
    branchDeploying: 'feature/PROJ-LOYALTY-102-redemption-lock',
    lockedAt: '2026-08-20T10:15:00Z',
    expiresAt: '2026-08-20T14:15:00Z',
    queue: [
      {
        userId: 'emp-003',
        userName: 'Apinya Rattanakorn (Backend)',
        requestedFor: 'PostgreSQL DB Migration dry-run for partitioned ledger',
        queuedAt: '2026-08-20T11:00:00Z'
      }
    ]
  },
  {
    id: 'env-staging-canary',
    envName: 'STAGING-CANARY (Pre-Production)',
    tier: 'STAGING',
    isLocked: false,
    queue: []
  },
  {
    id: 'env-perf-stress',
    envName: 'PERF-STRESS-01 (k6 Distributed)',
    tier: 'UAT',
    isLocked: false,
    queue: []
  }
];

export const INITIAL_DEPLOYMENT_LOGS: DeploymentLog[] = [
  {
    id: 'DEP-1842',
    pipelineNumber: 1842,
    service: 'loyalty-points-api',
    environment: 'PRODUCTION',
    commitHash: 'a7b89f2',
    commitMessage: 'feat(points): Add monthly range partition for loyalty_ledger table (#412)',
    author: 'Apinya Rattanakorn',
    authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    branch: 'main',
    status: 'SUCCESS',
    timestamp: '2026-08-20T08:14:22Z',
    durationSeconds: 148,
    hasDbMigration: true,
    migrationScript: {
      filename: 'V2026.08.20.01__create_loyalty_ledger_partition.sql',
      upSql: `-- 1. Create parent partitioned table
CREATE TABLE loyalty_ledger_partitioned (
  id UUID DEFAULT gen_random_uuid(),
  customer_id VARCHAR(64) NOT NULL,
  points_change INTEGER NOT NULL,
  balance_after INTEGER NOT NULL,
  tx_type VARCHAR(32) NOT NULL,
  idempotency_key VARCHAR(128) UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (id, created_at)
) PARTITION BY RANGE (created_at);

-- 2. Create monthly partitions for 2026 Q3 & Q4
CREATE TABLE loyalty_ledger_2026_08 PARTITION OF loyalty_ledger_partitioned
  FOR VALUES FROM ('2026-08-01 00:00:00+07') TO ('2026-09-01 00:00:00+07');

CREATE TABLE loyalty_ledger_2026_09 PARTITION OF loyalty_ledger_partitioned
  FOR VALUES FROM ('2026-09-01 00:00:00+07') TO ('2026-10-01 00:00:00+07');

-- 3. Composite performance indexes
CREATE INDEX idx_loyalty_ledger_cust_date ON loyalty_ledger_partitioned (customer_id, created_at DESC);`,
      downSql: `-- Rollback partition table
DROP TABLE IF EXISTS loyalty_ledger_2026_09;
DROP TABLE IF EXISTS loyalty_ledger_2026_08;
DROP TABLE IF EXISTS loyalty_ledger_partitioned;`,
      affectedTables: ['loyalty_ledger_partitioned', 'loyalty_ledger_2026_08', 'loyalty_ledger_2026_09'],
      executionTimeMs: 1420,
      dryRunPassed: true
    },
    testStats: {
      unitPassed: 312,
      e2ePassed: 48,
      coveragePct: 91.4
    }
  },
  {
    id: 'DEP-1841',
    pipelineNumber: 1841,
    service: 'auth-sso-gateway',
    environment: 'PRODUCTION',
    commitHash: '3c19d4e',
    commitMessage: 'fix(jwt): Patch token validation leak and upgrade crypto-js (#891)',
    author: 'Chatchai Phromthep',
    authorAvatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
    branch: 'main',
    status: 'SUCCESS',
    timestamp: '2026-08-19T14:30:10Z',
    durationSeconds: 92,
    hasDbMigration: false,
    testStats: {
      unitPassed: 180,
      e2ePassed: 24,
      coveragePct: 95.8
    }
  },
  {
    id: 'DEP-1840',
    pipelineNumber: 1840,
    service: 'notification-worker',
    environment: 'PRODUCTION',
    commitHash: 'e92bc01',
    commitMessage: 'chore(kafka): Update consumer concurrency config to 8 threads',
    author: 'Pattarapol Kongdee',
    authorAvatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
    branch: 'main',
    status: 'SUCCESS',
    timestamp: '2026-08-18T16:05:00Z',
    durationSeconds: 110,
    hasDbMigration: false,
    testStats: {
      unitPassed: 94,
      e2ePassed: 12,
      coveragePct: 88.2
    }
  }
];

export const INITIAL_RUNBOOKS: LivingRunbook[] = [
  {
    id: 'SOP-DB-001',
    code: 'SOP-PG-FAILOVER',
    title: 'PostgreSQL Aurora Emergency Read-Replica Promotion & Failover',
    category: 'DATABASE',
    severity: 'P1_CRITICAL',
    estimatedMttrMinutes: 8,
    author: 'Kanya Siriporn (Lead DBA)',
    lastUpdated: '2026-08-18',
    tags: ['postgresql', 'aurora', 'failover', 'disaster-recovery'],
    parameters: [
      { key: 'CLUSTER_ID', label: 'Aurora Cluster Identifier', defaultValue: 'matrixops-loyalty-aurora-prod' },
      { key: 'TARGET_REPLICA', label: 'Target Replica ID', defaultValue: 'matrixops-loyalty-replica-bkk-02' }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Check Primary DB Health & Replication Lag',
        description: 'Query pg_stat_replication on the primary instance to inspect byte lag before triggering failover.',
        snippetType: 'SQL',
        code: `SELECT 
  client_addr,
  application_name,
  state,
  sync_state,
  pg_wal_lsn_diff(pg_current_wal_lsn(), replay_lsn) AS lag_bytes,
  ROUND(pg_wal_lsn_diff(pg_current_wal_lsn(), replay_lsn) / 1024 / 1024, 2) AS lag_mb
FROM pg_stat_replication;`,
        expectedOutput: 'lag_mb should be < 5 MB before zero-data-loss failover.'
      },
      {
        stepNumber: 2,
        title: 'Execute Aurora Managed Failover via AWS CLI',
        description: 'Initiate graceful target promotion to minimize connection drop window.',
        snippetType: 'BASH',
        code: `aws rds failover-db-cluster \\
  --db-cluster-identifier {CLUSTER_ID} \\
  --target-db-instance-identifier {TARGET_REPLICA} \\
  --region ap-southeast-1`,
        expectedOutput: 'Cluster status transitions to "failing-over" and returns HTTP 200.'
      },
      {
        stepNumber: 3,
        title: 'Verify Application Connection Pool Reconnection',
        description: 'Inspect active connections on the newly promoted master instance.',
        snippetType: 'SQL',
        code: `SELECT 
  count(*) AS total_connections,
  count(*) FILTER (WHERE state = 'active') AS active_queries,
  count(*) FILTER (WHERE state = 'idle in transaction') AS idle_in_tx
FROM pg_stat_activity
WHERE datname = 'loyalty_prod';`,
        expectedOutput: 'total_connections should quickly climb to nominal pool capacity (e.g. 180-240 connections).'
      }
    ]
  },
  {
    id: 'SOP-KAFKA-002',
    code: 'SOP-KAFKA-LAG-CLEAR',
    title: 'Kafka Consumer Group Lag Spillover & Dead Letter Queue Drain',
    category: 'KAFKA',
    severity: 'P2_HIGH',
    estimatedMttrMinutes: 15,
    author: 'Somchai Prasert (Tech Lead)',
    lastUpdated: '2026-08-16',
    tags: ['kafka', 'consumer-lag', 'dlq', 'backpressure'],
    parameters: [
      { key: 'CONSUMER_GROUP', label: 'Consumer Group Name', defaultValue: 'loyalty-accrual-cg' },
      { key: 'TOPIC_NAME', label: 'Target Topic', defaultValue: 'points.events.v1' }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Inspect Current Lag across Topic Partitions',
        description: 'List consumer lag per partition to identify stuck workers.',
        snippetType: 'BASH',
        code: `kafka-consumer-groups.sh --bootstrap-server bkk-dc01-kafka-broker-01:9092 \\
  --describe --group {CONSUMER_GROUP}`,
        expectedOutput: 'Shows LOG-END-OFFSET vs CURRENT-OFFSET with LAG per partition.'
      },
      {
        stepNumber: 2,
        title: 'Scale Kubernetes Worker Pod Replicas',
        description: 'Scale consumer deployment up to match maximum partition count.',
        snippetType: 'KUBECTL',
        code: `kubectl scale deployment/loyalty-kafka-worker \\
  --replicas=12 -n production`,
        expectedOutput: 'deployment.apps/loyalty-kafka-worker scaled to 12 replicas.'
      }
    ]
  }
];

export const INITIAL_SECRETS: SecretWatchItem[] = [
  {
    id: 'sec-001',
    name: 'Wildcard SSL/TLS Certificate (*.matrixops.internal)',
    type: 'TLS_SSL_CERT',
    resourceDomain: '*.matrixops.internal',
    environment: 'PRODUCTION',
    issuer: "Let's Encrypt Authority X3",
    expiresAt: '2026-09-08T00:00:00Z',
    daysRemaining: 19,
    autoRenewEnabled: true,
    webhookUrl: 'https://vault.matrixops.internal/v1/certs/renew/wildcard',
    lastRotated: '2026-06-10',
    ownerTeam: 'Platform & SRE'
  },
  {
    id: 'sec-002',
    name: 'Partner Bank SCB Webhook HMAC Signing Secret',
    type: 'API_WEBHOOK_SECRET',
    resourceDomain: 'api.partner.scb.co.th/v2/loyalty/hook',
    environment: 'PRODUCTION',
    issuer: 'SCB Open Banking Key Authority',
    expiresAt: '2026-08-28T00:00:00Z',
    daysRemaining: 8,
    autoRenewEnabled: false,
    webhookUrl: 'https://vault.matrixops.internal/v1/partners/scb/rotate',
    lastRotated: '2025-08-28',
    ownerTeam: 'Cybersecurity & Governance'
  },
  {
    id: 'sec-003',
    name: 'AWS S3 Backup IAM Access Key (ap-southeast-1)',
    type: 'AWS_IAM_ACCESS_KEY',
    resourceDomain: 'arn:aws:iam::53740925624:user/svc-matrixops-backup',
    environment: 'PRODUCTION',
    issuer: 'AWS IAM STS',
    expiresAt: '2026-11-20T00:00:00Z',
    daysRemaining: 92,
    autoRenewEnabled: true,
    webhookUrl: 'https://vault.matrixops.internal/v1/iam/rotate/backup',
    lastRotated: '2026-05-20',
    ownerTeam: 'Platform & SRE'
  },
  {
    id: 'sec-004',
    name: 'JWT RS256 Private Signing Key (Customer Auth)',
    type: 'JWT_SIGNING_KEY',
    resourceDomain: 'auth.loyalty.matrixops.internal/jwks.json',
    environment: 'PRODUCTION',
    issuer: 'HashiCorp Vault PKI Engine',
    expiresAt: '2026-09-01T00:00:00Z',
    daysRemaining: 12,
    autoRenewEnabled: true,
    webhookUrl: 'https://vault.matrixops.internal/v1/auth/rotate-jwt',
    lastRotated: '2026-03-01',
    ownerTeam: 'SecOps & IAM'
  }
];

export const INITIAL_INCIDENTS: IncidentTelemetry[] = [
  {
    id: 'INC-2026-089',
    timestamp: '2026-08-20T08:18:00Z',
    title: 'HTTP 504 Gateway Timeout Spikes on /v2/points/accrue during Deployment #1842',
    severity: 'SEV2_DEGRADED',
    affectedService: 'loyalty-points-api',
    telemetryMetric: 'HTTP 5xx Rate (%) & DB Connection Wait Time',
    metricPeak: '4.8% 5xx (Baseline < 0.01%), Connection wait 1,840ms',
    baseline: '0.01% error rate, 4ms latency',
    correlatedDeploymentId: 'DEP-1842',
    rootCauseAnalysis: 'DDL table lock on loyalty_ledger during partition index creation held exclusive AccessExclusiveLock for 1.4 seconds, starving the connection pool.',
    resolutionTimeMinutes: 6,
    status: 'RESOLVED'
  },
  {
    id: 'INC-2026-084',
    timestamp: '2026-08-16T19:40:00Z',
    title: 'Kafka Consumer Group Lag Overflow on points.events.v1',
    severity: 'SEV2_DEGRADED',
    affectedService: 'notification-worker',
    telemetryMetric: 'Consumer Lag Offset',
    metricPeak: '84,000 unconsumed messages (Normal: < 150)',
    baseline: '120 messages lag',
    rootCauseAnalysis: 'Uncaught JSON deserialization exception on malformed partner payload caused continuous worker pod crash-loops.',
    resolutionTimeMinutes: 18,
    status: 'RESOLVED'
  }
];

export const INITIAL_CR_EVALUATIONS: ChangeRequestEvaluation[] = [
  {
    id: 'CR-2026-052',
    ticketCode: 'CR-LOYALTY-98',
    title: 'Add Tier-based Dynamic Voucher Multiplier on Checkout Screen',
    requestedBy: 'Marketing & Commercial Strategy Team',
    classification: 'SCOPE_CREEP_CR',
    costOfChangeHours: 64,
    slaImpactRisk: 'HIGH',
    businessValueThb: 1500000,
    cabVotes: [
      { voter: 'Somchai Prasert', role: 'Tech Lead', vote: 'REJECT', comments: 'Scope creep beyond Sprint 44 commitment. Should be scheduled for Sprint 46.' },
      { voter: 'Natthapon Srisuwan', role: 'Lead SRE', vote: 'REJECT', comments: 'High risk to checkout latency without prior caching layer refactor.' },
      { voter: 'Chatchai Phromthep', role: 'SecOps', vote: 'PENDING', comments: 'Pending discount fraud anti-gaming rules review.' }
    ],
    verdict: 'UNDER_CAB_REVIEW'
  },
  {
    id: 'CR-2026-051',
    ticketCode: 'BUG-LOYALTY-314',
    title: 'Negative balance rounding error during partial token refund',
    requestedBy: 'QA Automated Regression Suite',
    classification: 'GENUINE_BUG_FIX',
    costOfChangeHours: 6,
    slaImpactRisk: 'LOW',
    businessValueThb: 450000,
    cabVotes: [
      { voter: 'Somchai Prasert', role: 'Tech Lead', vote: 'APPROVE', comments: 'Critical financial fix. Math.floor replaced with Decimal.js bank rounding.' },
      { voter: 'Kanya Siriporn', role: 'DBA', vote: 'APPROVE', comments: 'Checked DB constraints. No schema change needed.' }
    ],
    verdict: 'APPROVED'
  }
];

export const INITIAL_OFFBOARDING_HANDOVERS: OffboardingHandover[] = [
  {
    id: 'OFFB-2026-012',
    employeeName: 'Teerapat Suksabai',
    employeeNameTh: 'ธีรภัทร สุขสบาย',
    role: 'Senior DevOps Engineer',
    department: 'Platform & Infrastructure',
    lastWorkingDay: '2026-08-31',
    manager: 'Somchai Prasert (Tech Lead)',
    completionRatePct: 70,
    isFullySignedOff: false,
    checklist: [
      {
        id: 'chk-1',
        category: 'IDENTITY_ACCESS',
        task: 'Revoke AWS IAM Administrator & Production EKS AssumeRole privileges',
        isCompleted: true,
        verifiedBy: 'Chatchai Phromthep (SecOps)',
        completedAt: '2026-08-19 15:00 UTC+7'
      },
      {
        id: 'chk-2',
        category: 'IDENTITY_ACCESS',
        task: 'De-provision Tailscale / OpenVPN client certificates and YubiKey token',
        isCompleted: true,
        verifiedBy: 'Chatchai Phromthep (SecOps)',
        completedAt: '2026-08-19 15:30 UTC+7'
      },
      {
        id: 'chk-3',
        category: 'INFRA_SECRETS',
        task: 'Rotate shared SSH Bastion keys and HashiCorp Vault personal access tokens',
        isCompleted: true,
        verifiedBy: 'Natthapon Srisuwan (SRE)',
        completedAt: '2026-08-20 09:00 UTC+7'
      },
      {
        id: 'chk-4',
        category: 'CODE_REPO',
        task: 'Transfer ownership of GitHub repos & Terraform workspace admin to @natthapon.ops',
        isCompleted: true,
        verifiedBy: 'Somchai Prasert',
        completedAt: '2026-08-20 10:15 UTC+7'
      },
      {
        id: 'chk-5',
        category: 'DOCUMENTATION',
        task: 'Sign-off Architecture Runbook for Redis Sentinel Disaster Recovery and SOP handover',
        isCompleted: false
      },
      {
        id: 'chk-6',
        category: 'HARDWARE',
        task: 'Return MacBook Pro M3 Max 64GB & Corporate Smart Card to IT Service Desk',
        isCompleted: false
      }
    ]
  }
];

export const INITIAL_AUDIT_LOGS: AuditLog5W1H[] = [
  {
    id: 'AUDIT-8991',
    timestamp: '2026-08-20T11:42:15Z',
    who: 'somchai.p@matrixops.internal (Somchai Prasert)',
    whoRole: 'Tech Lead / SRE',
    what: 'Executed living runbook step SOP-PG-FAILOVER #1 (Check replication lag)',
    when: '2026-08-20T11:42:15+07:00',
    where: 'Bangkok HQ (182.52.201.44) -> Aurora Cluster master (10.240.12.80)',
    why: 'Routine disaster recovery drill preparation for Sprint 44 release',
    how: 'MatrixOps Command Center UI (Interactive Runbook Executor)',
    severity: 'INFO',
    payloadDiff: {
      action: 'RUNBOOK_STEP_EXEC',
      runbookId: 'SOP-DB-001',
      stepNumber: 1,
      targetCluster: 'matrixops-loyalty-aurora-prod'
    }
  },
  {
    id: 'AUDIT-8990',
    timestamp: '2026-08-20T10:15:00Z',
    who: 'varinthon.c@matrixops.internal (Varinthon Chaiyapruk)',
    whoRole: 'QA Lead',
    what: 'Acquired exclusive deployment lock on environment UAT-01',
    when: '2026-08-20T10:15:00+07:00',
    where: 'Bangkok HQ (182.52.201.50) -> Locker Service',
    why: 'PROJ-LOYALTY Sprint 44 Regression Testing & SCB mock cutover',
    how: 'MatrixOps Locker API (POST /api/lock/uat-01)',
    severity: 'INFO',
    payloadDiff: {
      environment: 'UAT-01',
      durationHours: 4,
      branch: 'feature/PROJ-LOYALTY-102-redemption-lock'
    }
  },
  {
    id: 'AUDIT-8989',
    timestamp: '2026-08-20T08:14:22Z',
    who: 'ci-bot@matrixops.internal (GitHub Actions CI/CD)',
    whoRole: 'Automated Pipeline Bot',
    what: 'Applied DB migration V2026.08.20.01__create_loyalty_ledger_partition.sql on Production',
    when: '2026-08-20T08:14:22+07:00',
    where: 'AWS Runner (13.250.44.110) -> Aurora PostgreSQL Master',
    why: 'Deployment Pipeline #1842 trigger from branch main',
    how: 'Flyway CLI via GitHub Actions Runner',
    severity: 'WARNING',
    payloadDiff: {
      pipelineId: 'DEP-1842',
      tablesCreated: ['loyalty_ledger_partitioned', 'loyalty_ledger_2026_08', 'loyalty_ledger_2026_09'],
      executionTimeMs: 1420
    }
  },
  {
    id: 'AUDIT-8988',
    timestamp: '2026-08-19T16:00:10Z',
    who: 'chatchai.p@matrixops.internal (Chatchai Phromthep)',
    whoRole: 'Head of SecOps',
    what: 'Cryptographically signed SRS document DOC-SRS-082 (v2.4.0-FINAL)',
    when: '2026-08-19T16:00:10+07:00',
    where: 'Bangkok HQ (182.52.201.12) -> MatrixOps Sign-off Engine',
    why: 'Compliance sign-off for PDPA & PCI-DSS customer data isolation',
    how: 'MatrixOps Digital Sign-off Pad (SHA256 Signed)',
    severity: 'INFO',
    payloadDiff: {
      docId: 'DOC-SRS-082',
      docHash: 'sha256:7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069',
      verdict: 'APPROVED'
    }
  }
];
