import { Component, OnInit } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {ActivatedRoute, Router} from '@angular/router';
import {DatePipe, CommonModule} from '@angular/common';

@Component({
  selector: 'app-orders',
  imports: [
    CommonModule,
    DatePipe
  ],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.css'
})
export class OrdersComponent implements OnInit {
  bills: any;
  customerId!: number;
  loading: boolean = true;
  error: string | null = null;

  constructor(
    private http: HttpClient,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Récupérer le customerId depuis les paramètres de route
    this.customerId = Number(this.route.snapshot.paramMap.get('customerId'));

    if (!this.customerId) {
      this.error = 'Customer ID not found';
      this.loading = false;
      return;
    }

    console.log('Fetching bills for customerId:', this.customerId);
    this.http.get('http://localhost:8888/billing-service/api/bills')
      .subscribe({
        next: (data: any) => {
          this.loading = false;
          console.log('Bills data received:', data);
          // Filtrer les bills par customerId et extraire l'ID depuis les liens
          if (data && data._embedded && data._embedded.bills) {
            const filteredBills = data._embedded.bills
              .filter((bill: any) => Number(bill.customerId) === Number(this.customerId))
              .map((bill: any) => {
                // Extraire l'ID depuis le lien self
                if (bill._links && bill._links.self && bill._links.self.href) {
                  const href = bill._links.self.href;
                  const id = href.substring(href.lastIndexOf('/') + 1);
                  return { ...bill, id: id };
                }
                return bill;
              });

            if (filteredBills.length === 0) {
              this.bills = null;
              this.error = 'No orders found for this customer';
            } else {
              this.bills = {
                ...data,
                _embedded: {
                  bills: filteredBills
                }
              };
            }
          } else {
            this.bills = null;
            this.error = 'No orders data available';
          }
        },
        error: (error: any) => {
          this.loading = false;
          this.error = 'Error fetching orders: ' + (error.message || 'Unknown error');
          console.error('Error fetching bills:', error);
        }
      });
  }

  getOderDetails(b: any) {
    this.router.navigateByUrl('/order-details/' + b.id);
  }
}
