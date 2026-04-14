import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormTransactionMouvementComponent } from './form-transaction-mouvement.component';

describe('FormTransactionMouvementComponent', () => {
  let component: FormTransactionMouvementComponent;
  let fixture: ComponentFixture<FormTransactionMouvementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormTransactionMouvementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormTransactionMouvementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
