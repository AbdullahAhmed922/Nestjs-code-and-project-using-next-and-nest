import { Get, Injectable } from '@nestjs/common';

@Injectable()
export class CategoryService {
    @Get()
    getCategories(){
        return ['Module', 'Component', 'Service', 'Controller'];
    }
}
