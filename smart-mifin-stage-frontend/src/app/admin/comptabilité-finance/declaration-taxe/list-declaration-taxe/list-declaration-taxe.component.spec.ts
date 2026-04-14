import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListDeclarationTaxeComponent } from './list-declaration-taxe.component';

describe('ListDeclarationTaxeComponent', () => {
  let component: ListDeclarationTaxeComponent;
  let fixture: ComponentFixture<ListDeclarationTaxeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListDeclarationTaxeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListDeclarationTaxeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
