// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { createChunkLoader } from '../../../util/chunkLoading';

export const ensureLovelyChart = createChunkLoader(
  () => import('./lovelyChartWithStyles').then((module) => module.default),
);
