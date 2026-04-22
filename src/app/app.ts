import { HttpClient } from '@angular/common/http';
import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { catchError, finalize } from 'rxjs';

interface users{
  id: number;
  name: string;   
  email: string;
}
@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('file3');

  users: users[] = [];
  isLoading: boolean = false;
  errorMessage = '';
  private apiUrl = 'https://jsonplaceholder.typicode.com/users';
  constructor( private Http:HttpClient) {}

  ngOnInit(): void {
    this.fetchUsers();
  }
  fetchUsers(): void {
    this.isLoading = true;
    this.errorMessage = ''; 
  

    this.Http.get<users[]>(this.apiUrl).pipe(
      catchError(error => {
        this.errorMessage = 'Failed to load users. Please try again later.';
        throw error;
      }),
      finalize(() => {
        this.isLoading = false;
      })
    ).subscribe({
      next: (users) => {
        this.users = users;
      }
    });
}
}
