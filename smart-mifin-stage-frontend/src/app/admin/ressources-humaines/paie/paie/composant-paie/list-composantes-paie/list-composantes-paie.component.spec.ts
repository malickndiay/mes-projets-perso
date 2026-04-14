import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListComposantesPaieComponent } from './list-composantes-paie.component';

describe('ListComposantesPaieComponent', () => {
  let component: ListComposantesPaieComponent;
  let fixture: ComponentFixture<ListComposantesPaieComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListComposantesPaieComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListComposantesPaieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
