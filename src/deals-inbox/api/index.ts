import {
  Deal,
  DealFilters,
  DealUpdateInput,
  DealUpdateResponse,
} from "./types";
import config from "../../../config";

type DealsOptions = {
  limit: number;
  offset: number;
  filters?: DealFilters;
};

export async function getDeals(options: DealsOptions): Promise<Deal[]> {
  const response = await fetch(`${config.apiBaseUrl}/api/deals`, {
    body: JSON.stringify(options),
    headers: {
      "Content-Type": "application/json",
    },
    method: "POST",
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch deals: ${response.statusText}`);
  }

  const deals = await response.json();

  return deals.data;
}

export async function updateDeal(
  dealId: number,
  updates: DealUpdateInput,
): Promise<DealUpdateResponse> {
  const response = await fetch(`${config.apiBaseUrl}/deal/${dealId}`, {
    body: JSON.stringify(updates),
    headers: {
      "Content-Type": "application/json",
    },
    method: "PATCH",
  });

  if (!response.ok) {
    throw new Error(`Failed to update deal: ${response.statusText}`);
  }

  const dealUpdateResponse = await response.json();

  return dealUpdateResponse;
}
