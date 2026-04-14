import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListBicAlimentationFluxComponent } from './list-bic-alimentation-flux.component';

describe('ListBicAlimentationFluxComponent', () => {
  let component: ListBicAlimentationFluxComponent;
  let fixture: ComponentFixture<ListBicAlimentationFluxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListBicAlimentationFluxComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListBicAlimentationFluxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
