export interface Location {
    id?: number
    name: string
    stripeReaderId?: string
}

export class Location implements Location {

    constructor(location: Location) {
        this.id = location.id;
        this.name = location.name;
        this.stripeReaderId = location.stripeReaderId;
    }
}
