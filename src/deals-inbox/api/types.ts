// create types
export type DealCreate = {
  file: string;
};

export type DealOwner = {
  name: string;
  avatarUrl: string;
};

// read deal types
export type Deal = {
  id: number;
  assetsCount: number;
  assetsTypes: string; // comma separated strings of assets types of the deal
  capRate: number; // ratio, and doesn't depend on currency
  images: Array<Image>;
  locations: string; // comma separated strings of cities of assets of the deal
  name: string;
  orderInStage: number; // order in current stage given by stageId on this object
  owner?: DealOwner;
  purchasePrice: number;
  receivedAt: Date; // datetime that system received the deal
  stageId: number;
};

export type DealFilters = {
  name?: string;
  owner?: string;
  status?: string;
};

export type DealsPageSettings = {
  limit: number;
  stages: Stage;
  version: number; // used for sending simpler API request to check if we need to download the settings again.
};

export type DealsReponse = {
  data: Array<Deal>;
  filteredCount: number;
  totalCount: number;
};

export type DealsSummary = {
  totalByStages: Record<string, StageSummary>;
};

export type Image = {
  url: string;
};

export type Stage = {
  id: number;
  name: string;
  order: number;
};

export type StageSummary = {
  purchasePrice: number;
  dealsCount: number;
};

// update deal types
export type DealUpdate = {
  id: number;
  name: string;
  orderInStage: number; // order in current stage given by stageId on this object
  purchasePrice: number;
  stageId: number;
};

export type DealUpdateInput = {
  orderInStage?: number;
  stageId?: number;
};

export type DealUpdateResponse = {
  id: number;
  orderInStage: number;
  stageId: number;
};

// delete deal types
export type DealArchive = {
  id: number;
};
