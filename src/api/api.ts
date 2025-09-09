import {Article, User, LoginResponse} from '../types';

const BASE_URL = 'https://dummyjson.com';
const NEWS_BASE_URL = 'https://api.spaceflightnewsapi.net/v4';
export const ARTICLE_API_READ_ONLY = true;

async function http<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `HTTP ${res.status}`);
  }
  return (await res.json()) as T;
}

export async function login(
  username: string,
  password: string,
): Promise<LoginResponse> {
  type LoginResp = {
    token: string;
    username: string;
    firstName?: string;
    lastName?: string;
  };
  const resp = await http<LoginResp>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({username, password, expiresInMins: 60}),
  });
  const user: User = {username: resp.username};
  // 10 minutes session expiry
  const expiresAt = Date.now() + 10 * 60 * 1000;
  return {user, token: resp.token, expiresAt};
}

export async function logout(): Promise<void> {
  return;
}

function mapPostToArticle(p: any): Article {
  const now = new Date().toISOString();
  return {
    id: String(p.id),
    title: p.title || '',
    bodyHtml: p.body || '',
    imageUrl: p.image || p.thumbnail || p.banner_image || undefined,
    tags: Array.isArray(p.tags) ? p.tags : [],
    createdAt: p.createdAt || now,
    updatedAt: p.updatedAt || now,
  };
}

export async function listArticles(): Promise<Article[]> {
  const res = await fetch(
    `${NEWS_BASE_URL}/articles?limit=50&ordering=-published_at`,
  );
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  const data = (await res.json()) as {results: any[]};
  const now = new Date().toISOString();
  return (data.results || []).map(a => ({
    id: String(a.id),
    title: a.title || '',
    bodyHtml: a.summary || '',
    imageUrl: a.image_url || a.thumbnail || undefined,
    tags: a.news_site ? [a.news_site] : [],
    createdAt: a.published_at || now,
    updatedAt: a.updated_at || a.published_at || now,
  }));
}

export async function createArticle(
  data: Omit<Article, 'id' | 'createdAt' | 'updatedAt'>,
  token?: string | null,
): Promise<Article> {
  const created = await http<any>('/posts/add', {
    method: 'POST',
    headers: token
      ? {
          Authorization: `Bearer ${token}`,
        }
      : undefined,
    body: JSON.stringify({
      title: data.title,
      body: data.bodyHtml,
      userId: 1,
      tags: data.tags,
    }),
  });
  return mapPostToArticle(created);
}

export async function updateArticle(
  id: string,
  data: Partial<Omit<Article, 'id' | 'createdAt' | 'updatedAt'>>,
  token?: string | null,
): Promise<Article> {
  const updated = await http<any>(`/posts/${id}`, {
    method: 'PUT',
    headers: token
      ? {
          Authorization: `Bearer ${token}`,
        }
      : undefined,
    body: JSON.stringify({
      title: data.title,
      body: data.bodyHtml,
      tags: data.tags,
    }),
  });
  return mapPostToArticle(updated);
}

export async function deleteArticle(
  id: string,
  token?: string | null,
): Promise<void> {
  await http<any>(`/posts/${id}`, {
    method: 'DELETE',
    headers: token
      ? {
          Authorization: `Bearer ${token}`,
        }
      : undefined,
  });
}
