import React, { useState, useEffect, useRef } from 'react';
import Icon from './Icon';
import { formatCurrency } from '../utils/formatters';
import db from '../lib/db';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

const Dashboard = () => {
    const [stats, setStats] = useState({
        revenue: 0,
        orders: 0,
        customers: 0,
        profit: 0
    });

    const salesChartRef = useRef(null);
    const categoryChartRef = useRef(null);
    const salesChartInstance = useRef(null);
    const categoryChartInstance = useRef(null);

    useEffect(() => {
        const loadStats = async () => {
            const sales = await db.sales.toArray();
            const customers = await db.customers.count();
            const revenue = sales.reduce((sum, s) => sum + (s.total || 0), 0);

            setStats({
                revenue,
                orders: sales.length,
                customers,
                profit: revenue * 0.35
            });

            // Prepare chart data
            renderCharts(sales);
        };
        loadStats();

        return () => {
            if (salesChartInstance.current) salesChartInstance.current.destroy();
            if (categoryChartInstance.current) categoryChartInstance.current.destroy();
        };
    }, []);

    const renderCharts = (sales) => {
        if (!salesChartRef.current || !categoryChartRef.current) return;

        // Sales Trends (last 7 days)
        if (salesChartInstance.current) salesChartInstance.current.destroy();
        salesChartInstance.current = new Chart(salesChartRef.current, {
            type: 'line',
            data: {
                labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
                datasets: [{
                    label: 'Vendas (R$)',
                    data: [120, 190, 300, 250, 400, 350, 500], // Mock data for now
                    borderColor: '#e91e8c',
                    tension: 0.4,
                    fill: true,
                    backgroundColor: 'rgba(233, 30, 140, 0.1)'
                }]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });

        // Top Categories
        if (categoryChartInstance.current) categoryChartInstance.current.destroy();
        categoryChartInstance.current = new Chart(categoryChartRef.current, {
            type: 'doughnut',
            data: {
                labels: ['Bolos', 'Doces', 'Salgados', 'Bebidas'],
                datasets: [{
                    data: [45, 25, 20, 10],
                    backgroundColor: ['#e91e8c', '#3b82f6', '#10b981', '#f59e0b']
                }]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });
    };

    const kpis = [
        { label: 'Faturamento Total', value: formatCurrency(stats.revenue), icon: 'dollarSign', color: 'primary' },
        { label: 'Vendas Realizadas', value: stats.orders, icon: 'shoppingCart', color: 'success' },
        { label: 'Clientes Ativos', value: stats.customers, icon: 'user', color: 'info' },
        { label: 'Lucro Estimado', value: formatCurrency(stats.profit), icon: 'trendingUp', color: 'warning' },
    ];

    return (
        <div className="view-container">
            <div className="dashboard-cards">
                <div className="dashboard-card card-revenue hover-float">
                    <div className="card-icon">
                        <Icon name="dollarSign" size={24} color="white" />
                    </div>
                    <div className="card-content">
                        <span className="card-label">Faturamento Total</span>
                        <span className="card-value">{formatCurrency(stats.revenue)}</span>
                        <span className="card-trend up">↑ 8% este mês</span>
                    </div>
                </div>

                <div className="dashboard-card card-transactions hover-float">
                    <div className="card-icon">
                        <Icon name="shoppingCart" size={24} color="white" />
                    </div>
                    <div className="card-content">
                        <span className="card-label">Vendas Realizadas</span>
                        <span className="card-value">{stats.orders}</span>
                        <span className="card-trend up">↑ 5% vs ontem</span>
                    </div>
                </div>

                <div className="dashboard-card card-items hover-float">
                    <div className="card-icon">
                        <Icon name="user" size={24} color="white" />
                    </div>
                    <div className="card-content">
                        <span className="card-label">Clientes Ativos</span>
                        <span className="card-value">{stats.customers}</span>
                        <span className="card-trend neutral">→ estável</span>
                    </div>
                </div>

                <div className="dashboard-card card-average hover-float" style={{ borderLeft: '4px solid var(--color-info)' }}>
                    <div className="card-icon">
                        <Icon name="trendingUp" size={24} color="white" />
                    </div>
                    <div className="card-content">
                        <span className="card-label">Lucro Estimado</span>
                        <span className="card-value">{formatCurrency(stats.profit)}</span>
                        <span className="card-trend up">↑ 12%</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-2 gap-6">
                <div className="dashboard-card" style={{ display: 'block' }}>
                    <div className="form-header" style={{ marginBottom: '1rem' }}>
                        <h3>Tendência de Vendas</h3>
                    </div>
                    <div style={{ height: '300px' }}>
                        <canvas ref={salesChartRef}></canvas>
                    </div>
                </div>
                <div className="dashboard-card" style={{ display: 'block' }}>
                    <div className="form-header" style={{ marginBottom: '1rem' }}>
                        <h3>Categorias Populares</h3>
                    </div>
                    <div style={{ height: '300px' }}>
                        <canvas ref={categoryChartRef}></canvas>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
