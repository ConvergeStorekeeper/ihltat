// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { createChunkLoader } from '../../util/chunkLoading';

export const loadAgentV2Chats = createChunkLoader(
  () => import('../agentV2/AgentV2Chats').then((module) => module.default),
);
