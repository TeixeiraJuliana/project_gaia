import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormAreaLabelComponent } from './form-area-label.component';

describe('FormAreaLabelComponent', () => {
  let component: FormAreaLabelComponent;
  let fixture: ComponentFixture<FormAreaLabelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FormAreaLabelComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormAreaLabelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
