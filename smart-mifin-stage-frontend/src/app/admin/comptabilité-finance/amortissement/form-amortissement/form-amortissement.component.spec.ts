import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormAmortissementComponent } from './form-amortissement.component';

describe('FormAmortissementComponent', () => {
  let component: FormAmortissementComponent;
  let fixture: ComponentFixture<FormAmortissementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormAmortissementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormAmortissementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
