import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormPortementComponent } from './form-portement.component';

describe('FormPortementComponent', () => {
  let component: FormPortementComponent;
  let fixture: ComponentFixture<FormPortementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormPortementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormPortementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
