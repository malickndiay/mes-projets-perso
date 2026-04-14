import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListRapportFinJourneeComponent } from './list-rapport-fin-journee.component';

describe('ListRapportFinJourneeComponent', () => {
  let component: ListRapportFinJourneeComponent;
  let fixture: ComponentFixture<ListRapportFinJourneeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListRapportFinJourneeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListRapportFinJourneeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
