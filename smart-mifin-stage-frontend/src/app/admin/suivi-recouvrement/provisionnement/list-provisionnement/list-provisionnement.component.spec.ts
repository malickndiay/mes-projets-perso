import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListProvisionnementComponent } from './list-provisionnement.component';

describe('ListProvisionnementComponent', () => {
  let component: ListProvisionnementComponent;
  let fixture: ComponentFixture<ListProvisionnementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListProvisionnementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListProvisionnementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
