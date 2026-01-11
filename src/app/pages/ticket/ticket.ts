import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TicketService, Ticket } from '../../core/ticket';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-ticket-list',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './ticket.html',
  styleUrls: ['./ticket.css'],
})
export class TicketListComponent implements OnInit {
  tickets: Ticket[] = [];
  filteredTickets: Ticket[] = [];
  loading = true;
  error: string | null = null;
  searchText = '';
  selectedStatus = '';

  constructor(private ticketService: TicketService, private router: Router) {}

  ngOnInit() {
    this.loadTickets();
  }

  loadTickets() {
    this.loading = true;
    this.ticketService.getTickets().subscribe({
      next: res => {
        this.tickets = res;
        this.filteredTickets = res;
        this.loading = false;
      },
      error: err => {
        console.error(err);
        this.error = 'Gagal memuat ticket';
        this.loading = false;
      }
    });
  }

  viewDetail(ticketId: number) {
    this.router.navigate(['/dashboard/ticket', ticketId]);
  }

  // 🔴 INI YANG TADI HILANG
  filterTicket() {
    const text = this.searchText.toLowerCase();

    this.filteredTickets = this.tickets.filter(item => {
      const req = item.requestNo?.toLowerCase() || '';
      const desc = item.description?.toLowerCase() || '';
      const status = this.getStatusText(item.status).toLowerCase();

      return (
        req.includes(text) ||
        desc.includes(text) ||
        status.includes(text)
      );
    });
  }

  filterByStatus(status: string) {
    this.selectedStatus = status;
    if (!status) {
      this.filteredTickets = this.tickets;
    } else {
      this.filteredTickets = this.tickets.filter(
        t => this.getStatusText(t.status) === status
      );
    }
  }

  getStatusText(status: string): string {
    switch (status) {
      case '1': return 'Open';
      case '2': return 'On Process';
      case '3': return 'Reject';
      case '4': return 'Close';
      default: return 'Unknown';
    }
  }
}
