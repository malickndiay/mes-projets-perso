import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormModeleTauxComponent } from './form-modele-taux.component';

describe('FormModeleTauxComponent', () => {
  let component: FormModeleTauxComponent;
  let fixture: ComponentFixture<FormModeleTauxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormModeleTauxComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormModeleTauxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
