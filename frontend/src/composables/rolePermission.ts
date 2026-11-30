export interface RolePermission {
    id?: number
    roleId: number
    permission: string
    allowed: boolean
}

export class RolePermission implements RolePermission {

    constructor(rolePermission: RolePermission) {
        this.id = rolePermission.id;
        this.roleId = rolePermission.roleId;
        this.permission = rolePermission.permission;
        this.allowed = rolePermission.allowed;
    }
}
