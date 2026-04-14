import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListGestionFlottantMmComponent } from './list-gestion-flottant-mm.component';

describe('ListGestionFlottantMmComponent', () => {
  let component: ListGestionFlottantMmComponent;
  let fixture: ComponentFixture<ListGestionFlottantMmComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListGestionFlottantMmComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListGestionFlottantMmComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
