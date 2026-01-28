import React, { useState, useEffect } from 'react';
import Icon from '../Icon';
import db from '../../lib/db';

const Customers = () => {
    const [customers, setCustomers] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const loadCustomers = async () => {
            const allCustomers = await db.customers.toArray();
            setCustomers(allCustomers);
        };
        loadCustomers();
    }, []);

    const filteredCustomers = customers.filter(c =>
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.phone?.includes(searchTerm)
    );

    return (
        <div className="view-container">
            <div className="view-header mb-6 d-flex justify-content-between align-items-center">
                <h2 className="view-title">Clientes</h2>
                <button className="btn btn-primary">
                    <Icon name="plus" size={18} className="mr-2" /> Novo Cliente
                </button>
            </div>

            <div className="search-bar mb-6">
                <div className="input-group">
                    <span className="input-icon"><Icon name="search" size={20} /></span>
                    <input
                        type="text"
                        className="form-input"
                        placeholder="Buscar por nome ou telefone..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="dashboard-cards" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
                {filteredCustomers.map(customer => (
                    <div key={customer.id} className="dashboard-card hover-float" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                            <div className="user-avatar" style={{ width: '48px', height: '48px', borderRadius: '12px', fontSize: '1.25rem' }}>
                                {customer.name.charAt(0).toUpperCase()}
                            </div>
                            <div style={{ flex: 1 }}>
                                <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{customer.name}</h3>
                                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{customer.phone || 'Sem telefone'}</div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1rem', borderTop: '1px solid var(--border-light)' }}>
                            <div className="badge" style={{ background: 'var(--bg-tertiary)', color: 'var(--text-secondary)' }}>
                                {customer.salesCount || 0} Compras
                            </div>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button className="btn-icon"><Icon name="edit" size={16} /></button>
                                <button className="btn-icon" style={{ color: 'var(--color-success)' }}><Icon name="share" size={16} /></button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Customers;
