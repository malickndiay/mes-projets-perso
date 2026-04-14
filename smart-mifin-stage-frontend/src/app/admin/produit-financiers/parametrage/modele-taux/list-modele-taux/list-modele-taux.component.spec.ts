import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListModeleTauxComponent } from './list-modele-taux.component';

describe('ListModeleTauxComponent', () => {
  let component: ListModeleTauxComponent;
  let fixture: ComponentFixture<ListModeleTauxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListModeleTauxComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListModeleTauxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
