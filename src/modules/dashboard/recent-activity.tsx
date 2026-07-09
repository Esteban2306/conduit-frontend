import React from 'react';
import { MessageSquare, Bot, Send, AlertTriangle } from 'lucide-react';
import type { ComponentType, SVGProps } from 'react';
import StatusBadge from '@/src/components/shared/status-badge';
import moment from 'moment';
import type { Conversation } from '@/src/types/entities';

type IconType = ComponentType<SVGProps<SVGSVGElement>>;

interface ActivityItem {
  type: 'conversation' | 'bot' | 'message' | 'error';
  text: string;
  time: Date;
  status: string;
}

const activityIcons: Record<ActivityItem['type'], IconType> = {
  conversation: MessageSquare,
  bot: Bot,
  message: Send,
  error: AlertTriangle,
};

const demoActivity: ActivityItem[] = [
  { type: 'conversation', text: 'Nueva conversación con María García', time: new Date(Date.now() - 300000), status: 'active' },
  { type: 'message', text: 'Mensaje masivo enviado a 150 contactos', time: new Date(Date.now() - 900000), status: 'sent' },
  { type: 'bot', text: "Bot 'Soporte Técnico' actualizado a v2.1", time: new Date(Date.now() - 1800000), status: 'active' },
  { type: 'error', text: 'Fallo en envío WhatsApp — canal reconectado', time: new Date(Date.now() - 3600000), status: 'failed' },
  { type: 'conversation', text: 'Conversación con Pedro López resuelta', time: new Date(Date.now() - 7200000), status: 'resolved' },
];

export default function RecentActivity(_props: { conversations?: Conversation[] }) {
  return (
    <div className="bg-[#111] border border-[#1e1e1e] rounded-xl p-5">
      <h3 className="text-sm font-medium text-[#ccc] mb-4">Actividad reciente</h3>
      <div className="space-y-1">
        {demoActivity.map((item, i) => {
          const Icon = activityIcons[item.type] ?? MessageSquare;
          return (
            <div key={i} className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-[#ffffff04] transition-colors">
              <div className="w-8 h-8 rounded-lg bg-[#1a1a1a] flex items-center justify-center shrink-0 mt-0.5">
                <Icon className="w-4 h-4 text-[#888]" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] text-[#ccc] truncate">{item.text}</p>
                <p className="text-[11px] text-[#666] mt-0.5">{moment(item.time).fromNow()}</p>
              </div>
              <StatusBadge status={item.status} />
            </div>
          );
        })}
      </div>
    </div>
  );
}