package models

// RolePermission represents a permission granted or denied to a role.
type RolePermission struct {
	ID         int    `json:"id" db:"role_permission_id"`
	RoleID     int    `json:"roleId" db:"role"`
	Permission string `json:"permission" db:"permission"`
	Allowed    bool   `json:"allowed" db:"allowed"`
}

// CreateRolePermission creates a new RolePermission entry for the given role.
func CreateRolePermission(roleID int, permission string, allowed bool) RolePermission {
	return RolePermission{RoleID: roleID, Permission: permission, Allowed: allowed}
}
