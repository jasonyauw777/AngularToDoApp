import { Component, signal } from '@angular/core';
import { Item } from './item.interface';
import { ItemComponent } from "./item/item.component";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [CommonModule, ItemComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  //protected readonly title = signal('ToDoApp');
  componentTitle = "To Do List";

  filter: "all" | "active" | "done" = "all";

  allItems = [
    { description: "eat", done:true },
    { description: "sleep", done: false},
    { description: "play", done: false},
    { description: "laugh", done: false},
  ];

  get items(){
    if (this.filter === "all")
      return this.allItems; 
    return this.allItems.filter((item) =>
      this.filter === "done"? item.done : !item.done
    );
  }

  addItem(description: string){
    if(!description)
      return;

    this.allItems.unshift({
      description,
      done: false,
    })
  }

  remove(item : Item){
    this.allItems.splice(this.allItems.indexOf(item), 1);
  }
}

