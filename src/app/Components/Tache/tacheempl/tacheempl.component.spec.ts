import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TacheemplComponent } from './tacheempl.component';

describe('TacheemplComponent', () => {
  let component: TacheemplComponent;
  let fixture: ComponentFixture<TacheemplComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TacheemplComponent]
    });
    fixture = TestBed.createComponent(TacheemplComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
