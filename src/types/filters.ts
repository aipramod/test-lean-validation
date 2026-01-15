export interface FilterOption {
  value: string
  label: string
}

export interface FilterState {
  search: string
  statuses: string[]
  owners: string[]
}

export interface Deal {
  id: number
  name: string
  stage: string
  owner: string
  ownerName: string
}
