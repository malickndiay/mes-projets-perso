import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormHistoriqueValeurGarantieComponent } from './form-historique-valeur-garantie.component';

describe('FormHistoriqueValeurGarantieComponent', () => {
  let component: FormHistoriqueValeurGarantieComponent;
  let fixture: ComponentFixture<FormHistoriqueValeurGarantieComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormHistoriqueValeurGarantieComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormHistoriqueValeurGarantieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
