import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormCartographieRisqueEntiteComponent } from './form-cartographie-risque-entite.component';

describe('FormCartographieRisqueEntiteComponent', () => {
  let component: FormCartographieRisqueEntiteComponent;
  let fixture: ComponentFixture<FormCartographieRisqueEntiteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormCartographieRisqueEntiteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormCartographieRisqueEntiteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
