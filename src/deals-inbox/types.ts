export enum DealsView {
  Horizontal = "horizontal",
  Vertical = "vertical",
}

export type PipelineStageColors = {
  [key: string]: string;
};

export type PipelineCard = {
  assets: number;
  capRate: string;
  id: number;
  image: string;
  kanbanOrder: number;
  name: string;
  owner: string;
  ownerAvatar: string;
  price: string;
  stageId: number;
  type: string;
};

export type PipelineStageWithCards = {
  cards: PipelineCard[];
  color: string;
  id: number;
  name: string;
  priority: number;
};

export type PipelineStageStats = {
  dealCount: number;
  pipelineName: string;
  totalRent: number;
};

export type DealsInboxStats = {
  pipelines: PipelineStageStats[];
  totalRent: number;
};

export type Option = {
  id: string;
  name: string;
};
