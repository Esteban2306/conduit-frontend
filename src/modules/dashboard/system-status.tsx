import { CheckCircle, AlertCircle, Clock } from 'lucide-react';
import type { ComponentType, SVGProps } from 'react';

type IconType = ComponentType<SVGProps<SVGSVGElement>>;

type ServiceStatus = 'operational' | 'degraded' | 'down';

interface Service {
  name: string;
  status: ServiceStatus;
  uptime: string;
}

const services: Service[] = [
  { name: 'API Gateway', status: 'operational', uptime: '99.98%' },
  { name: 'WhatsApp Service', status: 'operational', uptime: '99.95%' },
  { name: 'Email Service', status: 'operational', uptime: '99.99%' },
  { name: 'IA Processing', status: 'operational', uptime: '99.90%' },
  { name: 'Cola de mensajes', status: 'operational', uptime: '99.97%' },
  { name: 'Base de datos', status: 'operational', uptime: '99.99%' },
];

const statusConfig: Record<ServiceStatus, { icon: IconType; color: string; label: string }> = {
  operational: { icon: CheckCircle, color: '#16A34A', label: 'Operativo' },
  degraded: { icon: Clock, color: '#F59E0B', label: 'Degradado' },
  down: { icon: AlertCircle, color: '#DC2626', label: 'Caído' },
};

export default function SystemStatus() {
  return (
    <div className="bg-[#111] border border-[#1e1e1e] rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-[#ccc]">Estado del sistema</h3>
        <span className="flex items-center gap-1.5 text-[11px] text-[#16A34A] font-medium">
          <CheckCircle className="w-3 h-3" /> Todos operativos
        </span>
      </div>
      <div className="space-y-1">
        {services.map((service) => {
          const config = statusConfig[service.status];
          const Icon = config.icon;
          return (
            <div key={service.name} className="flex items-center justify-between p-2.5 rounded-lg hover:bg-[#ffffff04] transition-colors">
              <div className="flex items-center gap-2.5">
                <Icon className="w-3.5 h-3.5" style={{ color: config.color }} />
                <span className="text-[13px] text-[#ccc]">{service.name}</span>
              </div>
              <span className="text-[11px] text-[#666]">{service.uptime}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}