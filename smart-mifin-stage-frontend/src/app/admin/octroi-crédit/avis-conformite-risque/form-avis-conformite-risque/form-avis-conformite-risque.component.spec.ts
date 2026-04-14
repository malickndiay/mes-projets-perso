import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormAvisConformiteRisqueComponent } from './form-avis-conformite-risque.component';

describe('FormAvisConformiteRisqueComponent', () => {
  let component: FormAvisConformiteRisqueComponent;
  let fixture: ComponentFixture<FormAvisConformiteRisqueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormAvisConformiteRisqueComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormAvisConformiteRisqueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
