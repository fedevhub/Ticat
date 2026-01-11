import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { TicketService, TicketDetail } from '../../core/ticket';

@Component({
  selector: 'app-ticket-detail',
  standalone: true,
  imports: [
    CommonModule,   // ⬅️ WAJIB (ngIf, ngFor, ngClass)
    DatePipe        // ⬅️ WAJIB (date pipe)
  ],
  templateUrl: './ticket-detail.html',
  styleUrls: ['./ticket-detail.css']
})
export class TicketDetailComponent implements OnInit {

  ticket: TicketDetail | null = null;
  loading = true;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private ticketService: TicketService
  ) {}

  ngOnInit(): void {
  console.log('TicketDetailComponent INIT');

  const idParam = this.route.snapshot.paramMap.get('id');
  const id = Number(idParam); 

  if (isNaN(id)) {
    console.error('ID tidak valid:', idParam);
    this.error = 'ID ticket tidak valid';
    return;
  }

  console.log('ID dari route:', id);
  this.loadTicket(id);
}



  loadTicket(id: number) {
  console.log('LOAD TICKET CALLED, ID =', id);

  this.ticketService.getTicketDetail(id).subscribe({
    next: (res: any) => {
      console.log('API RESPONSE:', res);
      console.log('TICKET DATA:', res.data);

      this.ticket = res.data;   // 
      this.loading = false;
    },
    error: (err) => {
      console.error('ERROR DETAIL:', err);
      this.loading = false;
    }
  });
}



  getStatusText(status?: number): string {
  switch (status) {
    case 1: return 'Open';
    case 2: return 'On Process';
    case 3: return 'Reject';
    case 4: return 'Close';
    default: return 'Unknown';
  }
}


  getStatusClass(status?: number): string {
  switch (status) {
    case 1: return 'status-open';
    case 2: return 'status-onprocess';
    case 3: return 'status-reject';
    case 4: return 'status-close';
    default: return '';
  }
}


  getCaptureUrl(fileName?: string | null): string {
    return fileName
      ? `http://192.168.5.200:60776/uploads/${fileName}`
      : '';
  }
}
