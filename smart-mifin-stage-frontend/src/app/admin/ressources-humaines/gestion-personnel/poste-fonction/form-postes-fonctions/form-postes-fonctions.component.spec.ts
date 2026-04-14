import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormPostesFonctionsComponent } from './form-postes-fonctions.component';

describe('FormPostesFonctionsComponent', () => {
  let component: FormPostesFonctionsComponent;
  let fixture: ComponentFixture<FormPostesFonctionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormPostesFonctionsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormPostesFonctionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
