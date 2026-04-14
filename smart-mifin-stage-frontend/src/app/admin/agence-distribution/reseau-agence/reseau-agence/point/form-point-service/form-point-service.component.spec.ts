import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormPointServiceComponent } from './form-point-service.component';

describe('FormPointServiceComponent', () => {
  let component: FormPointServiceComponent;
  let fixture: ComponentFixture<FormPointServiceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormPointServiceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormPointServiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
