export interface Right {
    id?: number
    roleId: number
    permission: string
    allowed: boolean
}

export class Right implements Right {

    constructor(right: Right) {
        this.id = right.id;
        this.roleId = right.roleId;
        this.permission = right.permission;
        this.allowed = right.allowed;
    }
}
