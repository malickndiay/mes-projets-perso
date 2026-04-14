import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListSuiviFormationComponent } from './list-suivi-formation.component';

describe('ListSuiviFormationComponent', () => {
  let component: ListSuiviFormationComponent;
  let fixture: ComponentFixture<ListSuiviFormationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListSuiviFormationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListSuiviFormationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
