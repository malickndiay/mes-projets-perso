import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormDemandeCreditComponent } from './form-demande-credit.component';

describe('FormDemandeCreditComponent', () => {
  let component: FormDemandeCreditComponent;
  let fixture: ComponentFixture<FormDemandeCreditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormDemandeCreditComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormDemandeCreditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
