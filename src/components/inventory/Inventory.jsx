import React, { useState, useEffect } from 'react';
import Icon from '../Icon';
import db from '../../lib/db';

const Inventory = () => {
    const [allocations, setAllocations] = useState([]);

    useEffect(() => {
        const loadAllocations = async () => {
            const allAllocations = await db.allocations?.toArray() || [];
            setAllocations(allAllocations);
        };
        loadAllocations();
    }, []);

    return (
        <div className="view-container">
            <div className="view-header mb-6">
                <h2 className="view-title">Estoque por Vendedor</h2>
                <p className="text-muted">Acompanhe e gerencie a distribuição de estoque em tempo real.</p>
            </div>

            <div className="allocation-list grid grid-1 gap-4">
                {allocations.length === 0 ? (
                    <div className="bg-card p-10 text-center text-muted rounded-xl">
                        Nenhuma alocação ativa no momento.
                    </div>
                ) : allocations.map(alloc => (
                    <div key={alloc.id} className="bg-card p-6 rounded-xl shadow-sm d-flex justify-content-between align-items-center">
                        <div>
                            <div className="font-bold text-lg">{alloc.sellerName}</div>
                            <div className="text-muted small">Data: {new Date(alloc.date).toLocaleDateString()}</div>
                        </div>
                        <div className="d-flex gap-4">
                            <div className="text-center">
                                <div className="text-muted small">Itens</div>
                                <div className="font-bold">{alloc.items.length}</div>
                            </div>
                            <div className="text-center">
                                <div className="text-muted small">Status</div>
                                <span className={`badge badge-${alloc.status === 'active' ? 'success' : 'secondary'}`}>
                                    {alloc.status}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Inventory;
