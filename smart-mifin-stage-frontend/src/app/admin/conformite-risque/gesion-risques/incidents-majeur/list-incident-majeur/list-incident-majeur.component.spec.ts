import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListIncidentMajeurComponent } from './list-incident-majeur.component';

describe('ListIncidentMajeurComponent', () => {
  let component: ListIncidentMajeurComponent;
  let fixture: ComponentFixture<ListIncidentMajeurComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListIncidentMajeurComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListIncidentMajeurComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
