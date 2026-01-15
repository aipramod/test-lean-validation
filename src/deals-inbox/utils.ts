import { stageColors, stages } from "./api/mock";

export const getStageColor = (stageId: number) => {
  return stageColors[stageId];
};

export const getStage = (stageId: number) => {
  return stages.find((stage) => stageId === stage.id);
};
