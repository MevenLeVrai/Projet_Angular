import {Component, OnInit} from '@angular/core';
import {ArticleService} from '../../services/article-services/article-services';
import {HttpClientModule} from '@angular/common/http';

@Component({
  selector: 'app-articles',
  imports: [HttpClientModule],
  templateUrl: '../article/article.html',
})
export class ArticlesComponent implements OnInit {
  articles: any[] = [];

  constructor(private articleService: ArticleService) {
  }

  ngOnInit() {
    this.articleService.getArticles().subscribe({
      next: (response) => this.articles = response.data,
      error: (err) => console.error("Erreur API articles :", err)
    });
  }
}






