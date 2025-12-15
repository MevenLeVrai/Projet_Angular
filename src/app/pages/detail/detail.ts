import {Component, inject, OnInit} from '@angular/core';
import {ArticleService} from '../../services/article-services/article-services';
import {HttpClientModule} from '@angular/common/http';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';

@Component({
  selector: 'app-detail',
  imports: [HttpClientModule, RouterLink],
  standalone: true,
  templateUrl: './detail.html',
  styleUrl: './detail.scss'
})


export class Detail implements OnInit {
  private readonly articleService = inject(ArticleService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  Article: any | undefined = undefined;
  articleId = this.route.snapshot.paramMap.get('id');

  deleteArticle() {
    if (!this.articleId) return;

    if (confirm('Voulez-vous vraiment supprimer cet article ?')) {
      this.articleService.deleteArticle(this.articleId).subscribe({
        next: () => {
          alert('Article supprimé avec succès !');
          this.router.navigate(['/article']); // retourne à la liste
        },
        error: (err) => console.error('Erreur suppression article :', err),
      });
    }
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.articleService.getArticles().subscribe({
        next: (response) => {
          this.Article = response.data.find((a: any) => a.id === id) || null;
        },
        error: (err) => console.error('Erreur API article :', err)
      });
    }
  }
}

