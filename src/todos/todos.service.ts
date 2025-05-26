import { Injectable } from '@nestjs/common';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
// import { PrismaClient } from './generated/prisma'

// const prisma = new PrismaClient()
@Injectable()
export class TodosService {
  create(createTodoDto: CreateTodoDto) {
    return `This action adds a new todo - 
    title : ${createTodoDto.title} 
    is_done ${createTodoDto.is_done}`;
  }

  findAll() {
    return `This action returns all todos`;
  }

  findOne(id: number) {
    return `This action returns a #${id} todo`;
  }

  update(id: number, updateTodoDto: UpdateTodoDto) {
    return `This action update a new todo - 
    id : ${id}
    title : ${updateTodoDto.title} 
    is_done ${updateTodoDto.is_done}`;
  }

  remove(id: number) {
    return `This action removes a #${id} todo`;
  }
}
