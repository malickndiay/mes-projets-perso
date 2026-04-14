import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormDeclarationTaxeComponent } from './form-declaration-taxe.component';

describe('FormDeclarationTaxeComponent', () => {
  let component: FormDeclarationTaxeComponent;
  let fixture: ComponentFixture<FormDeclarationTaxeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormDeclarationTaxeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormDeclarationTaxeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
