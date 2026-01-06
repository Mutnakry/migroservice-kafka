import { Role, UserStatus, Currency } from '@prisma/client';
export declare class UpdateUserDto {
    name?: string;
    email?: string;
    password?: string;
    role?: Role;
    phoneNumber?: string;
    profileImage?: string;
    status?: UserStatus;
    walletCurrency?: Currency;
    balance?: number;
}
