
export type DealerClass = 'EX' | 'M' | 'C' | 'D';
export type DealerGroup = 'A' | 'B' | 'C' | 'D';

export interface Dealer {
  id: string;
  code: string;
  ownerCode: string;
  dist: string;
  name: string;
  branch?: string;
  address?: string;
  area: string;
  region: string;
  province: string;
  class: DealerClass;
  group: DealerGroup;
  vendorCode?: string;
  representative?: string;
}

export type EvaluationStatus = 'Draft' | 'Submitted' | 'Approved' | 'Rejected';

export interface StarScore {
  category: string;
  fullScore: number;
  obtainedScore: number;
  compromiseScore?: number;
  reason?: string;
  remark?: string;
  // Specific fields from images
  details?: {
    // Project General
    policyMeeting?: number;
    training?: number;
    dmsReport?: number;
    // Promotion
    participation?: number;
    penalty?: number;
    // Registration
    target?: number;
    actual?: number;
    // Finance
    creditLevel?: string;
    note?: string;
    // Activity
    activityCount?: number;
    customerReach?: string;
  };
}

export interface Evaluation {
  id: string;
  dealerId: string;
  year: number;
  period: 1 | 2;
  status: EvaluationStatus;
  scores: {
    sales: StarScore;
    service: StarScore;
    spareParts: StarScore;
    brandIdentity: StarScore;
    satisfaction: StarScore;
  };
  updatedAt: string;
}

export interface NavigationItem {
  id: string;
  label: string;
  icon: string;
}
