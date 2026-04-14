import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListImmobilisationComponent } from './list-immobilisation.component';

describe('ListImmobilisationComponent', () => {
  let component: ListImmobilisationComponent;
  let fixture: ComponentFixture<ListImmobilisationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListImmobilisationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListImmobilisationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
