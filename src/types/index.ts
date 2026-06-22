export interface EvidenceTrail {
  finding: string;
  evidence: string;
  source: string;
  reasoning: string;
  action: string;
}

export interface RequirementFinding {
  id: string;
  type: 'ambiguity' | 'contradiction' | 'missing';
  requirement: string;
  findingTitle: string;
  evidence: string;
  reasoning: string;
  recommendedAction: string;
  source: string;
}

export interface SimilarProject {
  id: string;
  name: string;
  similarity: string;
  matchDetails: string;
  author?: string;
  commits?: number;
  reusableAssets?: string;
  lessonsLearned?: string;
}

export interface ReusableAsset {
  id: string;
  name: string;
  description: string;
  technologies: string;
  sourceRepo?: string;
}

export interface ExpertContributor {
  id: string;
  name: string;
  commits: number;
  prReviews: number;
  domain: string;
  ownershipPercentage: number;
  status: 'critical' | 'stable' | 'secondary';
}

export interface KnowledgeDependencyAlert {
  id: string;
  finding: string;
  evidence: string;
  reasoning: string;
  recommendation: string;
}

export interface LessonLearned {
  id: string;
  source: string;
  finding: string;
  evidence: string;
  actionNeeded: string;
}

export interface AuditReport {
  id: string;
  projectName: string;
  version: string;
  date: string;
  documentName: string;
  workspaceType: 'student' | 'enterprise';
  workspaceName: string;
  executiveSummary: string;
  requirementFindings: RequirementFinding[];
  similarProjects: SimilarProject[];
  architectureSuggestions?: {
    pattern: string;
    reason: string;
    specifications: string;
  };
  recommendedTechStack?: {
    frontend: string;
    backend: string;
    database: string;
    other: string;
  };
  reusableAssets: ReusableAsset[];
  experts?: ExpertContributor[];
  knowledgeAlerts?: KnowledgeDependencyAlert[];
  lessonsLearned?: LessonLearned[];
  evidenceTrail: EvidenceTrail[];
}
