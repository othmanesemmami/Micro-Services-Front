import {Component, OnInit} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-prosucts',
  imports: [CommonModule],
  templateUrl: './prosucts.component.html',
  styleUrl: './prosucts.component.css'
})
export class ProductsComponent implements OnInit{
products:any;
  constructor(private http:HttpClient) {
  }

  ngOnInit() {
this.http.get("http://localhost:8082/api/products").subscribe({
  next:(data)=>{
    this.products=data;

  },
  error:(err)=>{}
})  }
}
