import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArticleServices } from './article-services';

describe('ArticleServices', () => {
  let component: ArticleServices;
  let fixture: ComponentFixture<ArticleServices>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArticleServices]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ArticleServices);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
