import { Component, effect, inject, input, InputSignal, Signal, SimpleChanges, WritableSignal } from '@angular/core';
import { HighlightDirective } from "../highlight-directive";
import { CommonModule } from '@angular/common';
import { FileSizePipePipe } from '../file-size-pipe-pipe';
import { DataService } from '../data-service';
import { interval } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';


@Component({
  selector: 'app-experiments',
  imports: [HighlightDirective, CommonModule, FileSizePipePipe],
  templateUrl: './experiments.html',
  styleUrl: './experiments.css',
})
export class Experiments {

  timer: Signal<any> = toSignal(interval(1000));
  constructor(){
    console.log("Experiments constructor call");

    effect(()=>{
      console.log("timer signal called : ", this.timer());
    })
  }

  inputText: InputSignal<string> = input("");
  dataService = inject(DataService);

  date: Date = new Date();

  items: Array<number> = (()=>{
    let arr: Array<number> = [];
    for(let ind = 0; ind < 50; ind++){
      arr.push(ind);
    }
    return arr;
  })();

  ngOnChanges(changes: SimpleChanges){
    console.log("Experiments ngOnChanges call");
    console.log("input changes = ", changes);
  }

  ngOnInit(){
    console.log("Experiments ngOnInit call");

    this.dataService.getData().subscribe({
      next: (response)=>{
        console.log("response = ", response);
      }
    });
  }

  ngDoCheck(){
    console.log("Experiments ngDoCheck call")
  }

  ngAfterContentInit(){
    console.log("Experiments ngAfterContentInit call");
  }

  ngAfterViewInit(){
    console.log("Experiments ngAfterViewInit call");
  }

  ngOnDestroy(){
    console.log("Experiments ngOnDestroy call");
  }
}