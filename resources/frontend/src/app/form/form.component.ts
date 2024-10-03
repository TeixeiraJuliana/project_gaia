import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.css']
})
export class FormComponent {

  @Output() newItemEvent = new EventEmitter<string>();

  data: any
  constructor(){
    this.data = [
      { 
        title: 'Area de select', 
        areaElements: [
          {name: 'check', width: 'col-md-6'}, 
          {name: 'check', width: 'col-md-6'},
          
        ]
      },
      { 
        title: 'Area de select', 
        areaElements: [
          {name: 'check', width: 'col-md-6'}, 
          
        ]
      },

    ]
  }

  addNewItem(value: string) {
    this.newItemEvent.emit(value);
  }

}
