import { Injectable } from '@nestjs/common';
import { Customer } from './interfaces/customer.interface';
import { CreateCustomerDto } from './dto/create-customer.dto';

@Injectable()
export class CustomerService {
    private customers: Customer[] = []

    getAllCustomers(): Customer[] {
        return this.customers;
    }
    addCustomer(createCustomer: CreateCustomerDto):Customer{
        const newCustomer: Customer = {
            id: Date.now(),
            ...createCustomer
        }
        this.customers.push(newCustomer)
        return newCustomer;
    }
}