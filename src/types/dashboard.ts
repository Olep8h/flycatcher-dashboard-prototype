export type RiskLevel = "Low" | "Medium" | "High";

export type GameCategory = "Slots" | "Live Casino" | "Sportsbook" | "Table Games";

export interface Kpis {
  eligibleUsers: number;
  activatedUsers: number;
  adoptionRate: number;
  totalDeposits: number;
  bonusCost: number;
  rolloverCompleted: number;
  projectedRevenue: number;
  netRevenue: number;
  suspiciousAccounts: number;
}

export interface AdoptionPoint {
  date: string;
  eligible: number;
  activated: number;
  adoptionRate: number;
}

export interface ExposurePoint {
  date: string;
  deposits: number;
  bonusCost: number;
  winnings: number;
  netRevenue: number;
}

export interface ProjectionPoint {
  week: string;
  uptake: number;
  cost: number;
  revenue: number;
  projected?: boolean;
}

export interface RolloverBreakdown {
  category: GameCategory;
  completed: number;
  inProgress: number;
  abandoned: number;
}

export interface SuspiciousAccount {
  id: string;
  user: string;
  country: string;
  deposit: number;
  bonus: number;
  rolloverCompleted: number;
  totalPayout: number;
  winRate: number;
  risk: RiskLevel;
  reason: string;
}
