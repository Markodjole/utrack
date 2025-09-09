export type ISO8601String = string;

export type User = {
  username: string;
};

export type AuthToken = string;
export type AuthSession = { token: AuthToken; expiresAt: number };

export type Article = {
  id: string;
  title: string;
  bodyHtml: string;
  tags: string[];
  imageUrl?: string;
  createdAt: ISO8601String;
  updatedAt: ISO8601String;
};

export type ArticleFilter = {
  query?: string;
  tag?: string;
  sortBy?: 'createdAt' | 'updatedAt';
  sortOrder?: 'asc' | 'desc';
};

export type FetchStatus = 'idle' | 'loading' | 'failed';
export type FetchStatus = 'idle' | 'loading' | 'failed';

export type ArticleCreateInput = {
  title: string;
  bodyHtml: string;
  tags: string[];
};

export type ArticleUpdateChanges = Partial<
  Omit<Article, 'id' | 'createdAt' | 'updatedAt'>
>;

export type LoginResponse = { user: User; token: AuthToken; expiresAt: number };

export type AuthState = {
  user: User | null;
  token: AuthToken | null;
  expiresAt?: number | null;
  status: FetchStatus;
  error?: string;
  login: (username: string, password: string) => Promise<void>;
  register: (username: string, password: string) => Promise<void>;
  biometricLogin: () => Promise<void>;
  logout: () => Promise<void>;
};

export type ArticlesState = {
  items: Article[];
  status: FetchStatus;
  error?: string;
  filter: ArticleFilter;
  bookmarkedIds: string[];
  overridesById: Record<string, Partial<Article>>;
  deletedIds: string[];
  fetchAll: () => Promise<void>;
  createOne: (data: ArticleCreateInput) => Promise<void>;
  updateOne: (id: string, changes: ArticleUpdateChanges) => Promise<void>;
  deleteOne: (id: string) => Promise<void>;
  setFilter: (patch: ArticleFilter) => void;
  toggleBookmark: (id: string) => void;
  isBookmarked: (id: string) => boolean;
};


