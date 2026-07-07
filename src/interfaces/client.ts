// src/interfaces/client.ts

export interface CreateClientDto {
    fullName: string;
    panNumber: string;
    dob: string;
    mobile: string;
    email: string;
    accountType: string;
    segment: string;
}

export interface ApiResponse<T = any> {
    success: boolean;
    message: string;
    data?: T;
    errors?: any;
}