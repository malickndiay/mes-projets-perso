import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormActionRecouvrementComponent } from './form-action-recouvrement.component';

describe('FormActionRecouvrementComponent', () => {
  let component: FormActionRecouvrementComponent;
  let fixture: ComponentFixture<FormActionRecouvrementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormActionRecouvrementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormActionRecouvrementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
