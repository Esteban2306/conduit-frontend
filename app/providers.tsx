'use client';

import { QueryClientProvider } from '@tanstack/react-query';
import { queryClientInstance } from '@/src/lib/query-client';
import { AuthProvider } from '@/src/lib/auth-context';
import { Toaster } from '@/src/components/ui/sonner';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        {children}
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  );
}