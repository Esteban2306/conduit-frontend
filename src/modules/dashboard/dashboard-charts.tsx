import React from 'react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface DayData {
  day: string;
  sent: number;
  failed: number;
}

interface ChannelData {
  name: string;
  value: number;
}

interface AiData {
  day: string;
  tokens: number;
  cost: number;
}

const messageData: DayData[] = [
  { day: 'Lun', sent: 420, failed: 12 },
  { day: 'Mar', sent: 380, failed: 8 },
  { day: 'Mié', sent: 510, failed: 15 },
  { day: 'Jue', sent: 460, failed: 10 },
  { day: 'Vie', sent: 390, failed: 7 },
  { day: 'Sáb', sent: 250, failed: 3 },
  { day: 'Dom', sent: 180, failed: 2 },
];

const channelData: ChannelData[] = [
  { name: 'WhatsApp', value: 65 },
  { name: 'Email', value: 25 },
  { name: 'SMTP', value: 10 },
];

const aiData: AiData[] = [
  { day: 'Lun', tokens: 45200, cost: 1.36 },
  { day: 'Mar', tokens: 38100, cost: 1.14 },
  { day: 'Mié', tokens: 52300, cost: 1.57 },
  { day: 'Jue', tokens: 41800, cost: 1.25 },
  { day: 'Vie', tokens: 39500, cost: 1.19 },
  { day: 'Sáb', tokens: 22100, cost: 0.66 },
  { day: 'Dom', tokens: 15800, cost: 0.47 },
];

const COLORS = ['#E11D48', '#3B82F6', '#F59E0B'];

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ color: string; name: string; value: number }>;
  label?: string;
}

const CustomTooltip: React.FC<CustomTooltipProps> = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#1a1a1a] border border-[#2b2b2b] rounded-lg px-3 py-2 shadow-xl">
      <p className="text-xs text-[#888] mb-1">{label}</p>
      {payload.map((entry, i) => (
        <p key={i} className="text-xs font-medium" style={{ color: entry.color }}>
          {entry.name}: {entry.value.toLocaleString()}
        </p>
      ))}
    </div>
  );
};

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-[#111] border border-[#1e1e1e] rounded-xl p-5">
      <h3 className="text-sm font-medium text-[#ccc] mb-4">{title}</h3>
      {children}
    </div>
  );
}

export default function DashboardCharts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <ChartCard title="Mensajes por día">
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={messageData}>
            <defs>
              <linearGradient id="msgGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E11D48" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#E11D48" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#666' }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#666' }} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="sent" stroke="#E11D48" fill="url(#msgGrad)" strokeWidth={2} name="Enviados" />
            <Area type="monotone" dataKey="failed" stroke="#DC2626" fill="transparent" strokeWidth={1.5} strokeDasharray="4 4" name="Fallidos" />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Uso por canal">
        <div className="flex items-center justify-center">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={channelData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
                {channelData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center justify-center gap-4 -mt-2">
          {channelData.map((item, i) => (
            <div key={item.name} className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full" style={{ background: COLORS[i] }} />
              <span className="text-[11px] text-[#888]">{item.name} ({item.value}%)</span>
            </div>
          ))}
        </div>
      </ChartCard>

      <ChartCard title="Tokens IA por día">
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={aiData}>
            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#666' }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#666' }} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="tokens" fill="#3B82F6" radius={[4, 4, 0, 0]} name="Tokens" />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}