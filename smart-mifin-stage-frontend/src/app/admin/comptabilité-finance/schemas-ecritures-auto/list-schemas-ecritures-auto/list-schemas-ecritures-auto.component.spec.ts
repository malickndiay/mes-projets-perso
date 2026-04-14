import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListSchemasEcrituresAutoComponent } from './list-schemas-ecritures-auto.component';

describe('ListSchemasEcrituresAutoComponent', () => {
  let component: ListSchemasEcrituresAutoComponent;
  let fixture: ComponentFixture<ListSchemasEcrituresAutoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListSchemasEcrituresAutoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListSchemasEcrituresAutoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
