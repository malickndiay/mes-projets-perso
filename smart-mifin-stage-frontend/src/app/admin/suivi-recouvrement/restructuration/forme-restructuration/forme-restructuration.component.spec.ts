import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormeRestructurationComponent } from './forme-restructuration.component';

describe('FormeRestructurationComponent', () => {
  let component: FormeRestructurationComponent;
  let fixture: ComponentFixture<FormeRestructurationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormeRestructurationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormeRestructurationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
