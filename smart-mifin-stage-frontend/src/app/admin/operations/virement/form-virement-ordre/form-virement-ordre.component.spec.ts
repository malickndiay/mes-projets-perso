import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormVirementOrdreComponent } from './form-virement-ordre.component';

describe('FormVirementOrdreComponent', () => {
  let component: FormVirementOrdreComponent;
  let fixture: ComponentFixture<FormVirementOrdreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormVirementOrdreComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormVirementOrdreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
