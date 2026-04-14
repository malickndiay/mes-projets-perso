import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormGroupesolidariteComponent } from './form-groupesolidarite.component';

describe('FormGroupesolidariteComponent', () => {
  let component: FormGroupesolidariteComponent;
  let fixture: ComponentFixture<FormGroupesolidariteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormGroupesolidariteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormGroupesolidariteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
