"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
const bcrypt = require("bcrypt");
let UsersService = class UsersService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll() {
        return this.prisma.user.findMany({
            orderBy: {
                createdAt: 'desc',
            },
        });
    }
    async findOne(id) {
        const user = await this.prisma.user.findUnique({
            where: { id },
        });
        if (!user) {
            throw new common_1.NotFoundException(`User with ID ${id} not found`);
        }
        return user;
    }
    async findByIds(ids) {
        return this.prisma.user.findMany({
            where: {
                id: {
                    in: ids,
                },
            },
        });
    }
    async create(createUserDto) {
        let passwordHash = null;
        if (createUserDto.password) {
            passwordHash = await bcrypt.hash(createUserDto.password, 10);
        }
        try {
            return await this.prisma.user.create({
                data: {
                    name: createUserDto.name,
                    email: createUserDto.email,
                    passwordHash,
                    role: createUserDto.role || client_1.Role.USER,
                    phoneNumber: createUserDto.phoneNumber,
                    profileImage: createUserDto.profileImage,
                    status: createUserDto.status || client_1.UserStatus.ACTIVE,
                    walletCurrency: createUserDto.walletCurrency || client_1.Currency.USD,
                },
            });
        }
        catch (error) {
            if (error.code === 'P2002') {
                throw new common_1.ConflictException('User with this email, phone number, or googleId already exists');
            }
            throw error;
        }
    }
    async update(id, updateUserDto) {
        const user = await this.findOne(id);
        let passwordHash = user.passwordHash;
        if (updateUserDto.password) {
            passwordHash = await bcrypt.hash(updateUserDto.password, 10);
        }
        try {
            return await this.prisma.user.update({
                where: { id },
                data: {
                    name: updateUserDto.name,
                    email: updateUserDto.email,
                    passwordHash,
                    role: updateUserDto.role,
                    phoneNumber: updateUserDto.phoneNumber,
                    profileImage: updateUserDto.profileImage,
                    status: updateUserDto.status,
                    walletCurrency: updateUserDto.walletCurrency,
                    balance: updateUserDto.balance,
                },
            });
        }
        catch (error) {
            if (error.code === 'P2002') {
                throw new common_1.ConflictException('User with this email, phone number, or googleId already exists');
            }
            throw error;
        }
    }
    async remove(id) {
        const user = await this.findOne(id);
        await this.prisma.user.delete({
            where: { id },
        });
        return user;
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], UsersService);
//# sourceMappingURL=users.service.js.map