export interface User {
    _id?: string;
    id?: string | number;
    name: string;
    email: string;
    phone?: string;
    address?: string;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface CreateUserDTO {
    name: string;
    email: string;
    phone?: string;
    address?: string;
}

export interface UpdateUserDTO {
    name?: string;
    email?: string;
    phone?: string;
    address?: string;
}

export interface ApiResponse<T> {
    data: T;
    message?: string;
    status: number;
}
