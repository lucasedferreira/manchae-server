import {
    Injectable,
    NotFoundException,
    ForbiddenException,
} from "@nestjs/common";
import { PrismaService } from "../shared/prisma/prisma.service";
import { UpdateUserDto } from "./dto/update-user.dto";

@Injectable()
export class UsersService {
    constructor(private prisma: PrismaService) {}

    async findByUsername(username: string) {
        const user = await this.prisma.user.findUnique({
            where: { username },
            select: {
                id: true,
                username: true,
                pronouns: true,
                bio: true,
                emoji: true,
                avatarUrl: true,
                createdAt: true,
                binders: {
                    select: {
                        id: true,
                        name: true,
                        icon: true,
                        color: true,
                        _count: {
                            select: { photocards: true },
                        },
                    },
                },
                photocards: {
                    where: { isForSale: true },
                    select: {
                        id: true,
                        name: true,
                        imageUrl: true,
                        isForSale: true,
                        createdAt: true,
                    },
                },
                groupsFollow: {
                    select: {
                        id: true,
                        name: true,
                        isFavorite: true,
                    },
                },
            },
        });

        if (!user) {
            throw new NotFoundException("User not found");
        }

        return user;
    }

    async updateUser(userId: number, updateUserDto: UpdateUserDto) {
        return this.prisma.user.update({
            where: { id: userId },
            data: updateUserDto,
            select: {
                id: true,
                username: true,
                email: true,
                pronouns: true,
                bio: true,
                emoji: true,
                avatarUrl: true,
                createdAt: true,
                updatedAt: true,
            },
        });
    }

    async getUserProfile(userId: number) {
        return this.prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                username: true,
                email: true,
                pronouns: true,
                bio: true,
                emoji: true,
                avatarUrl: true,
                createdAt: true,
                updatedAt: true,
                binders: {
                    select: {
                        id: true,
                        name: true,
                        icon: true,
                        color: true,
                        _count: {
                            select: { photocards: true },
                        },
                    },
                },
                groupsFollow: {
                    select: {
                        id: true,
                        name: true,
                        isFavorite: true,
                    },
                },
            },
        });
    }
}
