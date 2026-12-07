// In-browser mock backend.
//
// An axios adapter that answers the app's API requests locally instead of
// sending them over the network. It mirrors the responses of the real backend
// (frontend-task-master) and keeps its "database" in localStorage, so the app
// works fully without a running server.

import { AxiosError, type AxiosResponse, type InternalAxiosRequestConfig } from 'axios';

import { DEMO_PASSWORD, SEED_LIKES, SEED_USERS, initialsAvatar } from './seed';

const DB_KEY = 'pulse-mock-db';
const DB_VERSION = 1;
const TOKEN_PREFIX = 'mock-token-';
const LATENCY_MS = 250;

type DbUser = {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  password: string; // plain text: demo data only, never real credentials
  createdAt: string;
  updatedAt: string;
  profile: { jobTitle: string | null; company: string | null; avatar: string | null };
};

type DbPost = { id: number; content: string; authorId: number; createdAt: string };
type DbLike = { id: number; userId: number; postId: number; createdAt: string };

type Db = {
  version: number;
  users: DbUser[];
  posts: DbPost[];
  likes: DbLike[];
  nextId: { user: number; post: number; like: number };
};

class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

// ---------- persistence ----------

function dateDaysAgo(daysAgo: number, hour: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  d.setHours(hour, Math.floor(Math.random() * 60), 0, 0);
  // Never place a post in the future
  return (d > new Date() ? new Date(Date.now() - 5 * 60 * 1000) : d).toISOString();
}

function createSeedDb(): Db {
  const db: Db = {
    version: DB_VERSION,
    users: [],
    posts: [],
    likes: [],
    nextId: { user: 1, post: 1, like: 1 },
  };
  const postIds = new Map<string, number[]>();

  for (const seed of SEED_USERS) {
    const createdAt = dateDaysAgo(40, 9);
    const user: DbUser = {
      id: db.nextId.user++,
      email: seed.email,
      first_name: seed.first_name,
      last_name: seed.last_name,
      password: DEMO_PASSWORD,
      createdAt,
      updatedAt: createdAt,
      profile: {
        jobTitle: seed.jobTitle,
        company: seed.company,
        avatar: initialsAvatar(seed.first_name, seed.last_name, seed.color),
      },
    };
    db.users.push(user);
    postIds.set(
      seed.email,
      seed.posts.map((p) => {
        const post: DbPost = {
          id: db.nextId.post++,
          content: p.content,
          authorId: user.id,
          createdAt: dateDaysAgo(p.daysAgo, p.hour),
        };
        db.posts.push(post);
        return post.id;
      })
    );
  }

  for (const [liker, author, index] of SEED_LIKES) {
    const userId = db.users.find((u) => u.email === liker)?.id;
    const postId = postIds.get(author)?.[index];
    if (userId && postId) {
      db.likes.push({ id: db.nextId.like++, userId, postId, createdAt: new Date().toISOString() });
    }
  }
  return db;
}

function loadDb(): Db {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (raw) {
      const db = JSON.parse(raw) as Db;
      if (db.version === DB_VERSION) return db;
    }
  } catch {
    // corrupted data: fall through and reseed
  }
  const db = createSeedDb();
  saveDb(db);
  return db;
}

function saveDb(db: Db) {
  try {
    localStorage.setItem(DB_KEY, JSON.stringify(db));
  } catch {
    throw new HttpError(500, 'Browser storage is full. Try a smaller avatar image.');
  }
}

/** Wipes the mock database; it is reseeded with the demo data on the next request. */
export function resetMockDb() {
  localStorage.removeItem(DB_KEY);
}

// ---------- helpers ----------

function requireUser(db: Db, config: InternalAxiosRequestConfig): DbUser {
  const header = String(config.headers?.Authorization ?? '');
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  const id = token.startsWith(TOKEN_PREFIX) ? Number(token.slice(TOKEN_PREFIX.length)) : NaN;
  const user = db.users.find((u) => u.id === id);
  if (!user) throw new HttpError(401, 'Invalid or missing token');
  return user;
}

function publicUser(user: DbUser) {
  const { id, email, first_name, last_name, createdAt, updatedAt, profile } = user;
  return { id, email, first_name, last_name, createdAt, updatedAt, profile: { ...profile } };
}

function author(db: Db, authorId: number) {
  const u = db.users.find((x) => x.id === authorId);
  if (!u) return null;
  return {
    id: u.id,
    first_name: u.first_name,
    last_name: u.last_name,
    email: u.email,
    profile: { ...u.profile },
  };
}

function parseBody(data: unknown): Record<string, unknown> {
  if (!data) return {};
  if (typeof data === 'string') {
    try {
      return JSON.parse(data);
    } catch {
      return {};
    }
  }
  if (data instanceof FormData) return Object.fromEntries(data.entries());
  return data as Record<string, unknown>;
}

function str(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

// Uploaded avatars are downscaled and stored as data URLs (localStorage is limited to a few MB)
async function fileToAvatar(file: File): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new HttpError(400, 'Invalid image file'));
      el.src = url;
    });
    const size = 256;
    const scale = Math.min(1, size / Math.max(img.width, img.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(img.width * scale) || size;
    canvas.height = Math.round(img.height * scale) || size;
    canvas.getContext('2d')?.drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/jpeg', 0.85);
  } finally {
    URL.revokeObjectURL(url);
  }
}

// ---------- routes ----------

type Handler = (ctx: {
  db: Db;
  config: InternalAxiosRequestConfig;
  body: Record<string, unknown>;
  params: Record<string, string>;
}) => Promise<[number, unknown]> | [number, unknown];

const routes: { method: string; pattern: RegExp; handler: Handler }[] = [
  {
    method: 'post',
    pattern: /^\/api\/auth\/register$/,
    handler: ({ db, body }) => {
      const email = str(body.email).toLowerCase();
      const first_name = str(body.first_name);
      const last_name = str(body.last_name);
      const password = typeof body.password === 'string' ? body.password : '';
      if (!email || !first_name || !last_name || !password)
        throw new HttpError(400, 'Missing required fields');
      if (db.users.some((u) => u.email === email))
        throw new HttpError(409, 'Email already registered');

      const now = new Date().toISOString();
      const user: DbUser = {
        id: db.nextId.user++,
        email,
        first_name,
        last_name,
        password,
        createdAt: now,
        updatedAt: now,
        profile: {
          jobTitle: str(body.jobTitle) || null,
          company: str(body.company) || null,
          avatar: null,
        },
      };
      db.users.push(user);
      saveDb(db);
      return [201, { token: TOKEN_PREFIX + user.id, message: 'Registration successful' }];
    },
  },
  {
    method: 'post',
    pattern: /^\/api\/auth\/login$/,
    handler: ({ db, body }) => {
      const email = str(body.email).toLowerCase();
      const password = typeof body.password === 'string' ? body.password : '';
      if (!email || !password) throw new HttpError(400, 'Missing email or password');
      const user = db.users.find((u) => u.email === email);
      if (!user || user.password !== password) throw new HttpError(401, 'Invalid credentials');
      return [200, { token: TOKEN_PREFIX + user.id, message: 'Login successful' }];
    },
  },
  {
    method: 'post',
    pattern: /^\/api\/auth\/logout$/,
    handler: () => [200, { message: 'Logged out successfully' }],
  },
  {
    method: 'post',
    pattern: /^\/api\/auth\/change-password$/,
    handler: ({ db, config, body }) => {
      const user = requireUser(db, config);
      const { oldPassword, newPassword } = body;
      if (
        typeof oldPassword !== 'string' ||
        typeof newPassword !== 'string' ||
        !oldPassword ||
        !newPassword
      ) {
        throw new HttpError(400, 'Both oldPassword and newPassword are required');
      }
      if (user.password !== oldPassword) throw new HttpError(401, 'Old password is incorrect');
      user.password = newPassword;
      user.updatedAt = new Date().toISOString();
      saveDb(db);
      return [200, { message: 'Password changed successfully' }];
    },
  },
  {
    method: 'get',
    pattern: /^\/api\/users\/me$/,
    handler: ({ db, config }) => [200, publicUser(requireUser(db, config))],
  },
  {
    method: 'put',
    pattern: /^\/api\/users\/me$/,
    handler: async ({ db, config, body }) => {
      const user = requireUser(db, config);
      const first_name = str(body.first_name);
      const last_name = str(body.last_name);
      const jobTitle = str(body.jobTitle);
      const company = str(body.company);
      const file = body.avatar instanceof File ? body.avatar : null;
      if (!first_name && !last_name && !jobTitle && !company && !file) {
        throw new HttpError(
          400,
          'At least one field (name, jobTitle, company, avatar) is required'
        );
      }
      if (first_name) user.first_name = first_name;
      if (last_name) user.last_name = last_name;
      if (jobTitle) user.profile.jobTitle = jobTitle;
      if (company) user.profile.company = company;
      if (file) user.profile.avatar = await fileToAvatar(file);
      user.updatedAt = new Date().toISOString();
      saveDb(db);
      return [200, publicUser(user)];
    },
  },
  {
    method: 'get',
    pattern: /^\/api\/posts\/me\/info$/,
    handler: ({ db, config }) => {
      const user = requireUser(db, config);
      const myPostIds = new Set(db.posts.filter((p) => p.authorId === user.id).map((p) => p.id));
      return [
        200,
        {
          postCount: myPostIds.size,
          likeCount: db.likes.filter((l) => myPostIds.has(l.postId)).length,
        },
      ];
    },
  },
  {
    method: 'get',
    pattern: /^\/api\/posts$/,
    handler: ({ db, config }) => {
      const user = requireUser(db, config);
      let limit = parseInt(String(config.params?.limit), 10);
      let offset = parseInt(String(config.params?.offset), 10);
      if (isNaN(limit) || limit <= 0) limit = 10;
      if (limit > 50) limit = 50;
      if (isNaN(offset) || offset < 0) offset = 0;

      const sorted = [...db.posts].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      const results = sorted.slice(offset, offset + limit).map((post) => ({
        ...post,
        author: author(db, post.authorId),
        likesCount: db.likes.filter((l) => l.postId === post.id).length,
        isLiked: db.likes.some((l) => l.postId === post.id && l.userId === user.id),
      }));
      const total = db.posts.length;
      return [
        200,
        { results, pagination: { total, limit, offset, hasMore: offset + limit < total } },
      ];
    },
  },
  {
    method: 'post',
    pattern: /^\/api\/posts$/,
    handler: ({ db, config, body }) => {
      const user = requireUser(db, config);
      if (!body.content || typeof body.content !== 'string')
        throw new HttpError(400, 'Content is required');
      const post: DbPost = {
        id: db.nextId.post++,
        content: body.content,
        authorId: user.id,
        createdAt: new Date().toISOString(),
      };
      db.posts.push(post);
      saveDb(db);
      return [201, { ...post, author: author(db, user.id) }];
    },
  },
  {
    method: 'post',
    pattern: /^\/api\/posts\/(?<postId>[^/]+)\/like$/,
    handler: ({ db, config, params }) => {
      const user = requireUser(db, config);
      const postId = parseInt(params.postId, 10);
      if (isNaN(postId)) throw new HttpError(400, 'Invalid postId');
      if (!db.posts.some((p) => p.id === postId)) throw new HttpError(500, 'Failed to like post');
      if (db.likes.some((l) => l.postId === postId && l.userId === user.id)) {
        throw new HttpError(409, 'Post already liked by user');
      }
      const like: DbLike = {
        id: db.nextId.like++,
        userId: user.id,
        postId,
        createdAt: new Date().toISOString(),
      };
      db.likes.push(like);
      saveDb(db);
      return [201, like];
    },
  },
  {
    method: 'post',
    pattern: /^\/api\/posts\/(?<postId>[^/]+)\/dislike$/,
    handler: ({ db, config, params }) => {
      const user = requireUser(db, config);
      const postId = parseInt(params.postId, 10);
      if (isNaN(postId)) throw new HttpError(400, 'Invalid postId');
      const index = db.likes.findIndex((l) => l.postId === postId && l.userId === user.id);
      if (index === -1) throw new HttpError(404, 'Like not found for this user and post');
      db.likes.splice(index, 1);
      saveDb(db);
      return [200, { message: 'Post disliked (like removed)' }];
    },
  },
];

// ---------- adapter ----------

export async function mockAdapter(config: InternalAxiosRequestConfig): Promise<AxiosResponse> {
  await new Promise((resolve) => setTimeout(resolve, LATENCY_MS));

  const method = (config.method ?? 'get').toLowerCase();
  const path = (config.url ?? '').replace(/^https?:\/\/[^/]+/, '').split('?')[0];

  let status: number;
  let data: unknown;
  try {
    let match: RegExpMatchArray | null = null;
    const route = routes.find((r) => r.method === method && (match = path.match(r.pattern)));
    if (!route || !match)
      throw new HttpError(404, `Mock backend: no route for ${method.toUpperCase()} ${path}`);
    const db = loadDb();
    [status, data] = await route.handler({
      db,
      config,
      body: parseBody(config.data),
      params: (match as RegExpMatchArray).groups ?? {},
    });
  } catch (err) {
    status = err instanceof HttpError ? err.status : 500;
    data = { message: err instanceof Error ? err.message : 'Mock backend error' };
  }

  const response: AxiosResponse = {
    data,
    status,
    statusText: String(status),
    headers: { 'content-type': 'application/json' },
    config,
    request: null,
  };

  if (status >= 400) {
    throw new AxiosError(
      `Request failed with status code ${status}`,
      status >= 500 ? AxiosError.ERR_BAD_RESPONSE : AxiosError.ERR_BAD_REQUEST,
      config,
      null,
      response
    );
  }
  return response;
}
