import { Order } from './types';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export function downloadReport(orders: Order[], period: string, filename: string): void {
  const doc = new jsPDF();
  
  // Header
  doc.setFontSize(20);
  doc.setTextColor(0, 102, 204);
  doc.text('MonaSoap', 14, 22);
  
  doc.setFontSize(14);
  doc.setTextColor(51, 51, 51);
  doc.text('Sales Report', 14, 32);
  
  doc.setFontSize(10);
  doc.setTextColor(102, 102, 102);
  doc.text(`Period: ${period}`, 14, 40);
  doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 46);

  // Table data
  const tableData = orders.map(order => {
    const date = new Date(order.created_at);
    const formattedDateTime = date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
    
    return [
      order.id,
      order.customer_name,
      order.customer_phone || '-',
      order.product_name,
      order.quantity.toString(),
      `Tsh ${order.total_amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      order.status,
      formattedDateTime,
    ];
  });

  // Generate table
  autoTable(doc, {
    startY: 54,
    head: [['Order ID', 'Customer', 'Phone', 'Product', 'Qty', 'Amount (Tsh)', 'Status', 'Date & Time']],
    body: tableData,
    headStyles: { 
      fillColor: [0, 102, 204],
      textColor: 255,
      fontSize: 8,
      fontStyle: 'bold'
    },
    bodyStyles: { 
      fontSize: 7,
      textColor: [51, 51, 51]
    },
    alternateRowStyles: { 
      fillColor: [245, 247, 250] 
    },
    margin: { left: 14, right: 14 },
    styles: { 
      cellPadding: 3,
      overflow: 'linebreak'
    },
    columnStyles: {
      0: { cellWidth: 20 },
      1: { cellWidth: 28 },
      2: { cellWidth: 24 },
      3: { cellWidth: 28 },
      4: { cellWidth: 12 },
      5: { cellWidth: 25 },
      6: { cellWidth: 20 },
      7: { cellWidth: 32 },
    }
  });

  // Summary section
  const totalAmount = orders.reduce((sum, o) => sum + o.total_amount, 0);
  const finalY = (doc as any).lastAutoTable.finalY || 100;
  
  doc.setFontSize(10);
  doc.setTextColor(51, 51, 51);
  doc.text(`Total Orders: ${orders.length}`, 14, finalY + 12);
  doc.setFontSize(12);
  doc.setTextColor(0, 102, 204);
  doc.text(`Total Amount: Tsh ${totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, 14, finalY + 20);

  // Save
  doc.save(`${filename}_${new Date().toISOString().split('T')[0]}.pdf`);
}