type Location = {
    id: number
    name: string
    homeId: number
    createdAt: Date
}

type LocationDto = {
    name: string
    homeId: number
}

export type { Location, LocationDto }