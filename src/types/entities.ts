export interface BaseEntity {
  id: string;
  createdAt: string;
  updatedAt: string;
}

export interface UpdatePayload<T> {
  id: string;
  data: Partial<T>;
}

export type ConversationStatus = 'ACTIVE' | 'WAITING_PAYMENT' | 'COMPLETED' | 'ABANDONED';

export interface Conversation extends BaseEntity {
  tenantId: string;
  botConfigId: string;
  phoneNumber: string;
  status: ConversationStatus;
  lastMessageAt: string;
  lastIntent?: string | null;
  currentStep?: string | null;
}

export interface BotMessage extends BaseEntity {
  conversationId: string;
  direction: 'inbound' | 'outbound';
  content: string;
  hasImage: boolean;
  processedBy: string;
  intent?: string | null;
  tokenUsed?: number | null;
}

export type MessageStatus = 'PENDING' | 'QUEUED' | 'PROCESSING' | 'SENT' | 'FAILED' | 'RETRYING' | 'DEAD' | 'CANCELLED';
export type MessageChannel = 'WHATSAPP' | 'EMAIL' | 'SMTP';

export interface Message extends BaseEntity {
  tenantId: string;
  templateId?: string | null;
  channel: MessageChannel;
  recipient: string;
  status: MessageStatus;
  attempts: number;
  maxAttempts: number;
  sentAt?: string | null;
}

export type BotStatus = 'ACTIVE' | 'INACTIVE' | 'PAUSED';

export interface Bot extends BaseEntity {
  tenantId: string;
  name: string;
  status: BotStatus;
  systemPrompt: string;
  imageAnalysisEnabled: boolean;
}

export interface Template extends BaseEntity {
  tenantId: string;
  name: string;
  description: string;
  channel: MessageChannel;
  subject?: string | null;
  isActive: boolean;
}

export type VariableSource = 'MANUAL' | 'WEBHOOK' | 'POLLING';

export interface Variable extends BaseEntity {
  botConfigId: string;
  namespace: string;
  key: string;
  value: string;
  source: VariableSource;
  expiresAt?: string | null;
}

export type PromptTemplateType = 'CONVERSATION' | 'IMAGE_ANALYSIS' | 'SUMMARY' | 'SALES' | 'APPOINTMENT' | 'SUPPORT' | 'FALLBACK';

export interface Prompt extends BaseEntity {
  botConfigId: string;
  type: PromptTemplateType;
  content: string;
  isActive: boolean;
  version: number;
}

export interface Campaign extends BaseEntity {
  name: string;
  status: 'active' | 'paused' | 'completed';
  channel: MessageChannel;
  targetCount: number;
  sentCount: number;
}

export interface KnowledgeItem extends BaseEntity {
  botConfigId: string;
  title: string;
  content: string;
  isActive: boolean;
}

export interface Client extends BaseEntity {
  name: string;
  phoneNumber: string;
  status: 'active' | 'inactive';
}

export interface Channel extends BaseEntity {
  name: string;
  type: MessageChannel;
  isConnected: boolean;
}

export interface Automation extends BaseEntity {
  name: string;
  trigger: string;
  isActive: boolean;
}