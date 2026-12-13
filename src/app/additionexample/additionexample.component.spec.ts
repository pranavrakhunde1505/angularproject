import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdditionexampleComponent } from './additionexample.component';

describe('AdditionexampleComponent', () => {
  let component: AdditionexampleComponent;
  let fixture: ComponentFixture<AdditionexampleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdditionexampleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdditionexampleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
