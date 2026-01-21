import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Bookingspage } from './bookingspage';

describe('Bookingspage', () => {
  let component: Bookingspage;
  let fixture: ComponentFixture<Bookingspage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Bookingspage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Bookingspage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
