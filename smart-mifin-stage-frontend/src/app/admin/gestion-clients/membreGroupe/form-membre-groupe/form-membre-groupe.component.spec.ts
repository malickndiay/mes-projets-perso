import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormMembreGroupeComponent } from './form-membre-groupe.component';

describe('FormMembreGroupeComponent', () => {
  let component: FormMembreGroupeComponent;
  let fixture: ComponentFixture<FormMembreGroupeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormMembreGroupeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormMembreGroupeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
