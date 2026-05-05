import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export const exportToPDF = async (elementId, cityName) => {
  const element = document.getElementById(elementId);
  if (!element) return;

  try {
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#0f172a',
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = canvas.width;
    const imgHeight = canvas.height;
    const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
    const imgX = (pdfWidth - imgWidth * ratio) / 2;

    // Header
    pdf.setFillColor(15, 23, 42);
    pdf.rect(0, 0, pdfWidth, 20, 'F');
    pdf.setTextColor(99, 179, 237);
    pdf.setFontSize(16);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Weather Dashboard Report', pdfWidth / 2, 13, { align: 'center' });

    // Timestamp & location
    pdf.setTextColor(148, 163, 184);
    pdf.setFontSize(9);
    pdf.setFont('helvetica', 'normal');
    pdf.text(`Location: ${cityName}`, 10, 26);
    pdf.text(`Generated: ${new Date().toLocaleString()}`, pdfWidth - 10, 26, { align: 'right' });

    // Dashboard image
    pdf.addImage(imgData, 'PNG', imgX, 30, imgWidth * ratio, Math.min(imgHeight * ratio, pdfHeight - 40));

    pdf.save(`weather-report-${cityName.replace(/\s+/g, '-').toLowerCase()}.pdf`);
    return true;
  } catch (error) {
    console.error('PDF export failed:', error);
    return false;
  }
};
