import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { SimonScores } from './simon-scores';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  constructor(private http:HttpClient){

  }

  getData(): Observable<any>{
    return this.http.get<any>("https://5ced4e76b779120014b4a06a.mockapi.io/api/v1/simon_scores?sortBy=mem&order=desc", {observe: "response"});
  }
}