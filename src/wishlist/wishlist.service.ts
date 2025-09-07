import {
    Injectable,
    NotFoundException,
    ForbiddenException,
} from "@nestjs/common";
import { PrismaService } from "../shared/prisma/prisma.service";
import { CreateWishlistItemDto } from "./dto/create-wishlist-item.dto";
import { UpdateWishlistItemDto } from "./dto/update-wishlist-item.dto";

@Injectable()
export class WishlistService {
    constructor(private prisma: PrismaService) {}

    async create(userId: number, createWishlistItemDto: CreateWishlistItemDto) {
        return this.prisma.wishlistItem.create({
            data: {
                ...createWishlistItemDto,
                userId,
            },
        });
    }

    async findAllByUser(userId: number) {
        return this.prisma.wishlistItem.findMany({
            where: { userId },
            orderBy: { createdAt: "desc" },
        });
    }

    async findOne(id: number, userId: number) {
        const wishlistItem = await this.prisma.wishlistItem.findUnique({
            where: { id },
        });

        if (!wishlistItem) {
            throw new NotFoundException("Wishlist item not found");
        }

        if (wishlistItem.userId !== userId) {
            throw new ForbiddenException(
                "You do not have access to this wishlist item"
            );
        }

        return wishlistItem;
    }

    async update(
        id: number,
        userId: number,
        updateWishlistItemDto: UpdateWishlistItemDto
    ) {
        await this.validateWishlistItemOwnership(id, userId);

        return this.prisma.wishlistItem.update({
            where: { id },
            data: updateWishlistItemDto,
        });
    }

    async remove(id: number, userId: number) {
        await this.validateWishlistItemOwnership(id, userId);

        return this.prisma.wishlistItem.delete({
            where: { id },
        });
    }

    async getUserWishlist(username: string) {
        const user = await this.prisma.user.findUnique({
            where: { username },
            select: { id: true, username: true },
        });

        if (!user) {
            throw new NotFoundException("User not found");
        }

        return this.prisma.wishlistItem.findMany({
            where: { userId: user.id },
            orderBy: { createdAt: "desc" },
        });
    }

    private async validateWishlistItemOwnership(
        itemId: number,
        userId: number
    ) {
        const item = await this.prisma.wishlistItem.findUnique({
            where: { id: itemId },
        });

        if (!item) {
            throw new NotFoundException("Wishlist item not found");
        }

        if (item.userId !== userId) {
            throw new ForbiddenException(
                "You do not have access to this wishlist item"
            );
        }

        return item;
    }
}
