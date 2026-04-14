import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListRealisationGarantieComponent } from './list-realisation-garantie.component';

describe('ListRealisationGarantieComponent', () => {
  let component: ListRealisationGarantieComponent;
  let fixture: ComponentFixture<ListRealisationGarantieComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListRealisationGarantieComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListRealisationGarantieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
