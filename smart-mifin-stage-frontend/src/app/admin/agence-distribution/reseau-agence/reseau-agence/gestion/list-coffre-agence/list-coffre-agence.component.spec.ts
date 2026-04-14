import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListCoffreAgenceComponent } from './list-coffre-agence.component';

describe('ListCoffreAgenceComponent', () => {
  let component: ListCoffreAgenceComponent;
  let fixture: ComponentFixture<ListCoffreAgenceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListCoffreAgenceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListCoffreAgenceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
