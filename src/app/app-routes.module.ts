import {RouterModule, Routes} from '@angular/router';
import {NgModule} from '@angular/core';
import {ProductsComponent} from './prosucts/prosucts.component';
import {CustumersComponent} from './ccustumers/ccustumers.component';
import {OrdersComponent} from './orders/orders.component';
import {OrdersDetaillsComponent} from './orders-detaills/orders-detaills.component';

export const routes: Routes = [
  {
  path:"products",component:ProductsComponent
},
  {
    path:"custumers",component:CustumersComponent
  },
  { path: 'orders/:customerId', component: OrdersComponent },
  { path: 'order-details/:billId', component: OrdersDetaillsComponent },

];



@NgModule({
  imports:[RouterModule.forRoot(routes)],
  exports:[RouterModule]
})
export class AppRoutingModule{}
