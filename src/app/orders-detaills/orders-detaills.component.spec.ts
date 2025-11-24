import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrdersDetaillsComponent } from './orders-detaills.component';

describe('OrdersDetaillsComponent', () => {
  let component: OrdersDetaillsComponent;
  let fixture: ComponentFixture<OrdersDetaillsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrdersDetaillsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrdersDetaillsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
