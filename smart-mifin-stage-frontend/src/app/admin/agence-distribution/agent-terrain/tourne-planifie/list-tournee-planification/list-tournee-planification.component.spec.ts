import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListTourneePlanificationComponent } from './list-tournee-planification.component';

describe('ListTourneePlanificationComponent', () => {
  let component: ListTourneePlanificationComponent;
  let fixture: ComponentFixture<ListTourneePlanificationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListTourneePlanificationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListTourneePlanificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
