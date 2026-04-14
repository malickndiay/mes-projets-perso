import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormObjectifsAgentComponent } from './form-objectifs-agent.component';

describe('FormObjectifsAgentComponent', () => {
  let component: FormObjectifsAgentComponent;
  let fixture: ComponentFixture<FormObjectifsAgentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormObjectifsAgentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormObjectifsAgentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
