'use client';

import { useAuth } from '@/src/lib/auth-context';
import UserNotRegisteredError from './user-not-registered-error';

const SKIP_AUTH = process.env.NEXT_PUBLIC_SKIP_AUTH === "true";
export function AuthGate({ children }: { children: React.ReactNode }) {
  const { isLoadingAuth, authError } = useAuth();

  if (SKIP_AUTH) return <>{children}</>;

  if (isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-[#090909]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-[#2b2b2b] border-t-[#E11D48] rounded-full animate-spin" />
          <span className="text-sm text-[#666]">Cargando...</span>
        </div>
      </div>
    );
  }

  if (authError?.type === 'user_not_registered') return <UserNotRegisteredError />;
  if (authError?.type === 'auth_required') return null;

  return <>{children}</>;
}