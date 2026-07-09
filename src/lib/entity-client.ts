import { apiClient } from './api-client';
import type { BaseEntity, UpdatePayload } from '../types/entities';

export interface EntityClient<T extends BaseEntity> {
  list(sort?: string, limit?: number): Promise<T[]>;
  filter(query: Record<string, unknown>, sort?: string, limit?: number): Promise<T[]>;
  get(id: string): Promise<T>;
  create(data: Partial<T>): Promise<T>;
  update(id: string, data: Partial<T>): Promise<T>;
  delete(id: string): Promise<void>;
}

const MOCK_LATENCY_MS = 300;
const FORCE_MOCK = process.env.NEXT_PUBLIC_USE_MOCKS === 'true';

function delay<T>(value: T): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), MOCK_LATENCY_MS));
}

function createMockClient<T extends BaseEntity>(seed: T[]): EntityClient<T> {
  let data = [...seed];

  return {
    list: (sort, limit) => delay(limit ? data.slice(0, limit) : [...data]),
    filter: (query) =>
      delay(data.filter((item) => Object.entries(query).every(([k, v]) => (item as Record<string, unknown>)[k] === v))),
    get: (id) => {
      const found = data.find((item) => item.id === id);
      if (!found) return Promise.reject(new Error(`Mock: ${id} no encontrado`));
      return delay(found);
    },
    create: (partial) => {
      const created = { ...partial, id: crypto.randomUUID(), createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() } as T;
      data = [created, ...data];
      return delay(created);
    },
    update: (id, partial) => {
      data = data.map((item) => (item.id === id ? { ...item, ...partial, updatedAt: new Date().toISOString() } : item));
      const updated = data.find((item) => item.id === id)!;
      return delay(updated);
    },
    delete: (id) => {
      data = data.filter((item) => item.id !== id);
      return delay(undefined as void);
    },
  };
}

function createRestClient<T extends BaseEntity>(resource: string): EntityClient<T> {
  return {
    list: (sort, limit) => apiClient.get<T[]>(`/${resource}`, { params: { ...(sort ? { sort } : {}), ...(limit ? { limit: String(limit) } : {}) } }),
    filter: (query, sort, limit) =>
      apiClient.get<T[]>(`/${resource}`, {
        params: { ...Object.fromEntries(Object.entries(query).map(([k, v]) => [k, String(v)])), ...(sort ? { sort } : {}), ...(limit ? { limit: String(limit) } : {}) },
      }),
    get: (id) => apiClient.get<T>(`/${resource}/${id}`),
    create: (data) => apiClient.post<T>(`/${resource}`, data),
    update: (id, data) => apiClient.patch<T>(`/${resource}/${id}`, data),
    delete: (id) => apiClient.delete<void>(`/${resource}/${id}`),
  };
}

export function createEntityClient<T extends BaseEntity>(
  resource: string,
  mockSeed: T[],
  options: { implemented: boolean },
): EntityClient<T> {
  if (!options.implemented || FORCE_MOCK) return createMockClient(mockSeed);
  return createRestClient<T>(resource);
}