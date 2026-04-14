import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListRatiosPrudentielsCalculComponent } from './list-ratios-prudentiels-calcul.component';

describe('ListRatiosPrudentielsCalculComponent', () => {
  let component: ListRatiosPrudentielsCalculComponent;
  let fixture: ComponentFixture<ListRatiosPrudentielsCalculComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListRatiosPrudentielsCalculComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListRatiosPrudentielsCalculComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
