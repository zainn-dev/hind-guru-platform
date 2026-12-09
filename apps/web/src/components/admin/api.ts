"use client";

import { useCallback, useEffect, useState } from "react";
import type { Meta } from "../../lib/schemas";

export class AuthExpired extends Error {}

export async function adminFetch<T>(path: string, init?: { method?: string; body?: unknown }): Promise<T> {
  const res = await fetch(`/api/admin/${path}`, {
    method: init?.method ?? "GET",
    headers: init?.body !== undefined ? { "content-type": "application/json" } : undefined,
    body: init?.body !== undefined ? JSON.stringify(init.body) : undefined,
    cache: "no-store",
  });
  const json = (await res.json().catch(() => null)) as { success?: boolean; message?: string; data?: T } | null;
  if (res.status === 401) {
    window.location.reload();
    throw new AuthExpired("Please log in again.");
  }
  if (!res.ok || !json?.success) throw new Error(json?.message ?? "Something went wrong.");
  return json.data as T;
}

/** Loads one admin collection and keeps it in sync after create / update / delete. */
export function useCollection<T extends Meta>(name: string) {
  const [items, setItems] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    try {
      setItems(await adminFetch<T[]>(name));
      setError(null);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, [name]);

  useEffect(() => {
    void reload();
  }, [reload]);

  return {
    items,
    loading,
    error,
    reload,
    async create(body: unknown) {
      const doc = await adminFetch<T>(name, { method: "POST", body });
      setItems((xs) => [doc, ...xs.filter((x) => x.id !== doc.id)]);
      return doc;
    },
    async update(id: string, body: unknown) {
      const doc = await adminFetch<T>(`${name}/${id}`, { method: "PUT", body });
      setItems((xs) => xs.map((x) => (x.id === id ? doc : x)));
      return doc;
    },
    async remove(id: string) {
      await adminFetch(`${name}/${id}`, { method: "DELETE" });
      setItems((xs) => xs.filter((x) => x.id !== id));
    },
  };
}

/** Download rows as a CSV that opens correctly in Excel. */
export function downloadCsv(filename: string, header: string[], rows: Array<Array<string | number | undefined | null>>) {
  const cell = (v: string | number | undefined | null) => {
    let s = v === undefined || v === null ? "" : String(v);
    if (/^[=+\-@]/.test(s)) s = `'${s}`;
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const csv = [header, ...rows].map((r) => r.map(cell).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export const fmtDateTime = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
export const fmtDate = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
export const todayIso = () => new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10);
