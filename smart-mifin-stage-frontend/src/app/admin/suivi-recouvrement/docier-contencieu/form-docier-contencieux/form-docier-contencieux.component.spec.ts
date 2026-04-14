import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormDocierContencieuxComponent } from './form-docier-contencieux.component';

describe('FormDocierContencieuxComponent', () => {
  let component: FormDocierContencieuxComponent;
  let fixture: ComponentFixture<FormDocierContencieuxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormDocierContencieuxComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormDocierContencieuxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
