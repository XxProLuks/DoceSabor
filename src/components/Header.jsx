import React from 'react';
import Icon from './Icon';

const Header = ({ activeTab, isSidebarOpen, setSidebarOpen, isDarkMode, setIsDarkMode }) => {
    const tabTitles = {
        dashboard: 'Painel Geral',
        sales: 'Vendas PDV',
        history: 'Histórico',
        orders: 'Encomendas',
        products: 'Produtos',
        inventory: 'Estoque',
        customers: 'Clientes',
        settings: 'Configurações'
    };

    return (
        <header className="app-header">
            <div className="header-content" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                <div className="header-left" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    {!isSidebarOpen && (
                        <button className="btn-icon mobile-hide" onClick={() => setSidebarOpen(true)}>
                            <Icon name="menu" size={24} />
                        </button>
                    )}
                    <h2 className="header-title" style={{ margin: 0, fontSize: '1.25rem' }}>{tabTitles[activeTab] || 'Doce Sabor'}</h2>
                </div>

                <div className="header-right" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <button
                        className="btn-icon hover-glow"
                        onClick={() => setIsDarkMode(!isDarkMode)}
                        title={isDarkMode ? 'Modo Claro' : 'Modo Escuro'}
                    >
                        <Icon name={isDarkMode ? 'sun' : 'moon'} size={20} />
                    </button>

                    <button className="btn-icon pulse-soft">
                        <Icon name="bell" size={20} />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
