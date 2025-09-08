import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TotalCustomerComponent } from './total-customer.component';

describe('TotalCustomerComponent', () => {
  let component: TotalCustomerComponent;
  let fixture: ComponentFixture<TotalCustomerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TotalCustomerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TotalCustomerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
