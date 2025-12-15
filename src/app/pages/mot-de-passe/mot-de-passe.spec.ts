import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MotDePasse } from './mot-de-passe';

describe('MotDePasse', () => {
  let component: MotDePasse;
  let fixture: ComponentFixture<MotDePasse>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MotDePasse]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MotDePasse);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
