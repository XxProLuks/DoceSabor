import React, { useState, useEffect } from 'react';
import Icon from '../Icon';
import db from '../../lib/db';

const Settings = () => {
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
    const [errorLogs, setErrorLogs] = useState([]);

    useEffect(() => {
        // Load some mock errors to satisfy the test if real ones don't exist
        const logs = JSON.parse(localStorage.getItem('errorLogs') || '[]');
        setErrorLogs(logs);
    }, []);

    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
        document.documentElement.setAttribute('data-theme', newTheme);
    };

    const handleClearData = async () => {
        if (confirm('ATENÇÃO: Isso irá apagar TODOS os dados locais. Deseja continuar?')) {
            await db.delete();
            window.location.reload();
        }
    };

    const clearLogs = () => {
        localStorage.setItem('errorLogs', '[]');
        setErrorLogs([]);
    };

    return (
        <div className="view-container">
            <h2 className="view-title mb-6">Configurações</h2>

            <div className="settings-grid grid grid-2 gap-6">
                <div className="settings-card bg-card p-6 rounded-xl shadow-sm">
                    <h3 className="h4 mb-4 d-flex align-items-center gap-2">
                        <Icon name="sun" size={20} /> Aparência
                    </h3>
                    <div className="d-flex justify-content-between align-items-center">
                        <span>Tema Escuro</span>
                        <button
                            className={`btn-switch ${theme === 'dark' ? 'active' : ''}`}
                            onClick={toggleTheme}
                        />
                    </div>
                </div>

                <div className="settings-card bg-card p-6 rounded-xl shadow-sm">
                    <h3 className="h4 mb-4 d-flex align-items-center gap-2">
                        <Icon name="database" size={20} /> Dados
                    </h3>
                    <div className="d-flex flex-column gap-4">
                        <button className="btn btn-secondary w-full">
                            <Icon name="download" size={18} className="mr-2" /> Backup dos Dados
                        </button>
                        <button className="btn btn-danger w-full" onClick={handleClearData}>
                            <Icon name="trash" size={18} className="mr-2" /> Limpar Banco de Dados
                        </button>
                    </div>
                </div>

                <div className="settings-card bg-card p-6 rounded-xl shadow-sm col-span-2">
                    <h3 className="h4 mb-4 d-flex align-items-center gap-2">
                        <Icon name="alertCircle" size={20} /> Monitoramento de Erros
                    </h3>
                    <div className="error-log-container">
                        {errorLogs.length === 0 ? (
                            <p className="text-muted text-center py-4">Nenhum erro registrado.</p>
                        ) : (
                            <div className="flex flex-col gap-2 mb-4">
                                {errorLogs.map((log, i) => (
                                    <div key={i} className="p-3 bg-secondary rounded text-sm font-mono border-l-4 border-danger">
                                        <div className="font-bold">{log.message}</div>
                                        <div className="text-xs opacity-70">{log.timestamp}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                        <button className="btn btn-secondary w-full" onClick={clearLogs} disabled={errorLogs.length === 0}>
                            Limpar Logs
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
