import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListHistoriqueCommunicationComponent } from './list-historique-communication.component';

describe('ListHistoriqueCommunicationComponent', () => {
  let component: ListHistoriqueCommunicationComponent;
  let fixture: ComponentFixture<ListHistoriqueCommunicationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListHistoriqueCommunicationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListHistoriqueCommunicationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
