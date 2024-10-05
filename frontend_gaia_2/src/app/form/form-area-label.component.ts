import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-form-area-label',
  templateUrl: './form-area-label.component.html',
  styleUrls: ['./form-area-label.component.css']
})
export class FormAreaLabelComponent {
  @Input() titleArea = ''
}
