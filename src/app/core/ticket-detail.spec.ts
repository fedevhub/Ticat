import { TestBed } from '@angular/core/testing';
import { TicketDetail } from './ticket';
import { TicketDetailComponent } from '../pages/ticket-detail/ticket-detail';

describe('TicketDetail', () => {
  let service: TicketDetail;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TicketDetailComponent);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
