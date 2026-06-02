import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EventTypeDetailsComponent } from './event-type-details.component';

describe('EventTypeDetailsComponent', () => {
  let component: EventTypeDetailsComponent;
  let fixture: ComponentFixture<EventTypeDetailsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EventTypeDetailsComponent]
    });
    fixture = TestBed.createComponent(EventTypeDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
