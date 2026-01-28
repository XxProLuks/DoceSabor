import React, { useState, useEffect, useMemo } from 'react';
import Icon from '../Icon';
import { formatCurrency } from '../../utils/formatters';
import db from '../../lib/db';
import { toast } from 'react-hot-toast';

const POS = () => {
    const [products, setProducts] = useState([]);
    const [cart, setCart] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);

    useEffect(() => {
        const loadProducts = async () => {
            const allProducts = await db.products.toArray();
            setProducts(allProducts);
        };
        loadProducts();
    }, []);

    const filteredProducts = useMemo(() => {
        return products.filter(p =>
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.category.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [products, searchTerm]);

    const addToCart = (product) => {
        const existing = cart.find(item => item.id === product.id);
        const currentQty = existing ? existing.quantity : 0;

        if (product.stock <= currentQty) {
            toast.error('Estoque insuficiente!');
            return;
        }

        setCart(prev => {
            if (existing) {
                return prev.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prev, { ...product, quantity: 1 }];
        });
    };

    const removeFromCart = (productId) => {
        setCart(prev => prev.filter(item => item.id !== productId));
    };

    const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const handleCheckout = async () => {
        if (cart.length === 0) return;
        setIsProcessing(true);
        try {
            await db.transaction('rw', db.products, db.sales, async () => {
                // 1. Create Sale Record
                const sale = {
                    date: new Date().toISOString(),
                    total: cartTotal,
                    quantity: cart.reduce((sum, item) => sum + item.quantity, 0),
                    items: cart.map(item => ({
                        id: item.id,
                        name: item.name,
                        quantity: item.quantity,
                        price: item.price
                    })),
                    customerName: 'Balcão'
                };
                await db.sales.add(sale);

                // 2. Update Stock
                for (const item of cart) {
                    const product = await db.products.get(item.id);
                    if (product) {
                        await db.products.update(item.id, {
                            stock: Math.max(0, product.stock - item.quantity)
                        });
                    }
                }
            });

            toast.success('Venda realizada com sucesso!');
            setCart([]);
            // Reload products to reflect stock changes
            const allProducts = await db.products.toArray();
            setProducts(allProducts);
        } catch (error) {
            console.error('Erro ao processar venda:', error);
            toast.error('Erro ao processar venda');
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="view-container">
            <div className="pos-layout" style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '2rem' }}>
                <div className="products-selection">
                    <div className="search-bar mb-4">
                        <input
                            type="text"
                            className="form-input"
                            placeholder="Buscar produto..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="product-grid">
                        {filteredProducts.map(product => (
                            <div key={product.id} className="product-card hover-float" onClick={() => addToCart(product)}>
                                <div className="product-card-content">
                                    <h4>{product.name}</h4>
                                    <div className="product-price">{formatCurrency(product.price)}</div>
                                    <div className={`product-stock ${product.stock <= 5 ? 'text-danger' : ''}`}>
                                        {product.stock} em estoque
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="cart-section">
                    <div className="dashboard-card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                        <div className="form-header" style={{ marginBottom: '1rem' }}>
                            <h3>Carrinho</h3>
                        </div>

                        <div className="cart-items" style={{ flex: 1, overflowY: 'auto', marginBottom: '1rem' }}>
                            {cart.length === 0 ? (
                                <p className="text-muted text-center py-4">Carrinho vazio</p>
                            ) : (
                                <div className="cart-list">
                                    {cart.map(item => (
                                        <div key={item.id} className="cart-item d-flex justify-content-between align-items-center py-2">
                                            <div>
                                                <div className="font-bold">{item.name}</div>
                                                <div className="text-muted small">{item.quantity} x {formatCurrency(item.price)}</div>
                                            </div>
                                            <div className="d-flex align-items-center gap-2">
                                                <span className="font-bold">{formatCurrency(item.price * item.quantity)}</span>
                                                <button
                                                    className="btn-icon text-danger"
                                                    onClick={(e) => { e.stopPropagation(); removeFromCart(item.id); }}
                                                >
                                                    <Icon name="trash" size={16} />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="cart-footer" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
                            <div className="d-flex justify-content-between mb-4">
                                <span className="font-bold text-lg">Total:</span>
                                <span className="font-bold text-lg text-primary">{formatCurrency(cartTotal)}</span>
                            </div>

                            <button
                                className="btn btn-primary w-full"
                                disabled={cart.length === 0 || isProcessing}
                                onClick={handleCheckout}
                            >
                                {isProcessing ? 'Processando...' : 'Finalizar Venda'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default POS;
