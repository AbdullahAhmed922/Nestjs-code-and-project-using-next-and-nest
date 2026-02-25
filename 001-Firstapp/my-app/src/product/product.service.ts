import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductService {
  private products = [
    { id: 1, name: 'Apple', price: 100 },
    { id: 2, name: 'Banana', price: 50 },
  ];
}
