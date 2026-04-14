import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListCongesAbsencesComponent } from './list-conges-absences.component';

describe('ListCongesAbsencesComponent', () => {
  let component: ListCongesAbsencesComponent;
  let fixture: ComponentFixture<ListCongesAbsencesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListCongesAbsencesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListCongesAbsencesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
