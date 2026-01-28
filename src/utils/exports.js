import { toast } from 'react-hot-toast';

export const exportToPDF = async (data, options = {}) => {
    const {
        title = 'Relatório de Vendas',
        subtitle = '',
        filename = 'relatorio',
        columns = [],
        totals = null
    } = options;

    try {
        const { jsPDF } = window.jspdf;
        if (!jsPDF) throw new Error('jsPDF not loaded');
        const doc = new jsPDF('p', 'mm', 'a4');

        doc.setFillColor(109, 7, 26);
        doc.rect(0, 0, 210, 40, 'F');

        doc.setTextColor(255, 255, 255);
        doc.setFontSize(22);
        doc.setFont('helvetica', 'bold');
        doc.text(title, 15, 20);

        if (subtitle) {
            doc.setFontSize(11);
            doc.setFont('helvetica', 'normal');
            doc.text(subtitle, 15, 30);
        }

        doc.setFontSize(10);
        doc.text(`Gerado em: ${new Date().toLocaleString('pt-BR')}`, 195, 20, { align: 'right' });

        doc.setTextColor(0, 0, 0);

        if (data.length > 0 && columns.length > 0) {
            doc.autoTable({
                startY: 50,
                head: [columns.map(c => c.header)],
                body: data.map(row => columns.map(c => {
                    const value = c.accessor ? row[c.accessor] : '';
                    return c.format ? c.format(value, row) : value;
                })),
                styles: {
                    fontSize: 9,
                    cellPadding: 4,
                    lineColor: [200, 200, 200],
                    lineWidth: 0.1
                },
                headStyles: {
                    fillColor: [109, 7, 26],
                    textColor: [255, 255, 255],
                    fontStyle: 'bold',
                    halign: 'center'
                },
                alternateRowStyles: {
                    fillColor: [250, 245, 245]
                },
                columnStyles: columns.reduce((acc, col, i) => {
                    if (col.align) acc[i] = { halign: col.align };
                    return acc;
                }, {})
            });
        }

        if (totals) {
            const finalY = doc.lastAutoTable?.finalY || 50;
            doc.setFillColor(245, 245, 245);
            doc.rect(10, finalY + 5, 190, 30, 'F');

            doc.setFontSize(11);
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(109, 7, 26);
            doc.text('RESUMO', 15, finalY + 15);

            doc.setFont('helvetica', 'normal');
            doc.setTextColor(60, 60, 60);
            let xPos = 50;
            Object.entries(totals).forEach(([key, value]) => {
                doc.setFont('helvetica', 'normal');
                doc.text(`${key}:`, xPos, finalY + 15);
                doc.setFont('helvetica', 'bold');
                doc.text(value, xPos, finalY + 23);
                xPos += 45;
            });
        }

        const pageCount = doc.internal.getNumberOfPages();
        for (let i = 1; i <= pageCount; i++) {
            doc.setPage(i);
            doc.setFontSize(8);
            doc.setTextColor(150, 150, 150);
            doc.text(`DoceSabor - Página ${i} de ${pageCount}`, 105, 290, { align: 'center' });
        }

        doc.save(`${filename}_${new Date().toISOString().split('T')[0]}.pdf`);
        toast.success('PDF gerado com sucesso!');
        return true;
    } catch (error) {
        console.error('Erro ao gerar PDF:', error);
        toast.error('Erro ao gerar PDF');
        return false;
    }
};

export const exportToExcel = async (data, options = {}) => {
    const {
        filename = 'relatorio',
        sheetName = 'Dados',
        columns = [],
    } = options;

    try {
        const { utils, writeFile } = window.XLSX;
        if (!utils) throw new Error('XLSX not loaded');

        const excelData = data.map(row => {
            const obj = {};
            columns.forEach(c => {
                const value = c.accessor ? row[c.accessor] : '';
                obj[c.header] = c.format ? c.format(value, row) : value;
            });
            return obj;
        });

        const worksheet = utils.json_to_sheet(excelData);
        const workbook = utils.book_new();
        utils.book_append_sheet(workbook, worksheet, sheetName);

        writeFile(workbook, `${filename}_${new Date().toISOString().split('T')[0]}.xlsx`);
        toast.success('Excel gerado com sucesso!');
        return true;
    } catch (error) {
        console.error('Erro ao gerar Excel:', error);
        toast.error('Erro ao gerar Excel');
        return false;
    }
};

export const exportSalesReport = async (sales, filter = 'all', format = 'pdf') => {
    const columns = [
        { header: 'Data', accessor: 'date', format: (v) => new Date(v).toLocaleDateString() },
        { header: 'Cliente', accessor: 'customerName' },
        { header: 'Itens', accessor: 'quantity' },
        { header: 'Total', accessor: 'total', format: (v) => `R$ ${v.toFixed(2)}` }
    ];

    if (format === 'pdf') {
        return exportToPDF(sales, { title: 'Histórico de Vendas', columns, filename: 'vendas' });
    } else {
        return exportToExcel(sales, { sheetName: 'Vendas', columns, filename: 'vendas' });
    }
};
