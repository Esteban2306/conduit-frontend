import {
  useQuery,
  useMutation,
  useQueryClient,
  type UseQueryResult,
  type UseMutationResult,
} from '@tanstack/react-query';
import type { EntityClient } from '../../lib/entity-client';
import type { BaseEntity, UpdatePayload } from '../../types/entities';

function createQueryKeys(entity: string) {
  return {
    all: [entity] as const,
    list: (sort?: string, limit?: number) => [entity, 'list', { sort, limit }] as const,
    filter: (filter: Record<string, unknown>, sort?: string, limit?: number) =>
      [entity, 'filter', { filter, sort, limit }] as const,
    detail: (id: string) => [entity, 'detail', id] as const,
  };
}

export interface EntityHooks<T extends BaseEntity> {
  useList: (sort?: string, limit?: number) => UseQueryResult<T[]>;
  useFilter: (filter: Record<string, unknown>, sort?: string, limit?: number) => UseQueryResult<T[]>;
  useDetail: (id?: string) => UseQueryResult<T>;
  useCreate: () => UseMutationResult<T, Error, Partial<T>>;
  useUpdate: () => UseMutationResult<T, Error, UpdatePayload<T>>;
  useDelete: () => UseMutationResult<void, Error, string>;
}

export function createEntityHooks<T extends BaseEntity>(entityName: string, client: EntityClient<T>): EntityHooks<T> {
  const keys = createQueryKeys(entityName);

  return {
    useList: (sort, limit) =>
      useQuery<T[], Error>({ queryKey: keys.list(sort, limit), queryFn: () => client.list(sort, limit) }),

    useFilter: (filter, sort, limit) =>
      useQuery<T[], Error>({ queryKey: keys.filter(filter, sort, limit), queryFn: () => client.filter(filter, sort, limit) }),

    useDetail: (id) =>
      useQuery<T, Error>({ queryKey: keys.detail(id ?? ''), queryFn: () => client.get(id!), enabled: !!id }),

    useCreate: () => {
      const qc = useQueryClient();
      return useMutation<T, Error, Partial<T>>({
        mutationFn: (data) => client.create(data),
        onSuccess: () => qc.invalidateQueries({ queryKey: keys.all }),
      });
    },

    useUpdate: () => {
      const qc = useQueryClient();
      return useMutation<T, Error, UpdatePayload<T>>({
        mutationFn: ({ id, data }) => client.update(id, data),
        onSuccess: () => qc.invalidateQueries({ queryKey: keys.all }),
      });
    },

    useDelete: () => {
      const qc = useQueryClient();
      return useMutation<void, Error, string>({
        mutationFn: (id) => client.delete(id),
        onSuccess: () => qc.invalidateQueries({ queryKey: keys.all }),
      });
    },
  };
}