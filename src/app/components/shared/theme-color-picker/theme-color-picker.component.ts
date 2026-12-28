import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Colors } from '../../../core/models/colors';
import { ColorPickerComponent } from '../color-picker/color-picker.component';

@Component({
  selector: 'app-theme-color-picker',
  standalone: true,
  imports: [CommonModule, ColorPickerComponent],
  templateUrl: './theme-color-picker.component.html',
  styleUrls: ['./theme-color-picker.component.scss'],
})
export class ThemeColorPickerComponent {
  public readonly value = input.required<string>();
  public readonly opacity = input.required<number>();
  public readonly valueChange = output<string>();
  public readonly colors = Colors;

  public selectColor(color: string): void {
    this.valueChange.emit(color);
  }
}
