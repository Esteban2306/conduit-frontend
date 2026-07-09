import type {
  Conversation, BotMessage, Message, Bot, Template, Variable, Prompt,
  Campaign, KnowledgeItem, Client, Channel, Automation,
} from '../types/entities';

const now = () => new Date().toISOString();
const ago = (ms: number) => new Date(Date.now() - ms).toISOString();

export const mockConversations: Conversation[] = [
  { id: 'c1', tenantId: 't1', botConfigId: 'b1', phoneNumber: '+573001112233', status: 'ACTIVE', lastMessageAt: ago(300_000), createdAt: ago(86_400_000), updatedAt: ago(300_000) },
  { id: 'c2', tenantId: 't1', botConfigId: 'b1', phoneNumber: '+573004445566', status: 'COMPLETED', lastMessageAt: ago(7_200_000), createdAt: ago(172_800_000), updatedAt: ago(7_200_000) },
];

export const mockBotMessages: BotMessage[] = [
  { id: 'bm1', conversationId: 'c1', direction: 'outbound', content: 'Hola, ¿en qué puedo ayudarte?', hasImage: false, processedBy: 'bot', tokenUsed: 320, createdAt: ago(300_000), updatedAt: ago(300_000) },
  { id: 'bm2', conversationId: 'c2', direction: 'outbound', content: 'Tu pedido fue confirmado.', hasImage: false, processedBy: 'bot', tokenUsed: 210, createdAt: ago(7_200_000), updatedAt: ago(7_200_000) },
];

export const mockMessages: Message[] = [
  { id: 'm1', tenantId: 't1', channel: 'WHATSAPP', recipient: '+573001112233', status: 'SENT', attempts: 1, maxAttempts: 5, sentAt: ago(300_000), createdAt: ago(300_000), updatedAt: ago(300_000) },
  { id: 'm2', tenantId: 't1', channel: 'EMAIL', recipient: 'ana@example.com', status: 'FAILED', attempts: 3, maxAttempts: 5, createdAt: ago(600_000), updatedAt: ago(600_000) },
];

export const mockBots: Bot[] = [
  { id: 'b1', tenantId: 't1', name: 'Soporte Técnico', status: 'ACTIVE', systemPrompt: '...', imageAnalysisEnabled: true, createdAt: ago(2_592_000_000), updatedAt: ago(86_400_000) },
  { id: 'b2', tenantId: 't1', name: 'Ventas', status: 'PAUSED', systemPrompt: '...', imageAnalysisEnabled: false, createdAt: ago(2_592_000_000), updatedAt: ago(86_400_000) },
];

export const mockTemplates: Template[] = [
  { id: 'tpl1', tenantId: 't1', name: 'Bienvenida', description: 'Saludo inicial', channel: 'WHATSAPP', isActive: true, createdAt: now(), updatedAt: now() },
];

export const mockVariables: Variable[] = [
  { id: 'v1', botConfigId: 'b1', namespace: 'vars', key: 'nombre_empresa', value: 'Conduit', source: 'MANUAL', createdAt: now(), updatedAt: now() },
];

export const mockPrompts: Prompt[] = [
  { id: 'p1', botConfigId: 'b1', type: 'CONVERSATION', content: 'Eres un asistente...', isActive: true, version: 1, createdAt: now(), updatedAt: now() },
];

// ── Provisionales, sin tabla en Prisma todavía ──────────────────
export const mockCampaigns: Campaign[] = [
  { id: 'cmp1', name: 'Promo Julio', status: 'active', channel: 'WHATSAPP', targetCount: 500, sentCount: 320, createdAt: now(), updatedAt: now() },
];

export const mockKnowledgeItems: KnowledgeItem[] = [
  { id: 'k1', botConfigId: 'b1', title: 'Horarios', content: 'Lunes a viernes 8am-6pm', isActive: true, createdAt: now(), updatedAt: now() },
];

export const mockClients: Client[] = [
  { id: 'cl1', name: 'María García', phoneNumber: '+573001112233', status: 'active', createdAt: now(), updatedAt: now() },
];

export const mockChannels: Channel[] = [
  { id: 'ch1', name: 'WhatsApp Principal', type: 'WHATSAPP', isConnected: true, createdAt: now(), updatedAt: now() },
];

export const mockAutomations: Automation[] = [
  { id: 'a1', name: 'Recordatorio de pago', trigger: 'schedule', isActive: true, createdAt: now(), updatedAt: now() },
];