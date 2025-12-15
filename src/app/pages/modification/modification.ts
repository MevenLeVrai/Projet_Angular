import { Component } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {CommonModule} from '@angular/common';
import {ActivatedRoute, Router} from '@angular/router';
import { ArticleService } from '../../services/article-services/article-services';

@Component({
  selector: 'app-modification',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './modification.html',
  styleUrl: './modification.scss'
})
export class Modification {
  articleForm: FormGroup;
  private id: string | null = null;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private articleService: ArticleService,
    private router :Router
  ) {
    this.articleForm = this.fb.group({
      title: ['', Validators.required],
      content: ['', Validators.required],
      price: [0, Validators.required]
    });

    this.id = this.route.snapshot.paramMap.get('id');   // ← utiliser this.id
    if (this.id) {
      this.articleService.getArticle(this.id).subscribe(res => {
        const data = res.data;
        this.articleForm.patchValue({
          title: data.title,
          content: data.desc,
          price: data.price ?? 0
        });
      });
    }
  }

  onSubmit() {
    if (this.articleForm.valid && this.id) {
      const body = {
        id: this.id,
        title: this.articleForm.value.title,
        desc: this.articleForm.value.content,
        price: this.articleForm.value.price
      };

      this.articleService.updateArticle(body).subscribe(res => {
        this.router.navigate(['/detail', this.id]);
      });
    } else {
      this.articleForm.markAllAsTouched();
    }
  }
}

