import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormCoffreAgenceComponent } from './form-coffre-agence.component';

describe('FormCoffreAgenceComponent', () => {
  let component: FormCoffreAgenceComponent;
  let fixture: ComponentFixture<FormCoffreAgenceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormCoffreAgenceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormCoffreAgenceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
