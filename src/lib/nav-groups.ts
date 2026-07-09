import type { ComponentType, SVGProps } from 'react';
import {
  LayoutDashboard, MessageSquare, Bot, Radio, Send, FileText,
  Megaphone, Brain, Terminal, Variable as VariableIcon, Zap, Calendar,
  Users, BarChart3, TrendingUp, Settings, User, CreditCard,
} from 'lucide-react';

type IconType = ComponentType<SVGProps<SVGSVGElement>>;

export interface NavItem {
  label: string;
  icon: IconType;
  path: string;
  disabled?: boolean;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export const navGroups: NavGroup[] = [
  {
    label: 'Principal',
    items: [
      { label: 'Dashboard', icon: LayoutDashboard, path: '/' },
      { label: 'Conversaciones', icon: MessageSquare, path: '/conversations' },
    ],
  },
  {
    label: 'Automatización',
    items: [
      { label: 'Bots', icon: Bot, path: '/bots' },
      { label: 'Canales', icon: Radio, path: '/channels', disabled: true },
      { label: 'Mensajería', icon: Send, path: '/messaging', disabled: true },
      { label: 'Plantillas', icon: FileText, path: '/templates' },
      { label: 'Campañas', icon: Megaphone, path: '/campaigns', disabled: true },
    ],
  },
  {
    label: 'IA',
    items: [
      { label: 'Conocimiento IA', icon: Brain, path: '/knowledge', disabled: true },
      { label: 'Prompts', icon: Terminal, path: '/prompts' },
      { label: 'Variables', icon: VariableIcon, path: '/variables' },
    ],
  },
  {
    label: 'Gestión',
    items: [
      { label: 'Automatizaciones', icon: Zap, path: '/automations', disabled: true },
      { label: 'Agenda', icon: Calendar, path: '/schedule', disabled: true },
      { label: 'Clientes', icon: Users, path: '/clients', disabled: true },
    ],
  },
  {
    label: 'Datos',
    items: [
      { label: 'Reportes', icon: BarChart3, path: '/reports', disabled: true },
      { label: 'Analítica', icon: TrendingUp, path: '/analytics', disabled: true },
    ],
  },
  {
    label: 'Cuenta',
    items: [
      { label: 'Configuración', icon: Settings, path: '/settings' },
      { label: 'Perfil', icon: User, path: '/profile' },
      { label: 'Facturación', icon: CreditCard, path: '/billing', disabled: true },
    ],
  },
];