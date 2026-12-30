import type { RTMClient } from 'agora-rtm';
import type { HeroId } from '@/lib/heroes';
import type { SupportedModel, ThinkingLevel } from '@/lib/gemini-live-models';

export interface AgoraTokenData {
  token: string;
  uid: string;
  channel: string;
  agentId?: string;
}

export interface ClientStartRequest {
  requester_id: string;
  channel_name: string;
  /** Optional; defaults to Gemini Live Duplex 1 (`models/gemini-live-duplex-1`). Also accepts Gemini Live 1, Gemini 4 Live and the two 3.8 models (the pre-call picker sends one). */
  model?: SupportedModel;
  /** Sent as `mllm.params.thinking_level`; omitted when unset (model default). */
  thinking_level?: ThinkingLevel;
  /** Which Marudhar Dal hero answers; omitted uses lib/agent-persona.ts. */
  hero_id?: HeroId;
  /** Recent transcript carried over when switching hero mid-mission. */
  mission_notes?: string;
}

export interface StopConversationRequest {
  agent_id: string;
}

export interface AgentResponse {
  agent_id: string;
  create_ts: number;
  state: string;
}

export interface AgoraRenewalTokens {
  rtcToken: string;
  rtmToken: string;
}

export interface ConversationComponentProps {
  agoraData: AgoraTokenData;
  /** Model the agent was started with, shown in the in-call pipeline chip. */
  model: SupportedModel;
  heroId: HeroId;
  isSwitching: boolean;
  onSwitchHero: (next: HeroId, missionNotes: string) => void;
  rtmClient: RTMClient;
  onTokenWillExpire: (uid: string) => Promise<AgoraRenewalTokens>;
  onEndConversation: () => void;
}
