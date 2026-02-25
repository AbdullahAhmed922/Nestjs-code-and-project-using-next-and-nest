/* eslint-disable prettier/prettier */
import { Controller , Get } from '@nestjs/common';

@Controller('app') //Decorator
export class AppController {
    @Get()
    getUser(){
        return 'USER API FETCHED SUCCESSFULLY';
    }
}  
