import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListObjectifsAgentComponent } from './list-objectifs-agent.component';

describe('ListObjectifsAgentComponent', () => {
  let component: ListObjectifsAgentComponent;
  let fixture: ComponentFixture<ListObjectifsAgentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListObjectifsAgentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListObjectifsAgentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
