import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormAnalyseEcartComponent } from './form-analyse-ecart.component';

describe('FormAnalyseEcartComponent', () => {
  let component: FormAnalyseEcartComponent;
  let fixture: ComponentFixture<FormAnalyseEcartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormAnalyseEcartComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormAnalyseEcartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
