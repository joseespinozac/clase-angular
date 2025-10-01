import { Component, OnInit } from '@angular/core';
import { TodoService } from '../../services/todo';
import { Todo } from '../../models/todo.model';
import { CommonModule } from '@angular/common';
import { from, map, mergeMap, Observable, tap } from 'rxjs';
import { toObservable } from '@angular/core/rxjs-interop';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-todo-list',
  imports: [CommonModule, MatCardModule, MatButtonModule],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.scss',
})
export class TodoList implements OnInit {
  todos$!: Observable<Todo[]>;
  todos: Todo[] = [];

  constructor(private todoService: TodoService) {}

  ngOnInit() {
    // Inicializando el observable
    this.todos$ = this.todoService.todo$.pipe(
      map((value) => {
        return value.map((t) => ({
          ...t,
          title: t.title.toUpperCase(),
        }));
      })
    );

    // this.todoService.addTodo({
    //   title: 'Tarea 1',
    //   description: 'Descripción de la tarea 1',
    //   status: 'pendiente',
    //   startDate: new Date(),
    //   endDate: new Date(),
    // });
    // this.todoService.addTodo({
    //   title: 'Tarea 2',
    //   description: 'Descripción de la tarea 2',
    //   status: 'pendiente',
    //   startDate: new Date(),
    //   endDate: new Date(),
    // });
    // this.todoService.addTodo({
    //   title: 'Tarea 3',
    //   description: 'Descripción de la tarea 3',
    //   status: 'pendiente',
    //   startDate: new Date(),
    //   endDate: new Date(),
    // });
    // this.todoService.addTodo({
    //   title: 'Tarea 4',
    //   description: 'Descripción de la tarea 4',
    //   status: 'pendiente',
    //   startDate: new Date(),
    //   endDate: new Date(),
    // });
  }
}
