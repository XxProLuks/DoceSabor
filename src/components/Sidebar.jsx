import React from 'react';
import Icon from './Icon';

const Sidebar = ({ activeTab, setActiveTab, isOpen, setIsOpen }) => {
    const navGroups = [
        {
            label: 'Principal',
            items: [
                { id: 'dashboard', label: 'Dashboard', icon: 'home' },
                { id: 'sales', label: 'Vendas', icon: 'shoppingCart' },
            ]
        },
        {
            label: 'Operacional',
            items: [
                { id: 'history', label: 'Histórico', icon: 'history' },
                { id: 'orders', label: 'Encomendas', icon: 'truck', count: 3 },
                { id: 'customers', label: 'Clientes', icon: 'user' },
            ]
        },
        {
            label: 'Gestão',
            items: [
                { id: 'products', label: 'Produtos', icon: 'package' },
                { id: 'inventory', label: 'Estoque', icon: 'brick', count: '!' },
            ]
        },
        {
            label: 'Admin',
            items: [
                { id: 'settings', label: 'Ajustes', icon: 'settings' },
            ]
        }
    ];

    return (
        <aside className={`sidebar ${!isOpen ? 'collapsed' : ''}`}>
            <div className="sidebar-header">
                <div className="sidebar-logo">
                    <img src="/logo.png" alt="DoceSabor" />
                    <span>DoceSabor</span>
                </div>
            </div>

            <nav className="sidebar-nav">
                {navGroups.map((group) => (
                    <React.Fragment key={group.label}>
                        <div className="nav-group-label">{group.label}</div>
                        {group.items.map((item) => (
                            <button
                                key={item.id}
                                className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                                onClick={() => setActiveTab(item.id)}
                            >
                                <div className="nav-icon">
                                    <Icon name={item.icon} size={20} />
                                </div>
                                <span>{item.label}</span>
                                {item.count && <span className="nav-count">{item.count}</span>}
                            </button>
                        ))}
                    </React.Fragment>
                ))}
            </nav>

            <div className="sidebar-footer">
                <div className="user-profile-summary">
                    <div className="user-avatar">AS</div>
                    <div className="user-info">
                        <span className="user-name">Administrador</span>
                        <span className="user-role">Vendedor Master</span>
                    </div>
                </div>
            </div>

            <button className="sidebar-toggle-btn" onClick={() => setIsOpen(!isOpen)}>
                <Icon name={isOpen ? 'chevronLeft' : 'chevronRight'} size={16} />
            </button>
        </aside>
    );
};

export default Sidebar;
