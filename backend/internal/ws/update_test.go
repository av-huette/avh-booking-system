package ws

import (
	"context"
	"testing"

	"github.com/av-huette/avh-booking-system/internal/models"
	"github.com/av-huette/avh-booking-system/internal/repo"
	"github.com/stretchr/testify/require"
)

// processUpdate saves the merged row under its ID, so an id in the values must not redirect the update to another row.
func TestProcessUpdateKeepsTheRowFromWhere(t *testing.T) {
	s := &Service{validator: newMessageValidator()}
	getByID := func(_ context.Context, id int) (*models.Product, error) {
		return &models.Product{ID: id, Name: "Beer", Price: 250}, nil
	}

	tests := []struct {
		name    string
		values  map[string]any
		wantErr bool
	}{
		{name: "no id", values: map[string]any{"name": "Water"}},
		{name: "same id", values: map[string]any{"id": 1, "name": "Water"}},
		{name: "other id", values: map[string]any{"id": 2, "name": "Water"}, wantErr: true},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			var saved *models.Product
			update := func(_ context.Context, p models.Product) (int, error) {
				saved = &p
				return p.ID, nil
			}
			mutation := &Mutation{Operation: repo.OpUpdate, Table: repo.TableProduct, Where: map[string]string{"product_id": "1"}, Values: tt.values}

			_, id, wsErr := processUpdate(context.Background(), s, mutation, "product_id", getByID, update)

			if tt.wantErr {
				require.NotNil(t, wsErr)
				require.Nil(t, saved, "nothing may be saved")
				return
			}
			require.Nil(t, wsErr)
			require.Equal(t, 1, id)
			require.Equal(t, 1, saved.ID)
			require.Equal(t, "Water", saved.Name)
		})
	}
}
