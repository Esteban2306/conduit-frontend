import React from 'react';
import type { EntityStatus } from '@/src/types/common';

const statusStyles: Record<string, string> = {
  active: 'bg-[#16A34A]/10 text-[#16A34A] border-[#16A34A]/20',
  connected: 'bg-[#16A34A]/10 text-[#16A34A] border-[#16A34A]/20',
  sent: 'bg-[#16A34A]/10 text-[#16A34A] border-[#16A34A]/20',
  completed: 'bg-[#16A34A]/10 text-[#16A34A] border-[#16A34A]/20',
  resolved: 'bg-[#16A34A]/10 text-[#16A34A] border-[#16A34A]/20',
  running: 'bg-[#3B82F6]/10 text-[#3B82F6] border-[#3B82F6]/20',
  processing: 'bg-[#3B82F6]/10 text-[#3B82F6] border-[#3B82F6]/20',
  queued: 'bg-[#3B82F6]/10 text-[#3B82F6] border-[#3B82F6]/20',
  waiting: 'bg-[#F59E0B]/10 text-[#F59E0B] border-[#F59E0B]/20',
  pending: 'bg-[#F59E0B]/10 text-[#F59E0B] border-[#F59E0B]/20',
  scheduled: 'bg-[#F59E0B]/10 text-[#F59E0B] border-[#F59E0B]/20',
  retrying: 'bg-[#F59E0B]/10 text-[#F59E0B] border-[#F59E0B]/20',
  paused: 'bg-[#F59E0B]/10 text-[#F59E0B] border-[#F59E0B]/20',
  draft: 'bg-[#666]/10 text-[#999] border-[#666]/20',
  inactive: 'bg-[#666]/10 text-[#999] border-[#666]/20',
  archived: 'bg-[#666]/10 text-[#999] border-[#666]/20',
  cancelled: 'bg-[#666]/10 text-[#999] border-[#666]/20',
  failed: 'bg-[#DC2626]/10 text-[#DC2626] border-[#DC2626]/20',
  error: 'bg-[#DC2626]/10 text-[#DC2626] border-[#DC2626]/20',
  dead: 'bg-[#DC2626]/10 text-[#DC2626] border-[#DC2626]/20',
  disconnected: 'bg-[#DC2626]/10 text-[#DC2626] border-[#DC2626]/20',
};

const statusLabels: Record<string, string> = {
  active: 'Activo', connected: 'Conectado', sent: 'Enviado', completed: 'Completado',
  resolved: 'Resuelto', running: 'En ejecución', processing: 'Procesando', queued: 'En cola',
  waiting: 'En espera', pending: 'Pendiente', scheduled: 'Programado', retrying: 'Reintentando',
  paused: 'Pausado', draft: 'Borrador', inactive: 'Inactivo', archived: 'Archivado',
  cancelled: 'Cancelado', failed: 'Fallido', error: 'Error', dead: 'Muerto', disconnected: 'Desconectado',
};

export interface StatusBadgeProps {
  status: EntityStatus | string;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium border ${statusStyles[status] || statusStyles.draft}`}>
      {statusLabels[status] || status}
    </span>
  );
}