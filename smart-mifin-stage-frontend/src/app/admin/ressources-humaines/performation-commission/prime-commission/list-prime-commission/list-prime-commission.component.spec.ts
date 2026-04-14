import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListPrimeCommissionComponent } from './list-prime-commission.component';

describe('ListPrimeCommissionComponent', () => {
  let component: ListPrimeCommissionComponent;
  let fixture: ComponentFixture<ListPrimeCommissionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListPrimeCommissionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListPrimeCommissionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
