import { ChangeDetectionStrategy, ChangeDetectorRef, Component } from '@angular/core';
import { Group } from '../group';
import { MainService } from '../main-service';
import { RouterLink } from "@angular/router";
import { MatTable, MatColumnDef, MatHeaderCell, MatCell, MatHeaderCellDef, MatCellDef, MatHeaderRow, MatHeaderRowDef, MatRow, MatRowDef } from '@angular/material/table';
import { DatePipe } from '@angular/common';
import { MatIcon, MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-group-list',
  imports: [RouterLink, MatTable, MatColumnDef, MatHeaderCell, MatCell, MatHeaderCellDef, MatCellDef, DatePipe, MatIcon, MatHeaderRow, MatHeaderRowDef, MatRow, MatRowDef, MatIconModule],
  templateUrl: './group-list.html',
  styleUrl: './group-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GroupList {
  title = "Group List";
  loading = false;
  groups: Group[] = [];
  displayedColumns = ["id", "name", "events", "actions"];
  feedback: any = {};

  constructor(private service: MainService, private cdr: ChangeDetectorRef) {
    this.getGroups();
  }

  protected readonly event = event;

  getGroups() {
    this.loading = true;
    this.service.getGroups().subscribe({
      next: (data: Group[]) => {
        this.groups = data;

        this.loading = false;

        this.feedback = {};

        this.cdr.detectChanges();
      }
    });
  }

  delete(group: Group) {
    if (confirm(`Are you sure you want to delete ${group.name}?`)) {
      this.service.deleteGroup(group).subscribe({
        next: () => {
          this.feedback = {
            type: "success",
            message: "Delete was successful!"
          };

          this.getGroups();
        },
        error: () => {
          this.feedback = {
            type: "warning",
            message: "Error deleting."
          };
        }
      })
    }
  }
}
