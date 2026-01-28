import React, { useState, useEffect } from 'react';
import Icon from '../Icon';
import db from '../../lib/db';
import { formatCurrency, formatDate } from '../../utils/formatters';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadOrders = async () => {
            const allOrders = await db.orders.orderBy('deliveryDate').toArray();
            setOrders(allOrders);
            setLoading(false);
        };
        loadOrders();
    }, []);

    const getStatusColor = (status) => {
        switch (status) {
            case 'pending': return 'warning';
            case 'completed': return 'success';
            case 'cancelled': return 'danger';
            default: return 'primary';
        }
    };

    return (
        <div className="view-container">
            <div className="view-header mb-6 d-flex justify-content-between align-items-center">
                <div>
                    <h2 className="view-title">Encomendas</h2>
                    <p className="text-muted small">Controle e acompanhe as encomendas pendentes.</p>
                </div>
                <button className="btn btn-primary">
                    <Icon name="plus" size={18} /> Nova Encomenda
                </button>
            </div>

            <div className="orders-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
                {loading ? (
                    <div className="bg-card p-10 text-center text-muted rounded-xl" style={{ gridColumn: '1/-1' }}>Carregando...</div>
                ) : orders.length === 0 ? (
                    <div className="bg-card p-10 text-center text-muted rounded-xl" style={{ gridColumn: '1/-1' }}>Nenhuma encomenda pendente</div>
                ) : orders.map(order => (
                    <div key={order.id} className="order-card hover-float" style={{ borderLeft: `4px solid var(--color-${getStatusColor(order.status)})` }}>
                        <div className="d-flex justify-content-between mb-2">
                            <small className="text-muted">#{order.id.slice(-6).toUpperCase()}</small>
                            <span className={`badge badge-${getStatusColor(order.status)}`}>{order.status}</span>
                        </div>
                        <h3 className="h5 mb-2">{order.customerName || 'Cliente'}</h3>
                        <div className="text-muted small d-flex align-items-center gap-2">
                            <Icon name="calendar" size={14} /> Entrega: {formatDate(order.deliveryDate)}
                        </div>
                        <div className="d-flex justify-content-between align-items-center mt-4 pt-3" style={{ borderTop: '1px solid var(--border-color)' }}>
                            <span className="font-bold text-primary text-lg">{formatCurrency(order.total)}</span>
                            <div className="d-flex gap-2">
                                <button className="btn-icon"><Icon name="edit" size={16} /></button>
                                <button className="btn-icon text-success"><Icon name="check" size={16} /></button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Orders;
