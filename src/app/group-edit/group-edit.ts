import { HttpClient } from '@angular/common/http';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MainService } from '../main-service';
import { map, of, switchMap } from 'rxjs';
import { Group } from '../group';
import { Feedback } from '../feedback';
import { FormsModule } from '@angular/forms';
import { MatFormField, MatLabel, MatSuffix } from '@angular/material/form-field';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from "@angular/material/button";
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-group-edit',
  imports: [FormsModule,
    MatInputModule,
    MatButtonModule,
    MatDatepickerModule,
    MatIconModule,
    MatNativeDateModule,
    MatTooltipModule],
  templateUrl: './group-edit.html',
  styleUrl: './group-edit.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GroupEdit {

  feedback!: Feedback;
  constructor(private route: ActivatedRoute, private router: Router, private service: MainService, private cdr: ChangeDetectorRef) {

  }

  group: Group = { id: null, name: "", events: [] };

  ngOnInit() {
    this.route.params.pipe(
      map((p) => {
        return p['id']
      }),
      switchMap((id) => {
        if (id == "new") {
          return of({ id: null, name: "", events: [] });
        }
        return this.service.getGroup(id)
      })
    ).subscribe({
      next: (group) => {
        this.group = group;
        this.feedback = { type: "", message: "" };
        this.cdr.detectChanges();
      }
    });
  }

  save(){
    const id = this.group.id;
    this.service.saveGroup(this.group).subscribe({
      next: (data)=>{
        this.feedback = {
          type: "success",
          message: "Group Save was successful!"
        };
          this.router.navigate(["/groups"]);
      },
      error: ()=>{
        this.feedback = {
          type: "error",  
          message: "Error saving group"
        }
      }
    });
  }

  cancel() {
    this.router.navigate(["/groups"]);
  }

  addEvent() {
    let id = this.group.events.length ? this.group.events[this.group.events.length - 1].id! + 1 : 1;

    this.group.events.push({ id: id, date: null, title: "" });
  }

  removeEvent(index: number) {
    this.group.events.splice(index, 1);
  }
}
