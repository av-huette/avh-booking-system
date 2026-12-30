export interface Vat {
    id?: number
    rate: number
    //ToDo: make buKey non-optional once the backend always delivers it
    buKey?: string
}

export class Vat implements Vat {

    constructor(vat: Vat) {
        this.id = vat.id;
        this.rate = vat.rate;
        this.buKey = vat.buKey;
    }
}
