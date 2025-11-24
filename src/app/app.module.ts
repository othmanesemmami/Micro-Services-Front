import {NgModule} from '@angular/core';
import {AppComponent} from './app.component';
import {BrowserModule} from '@angular/platform-browser';
import {ProductsComponent} from './prosucts/prosucts.component';
import {AppRoutingModule} from './app-routes.module';
// @ts-ignore
import {HttpClientModule} from '@angular/common/module.d-CnjH8Dlt';


@NgModule({
  declarations:[
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    AppComponent,
    ProductsComponent,

  ],
  providers: []
})
export class AppModule{}
