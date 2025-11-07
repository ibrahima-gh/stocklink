import { addWarehouse, addLocation, editLocation, getWarehouseLocations } from '../../src/services/warehouseService';

describe('warehouseService', () => {
  it('crée et met à jour une localisation', async () => {
    const warehouse = await addWarehouse({
      name: 'Entrepôt Test',
      address: '12 rue du Test',
    });

    const location = await addLocation(warehouse.id, {
      name: 'Zone A',
      description: 'Stock frais',
    });

    const updated = await editLocation(warehouse.id, {
      locationId: location.id,
      name: 'Zone A1',
    });

    expect(updated.name).toBe('Zone A1');

    const locations = await getWarehouseLocations(warehouse.id);
    expect(locations).toHaveLength(1);
    expect(locations[0].name).toBe('Zone A1');
  });
});

