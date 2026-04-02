type Item = {
    id: number
    locationId: number
    name: string
    expiryDate: Date
}

type ItemDto = {
    Name: string
    LocationId: number
    ExpiryDate: Date
}

export type { Item, ItemDto }