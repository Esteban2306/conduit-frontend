import { createEntityHooks } from './useEntity';
import { createEntityClient } from '@/src/lib/entity-client';
import type {
  Conversation, BotMessage, Message, Bot, Template, Variable, Prompt,
  Campaign, KnowledgeItem, Client, Channel, Automation,
} from '../../types/entities';
import {
  mockConversations, mockBotMessages, mockMessages, mockBots, mockTemplates,
  mockVariables, mockPrompts, mockCampaigns, mockKnowledgeItems, mockClients,
  mockChannels, mockAutomations,
} from '../../lib/mock-data';

export const conversationHooks = createEntityHooks<Conversation>(
  'Conversation', createEntityClient('conversations', mockConversations, { implemented: true }),
);
export const botMessageHooks = createEntityHooks<BotMessage>(
  'BotMessage', createEntityClient('bot-messages', mockBotMessages, { implemented: true }),
);
export const messageHooks = createEntityHooks<Message>(
  'Message', createEntityClient('messages', mockMessages, { implemented: true }),
);
export const botHooks = createEntityHooks<Bot>(
  'Bot', createEntityClient('bots', mockBots, { implemented: true }),
);
export const templateHooks = createEntityHooks<Template>(
  'Template', createEntityClient('templates', mockTemplates, { implemented: true }),
);
export const variableHooks = createEntityHooks<Variable>(
  'Variable', createEntityClient('variables', mockVariables, { implemented: true }),
);
export const promptHooks = createEntityHooks<Prompt>(
  'Prompt', createEntityClient('prompts', mockPrompts, { implemented: true }), 
);

export const campaignHooks = createEntityHooks<Campaign>(
  'Campaign', createEntityClient('campaigns', mockCampaigns, { implemented: false }),
);
export const knowledgeItemHooks = createEntityHooks<KnowledgeItem>(
  'KnowledgeItem', createEntityClient('knowledge', mockKnowledgeItems, { implemented: false }),
);
export const clientHooks = createEntityHooks<Client>(
  'Client', createEntityClient('clients', mockClients, { implemented: false }),
);
export const channelHooks = createEntityHooks<Channel>(
  'Channel', createEntityClient('channels', mockChannels, { implemented: false }),
);
export const automationHooks = createEntityHooks<Automation>(
  'Automation', createEntityClient('automations', mockAutomations, { implemented: false }),
);

export * from './useEntity';