import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CcustumersComponent } from './ccustumers.component';

describe('CcustumersComponent', () => {
  let component: CcustumersComponent;
  let fixture: ComponentFixture<CcustumersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CcustumersComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CcustumersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
