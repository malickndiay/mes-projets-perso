import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormEcheancierComponent } from './form-echeancier.component';

describe('FormEcheancierComponent', () => {
  let component: FormEcheancierComponent;
  let fixture: ComponentFixture<FormEcheancierComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormEcheancierComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormEcheancierComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
