import {
    Injectable,
    NotFoundException,
    ForbiddenException,
} from "@nestjs/common";
import { PrismaService } from "../shared/prisma/prisma.service";
import { CreatePhotocardDto } from "./dto/create-photocard.dto";
import { UpdatePhotocardDto } from "./dto/update-photocard.dto";

@Injectable()
export class PhotocardsService {
    constructor(private prisma: PrismaService) {}

    async create(userId: number, createPhotocardDto: CreatePhotocardDto) {
        // Validate binder ownership if binderId is provided
        if (createPhotocardDto.binderId) {
            await this.validateBinderOwnership(
                createPhotocardDto.binderId,
                userId
            );
        }

        return this.prisma.photocard.create({
            data: {
                ...createPhotocardDto,
                userId,
            },
        });
    }

    async findAllByUser(
        userId: number,
        filters?: { isForSale?: boolean; binderId?: number; q?: string }
    ) {
        const where: any = { userId };

        if (filters?.isForSale !== undefined) {
            where.isForSale = filters.isForSale;
        }

        if (filters?.binderId) {
            where.binderId = filters.binderId;
        }

        if (filters?.q) {
            where.OR = [{ name: { contains: filters.q, mode: "insensitive" } }];
        }

        return this.prisma.photocard.findMany({
            where,
            include: {
                binder: {
                    select: {
                        id: true,
                        name: true,
                        icon: true,
                        color: true,
                    },
                },
            },
            orderBy: { createdAt: "desc" },
        });
    }

    async findAllByUsername(
        username: string,
        filters?: { isForSale?: boolean; binderId?: number; q?: string }
    ) {
        const user = await this.prisma.user.findUnique({
            where: { username },
            select: { id: true },
        });

        if (!user) {
            throw new NotFoundException("User not found");
        }

        const where: any = { userId: user.id };

        if (filters?.isForSale !== undefined) {
            where.isForSale = filters.isForSale;
        }

        if (filters?.binderId) {
            where.binderId = filters.binderId;
        }

        if (filters?.q) {
            where.OR = [
                { name: { contains: filters.q, mode: "insensitive" } },
                { description: { contains: filters.q, mode: "insensitive" } },
            ];
        }

        return this.prisma.photocard.findMany({
            where,
            include: {
                binder: {
                    select: {
                        id: true,
                        name: true,
                        icon: true,
                        color: true,
                    },
                },
                user: {
                    select: {
                        id: true,
                        username: true,
                        avatarUrl: true,
                        emoji: true,
                    },
                },
            },
            orderBy: { createdAt: "desc" },
        });
    }

    async findOne(id: number, userId: number) {
        const photocard = await this.prisma.photocard.findUnique({
            where: { id },
            include: {
                binder: {
                    select: {
                        id: true,
                        name: true,
                        icon: true,
                        color: true,
                    },
                },
                user: {
                    select: {
                        id: true,
                        username: true,
                        avatarUrl: true,
                        emoji: true,
                    },
                },
            },
        });

        if (!photocard) {
            throw new NotFoundException("Photocard not found");
        }

        if (photocard.userId !== userId) {
            throw new ForbiddenException(
                "You do not have access to this photocard"
            );
        }

        return photocard;
    }

    async update(
        id: number,
        userId: number,
        updatePhotocardDto: UpdatePhotocardDto
    ) {
        await this.validatePhotocardOwnership(id, userId);

        // Validate binder ownership if binderId is being updated
        if (updatePhotocardDto.binderId) {
            await this.validateBinderOwnership(
                updatePhotocardDto.binderId,
                userId
            );
        }

        return this.prisma.photocard.update({
            where: { id },
            data: updatePhotocardDto,
        });
    }

    async remove(id: number, userId: number) {
        await this.validatePhotocardOwnership(id, userId);

        return this.prisma.photocard.delete({
            where: { id },
        });
    }

    async getSalesByUser(
        username: string,
        filters?: { binderId?: number; q?: string }
    ) {
        const user = await this.prisma.user.findUnique({
            where: { username },
            select: { id: true },
        });

        if (!user) {
            throw new NotFoundException("User not found");
        }

        const where: any = {
            userId: user.id,
            isForSale: true,
        };

        if (filters?.binderId) {
            where.binderId = filters.binderId;
        }

        if (filters?.q) {
            where.OR = [{ name: { contains: filters.q, mode: "insensitive" } }];
        }

        return this.prisma.photocard.findMany({
            where,
            include: {
                binder: {
                    select: {
                        id: true,
                        name: true,
                        icon: true,
                        color: true,
                    },
                },
                user: {
                    select: {
                        id: true,
                        username: true,
                        avatarUrl: true,
                        emoji: true,
                    },
                },
            },
            orderBy: { createdAt: "desc" },
        });
    }

    private async validatePhotocardOwnership(
        photocardId: number,
        userId: number
    ) {
        const photocard = await this.prisma.photocard.findUnique({
            where: { id: photocardId },
        });

        if (!photocard) {
            throw new NotFoundException("Photocard not found");
        }

        if (photocard.userId !== userId) {
            throw new ForbiddenException(
                "You do not have access to this photocard"
            );
        }

        return photocard;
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
