import { UsersService } from './users.service';
export declare class UsersKafkaController {
    private readonly usersService;
    constructor(usersService: UsersService);
    getUserById(data: any): Promise<{
        id: string;
        name: string;
        email: string;
        role: import(".prisma/client").$Enums.Role;
        createdAt: string;
    }>;
    getUsersByIds(data: {
        ids: string[];
    }): Promise<{
        id: string;
        name: string;
        email: string;
        role: import(".prisma/client").$Enums.Role;
        createdAt: string;
    }[]>;
    getAllUsers(): Promise<{
        id: string;
        name: string;
        email: string;
        role: import(".prisma/client").$Enums.Role;
        createdAt: string;
    }[]>;
}
