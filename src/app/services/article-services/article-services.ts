import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'any'
})

export class ArticleService {
  constructor(private http: HttpClient) {
  }

  private readonly API_URL = 'http://localhost:3000/articles'

  public getArticles(): Observable<any> {
    return this.http.get<any>(this.API_URL);
  }

  public getArticle(id: string): Observable<any> {
    return this.http.get<any>(`${this.API_URL}/${id}`);
  }

  public updateArticle(article: any): Observable<any> {
    return this.http.post<any>(`${this.API_URL}/save`, article);
  }

  public deleteArticle(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }


}

