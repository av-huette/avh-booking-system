import {defineStore} from 'pinia'
import {RolePermission} from '../composables/rolePermission'

export const useRolePermissionStore = defineStore('rolePermission', {
    state: () => {
        return {
            rolePermissions: [] as RolePermission[],
            // ToDo: Set the role of the logged in user, as soon as the payload of the "auth" message is defined
            currentRoleId: null as number | null
        }
    },
    getters: {
        all(): RolePermission[] {
            return this.rolePermissions;
        },
        hasPermission(state): (permission: string) => boolean {
            return (permission: string) => {
                if (import.meta.env.DEV) {
                    console.warn(`User has elevated privileges ("${permission}") because you are running this in development environment`);
                    return true;
                }
                if (state.currentRoleId == null) { return false }
                return state.rolePermissions.some((r) => r.roleId == state.currentRoleId && r.permission == permission && r.allowed);
            }
        },
        // Users with "admin" or "show-all" may filter data of all locations
        canSeeAllLocations(): boolean {
            return this.hasPermission('admin') || this.hasPermission('show-all');
        }
    },
    actions: {
        patchRolePermissions(newRolePermissions: RolePermission[]) {
            this.$patch(state => {
                newRolePermissions.forEach(newRolePermission => {
                    const newRolePermissionObj = new RolePermission(newRolePermission);
                    const existing = state.rolePermissions.find(a => a.id === newRolePermissionObj.id);
                    if (existing) {
                        Object.assign(existing, newRolePermissionObj);
                    } else {
                        state.rolePermissions.push(newRolePermissionObj);
                    }
                })
            })
        }
    }
})
