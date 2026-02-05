import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Item } from "../item.interface";

@Component({
  selector: 'app-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './item.component.html',
  styleUrl: './item.component.css',
})
export class ItemComponent {
  editable : boolean = false;
  
  @Input() item!: Item;
  @Output() remove = new EventEmitter<Item>();

  saveItem(description : string){
    if(!description)
      return;

    this.editable = false;
    this.item.description = description;
  }
}
