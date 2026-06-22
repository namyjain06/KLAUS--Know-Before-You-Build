import React, { createContext, useContext, useState } from 'react';
import type { AuditReport } from '../types';

interface DemoContextType {
  workspaceType: 'student' | 'enterprise' | null;
  setWorkspaceType: (type: 'student' | 'enterprise' | null) => void;
  activeStudentProject: string | null;
  activeEnterpriseProject: string | null;
  githubUploaded: boolean;
  jiraUploaded: boolean;
  confluenceUploaded: boolean;
  setupStatus: 'empty' | 'indexing' | 'ready';
  setSetupStatus: (status: 'empty' | 'indexing' | 'ready') => void;
  loadStudentDemo: (project: string) => void;
  loadEnterpriseDemo: (company: string) => void;
  resetDemoData: () => void;
  triggerUploadSetup: (type: 'github' | 'jira' | 'confluence') => void;
  runMockIndexing: () => void;
  addMockAudit: (name: string, fileType: string) => AuditReport;
  reports: AuditReport[];
  activeReport: AuditReport | null;
  setActiveReport: (report: AuditReport | null) => void;
  studentProjectsList: { id: string; name: string; desc: string; users: string[] }[];
  enterpriseCompaniesList: { id: string; name: string; desc: string; projects: string[] }[];
}

const DemoContext = createContext<DemoContextType | undefined>(undefined);

export const useDemo = () => {
  const context = useContext(DemoContext);
  if (!context) {
    throw new Error('useDemo must be used within a DemoProvider');
  }
  return context;
};

const studentProjects = [
  { id: 'smart-parking', name: 'Smart Parking Reservation System', desc: 'IoT-enabled parking slot reservation app with real-time navigation and payment integration.', users: ['Students', 'Hackathon Teams'] },
  { id: 'hospital-management', name: 'Hospital Management Suite', desc: 'Comprehensive patient portal, scheduling queue, and EHR synchronization dashboard.', users: ['SIH Participants', 'University Projects'] },
  { id: 'food-delivery', name: 'Campus Food Delivery Network', desc: 'Real-time ordering and localization system for campus-wide dorm food delivery.', users: ['Students', 'Startup Teams'] }
];

const enterpriseCompanies = [
  { id: 'finpay-technologies', name: 'FinPay Technologies', desc: 'Core electronic payment processing, invoicing, and fraud detection operations.', projects: ['Unified Payments Platform', 'Wallet Management System', 'Fraud Detection Engine'] }
];

// Helper to build detailed reports
const createMockStudentReport = (projectId: string): AuditReport => {
  if (projectId === 'smart-parking') {
    return {
      id: 'audit-stud-001',
      projectName: 'Smart Parking Reservation System',
      version: '1.0.0',
      date: '2026-06-20',
      documentName: 'SmartParking_Requirements.txt',
      workspaceType: 'student',
      workspaceName: 'Smart Parking Dev Group',
      executiveSummary: 'The Smart Parking Reservation System requirements are generally well-defined but exhibit 3 critical ambiguities regarding speed, 2 system workflow contradictions concerning offline capabilities, and lack standard user security validations during account reset. There is high reuse potential (up to 4 existing public components found).',
      requirementFindings: [
        {
          id: 'rf-001',
          type: 'ambiguity',
          requirement: 'REQ-PG-002: System should be fast. Users must not experience delays during checkout.',
          findingTitle: 'Ambiguous Response Timing',
          evidence: 'System should be fast.',
          reasoning: 'The term "fast" is subjective and non-measurable. It lacks a precise performance SLA benchmark.',
          recommendedAction: 'Specify an objective response time target (e.g., "The API response for slot booking checkout must complete in under 500ms under 1.5x expected average load").',
          source: 'SRS Section 2.1 (Checkout)'
        },
        {
          id: 'rf-002',
          type: 'contradiction',
          requirement: 'REQ-PG-003 vs REQ-PG-004: offline mode queuing vs mandatory internet dependency.',
          findingTitle: 'Conflicting Connection Requirements',
          evidence: 'REQ-PG-003: "supports offline mode to queue transactions"... REQ-PG-004: "Internet is mandatory for all transaction steps. No operation can proceed without active connection..."',
          reasoning: 'The system cannot support an offline queue mechanism if another core requirement explicitly bans proceeding with any transactional operation without active connectivity.',
          recommendedAction: 'Clarify offline queue behavior. Decide if offline transaction caching is permitted for low-value payments or if acquiring responses must be real-time.',
          source: 'SRS Section 2.1 (Connectivity)'
        },
        {
          id: 'rf-003',
          type: 'missing',
          requirement: 'REQ-SEC-002: Customer Password Reset workflow.',
          findingTitle: 'Missing Security Safeguards in Auth Reset',
          evidence: 'REQ-SEC-002 specifies that "users can trigger a reset link from the login page"',
          reasoning: 'The specification fails to define critical defensive measures: Email verification link lifetime limit, API rate-limiting on reset requests, or temporary account lockouts after excessive attempts. This exposes the system to email flooding and enumeration attacks.',
          recommendedAction: 'Mandate email verification limits (15-min expiration), request throttling (max 3 resets per hour per IP), and explicit rate-limiting endpoints.',
          source: 'SRS Section 2.4 (Security)'
        }
      ],
      similarProjects: [
        {
          id: 'sp-001',
          name: 'Open-Park-Locator',
          similarity: '84%',
          matchDetails: 'Matches the reservation lifecycle, geographic distance computations, and scheduling matrix APIs.',
          author: 'git-dev-99',
          commits: 45
        },
        {
          id: 'sp-002',
          name: 'EasyPark-Mobile-App',
          similarity: '76%',
          matchDetails: 'Utilizes QR code generation algorithms for tickets and Stripe SDK checkout configurations.',
          author: 'park-coder',
          commits: 20
        }
      ],
      architectureSuggestions: {
        pattern: 'Serverless Event-Driven Microservices',
        reason: 'Reservations experience highly variable traffic peaks (e.g., morning rush, events). Serverless models scale down to zero to save costs for students/startups.',
        specifications: 'Use Next.js Frontend -> AWS API Gateway -> AWS Lambda functions for slots/checkout -> DynamoDB (schema-less, scalable) + AWS SQS for processing checkout notifications asynchronously.'
      },
      recommendedTechStack: {
        frontend: 'React + Vite, TailwindCSS, TypeScript',
        backend: 'FastAPI (Python) or Node.js (Express)',
        database: 'Supabase / PostgreSQL (ACID compatibility for slot locking)',
        other: 'Redis (caching available slots), Mapbox SDK (map visualization)'
      },
      reusableAssets: [
        { id: 'ra-001', name: 'StripePaymentWidget', description: 'Pre-configured React component wrapper for secure card validation.', technologies: 'React, TypeScript, Stripe Elements' },
        { id: 'ra-002', name: 'GeocodingHelper', description: 'Utility module converting address coordinates to GPS latitudes/longitudes.', technologies: 'TypeScript, Leaflet' },
        { id: 'ra-003', name: 'QRCodeGenerator', description: 'Lightweight script converting ticket IDs into verifiable QR codes.', technologies: 'Node.js, canvas-qr' }
      ],
      evidenceTrail: [
        {
          finding: 'Ambiguous Performance SLA',
          evidence: '"System should be fast."',
          source: 'SRS Section 2.1.2',
          reasoning: 'No measurable performance benchmark defined.',
          action: 'Establish target booking latency < 500ms.'
        },
        {
          finding: 'Operational Contradiction',
          evidence: 'Offline queue allowed vs Internet mandatory.',
          source: 'SRS Sections 2.1.3 & 2.1.4',
          reasoning: 'Contradictory system behaviors regarding network connection.',
          action: 'Consult product manager to unify connection constraints.'
        }
      ]
    };
  } else if (projectId === 'hospital-management') {
    return {
      id: 'audit-stud-002',
      projectName: 'Hospital Management Suite',
      version: '1.0.0',
      date: '2026-06-20',
      documentName: 'Hospital_SRS.pdf',
      workspaceType: 'student',
      workspaceName: 'Healthcare Lab',
      executiveSummary: 'The Hospital Management Suite audit reveals significant security ambiguities regarding HIPAA compliance, and data sync contradictions between real-time medical charts and batch EHR database updates.',
      requirementFindings: [
        {
          id: 'rf-004',
          type: 'ambiguity',
          requirement: 'REQ-SEC-01: System must keep patient information secure.',
          findingTitle: 'Vague Privacy Standard',
          evidence: 'must keep patient information secure.',
          reasoning: 'Does not reference any official data governance laws (such as HIPAA in the US or GDPR in Europe) or describe encryption/access control standards.',
          recommendedAction: 'Specify regulatory compliance guidelines and mandate AES-256 encryption at rest and TLS 1.3 in transit.',
          source: 'SRS Page 4 (Security)'
        },
        {
          id: 'rf-005',
          type: 'contradiction',
          requirement: 'REQ-DB-02 vs REQ-DB-05: Real-time patient telemetry streams vs midnight batch database uploads.',
          findingTitle: 'Sync Time Contradiction',
          evidence: 'REQ-DB-02: "Patient vitals must sync instantly to the database"... REQ-DB-05: "EHR database operates on a batch update system scheduled at 12:00 AM daily."',
          reasoning: 'Critical care vitals cannot be monitored in real time if the database engine only runs updates in a daily midnight cron job.',
          recommendedAction: 'Separate patient telemetry database (Real-time NoSQL or TimescaleDB) from primary EHR record databases.',
          source: 'SRS Section 3.1'
        }
      ],
      similarProjects: [
        { id: 'sp-003', name: 'Open-Clinic-EMR', similarity: '88%', matchDetails: 'Comprehensive medical charts interface, scheduling queue, and audit trail logs.', author: 'health-sys', commits: 140 }
      ],
      architectureSuggestions: {
        pattern: 'Hexagonal Architecture (Ports and Adapters)',
        reason: 'Decouples medical logic from core databases, enabling easy adapters for different EHR standards (HL7, FHIR).',
        specifications: 'Spring Boot -> Domain Core (Entities) -> Ports/Adapters (REST APIs, PostgreSQL Repository, HL7 Sync Service).'
      },
      recommendedTechStack: {
        frontend: 'Next.js, Tailwind CSS',
        backend: 'Java (Spring Boot) or Python (Django)',
        database: 'PostgreSQL (EHR Ledger) + TimescaleDB (Telemetry Vitals)',
        other: 'Docker, FHIR API Adapter'
      },
      reusableAssets: [
        { id: 'ra-004', name: 'PatientVitalsStreamer', description: 'Websocket script streaming mock heart rates and pressures.', technologies: 'Python, WebSockets' },
        { id: 'ra-005', name: 'FHIRJsonParser', description: 'HL7 FHIR compliant JSON validator and parser.', technologies: 'Java' }
      ],
      evidenceTrail: [
        { finding: 'Regulatory Ambiguity', evidence: '"keep information secure"', source: 'SRS Page 4', reasoning: 'Missing regulatory standards (HIPAA).', action: 'Define encryption standards.' }
      ]
    };
  } else {
    // food-delivery
    return {
      id: 'audit-stud-003',
      projectName: 'Campus Food Delivery Network',
      version: '1.1.0',
      date: '2026-06-20',
      documentName: 'CampusDelivery_BRD.docx',
      workspaceType: 'student',
      workspaceName: 'Campus Canteen Co',
      executiveSummary: 'Audit indicates minor payment workflow ambiguities and missing GPS localization safeguards under poor connection states.',
      requirementFindings: [
        {
          id: 'rf-006',
          type: 'ambiguity',
          requirement: 'REQ-MAP-03: Real-time driver mapping must work properly.',
          findingTitle: 'Subjective map capability definition',
          evidence: 'must work properly.',
          reasoning: 'Lacks latency definitions or geographical refresh rate guidelines.',
          recommendedAction: 'Specify refresh rate target (e.g., "map pins must update at least once every 10 seconds with accuracy within 5 meters").',
          source: 'BRD Section 4.5'
        }
      ],
      similarProjects: [
        { id: 'sp-004', name: 'Campus-Cart', similarity: '91%', matchDetails: 'Shared mapping logic, student checkout, and active order queue states.', author: 'campus-coders', commits: 55 }
      ],
      architectureSuggestions: {
        pattern: 'Microservices with API Gateway',
        reason: 'Decouples order checkout from tracking maps and delivery routes, avoiding bottleneck slowdowns.',
        specifications: 'Vite React -> Kong Gateway -> Auth Service, Order Service, Driver Route Tracking Websocket.'
      },
      reusableAssets: [
        { id: 'ra-006', name: 'DriverMapMarker', description: 'Map Marker with auto rotation according to GPS heading.', technologies: 'React, Leaflet' }
      ],
      evidenceTrail: [
        { finding: 'Vague Mapping SLA', evidence: '"work properly"', source: 'BRD Section 4.5', reasoning: 'No accuracy or refresh interval benchmarks.', action: 'Specify Map refresh SLA to 10 seconds.' }
      ]
    };
  }
};

const createMockEnterpriseReport = (_projectId: string): AuditReport => {
  // unified-payments
  return {
    id: 'audit-ent-001',
    projectName: 'Payment Gateway Modernization',
    version: '2.4.0',
    date: '2026-06-20',
    documentName: 'Unified_Payments_v2_SRS.txt',
    workspaceType: 'enterprise',
    workspaceName: 'FinPay Technologies',
    executiveSummary: 'Auditing Unified Payments Platform against FinPay structural exports (8 repos, 14 docs). Identified 3 ambiguous requirements, 2 contradictions, and 4 missing modules. Detected critical knowledge concentration risk (Rahul Sharma controls 90.6% of core gateway commits) and matching lessons learned from a similar 2026 peak-traffic database crash.',
    requirementFindings: [
      {
        id: 'erf-001',
        type: 'ambiguity',
        requirement: 'REQ-PG-002: System should be fast. Users must not experience delays during checkout.',
        findingTitle: 'Ambiguous Checkout Response Metric',
        evidence: 'System should be fast.',
        reasoning: 'The term "fast" is subjective and non-measurable. Lacks explicit SLA latency requirements.',
        recommendedAction: 'Establish explicit SLA performance target (e.g. "Payment gateway API must response in under p99 < 200ms under 250 concurrent connections").',
        source: 'SRS Section 2.1 (Checkout)'
      },
      {
        id: 'erf-002',
        type: 'contradiction',
        requirement: 'REQ-PG-003 vs REQ-PG-004: Supports offline transactions vs mandatory active connection check.',
        findingTitle: 'Contradictory Connectivity Protocol',
        evidence: 'REQ-PG-003: "supports offline mode to queue transactions"... REQ-PG-004: "Internet is mandatory for all transaction steps. No operation can proceed without active connection..."',
        reasoning: 'The requirement mandates active client connections for checkout, which invalidates the offline-mode caching requirement.',
        recommendedAction: 'Consult Solution Architects to align payment models. We suggest storing offline payment logs securely and processing them as standard batch requests upon restoration.',
        source: 'SRS Section 2.1'
      },
      {
        id: 'erf-003',
        type: 'missing',
        requirement: 'REQ-SEC-002: Customer Password Reset workflow.',
        findingTitle: 'Missing Core Account Safeguards',
        evidence: 'REQ-SEC-002 specifies that "users can trigger a reset link from the login page"',
        reasoning: 'Lacks Rate Limiting, Email Verification token parameters, and Account Lockout mechanics. Exposes system to brute-force credential enumeration.',
        recommendedAction: 'Add mandatory rate-limiter (limit reset triggers to 3 per hour per account) and automatic lockout policies.',
        source: 'SRS Section 2.4'
      }
    ],
    similarProjects: [
      { id: 'esp-001', name: 'Unified Payments Platform', similarity: '98% (Current Base)', matchDetails: 'Matches core payments ledger, API routes, and refund schema logs.', reusableAssets: 'Refund Service, Invoice Module, Transaction Logger' },
      { id: 'esp-002', name: 'Core Banking System', similarity: '64%', matchDetails: 'Matches cryptography auditing schemes and account database mappings.', reusableAssets: 'Ledger Auditor, Vault Crypt' }
    ],
    reusableAssets: [
      { id: 'era-001', name: 'Refund Service', description: 'Internal secure refund dispatch endpoint utilizing RabbitMQ.', technologies: 'Java, Spring Boot, RabbitMQ', sourceRepo: 'Unified Payments Platform' },
      { id: 'era-002', name: 'Invoice Module', description: 'PDF Invoice generator with batch scheduling templates.', technologies: 'Java, Spring Batch', sourceRepo: 'Billing and Invoicing Engine' },
      { id: 'era-003', name: 'Transaction Logger', description: 'Structured JSON log dispatcher sending events to cloud telemetry.', technologies: 'Java, Logback', sourceRepo: 'Unified Payments Platform' }
    ],
    experts: [
      { id: 'ex-001', name: 'Rahul Sharma', commits: 87, prReviews: 42, domain: 'Payment Core, Spring Boot, RabbitMQ, PDF Invoicing', ownershipPercentage: 90.6, status: 'critical' },
      { id: 'ex-002', name: 'Priya Patel', commits: 6, prReviews: 2, domain: 'Checkout Web UI, logistics APIs', ownershipPercentage: 6.2, status: 'secondary' },
      { id: 'ex-003', name: 'Anita Desai', commits: 3, prReviews: 1, domain: 'PostgreSQL indexing, SQL optimization', ownershipPercentage: 3.2, status: 'secondary' }
    ],
    knowledgeAlerts: [
      {
        id: 'ka-001',
        finding: 'High Contributor Dependency (Knowledge Silo)',
        evidence: 'Rahul Sharma accounts for 87 out of 96 commits (90.6% ownership) in the Unified Payments Platform repository.',
        reasoning: 'The Unified Payments code base is heavily reliant on a single contributor. If Rahul Sharma becomes unavailable, future updates, bugs, and incident reviews represent a severe threat to business operations.',
        recommendation: 'Initiate knowledge transfers, request code walk-through video records, and distribute subsequent payment gateway features to Priya Patel and Anita Desai.'
      }
    ],
    lessonsLearned: [
      {
        id: 'll-001',
        source: 'Jira issue: PGMOD-103 / Confluence Refund Specs',
        finding: 'Refund operations crashed and timed out under heavy Black Friday customer load.',
        evidence: 'Relational database record lock escalation occurred under volumes exceeding 200 requests/sec. Decoupling was required.',
        actionNeeded: 'Do not connect direct REST interfaces to active relational databases during writes. Implement RabbitMQ message queue decoupling and exponential backoff retry policies in the refund lifecycle.'
      }
    ],
    evidenceTrail: [
      {
        finding: 'Ambiguous Requirement',
        evidence: '"System should be fast."',
        source: 'SRS Section 4.2',
        reasoning: 'No measurable performance SLA benchmark defined.',
        action: 'Specify SLA response target to p99 < 200ms.'
      },
      {
        finding: 'Requirement Contradiction',
        evidence: 'Supports offline mode vs Internet mandatory.',
        source: 'SRS Sections 2.1.3 & 2.1.4',
        reasoning: 'Contradictory system behaviors regarding connection requirements.',
        action: 'Clarify offline queue capabilities and update SRS.'
      },
      {
        finding: 'Knowledge Silo Warning',
        evidence: 'Rahul Sharma commits count: 87 / 96 (90.6%).',
        source: 'GitHub Commit History',
        reasoning: 'High dependency on a single engineer for the Payment gateway core.',
        action: 'Schedule cross-training and developer shadowing.'
      }
    ]
  };
};

export const DemoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [workspaceType, setWorkspaceType] = useState<'student' | 'enterprise' | null>(null);
  const [activeStudentProject, setActiveStudentProject] = useState<string | null>(null);
  const [activeEnterpriseProject, setActiveEnterpriseProject] = useState<string | null>(null);

  // Enterprise Setup Upload states
  const [githubUploaded, setGithubUploaded] = useState(false);
  const [jiraUploaded, setJiraUploaded] = useState(false);
  const [confluenceUploaded, setConfluenceUploaded] = useState(false);
  const [setupStatus, setSetupStatus] = useState<'empty' | 'indexing' | 'ready'>('empty');

  // Reports
  const [reports, setReports] = useState<AuditReport[]>([]);
  const [activeReport, setActiveReport] = useState<AuditReport | null>(null);

  const loadStudentDemo = (projectId: string) => {
    setWorkspaceType('student');
    setActiveStudentProject(projectId);
    
    // Load student report
    const report = createMockStudentReport(projectId);
    setReports([report]);
    setActiveReport(report);
  };

  const loadEnterpriseDemo = (_companyId: string) => {
    setWorkspaceType('enterprise');
    setActiveEnterpriseProject('unified-payments'); // Default active project inside FinPay
    
    // Set setup status to Ready and uploads to true since demo is pre-loaded
    setGithubUploaded(true);
    setJiraUploaded(true);
    setConfluenceUploaded(true);
    setSetupStatus('ready');

    // Load enterprise report
    const report = createMockEnterpriseReport('unified-payments');
    setReports([report]);
    setActiveReport(report);
  };

  const resetDemoData = () => {
    setWorkspaceType(null);
    setActiveStudentProject(null);
    setActiveEnterpriseProject(null);
    setGithubUploaded(false);
    setJiraUploaded(false);
    setConfluenceUploaded(false);
    setSetupStatus('empty');
    setReports([]);
    setActiveReport(null);
  };

  const triggerUploadSetup = (type: 'github' | 'jira' | 'confluence') => {
    if (type === 'github') setGithubUploaded(true);
    if (type === 'jira') setJiraUploaded(true);
    if (type === 'confluence') setConfluenceUploaded(true);
  };

  const runMockIndexing = () => {
    if (!githubUploaded || !jiraUploaded || !confluenceUploaded) return;
    setSetupStatus('indexing');
    setTimeout(() => {
      setSetupStatus('ready');
      // Create default report
      const report = createMockEnterpriseReport('unified-payments');
      setReports([report]);
      setActiveReport(report);
    }, 2500); // 2.5 seconds mock indexing simulation
  };

  const addMockAudit = (name: string, _fileType: string): AuditReport => {
    const isStudent = workspaceType === 'student';
    const newReport: AuditReport = isStudent 
      ? createMockStudentReport(activeStudentProject || 'smart-parking')
      : createMockEnterpriseReport('unified-payments');

    // Tweak properties to match uploaded file
    const updatedReport: AuditReport = {
      ...newReport,
      id: `audit-custom-${Date.now()}`,
      documentName: name,
      date: new Date().toISOString().split('T')[0],
      executiveSummary: `Custom Audit for ${name}. ${newReport.executiveSummary}`
    };

    setReports(prev => [updatedReport, ...prev]);
    setActiveReport(updatedReport);
    return updatedReport;
  };

  return (
    <DemoContext.Provider
      value={{
        workspaceType,
        setWorkspaceType,
        activeStudentProject,
        activeEnterpriseProject,
        githubUploaded,
        jiraUploaded,
        confluenceUploaded,
        setupStatus,
        setSetupStatus,
        loadStudentDemo,
        loadEnterpriseDemo,
        resetDemoData,
        triggerUploadSetup,
        runMockIndexing,
        addMockAudit,
        reports,
        activeReport,
        setActiveReport,
        studentProjectsList: studentProjects,
        enterpriseCompaniesList: enterpriseCompanies
      }}
    >
      {children}
    </DemoContext.Provider>
  );
};
