export type Language = 'en' | 'ar';

export type PageId =
  | 'home'
  | 'about'
  | 'software'
  | 'security'
  | 'neri'
  | 'work'
  | 'contact';

export type ProjectCategory = 'all' | 'web' | 'operations' | 'commerce';

export type InquiryStatus = 'submitted' | 'in_review' | 'archived';

export interface DemonstrationProject {
  id: string;
  category: Exclude<ProjectCategory, 'all'>;
  imageUrl: string;
  title: string;
  type: string;
  statusLabel: string;
  summary: string;
  problemExplored: string;
  outcomeFocus: string;
  technologies: string[];
}

export interface InquiryFormData {
  name: string;
  email: string;
  company: string;
  projectType: string;
  domainFocus?: string;
  budgetRange: string;
  description: string;
}

export interface InquiryFormErrors {
  name?: string;
  email?: string;
  projectType?: string;
  description?: string;
}

export interface ProjectInquiryRecord {
  id: string;
  ownerId: string;
  contactName: string;
  contactEmail: string;
  companyName?: string;
  projectType: string;
  domainFocus?: string;
  budgetRange?: string;
  summary: string;
  status: InquiryStatus;
  createdAtLabel?: string;
}

export interface DedicatedIconDetail {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  description: string;
  accentHex: string;
  highlightsLabel: string;
  highlights: string[];
  outcomeLabel: string;
  outcomeText: string;
  backgroundImage?: string;
  suggestedProjectType?: string;
  suggestedDomain?: string;
}
