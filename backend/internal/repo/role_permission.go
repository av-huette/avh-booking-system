package repo

import (
	"context"
	"strconv"

	"github.com/av-huette/avh-booking-system/internal/database"
	"github.com/av-huette/avh-booking-system/internal/models"
	"github.com/jackc/pgx/v5"
)

// RolePermissionStore provides database operations for RolePermission entities.
type RolePermissionStore struct {
	DB DBTx
}

// Get retrieves role permissions based on the provided query specification.
func (m *RolePermissionStore) Get(ctx context.Context, query *Query) ([]models.RolePermission, error) {
	stmt, args, err := buildSelectSQL(query)
	if err != nil {
		return nil, err
	}
	rows, err := m.DB.Query(ctx, stmt, args...)
	if err != nil {
		return nil, err
	}

	rolePermissions, err := pgx.CollectRows(rows, pgx.RowToStructByName[models.RolePermission])
	if err != nil {
		return nil, err
	}

	return rolePermissions, nil
}

// GetByID retrieves a role permission by its ID.
func (m *RolePermissionStore) GetByID(ctx context.Context, id int) (*models.RolePermission, error) {
	query := Query{Table: TableRolePermission, Filter: []Filter{{Column: "role_permission_id", Operator: Eq, Value: strconv.Itoa(id)}}}
	rolePermissions, err := m.Get(ctx, &query)
	if err != nil {
		return nil, err
	}
	if len(rolePermissions) == 0 {
		return nil, database.ErrNoRecord
	}
	return &rolePermissions[0], nil
}

// Insert adds a new role permission to the database.
func (m *RolePermissionStore) Insert(ctx context.Context, r models.RolePermission) (int, error) {
	query := `
        INSERT INTO role_permission (role, permission, allowed)
        VALUES ($1, $2, $3)
        RETURNING role_permission_id`
	var id int
	err := m.DB.QueryRow(ctx, query, r.RoleID, r.Permission, r.Allowed).Scan(&id)
	return id, err
}

// Update modifies an existing role permission.
func (m *RolePermissionStore) Update(ctx context.Context, r models.RolePermission) (int, error) {
	query := `
        UPDATE role_permission
        SET role = $1, permission = $2, allowed = $3
        WHERE role_permission_id = $4
        RETURNING role_permission_id`
	var id int
	err := m.DB.QueryRow(ctx, query, r.RoleID, r.Permission, r.Allowed, r.ID).Scan(&id)
	return id, err
}

// Delete removes a role permission by ID.
func (m *RolePermissionStore) Delete(ctx context.Context, id int) (int, error) {
	query := `DELETE FROM role_permission WHERE role_permission_id = $1 RETURNING role_permission_id`
	err := m.DB.QueryRow(ctx, query, id).Scan(&id)
	return id, err
}
