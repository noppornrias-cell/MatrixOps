export type RoleType = 'SRE' | 'Backend' | 'Frontend' | 'DevOps' | 'QA' | 'SecOps' | 'Product Owner' | 'Tech Lead' | 'Database Admin';

export interface TeamMember {
  id: string;
  name: string;
  nameTh: string;
  email: string;
  role: RoleType;
  team: string;
  avatar: string;
  phone: string;
  slack: string;
  location: string;
  baseCapacityHoursPerDay: number;
  assignedPoints: number;
  maxPoints: number;
  leaveDays: string[]; // YYYY-MM-DD
}

export interface ThailandHoliday {
  date: string; // YYYY-MM-DD
  nameEn: string;
  nameTh: string;
  isOfficial: boolean;
  type: 'public_holiday' | 'company_offday' | 'substitute_holiday';
  description: string;
}

export interface TechTag {
  category: 'API' | 'DB' | 'CACHE' | 'QUEUE' | 'INFRA' | 'SECURITY';
  value: string;
}

export type TaskStatus = 'BACKLOG' | 'TODO' | 'IN_PROGRESS' | 'IN_REVIEW' | 'BLOCKED' | 'DONE';
export type TaskPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface ProjectTask {
  id: string;
  projectId: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  assigneeId: string;
  storyPoints: number;
  techTags: TechTag[];
  isBlocked: boolean;
  blockedSince?: string; // ISO string
  blockerReason?: string;
  blockerOwner?: string;
  apiEndpoint?: string;
  dbSchemaOrTable?: string;
  dueDate: string;
}

export interface DocSignOff {
  id: string;
  projectId: string;
  docType: 'SRS' | 'ADR' | 'MOM' | 'CAB_RFC' | 'SECURITY_REVIEW';
  title: string;
  version: string;
  author: string;
  date: string;
  content: string;
  hash: string;
  status: 'DRAFT' | 'PENDING_APPROVAL' | 'APPROVED' | 'REJECTED';
  approvers: {
    name: string;
    role: string;
    avatar: string;
    status: 'APPROVED' | 'PENDING' | 'REJECTED';
    signedAt?: string;
    comment?: string;
  }[];
}

export interface RaciContact {
  id: string;
  domain: string;
  responsible: string;
  accountable: string;
  consulted: string[];
  informed: string[];
  escalationPhone: string;
  slackChannel: string;
  onCallShift: string;
}

export type ServerProvider = 'AWS' | 'GCP' | 'ON_PREM_BKK_DC01';
export type ServerTier = 'PRODUCTION' | 'STAGING' | 'UAT' | 'DEVELOPMENT';
export type ServerHealth = 'HEALTHY' | 'WARNING' | 'CRITICAL' | 'MAINTENANCE';

export interface ServerAsset {
  id: string;
  hostname: string;
  ip: string;
  privateIp: string;
  provider: ServerProvider;
  region: string;
  zone: string;
  os: string;
  kernel: string;
  tier: ServerTier;
  health: ServerHealth;
  cpuCores: number;
  cpuUsagePercent: number;
  ramGb: number;
  ramUsagePercent: number;
  diskGb: number;
  diskUsagePercent: number;
  uptimeDays: number;
  tags: string[];
  primaryService: string;
}

export interface MaintenanceLedgerEntry {
  id: string;
  serverId: string;
  hostname: string;
  type: 'DISK_RESIZE' | 'KERNEL_PATCH' | 'SECURITY_HOTFIX' | 'DB_VACUUM' | 'SSL_ROTATION';
  title: string;
  cveCode?: string;
  scheduledWindow: string;
  durationMinutes: number;
  status: 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'ROLLED_BACK';
  engineer: string;
  executionScript: string;
  rollbackScript: string;
  dryRunVerified: boolean;
  executedAt?: string;
}

export interface DepNode {
  id: string;
  name: string;
  category: 'CLIENT' | 'GATEWAY' | 'SERVICE' | 'DATABASE' | 'CACHE' | 'QUEUE' | 'EXTERNAL_API';
  status: 'HEALTHY' | 'DEGRADED' | 'DOWN';
  latencyMs: number;
  errorRate: number; // percentage
  throughputRps: number;
  x: number;
  y: number;
  tier: ServerTier;
}

export interface DepEdge {
  id: string;
  source: string;
  target: string;
  protocol: 'HTTP/2' | 'gRPC' | 'TCP' | 'AMQP' | 'REDIS';
  status: 'HEALTHY' | 'SLOW' | 'FAILING';
  latencyMs: number;
}

export interface EnvironmentLock {
  id: string;
  envName: string;
  tier: ServerTier;
  isLocked: boolean;
  lockedBy?: string;
  userAvatar?: string;
  purpose?: string;
  branchDeploying?: string;
  lockedAt?: string;
  expiresAt?: string;
  queue: {
    userId: string;
    userName: string;
    requestedFor: string;
    queuedAt: string;
  }[];
}

export interface DeploymentLog {
  id: string;
  pipelineNumber: number;
  service: string;
  environment: ServerTier;
  commitHash: string;
  commitMessage: string;
  author: string;
  authorAvatar: string;
  branch: string;
  status: 'SUCCESS' | 'FAILED' | 'RUNNING' | 'ROLLED_BACK';
  timestamp: string;
  durationSeconds: number;
  hasDbMigration: boolean;
  migrationScript?: {
    filename: string;
    upSql: string;
    downSql: string;
    affectedTables: string[];
    executionTimeMs: number;
    dryRunPassed: boolean;
  };
  testStats: {
    unitPassed: number;
    e2ePassed: number;
    coveragePct: number;
  };
}

export interface RunbookStep {
  stepNumber: number;
  title: string;
  description: string;
  snippetType: 'SQL' | 'BASH' | 'KUBECTL' | 'HTTP_API';
  code: string;
  expectedOutput: string;
  isCompleted?: boolean;
}

export interface LivingRunbook {
  id: string;
  code: string;
  title: string;
  category: 'DATABASE' | 'K8S' | 'KAFKA' | 'SECURITY' | 'PAYMENT_GATEWAY';
  severity: 'P1_CRITICAL' | 'P2_HIGH' | 'P3_MEDIUM';
  estimatedMttrMinutes: number;
  author: string;
  lastUpdated: string;
  tags: string[];
  parameters: { key: string; label: string; defaultValue: string }[];
  steps: RunbookStep[];
}

export interface SecretWatchItem {
  id: string;
  name: string;
  type: 'TLS_SSL_CERT' | 'JWT_SIGNING_KEY' | 'AWS_IAM_ACCESS_KEY' | 'API_WEBHOOK_SECRET' | 'DB_CREDENTIAL';
  resourceDomain: string;
  environment: ServerTier;
  issuer: string;
  expiresAt: string;
  daysRemaining: number;
  autoRenewEnabled: boolean;
  webhookUrl: string;
  lastRotated: string;
  ownerTeam: string;
}

export interface IncidentTelemetry {
  id: string;
  timestamp: string;
  title: string;
  severity: 'SEV1_OUTAGE' | 'SEV2_DEGRADED' | 'SEV3_MINOR';
  affectedService: string;
  telemetryMetric: string;
  metricPeak: string;
  baseline: string;
  correlatedDeploymentId?: string;
  rootCauseAnalysis: string;
  resolutionTimeMinutes: number;
  status: 'RESOLVED' | 'INVESTIGATING' | 'MONITORING';
}

export interface ImpactSimulationResult {
  targetServiceId: string;
  targetServiceName: string;
  blastRadiusScore: number; // 0-100
  affectedServices: string[];
  estimatedRevenueLossPerHourThb: number;
  affectedActiveUsers: number;
  recoveryPriority: 'P1' | 'P2' | 'P3';
  automatedMitigations: string[];
}

export interface ChangeRequestEvaluation {
  id: string;
  ticketCode: string;
  title: string;
  requestedBy: string;
  classification: 'SCOPE_CREEP_CR' | 'GENUINE_BUG_FIX' | 'ARCH_OPTIMIZATION';
  costOfChangeHours: number;
  slaImpactRisk: 'LOW' | 'MEDIUM' | 'HIGH';
  businessValueThb: number;
  cabVotes: {
    voter: string;
    role: string;
    vote: 'APPROVE' | 'REJECT' | 'PENDING';
    comments: string;
  }[];
  verdict: 'APPROVED' | 'REJECTED' | 'UNDER_CAB_REVIEW';
}

export interface OffboardingHandover {
  id: string;
  employeeName: string;
  employeeNameTh: string;
  role: string;
  department: string;
  lastWorkingDay: string;
  manager: string;
  completionRatePct: number;
  isFullySignedOff: boolean;
  checklist: {
    id: string;
    category: 'IDENTITY_ACCESS' | 'CODE_REPO' | 'INFRA_SECRETS' | 'DOCUMENTATION' | 'HARDWARE';
    task: string;
    isCompleted: boolean;
    verifiedBy?: string;
    completedAt?: string;
  }[];
}

export interface AuditLog5W1H {
  id: string;
  timestamp: string;
  who: string; // User / System Agent
  whoRole: string;
  what: string; // Action
  when: string; // Exact ISO
  where: string; // IP + Datacenter/Service
  why: string; // Justification / Ticket reference
  how: string; // Method (CLI, API, Admin Portal, DB Direct)
  severity: 'INFO' | 'WARNING' | 'CRITICAL_SECURITY';
  payloadDiff: Record<string, any>;
}
