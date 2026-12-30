import {defineStore} from 'pinia'
import {Role} from '../composables/role'

export const useRoleStore = defineStore('role', {
    state: () => {
        return {
            roles: [] as Role[]
        }
    },
    getters: {
        all(): Role[] {
            return this.roles;
        }
    },
    actions: {
        byId(id: number | undefined): Role | undefined {
            return this.roles.find((role) => role.id == id)
        },
        patchRoles(newRoles: Role[]) {
            this.$patch(state => {
                newRoles.forEach(newRole => {
                    const newRoleObj = new Role(newRole);
                    const existing = state.roles.find(a => a.id === newRoleObj.id);
                    if (existing) {
                        Object.assign(existing, newRoleObj);
                    } else {
                        state.roles.push(newRoleObj);
                    }
                })
            })
        }
    }
})
