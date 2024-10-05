import { TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';
import { DiscerniaComponent} from './app.discernia.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        RouterModule.forRoot([])
      ],
      declarations: [
        DiscerniaComponent
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(DiscerniaComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have as title 'discernia'`, () => {
    const fixture = TestBed.createComponent(DiscerniaComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('discernia');
  });

  it('should render title', () => {
    const fixture = TestBed.createComponent(DiscerniaComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Hello, discernia');
  });
});
