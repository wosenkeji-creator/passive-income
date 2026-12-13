export type HnTag = 'story' | 'comment' | 'poll' | 'job';

export interface MonitorInput {
  query: string;
  searchMode: 'date' | 'relevance';
  tags: HnTag[];
  author?: string;
  numericFilters?: string;
  minPoints?: number;
  fromDate?: string;
  toDate?: string;
  maxItems: number;
  emitOnlyNew: boolean;
}

export interface AlgoliaHit {
  objectID?: string;
  _highlightResult?: Record<string, unknown>;
  title?: string;
  story_title?: string;
  story_url?: string;
  url?: string;
  author?: string;
  points?: number;
  num_comments?: number;
  created_at?: string;
  created_at_i?: number;
  story_id?: number;
  parent_id?: number;
  _tags?: string[];
  story_text?: string;
  comment_text?: string;
  text?: string;
  type?: HnTag;
}

export interface DiscussionHit {
  objectID: string;
  type: HnTag | 'unknown';
  title: string | null;
  url: string | null;
  author: string | null;
  points: number | null;
  numComments: number | null;
  createdAt: string | null;
  createdAtUnix: number | null;
  storyId: number | null;
  parentId: number | null;
  tags: string[];
  text: string | null;
  source: 'hacker-news-algolia';
}
