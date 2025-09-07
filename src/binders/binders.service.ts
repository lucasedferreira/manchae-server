import {
    Injectable,
    NotFoundException,
    ForbiddenException,
} from "@nestjs/common";
import { PrismaService } from "../shared/prisma/prisma.service";
import { CreateBinderDto } from "./dto/create-binder.dto";
import { UpdateBinderDto } from "./dto/update-binder.dto";

@Injectable()
export class BindersService {
    constructor(private prisma: PrismaService) {}

    async create(userId: number, createBinderDto: CreateBinderDto) {
        return this.prisma.binder.create({
            data: {
                ...createBinderDto,
                userId,
            },
            include: {
                _count: {
                    select: { photocards: true },
                },
            },
        });
    }

    async findAllByUser(userId: number) {
        return this.prisma.binder.findMany({
            where: { userId },
            include: {
                _count: {
                    select: { photocards: true },
                },
            },
            orderBy: { createdAt: "desc" },
        });
    }

    async findOne(id: number, userId: number) {
        const binder = await this.prisma.binder.findUnique({
            where: { id },
            include: {
                _count: {
                    select: { photocards: true },
                },
                photocards: {
                    orderBy: { createdAt: "desc" },
                },
            },
        });

        if (!binder) {
            throw new NotFoundException("Binder not found");
        }

        if (binder.userId !== userId) {
            throw new ForbiddenException(
                "You do not have access to this binder"
            );
        }

        return binder;
    }

    async findAllByUsername(username: string) {
        const user = await this.prisma.user.findUnique({
            where: { username },
            include: {
                binders: {
                    include: {
                        _count: {
                            select: { photocards: true },
                        },
                    },
                    orderBy: { createdAt: "desc" },
                },
            },
        });

        if (!user) {
            throw new NotFoundException("User not found");
        }

        return user.binders;
    }

    async findOneByUsername(username: string, binderId: number) {
        const binder = await this.prisma.binder.findFirst({
            where: {
                id: binderId,
                user: {
                    username: username,
                },
            },
            include: {
                _count: {
                    select: { photocards: true },
                },
                photocards: {
                    orderBy: { createdAt: "desc" },
                },
                user: {
                    select: {
                        id: true,
                        username: true
                    },
                },
            },
        });

        if (!binder) {
            throw new NotFoundException("Binder not found");
        }

        return binder;
    }

    async update(id: number, userId: number, updateBinderDto: UpdateBinderDto) {
        const binder = await this.validateBinderOwnership(id, userId);

        return this.prisma.binder.update({
            where: { id },
            data: updateBinderDto,
            include: {
                _count: {
                    select: { photocards: true },
                },
            },
        });
    }

    async remove(id: number, userId: number) {
        await this.validateBinderOwnership(id, userId);

        return this.prisma.binder.delete({
            where: { id },
        });
    }

    private async validateBinderOwnership(binderId: number, userId: number) {
        const binder = await this.prisma.binder.findUnique({
            where: { id: binderId },
        });

        if (!binder) {
            throw new NotFoundException("Binder not found");
        }

        if (binder.userId !== userId) {
            throw new ForbiddenException(
                "You do not have access to this binder"
            );
        }

        return binder;
    }
}
