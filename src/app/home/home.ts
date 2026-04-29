import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { Experiments } from "../experiments/experiments";

@Component({
  selector: 'app-home',
  imports: [MatButtonModule, Experiments],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
