import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HoldStockComponent } from './hold-stock.component';

describe('HoldStockComponent', () => {
  let component: HoldStockComponent;
  let fixture: ComponentFixture<HoldStockComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HoldStockComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HoldStockComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
