import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormeProvisionnementComponent } from './forme-provisionnement.component';

describe('FormeProvisionnementComponent', () => {
  let component: FormeProvisionnementComponent;
  let fixture: ComponentFixture<FormeProvisionnementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormeProvisionnementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormeProvisionnementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
