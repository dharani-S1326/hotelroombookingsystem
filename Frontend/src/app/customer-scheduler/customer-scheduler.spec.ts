import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomerScheduler } from './customer-scheduler';

describe('CustomerScheduler', () => {
  let component: CustomerScheduler;
  let fixture: ComponentFixture<CustomerScheduler>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomerScheduler]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CustomerScheduler);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
