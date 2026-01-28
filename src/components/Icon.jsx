import React from 'react';
import { Icons } from '../constants/icons';

const Icon = ({ name, size = 20, color = 'currentColor', className = '' }) => {
    const iconSvg = Icons[name] || '';

    // Using dangerouslySetInnerHTML to render the SVG string from constants
    return (
        <span
            className={`icon ${className}`}
            style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: color
            }}
            dangerouslySetInnerHTML={{
                __html: iconSvg
                    .replace(/width="\d+"/, `width="${size}"`)
                    .replace(/height="\d+"/, `height="${size}"`)
            }}
        />
    );
};

export default Icon;
