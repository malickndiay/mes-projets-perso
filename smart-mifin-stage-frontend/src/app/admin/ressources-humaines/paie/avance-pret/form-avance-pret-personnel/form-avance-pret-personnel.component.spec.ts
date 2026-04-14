import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormAvancePretPersonnelComponent } from './form-avance-pret-personnel.component';

describe('FormAvancePretPersonnelComponent', () => {
  let component: FormAvancePretPersonnelComponent;
  let fixture: ComponentFixture<FormAvancePretPersonnelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormAvancePretPersonnelComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormAvancePretPersonnelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
