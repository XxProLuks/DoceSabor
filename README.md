# Doce Sabor App 🍰

Sistema PWA (Progressive Web App) para controle de vendas, estoque e gestão de clientes para confeitarias e pequenos negócios.

## 🚀 Funcionalidades

- **Vendas & PDV**: Registro rápido de vendas com suporte a múltiplos produtos e pagamentos.
- **Gestão de Estoque**: Controle de produtos acabados e matérias-primas com alertas de estoque baixo.
- **Clientes & Fidelidade**: Cadastro de clientes com histórico de compras e programa de pontos automático.
- **Encomendas**: Gestão de pedidos futuros com calendário de entregas.
- **Fluxo de Caixa**: Registro de entradas e saídas, incluindo parcelamentos e fechamento de caixa.
- **Catálogo Digital**: Página pública para clientes visualizarem produtos e fazerem pedidos via WhatsApp.
- **Monitoramento & Diagnóstico**: Sistema interno de logs de erro (`ErrorMonitor`) para suporte técnico.
- **Segurança de Dados**: Backup automático diário em IndexedDB e exportação manual (JSON/Excel).

## 🛠️ Tecnologias

- **Frontend**: React.js, Vanilla CSS, Lucide Icons.
- **Persistência**: IndexedDB (via Dexie.js) para funcionamento 100% offline.
- **Sincronização**: Firebase Firestore (opcional).
- **Relatórios**: Chart.js (gráficos), jsPDF (recibos), SheetJS (Excel).
- **PWA**: Service Workers para suporte offline e instalação como aplicativo.

## 📦 Como Instalar

1. Clone o repositório:
   ```bash
   git clone https://github.com/usuario/docesabor-app.git
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
4. Para deploy no Firebase:
   ```bash
   firebase deploy
   ```

## 🛡️ Monitoramento e Suporte

O sistema utiliza um `ErrorMonitor` global. Para verificar logs técnicos:
1. Vá em **Configurações > Monitor de Sistema**.
2. Ou abra o console do navegador (F12) e digite: `ErrorMonitor.getErrors()`.

## 💾 Backup

- **Manual**: Em Configurações, utilize "Exportar JSON" ou "Backup Completo (v2)".
- **Automático**: O sistema realiza um backup a cada 24 horas no armazenamento local.

---
*Desenvolvido para Confeitarias Criativas*
