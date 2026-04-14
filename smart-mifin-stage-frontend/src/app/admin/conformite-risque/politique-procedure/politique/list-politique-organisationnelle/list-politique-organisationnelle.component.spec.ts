import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListPolitiqueOrganisationnelleComponent } from './list-politique-organisationnelle.component';

describe('ListPolitiqueOrganisationnelleComponent', () => {
  let component: ListPolitiqueOrganisationnelleComponent;
  let fixture: ComponentFixture<ListPolitiqueOrganisationnelleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListPolitiqueOrganisationnelleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListPolitiqueOrganisationnelleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
