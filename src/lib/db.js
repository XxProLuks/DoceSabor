import Dexie from 'dexie';

const db = new Dexie('DoceSaborDB');

db.version(1).stores({
    products: 'id, name, category, price, stock',
    customers: 'id, name, phone, email',
    sales: 'id, date, customerId, total, status',
    orders: 'id, date, customerId, total, status, deliveryDate',
    settings: 'id, key, value',
    syncQueue: 'id, type, data, timestamp'
});

export default db;
