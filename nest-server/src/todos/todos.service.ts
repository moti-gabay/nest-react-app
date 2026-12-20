import { Injectable } from '@nestjs/common';
import { CreateTodoDto } from './dto/create-todo.dto.js';
import { UpdateTodoDto } from './dto/update-todo.dto.js';
import { Todo } from './entities/todo.entity.js';

@Injectable()
export class TodosService {
  private todos: Todo[] = [];
  private nestId = 1;
  create(createTodoDto: CreateTodoDto) {
    const todo: Todo = {
      id: this.nestId++,
      title: createTodoDto.title,
      done: false,
      createdAt: new Date()
    }
    this.todos.push(todo);
    return todo;
  }
  findAll() {
    return this.todos;
  }
  findOne(id: number) {
    return this.todos.find((t) => t.id === id);
  }

  update(id: number, updateTodoDto: UpdateTodoDto) {
    return `This action updates a #${id} todo`;
  }

  remove(id: number) {
    return `This action removes a #${id} todo`;
  }
}
