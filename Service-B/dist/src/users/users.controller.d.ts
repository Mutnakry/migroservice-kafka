import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    create(createUserDto: CreateUserDto): Promise<{
        data: {
            name: string;
            id: string;
            email: string | null;
            passwordHash: string | null;
            googleId: string | null;
            role: import(".prisma/client").$Enums.Role;
            phoneNumber: string | null;
            profileImage: string | null;
            status: import(".prisma/client").$Enums.UserStatus;
            walletCurrency: import(".prisma/client").$Enums.Currency;
            balance: import("@prisma/client/runtime/library").Decimal;
            createdAt: Date;
            updatedAt: Date;
        };
    }>;
    findAll(): Promise<{
        data: {
            name: string;
            id: string;
            email: string | null;
            passwordHash: string | null;
            googleId: string | null;
            role: import(".prisma/client").$Enums.Role;
            phoneNumber: string | null;
            profileImage: string | null;
            status: import(".prisma/client").$Enums.UserStatus;
            walletCurrency: import(".prisma/client").$Enums.Currency;
            balance: import("@prisma/client/runtime/library").Decimal;
            createdAt: Date;
            updatedAt: Date;
        }[];
        count: number;
    }>;
    findOne(id: string): Promise<{
        data: {
            name: string;
            id: string;
            email: string | null;
            passwordHash: string | null;
            googleId: string | null;
            role: import(".prisma/client").$Enums.Role;
            phoneNumber: string | null;
            profileImage: string | null;
            status: import(".prisma/client").$Enums.UserStatus;
            walletCurrency: import(".prisma/client").$Enums.Currency;
            balance: import("@prisma/client/runtime/library").Decimal;
            createdAt: Date;
            updatedAt: Date;
        };
    }>;
    update(id: string, updateUserDto: UpdateUserDto): Promise<{
        data: {
            name: string;
            id: string;
            email: string | null;
            passwordHash: string | null;
            googleId: string | null;
            role: import(".prisma/client").$Enums.Role;
            phoneNumber: string | null;
            profileImage: string | null;
            status: import(".prisma/client").$Enums.UserStatus;
            walletCurrency: import(".prisma/client").$Enums.Currency;
            balance: import("@prisma/client/runtime/library").Decimal;
            createdAt: Date;
            updatedAt: Date;
        };
    }>;
    patch(id: string, updateUserDto: UpdateUserDto): Promise<{
        data: {
            name: string;
            id: string;
            email: string | null;
            passwordHash: string | null;
            googleId: string | null;
            role: import(".prisma/client").$Enums.Role;
            phoneNumber: string | null;
            profileImage: string | null;
            status: import(".prisma/client").$Enums.UserStatus;
            walletCurrency: import(".prisma/client").$Enums.Currency;
            balance: import("@prisma/client/runtime/library").Decimal;
            createdAt: Date;
            updatedAt: Date;
        };
    }>;
    remove(id: string): Promise<{
        data: {
            name: string;
            id: string;
            email: string | null;
            passwordHash: string | null;
            googleId: string | null;
            role: import(".prisma/client").$Enums.Role;
            phoneNumber: string | null;
            profileImage: string | null;
            status: import(".prisma/client").$Enums.UserStatus;
            walletCurrency: import(".prisma/client").$Enums.Currency;
            balance: import("@prisma/client/runtime/library").Decimal;
            createdAt: Date;
            updatedAt: Date;
        };
    }>;
    findByIds(ids: string): Promise<{
        data: {
            name: string;
            id: string;
            email: string | null;
            passwordHash: string | null;
            googleId: string | null;
            role: import(".prisma/client").$Enums.Role;
            phoneNumber: string | null;
            profileImage: string | null;
            status: import(".prisma/client").$Enums.UserStatus;
            walletCurrency: import(".prisma/client").$Enums.Currency;
            balance: import("@prisma/client/runtime/library").Decimal;
            createdAt: Date;
            updatedAt: Date;
        }[];
        count: number;
    }>;
}
