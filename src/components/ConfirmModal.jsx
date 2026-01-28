import React from 'react';
import Icon from './Icon';

const ConfirmModal = ({
    show,
    onClose,
    onConfirm,
    title = 'Confirmar',
    message = 'Tem certeza que deseja realizar esta ação?',
    confirmText = 'Confirmar',
    cancelText = 'Cancelar',
    type = 'danger'
}) => {
    if (!show) return null;

    const typeColors = {
        danger: 'var(--danger)',
        warning: 'var(--warning)',
        info: 'var(--primary)'
    };

    return (
        <div className="modal-overlay show" onClick={onClose}>
            <div className="modal-content animate-pop" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <h3>{title}</h3>
                    <button className="btn-close" onClick={onClose}>
                        <Icon name="x" size={20} />
                    </button>
                </div>
                <div className="modal-body py-4 text-center">
                    <div className="mb-4 d-flex justify-content-center">
                        <div style={{
                            width: '64px',
                            height: '64px',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            backgroundColor: `${typeColors[type]}15`,
                            color: typeColors[type]
                        }}>
                            <Icon name={type === 'danger' ? 'trash' : 'alertCircle'} size={32} />
                        </div>
                    </div>
                    <p>{message}</p>
                </div>
                <div className="modal-footer">
                    <button className="btn btn-ghost" onClick={onClose}>
                        {cancelText}
                    </button>
                    <button
                        className={`btn btn-${type}`}
                        onClick={() => {
                            onConfirm();
                            onClose();
                        }}
                    >
                        {confirmText}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmModal;
