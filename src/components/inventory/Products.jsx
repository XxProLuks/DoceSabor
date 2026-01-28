import React, { useState, useEffect } from 'react';
import Icon from '../Icon';
import db from '../../lib/db';
import { formatCurrency } from '../../utils/formatters';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);

    useEffect(() => {
        const loadProducts = async () => {
            const allProducts = await db.products.toArray();
            setProducts(allProducts);
        };
        loadProducts();
    }, []);

    const handleDelete = async (id) => {
        if (confirm('Excluir este produto?')) {
            await db.products.delete(id);
            setProducts(prev => prev.filter(p => p.id !== id));
        }
    };

    return (
        <div className="view-container">
            <div className="view-header mb-6 d-flex justify-content-between align-items-center">
                <h2 className="view-title">Produtos</h2>
                <button className="btn btn-primary" onClick={() => { setEditingProduct(null); setShowModal(true); }}>
                    <Icon name="plus" size={18} className="mr-2" /> Novo Produto
                </button>
            </div>

            <div className="product-grid">
                {products.map(product => (
                    <div key={product.id} className="product-card hover-float">
                        <div className="product-card-badge" style={{ background: 'var(--color-primary)', color: 'white' }}>
                            {product.category}
                        </div>
                        <div className="product-card-content">
                            <h3 className="product-card-title">{product.name}</h3>
                            <div className="product-card-price">{formatCurrency(product.price)}</div>
                            <div className={`product-card-stock ${product.stock <= 5 ? 'text-danger' : ''}`}>
                                Estoque: {product.stock}
                            </div>
                        </div>
                        <div className="product-card-actions">
                            <button className="btn btn-outline-primary" style={{ flex: 1 }} onClick={() => { setEditingProduct(product); setShowModal(true); }}>
                                <Icon name="edit" size={16} />
                            </button>
                            <button className="btn btn-outline-danger" style={{ flex: 1 }} onClick={() => handleDelete(product.id)}>
                                <Icon name="trash" size={16} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Products;
