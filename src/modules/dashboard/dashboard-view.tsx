'use client';

import {
  MessageSquare, Send, AlertTriangle, Users, Bot as BotIcon,
  DollarSign, Cpu, Clock,
} from 'lucide-react';
import StatCard from '@/src/components/shared/stat-card';
import PageHeader from '@/src/components/shared/page-header';
import DashboardCharts from './dashboard-charts';
import RecentActivity from './recent-activity';
import SystemStatus from './system-status';
import {  conversationHooks, messageHooks, botMessageHooks, botHooks, clientHooks  } from '@/src/components/hooks';

interface Kpi {
  label: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  color?: string;
}

export function DashboardView() {
  const { data: conversations, isLoading: loadingConvos } = conversationHooks.useList();
  const { data: messages, isLoading: loadingMsgs } = messageHooks.useList();
  const { data: botMessages, isLoading: loadingBotMsgs } = botMessageHooks.useList();
  const { data: bots, isLoading: loadingBots } = botHooks.useList();
  const { data: clients, isLoading: loadingClients } = clientHooks.useList();

  const conversationsData = conversations ?? [];
  const botsData = bots ?? [] 
  const messagesData = messages ?? []
  const botMessagesData = botMessages ?? []
  const clientsData = clients ?? []
  

  const loading = loadingConvos || loadingMsgs || loadingBotMsgs || loadingBots || loadingClients;

  const activeConvos = conversationsData.filter((c) => c.status === 'ACTIVE').length;
  const sentMsgs = messagesData.filter((m) => m.status === 'SENT').length;
  const failedMsgs = messagesData.filter((m) => m.status === 'FAILED').length;
  const activeBots = botsData.filter((b) => b.status === 'ACTIVE').length;
  const activeClients = clientsData.filter((c) => c.status === 'active').length;
  const totalTokens = botMessagesData.reduce((sum, m) => sum + (m.tokenUsed ?? 0), 0);

  const kpis: Kpi[] = [
    { label: 'Conversaciones activas', value: activeConvos, change: 12, changeLabel: 'vs. ayer', icon: MessageSquare, color: '#E11D48' },
    { label: 'Mensajes enviados', value: sentMsgs.toLocaleString(), change: 8, changeLabel: 'vs. ayer', icon: Send, color: '#3B82F6' },
    { label: 'Mensajes fallidos', value: failedMsgs, change: -3, changeLabel: 'vs. ayer', icon: AlertTriangle, color: '#DC2626' },
    { label: 'Clientes activos', value: activeClients, change: 5, changeLabel: 'vs. semana', icon: Users, color: '#8B5CF6' },
    { label: 'Bots activos', value: `${activeBots}/${botsData.length}`, icon: BotIcon, color: '#16A34A' },
    { label: 'Costo IA', value: `$${(totalTokens * 0.00003).toFixed(2)}`, change: 15, changeLabel: 'vs. ayer', icon: DollarSign, color: '#F59E0B' },
    { label: 'Tokens consumidos', value: totalTokens.toLocaleString(), change: 10, changeLabel: 'vs. ayer', icon: Cpu, color: '#06B6D4' },
    { label: 'Tiempo promedio', value: '1.2s', change: -8, changeLabel: 'vs. ayer', icon: Clock, color: '#10B981' },
  ];

  if (loading) {
    return (
      <div className="space-y-6">
        <PageHeader title="Dashboard" description="Resumen general de la plataforma" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="bg-[#111] border border-[#1e1e1e] rounded-xl p-5 h-[120px] animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Dashboard" description="Resumen general de la plataforma" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, i) => (
          <StatCard key={i} {...kpi} />
        ))}
      </div>
      <DashboardCharts />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <RecentActivity conversations={conversations} />
        <SystemStatus />
      </div>
    </div>
  );
}