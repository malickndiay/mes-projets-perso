import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListSegmentClientComponent } from './list-segment-client.component';

describe('ListSegmentClientComponent', () => {
  let component: ListSegmentClientComponent;
  let fixture: ComponentFixture<ListSegmentClientComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListSegmentClientComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListSegmentClientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
