import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListScoringClientComponent } from './list-scoring-client.component';

describe('ListScoringClientComponent', () => {
  let component: ListScoringClientComponent;
  let fixture: ComponentFixture<ListScoringClientComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListScoringClientComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListScoringClientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
