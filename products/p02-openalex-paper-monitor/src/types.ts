export type SortOption = 'relevance_score:desc' | 'publication_date:desc' | 'cited_by_count:desc';

export interface MonitorInput {
  query: string;
  filter?: string;
  sort: SortOption;
  perPage: number;
  maxItems: number;
  fromDate?: string;
  toDate?: string;
  minCitedByCount?: number;
  emitOnlyNew: boolean;
  mailto?: string;
}

export interface OpenAlexWork {
  id?: string;
  doi?: string | null;
  title?: string | null;
  publication_date?: string | null;
  cited_by_count?: number;
  authorships?: Array<{ author?: { display_name?: string | null } | null }>;
  primary_location?: {
    landing_page_url?: string | null;
    pdf_url?: string | null;
    source?: { display_name?: string | null; issn_l?: string | null } | null;
  } | null;
  open_access?: { is_oa?: boolean; oa_url?: string | null; any_repository_has_fulltext?: boolean } | null;
  topics?: Array<{ display_name?: string | null; score?: number } | null>;
}

export interface PaperRecord {
  id: string;
  title: string | null;
  doi: string | null;
  publicationDate: string | null;
  citedByCount: number;
  authors: string[];
  primaryLocation: {
    landingPageUrl: string | null;
    pdfUrl: string | null;
  } | null;
  openAccess: {
    isOa: boolean;
    oaUrl: string | null;
    repositoryHasFulltext: boolean;
  } | null;
  topics: Array<{ displayName: string; score: number | null }>;
  source: { displayName: string | null; issnL: string | null } | null;
}
