import {defineStore} from 'pinia'
import {Right} from '../composables/rights'

export const useRightsStore = defineStore('rights', {
    state: () => {
        return {
            rights: [] as Right[],
            // ToDo: Set the role of the logged in user, as soon as the payload of the "auth" message is defined
            currentRoleId: null as number | null
        }
    },
    getters: {
        all(): Right[] {
            return this.rights;
        },
        hasPermission(state): (permission: string) => boolean {
            return (permission: string) => {
                if (import.meta.env.DEV) {
                    console.warn(`User has elevated privileges ("${permission}") because you are running this in development environment`);
                    return true;
                }
                if (state.currentRoleId == null) { return false }
                return state.rights.some((r) => r.roleId == state.currentRoleId && r.permission == permission && r.allowed);
            }
        },
        // Users with "admin" or "show-all" may filter data of all locations
        canSeeAllLocations(): boolean {
            return this.hasPermission('admin') || this.hasPermission('show-all');
        }
    },
    actions: {
        patchRights(newRights: Right[]) {
            this.$patch(state => {
                newRights.forEach(newRight => {
                    const newRightObj = new Right(newRight);
                    const existing = state.rights.find(a => a.id === newRightObj.id);
                    if (existing) {
                        Object.assign(existing, newRightObj);
                    } else {
                        state.rights.push(newRightObj);
                    }
                })
            })
        }
    }
})
