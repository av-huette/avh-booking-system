export interface Role {
  id?: number
  name: string
}

export class Role implements Role {

  constructor (role: Role) {
    this.id = role.id;
    this.name = role.name;
  }
}
