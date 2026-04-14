import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListPostesFonctionsComponent } from './list-postes-fonctions.component';

describe('ListPostesFonctionsComponent', () => {
  let component: ListPostesFonctionsComponent;
  let fixture: ComponentFixture<ListPostesFonctionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListPostesFonctionsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListPostesFonctionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
