import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-form-area',
  templateUrl: './form-area.component.html',
  styleUrls: ['./form-area.component.css']
})
export class FormAreaComponent {
  @Input() titleForm = ''
}
