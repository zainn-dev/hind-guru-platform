import { promises as fs } from "node:fs";
import path from "node:path";
import postgres from "postgres";

/**
 * Tiny document store used by the admin dashboard, HGST registrations, student portal and blog.
 *
 *  - Production: Postgres via DATABASE_URL (e.g. Neon from the Vercel marketplace). One table,
 *    `hg_docs`, is created automatically on first use.
 *  - Development without DATABASE_URL: a JSON file at apps/web/.data/hg-store.json.
 *  - Production without DATABASE_URL: every call throws StoreNotConfigured, so forms can fall back
 *    to WhatsApp and the admin dashboard can say what is missing.
 */

export type Collection =
  | "leads"
  | "hgst"
  | "students"
  | "tests"
  | "attendance"
  | "results"
  | "reviews"
  | "posts"
  | "settings"
  | "courses"
  | "faculty"
  | "gallery"
  | "faqs"
  | "media"
  | "members"
  | "messages"
  | "teachers";

export interface Doc {
  id: string;
  createdAt: string;
  updatedAt: string;
  [key: string]: unknown;
}

export class StoreNotConfigured extends Error {
  constructor() {
    super("Database is not connected. Set DATABASE_URL in the hosting environment.");
  }
}

interface Backend {
  list(c: Collection): Promise<Doc[]>;
  get(c: Collection, id: string): Promise<Doc | null>;
  put(c: Collection, doc: Doc): Promise<void>;
  remove(c: Collection, id: string): Promise<void>;
}

/* ---------------- Postgres ---------------- */

function postgresBackend(url: string): Backend {
  // Prisma-style "?schema=public" is not a Postgres setting; postgres.js would send it to the server and fail.
  const clean = new URL(url);
  clean.searchParams.delete("schema");
  const sql = postgres(clean.toString(), { max: 3, prepare: false, idle_timeout: 20, connect_timeout: 10 });
  let ready: Promise<unknown> | null = null;
  const init = () =>
    (ready ??= sql`
      create table if not exists hg_docs (
        collection text not null,
        id text not null,
        data jsonb not null,
        created_at timestamptz not null default now(),
        updated_at timestamptz not null default now(),
        primary key (collection, id)
      )`.catch((e) => {
      ready = null;
      throw e;
    }));

  return {
    async list(c) {
      await init();
      const rows = await sql<{ data: Doc }[]>`select data from hg_docs where collection = ${c} order by created_at desc`;
      return rows.map((r) => r.data);
    },
    async get(c, id) {
      await init();
      const rows = await sql<{ data: Doc }[]>`select data from hg_docs where collection = ${c} and id = ${id}`;
      return rows[0]?.data ?? null;
    },
    async put(c, doc) {
      await init();
      await sql`
        insert into hg_docs (collection, id, data, created_at)
        values (${c}, ${doc.id}, ${sql.json(doc as never)}, ${doc.createdAt})
        on conflict (collection, id) do update set data = excluded.data, updated_at = now()`;
    },
    async remove(c, id) {
      await init();
      await sql`delete from hg_docs where collection = ${c} and id = ${id}`;
    },
  };
}

/* ---------------- JSON file (development only) ---------------- */

function fileBackend(): Backend {
  const file = path.join(process.cwd(), ".data", "hg-store.json");
  let queue: Promise<unknown> = Promise.resolve();

  async function read(): Promise<Partial<Record<Collection, Record<string, Doc>>>> {
    try {
      return JSON.parse(await fs.readFile(file, "utf8"));
    } catch {
      return {};
    }
  }
  function write<T>(fn: (db: Awaited<ReturnType<typeof read>>) => T): Promise<T> {
    const run = queue.then(async () => {
      const db = await read();
      const out = fn(db);
      await fs.mkdir(path.dirname(file), { recursive: true });
      await fs.writeFile(file, JSON.stringify(db, null, 2));
      return out;
    });
    queue = run.catch(() => undefined);
    return run;
  }

  return {
    async list(c) {
      await queue;
      const docs = Object.values((await read())[c] ?? {});
      return docs.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    },
    async get(c, id) {
      await queue;
      return (await read())[c]?.[id] ?? null;
    },
    put: (c, doc) =>
      write((db) => {
        (db[c] ??= {})[doc.id] = doc;
      }),
    remove: (c, id) =>
      write((db) => {
        delete db[c]?.[id];
      }),
  };
}

/* ---------------- Public API ---------------- */

let backend: Backend | null = null;

function getBackend(): Backend {
  if (backend) return backend;
  const url = process.env.DATABASE_URL;
  if (url) return (backend = postgresBackend(url));
  if (process.env.NODE_ENV !== "production") return (backend = fileBackend());
  throw new StoreNotConfigured();
}

export function storeConfigured() {
  return Boolean(process.env.DATABASE_URL) || process.env.NODE_ENV !== "production";
}

export const store = {
  list: <T extends Doc = Doc>(c: Collection) => getBackend().list(c) as Promise<T[]>,
  get: <T extends Doc = Doc>(c: Collection, id: string) => getBackend().get(c, id) as Promise<T | null>,
  async put<T extends Doc>(c: Collection, doc: T) {
    await getBackend().put(c, doc);
    return doc;
  },
  remove: (c: Collection, id: string) => getBackend().remove(c, id),
};

/** Reads that should never break a public page: a missing or unreachable database gives `fallback`. */
export async function safeRead<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch (e) {
    if (!(e instanceof StoreNotConfigured)) console.error("[store]", e);
    return fallback;
  }
}

export function newId(prefix: string) {
  return `${prefix}_${crypto.randomUUID().replace(/-/g, "").slice(0, 12)}`;
}

export function stamp<T extends object>(id: string, data: T, existing?: Doc | null): T & Doc {
  const now = new Date().toISOString();
  return { ...data, id, createdAt: existing?.createdAt ?? now, updatedAt: now } as T & Doc;
}
