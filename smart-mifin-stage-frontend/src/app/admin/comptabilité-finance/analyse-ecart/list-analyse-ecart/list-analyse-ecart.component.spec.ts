import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListAnalyseEcartComponent } from './list-analyse-ecart.component';

describe('ListAnalyseEcartComponent', () => {
  let component: ListAnalyseEcartComponent;
  let fixture: ComponentFixture<ListAnalyseEcartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListAnalyseEcartComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListAnalyseEcartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
