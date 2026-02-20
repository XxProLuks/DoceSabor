import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
    plugins: [
        react(),
        VitePWA({
            registerType: 'autoUpdate',
            includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'mask-icon.svg'],
            manifest: {
                name: 'DoceSabor App',
                short_name: 'DoceSabor',
                description: 'Sistema de controle de vendas DoceSabor',
                theme_color: '#6D071A',
                icons: [
                    {
                        src: 'logo-192x192.png',
                        sizes: '192x192',
                        type: 'image/png'
                    },
                    {
                        src: 'logo-512x512.png',
                        sizes: '512x512',
                        type: 'image/png'
                    }
                ]
            }
        })
    ],
    server: {
        port: 3000,
        host: true,
        strictPort: true,
        open: true,
        hmr: {
            clientPort: 3000
        }
    }
});
