import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import POS from './components/sales/POS';
import SalesHistory from './components/sales/SalesHistory';
import Orders from './components/sales/Orders';
import Products from './components/inventory/Products';
import Inventory from './components/inventory/Inventory';
import Customers from './components/customers/Customers';
import Settings from './components/settings/Settings';

const App = () => {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [isSidebarOpen, setIsSidebarOpen] = useState(window.innerWidth > 1024);
    const [isDarkMode, setIsDarkMode] = useState(localStorage.getItem('theme') === 'dark');

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
        localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    }, [isDarkMode]);

    const renderContent = () => {
        switch (activeTab) {
            case 'dashboard': return <Dashboard />;
            case 'sales': return <POS />;
            case 'history': return <SalesHistory />;
            case 'orders': return <Orders />;
            case 'products': return <Products />;
            case 'inventory': return <Inventory />;
            case 'customers': return <Customers />;
            case 'settings': return <Settings />;
            default: return <Dashboard />;
        }
    };

    return (
        <div className="app">
            <Sidebar
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                isOpen={isSidebarOpen}
                setIsOpen={setIsSidebarOpen}
            />

            <main className="app-main">
                <Header
                    activeTab={activeTab}
                    isSidebarOpen={isSidebarOpen}
                    setSidebarOpen={setIsSidebarOpen}
                    isDarkMode={isDarkMode}
                    setIsDarkMode={setIsDarkMode}
                />

                <div className="app-content animate-page-entry">
                    {renderContent()}
                </div>
            </main>
        </div>
    );
};

export default App;
