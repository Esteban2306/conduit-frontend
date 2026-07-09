export interface BaseEntity {
  id: string;
  created_date: string;
  updated_date: string;
  created_by_id: string;
}

export type EntityStatus =
  | 'active' | 'inactive' | 'draft' | 'connected' | 'disconnected'
  | 'sent' | 'failed' | 'pending' | 'queued' | 'processing'
  | 'retrying' | 'dead' | 'cancelled' | 'waiting' | 'resolved'
  | 'archived' | 'running' | 'paused' | 'completed' | 'scheduled' | 'error';

export type ChannelType = 'whatsapp' | 'email' | 'smtp';
export type Priority = 'low' | 'normal' | 'high';
export type MessageRole = 'user' | 'assistant' | 'system';
export type UserRole = 'admin' | 'user';

export interface QueryParams {
  sort?: string;
  limit?: number;
}

export interface FilterParams extends QueryParams {
  filter: Record<string, unknown>;
}

export interface UseQueryOptions {
  enabled?: boolean;
  staleTime?: number;
  refetchOnWindowFocus?: boolean;
}

export interface UpdatePayload<T> {
  id: string;
  data: Partial<T>;
}