import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListStructureInstitutionnelleComponent } from './list-structure-institutionnelle.component';

describe('ListStructureInstitutionnelleComponent', () => {
  let component: ListStructureInstitutionnelleComponent;
  let fixture: ComponentFixture<ListStructureInstitutionnelleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListStructureInstitutionnelleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListStructureInstitutionnelleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
