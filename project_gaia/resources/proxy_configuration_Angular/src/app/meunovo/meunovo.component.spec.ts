import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MeunovoComponent } from './meunovo.component';

describe('MeunovoComponent', () => {
  let component: MeunovoComponent;
  let fixture: ComponentFixture<MeunovoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MeunovoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MeunovoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
