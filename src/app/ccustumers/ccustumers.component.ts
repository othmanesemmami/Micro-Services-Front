import {Component, OnInit} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {NgForOf, NgIf} from '@angular/common';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'app-ccustumers',
  imports: [
    NgForOf,
    NgIf
  ],
  templateUrl: './ccustumers.component.html',
  styleUrl: './ccustumers.component.css'
})
export class CustumersComponent implements OnInit{
  custumers:any
constructor(private http:HttpClient,private router:Router) {
}
  ngOnInit() {
    this.http.get("http://localhost:8081/api/custumers").subscribe({
      next:(data)=>{
        this.custumers=data;

      },
      error:(err)=>{}
    })  }


  getorder(c: any) {
this.router.navigateByUrl("/orders/"+c.id);
  }
}
