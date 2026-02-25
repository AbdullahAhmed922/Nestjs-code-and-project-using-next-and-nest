import { Controller, Get } from '@nestjs/common';

@Controller('user') // It is a decorator to define a controller with the route 'user' A decorator is a special kind of function that can modify classes and their members. It start with @.
export class UserController {
  @Get()
  getUser() {
    return { name: 'John Doe', age: 30 };
  }
}
