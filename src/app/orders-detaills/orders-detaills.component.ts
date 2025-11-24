import {Component, OnInit} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {ActivatedRoute, Router} from '@angular/router';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-orders-detaills',
  imports: [CommonModule],
  templateUrl: './orders-detaills.component.html',
  styleUrl: './orders-detaills.component.css'
})
 export class OrdersDetaillsComponent implements OnInit{
  bill: any;
  billId!: number;

  constructor(
    private http: HttpClient,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.billId = Number(this.route.snapshot.paramMap.get('billId'));
  }

  ngOnInit(): void {
    // Récupérer d'abord la facture
    this.http.get('/api/bills/' + this.billId)
      .subscribe({
        next: (billData: any) => {
          this.bill = billData;
          
          // Récupérer les productItems depuis le lien HATEOAS
          if (billData._links && billData._links.productItems && billData._links.productItems.href) {
            const productItemsUrl = billData._links.productItems.href.replace('http://localhost:8083', '');
            this.http.get(productItemsUrl)
              .subscribe({
                next: (productItemsData: any) => {
                  this.bill.productItems = productItemsData._embedded?.productItems || productItemsData;
                },
                error: (error) => {
                  console.error('Error fetching product items:', error);
                }
              });
          }
        },
        error: (error) => {
          console.error('Error fetching bill:', error);
        }
      });
  }
}
