import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Group } from './group';

@Injectable({
  providedIn: 'root',
})
export class MainService {
  private http = inject(HttpClient);

  getGroups(): Observable<Group[]>{
    return this.http.get<Group[]>("api/groups");
  }

  getGroup(id: number): Observable<Group>{
    return this.http.get<Group>("api/group/"+id);
  }

  deleteGroup(group: Group){
    return this.http.delete("api/group/"+group.id);
  }

  saveGroup(group?: Group): Observable<Group>{
    let method = group ? this.http.put<Group>("/api/group/"+group.id, group) : this.http.post<Group>("/api/group", group);
    return method;
  }
}