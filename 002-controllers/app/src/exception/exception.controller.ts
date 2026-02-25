import { Controller, Get, Param, ParseIntPipe, UseFilters } from '@nestjs/common';
import { HttpExtensionFilter } from 'src/filters/http-extension/http-extension.filter';

@Controller('exception')
@UseFilters(HttpExtensionFilter)
export class ExceptionController {
    @Get('hello/:id')
    getHello(@Param('id',ParseIntPipe) id: number) {
        return `Hello, your ID is ${id}`;
    }
}
