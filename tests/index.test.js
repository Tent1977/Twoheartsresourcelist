const app = require('../src/index');

describe('index exports', () => {
  test('exposes the main pieces of the library', () => {
    expect(typeof app.ResourceList).toBe('function');
    expect(typeof app.validateResource).toBe('function');
    expect(typeof app.query).toBe('function');
    expect(typeof app.summary).toBe('function');
    expect(typeof app.Storage.load).toBe('function');
    expect(typeof app.Storage.save).toBe('function');
  });

  test('pieces work together through the entry point', () => {
    const list = new app.ResourceList();
    list.add({ name: 'City Food Bank', category: 'food' });
    list.add({ name: 'Riverside Shelter', category: 'shelter' });
    const found = app.query(list.getAll(), { keyword: 'food' });
    expect(found).toHaveLength(1);
    expect(app.summary(list.getAll()).total).toBe(2);
  });
});
