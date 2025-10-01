import { Injectable } from '@angular/core';
import { Todo } from '../models/todo.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private todos: Todo[] = [];

  private idCounter: number;

  private todosSubject = new BehaviorSubject<Todo[]>(
    this.loadFromLocalStorage()
  );
  todo$ = this.todosSubject.asObservable();

  constructor() {
    const loadedTodos = this.loadFromLocalStorage();
    this.idCounter = loadedTodos.length + 1;
  }

  private saveToLocalStorage(todos: Todo[]) {
    localStorage.setItem('todos', JSON.stringify(todos));
  }

  private loadFromLocalStorage(): Todo[] {
    const data = localStorage.getItem('todos');
    if (!data) return [];
    try {
      return JSON.parse(data) as Todo[];
    } catch (error) {
      console.error('Error parsing todos from localStorage', error);
      return [];
    }
  }

  public getTodos(): Todo[] {
    this.todos = this.loadFromLocalStorage();
    return this.todos;
  }

  addTodo(data: Omit<Todo, 'id' | 'createdAt'>) {
    const newTodo: Todo = {
      id: this.idCounter++,
      title: data.title,
      description: data.description,
      status: data.status,
      createdAt: new Date(),
      startDate: data.startDate,
      endDate: data.endDate,
    };
    const next = [newTodo, ...this.todosSubject.value];
    this.saveToLocalStorage(next);
    this.todosSubject.next(next);
  }
}
