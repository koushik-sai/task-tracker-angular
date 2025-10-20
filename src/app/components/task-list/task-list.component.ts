import { Component } from '@angular/core';
import { Task } from '../../models/task.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskItemComponent } from '../task-item/task-item.component';

@Component({
  selector: 'app-task-list',
  standalone:true,
  imports:[CommonModule,FormsModule,TaskItemComponent],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent {
  tasks: Task[] = [
    { id: 1, title: 'Learn Angular Basics', completed: false },
    { id: 2, title: 'Build Task Tracker App', completed: false },
    { id: 3, title: 'Push Code to GitHub', completed: true },
  ];

  addTask(titleInput: HTMLInputElement) {
    const title = titleInput.value.trim();
    if (title) {
      this.tasks.push({
        id: this.tasks.length + 1,
        title,
        completed: false
      });
      titleInput.value = '';
    }
  }

  toggleCompletion(task: Task) {
    task.completed = !task.completed;
  }

  deleteTask(task: Task) {
    this.tasks = this.tasks.filter(t => t.id !== task.id);
  }
}
