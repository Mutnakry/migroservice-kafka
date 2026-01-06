export declare class UserDto {
    id: string;
    name: string;
    email: string;
    role: string;
    createdAt: Date;
}
export declare class UsersResponseDto {
    data: UserDto[];
    count: number;
}
export declare class UserResponseDto {
    data: UserDto;
}
