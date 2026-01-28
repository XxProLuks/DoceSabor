import React, { useState, useEffect } from 'react';
import Icon from '../Icon';
import db from '../../lib/db';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { exportSalesReport } from '../../utils/exports';

const SalesHistory = () => {
    const [sales, setSales] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadSales = async () => {
            const allSales = await db.sales.orderBy('date').reverse().toArray();
            setSales(allSales);
            setLoading(false);
        };
        loadSales();
    }, []);

    const handleDelete = async (id) => {
        if (confirm('Deseja realmente excluir esta venda?')) {
            await db.sales.delete(id);
            setSales(prev => prev.filter(s => s.id !== id));
        }
    };

    return (
        <div className="view-container">
            <div className="view-header mb-6 d-flex justify-content-between align-items-center">
                <div>
                    <h2 className="view-title">Histórico de Vendas</h2>
                    <p className="text-muted small">Veja todas as transações realizadas.</p>
                </div>
                <div className="view-actions d-flex gap-2">
                    <button className="btn btn-outline-primary" onClick={() => exportSalesReport(sales, 'all', 'pdf')}>
                        <Icon name="download" size={18} /> PDF
                    </button>
                    <button className="btn btn-outline-primary" onClick={() => exportSalesReport(sales, 'all', 'excel')}>
                        <Icon name="fileText" size={18} /> Excel
                    </button>
                </div>
            </div>

            <div className="sales-table bg-card rounded-xl shadow-sm">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Data</th>
                            <th>Cliente</th>
                            <th>Itens</th>
                            <th>Total</th>
                            <th style={{ textAlign: 'center' }}>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan="5" style={{ textAlign: 'center', padding: '2rem' }}>Carregando...</td></tr>
                        ) : sales.length === 0 ? (
                            <tr><td colSpan="5" style={{ textAlign: 'center', padding: '2rem' }}>Nenhuma venda encontrada</td></tr>
                        ) : sales.map(sale => (
                            <tr key={sale.id}>
                                <td>{formatDate(sale.date)}</td>
                                <td>{sale.customerName || 'Balcão'}</td>
                                <td><span className="badge badge-secondary">{sale.quantity || 0} itens</span></td>
                                <td><span className="text-primary font-bold">{formatCurrency(sale.total)}</span></td>
                                <td>
                                    <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem' }}>
                                        <button className="btn-icon text-danger" onClick={() => handleDelete(sale.id)}>
                                            <Icon name="trash" size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default SalesHistory;
