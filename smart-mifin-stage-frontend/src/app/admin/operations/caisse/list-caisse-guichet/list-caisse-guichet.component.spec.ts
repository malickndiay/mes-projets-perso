import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListCaisseGuichetComponent } from './list-caisse-guichet.component';

describe('ListCaisseGuichetComponent', () => {
  let component: ListCaisseGuichetComponent;
  let fixture: ComponentFixture<ListCaisseGuichetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListCaisseGuichetComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListCaisseGuichetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
