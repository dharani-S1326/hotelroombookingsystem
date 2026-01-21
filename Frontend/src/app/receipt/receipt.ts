import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DatePipe } from '@angular/common';
import { CurrencyPipe } from '@angular/common';



@Component({
  selector: 'app-receipt',
  standalone: true,
  imports: [DatePipe, CurrencyPipe],
  templateUrl: './receipt.html',
  styleUrl: './receipt.css'
})
export class Receipt implements OnInit {
  receipt: any;

  constructor(private route: ActivatedRoute) { }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.receipt = JSON.parse(params['data']);
    });
  }
  async downloadPDF() {
    const jsPDF = (await import('jspdf')).default;
    const autoTable = (await import('jspdf-autotable')).default;
    const doc = new jsPDF();


    doc.setFontSize(18);
    doc.text('Booking Receipt', 14, 20);


    autoTable(doc, {
      startY: 30,
      head: [['Field', 'Value']],
      body: [
        ['User Name', this.receipt.userName || 'N/A'],
        ['Room ID', this.receipt.roomId],
        ['Room Name', this.receipt.roomName || 'N/A'],
        ['Check-In', new Date(this.receipt.checkInDate).toLocaleDateString()],
        ['Check-Out', new Date(this.receipt.checkOutDate).toLocaleDateString()],
        ['Total Cost', `$${this.receipt.totalCost}`],
      ],
    });


    doc.setFontSize(10);
    doc.text('Thank you for booking with us!', 14, doc.internal.pageSize.height - 10);


    doc.save(`receipt_${this.receipt.id}.pdf`);
  }

}
