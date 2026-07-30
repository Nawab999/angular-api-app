import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { ApiService, Post } from '../services/api.service';

@Component({
  selector: 'app-api-data',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './api-data.html',
  styleUrl: './api-data.css',
})
export class ApiData {
  readonly posts$: Observable<Post[]>;

  constructor(private apiService: ApiService) {
    this.posts$ = this.apiService.getPosts();
  }
}
