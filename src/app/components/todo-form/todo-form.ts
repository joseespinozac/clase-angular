import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-todo-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './todo-form.html',
  styleUrl: './todo-form.scss',
  standalone: true,
})
export class TodoForm implements OnInit {
  form = new FormGroup({
    title: new FormControl<string>('', [
      Validators.required,
      Validators.minLength(5),
      Validators.maxLength(50),
    ]),
    description: new FormControl<string>('', Validators.required),
    status: new FormControl<string>('', Validators.required),
    startDate: new FormControl<Date | null>(null, Validators.required),
    endDate: new FormControl<Date | null>(null, Validators.required),
  });

  ngOnInit(): void {
    this.form.get('description')?.valueChanges.subscribe((value) => {
      console.log('description changed', value);
    });
  }

  onSubmit() {
    console.log(this.form.value, this.form);
  }
}
