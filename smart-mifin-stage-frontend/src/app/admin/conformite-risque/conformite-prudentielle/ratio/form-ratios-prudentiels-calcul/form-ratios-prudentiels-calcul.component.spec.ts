import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormRatiosPrudentielsCalculComponent } from './form-ratios-prudentiels-calcul.component';

describe('FormRatiosPrudentielsCalculComponent', () => {
  let component: FormRatiosPrudentielsCalculComponent;
  let fixture: ComponentFixture<FormRatiosPrudentielsCalculComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormRatiosPrudentielsCalculComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormRatiosPrudentielsCalculComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
