import type { DealsInboxStats, PipelineStageColors } from "../types";
import type { Stage } from "./types";

export const stages: Stage[] = [
  { id: 1, name: "Screening", order: 1 },
  { id: 2, name: "Qualified", order: 2 },
  { id: 3, name: "Letter of intent", order: 3 },
  { id: 4, name: "Due diligence", order: 4 },
  { id: 5, name: "SPA", order: 5 },
  { id: 6, name: "Closing", order: 6 },
  { id: 7, name: "Declined", order: 7 },
];

export const stageColors: PipelineStageColors = {
  1: "#D7D7D780",
  2: "#F1ED7780",
  3: "#FFBC8080",
  4: "#D7BDFF80",
  5: "#85CAFF80",
  6: "#9FE5B480",
  7: "#FFB4B480",
};

export const mockDealsInboxStats: DealsInboxStats = {
  pipelines: [
    { dealCount: 12, pipelineName: "Screening", totalRent: 8_500_000 },
    { dealCount: 5, pipelineName: "Qualified", totalRent: 4_900_000 },
    { dealCount: 3, pipelineName: "Letter of intent", totalRent: 2_100_000 },
  ],
  totalRent: 13_400_000,
};
