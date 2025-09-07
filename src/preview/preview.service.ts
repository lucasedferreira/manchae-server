import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../shared/prisma/prisma.service";

@Injectable()
export class PreviewService {
    constructor(private prisma: PrismaService) {}

    async generateUserPreview(username: string) {
        const user = await this.prisma.user.findUnique({
            where: { username },
            select: {
                id: true,
                username: true,
                pronouns: true,
                bio: true,
                emoji: true,
                avatarUrl: true,
                _count: {
                    select: {
                        photocards: true,
                        binders: true,
                        wishlist: true,
                    },
                },
            },
        });

        if (!user) {
            throw new NotFoundException("User not found");
        }

        return {
            title: `${user.username}'s K-Pop Collection | Manchae`,
            description:
                user.bio ||
                `Explore ${user.username}'s K-Pop photocard collection on Manchae`,
            image: user.avatarUrl,
            url: `${process.env.FRONTEND_URL || "http://localhost:3001"}/${user.username}`,
            type: "profile",
            siteName: "Manchae",
            stats: {
                photocards: user._count.photocards,
                binders: user._count.binders,
                wishlist: user._count.wishlist,
            },
        };
    }

    async generateSalesPreview(username: string) {
        const user = await this.prisma.user.findUnique({
            where: { username },
            select: {
                id: true,
                username: true,
                avatarUrl: true,
                photocards: {
                    where: { isForSale: true },
                    select: { imageUrl: true },
                },
            },
        });

        if (!user) {
            throw new NotFoundException("User not found");
        }

        const salesCount = user.photocards.length;
        const previewImage = user.photocards[0]?.imageUrl || user.avatarUrl;

        return {
            title: `${user.username}'s K-Pop Photocards for Sale | Manchae`,
            description: `Browse ${salesCount} K-Pop photocards for sale from ${user.username}'s collection`,
            image: previewImage,
            url: `${process.env.FRONTEND_URL || "http://localhost:3001"}/${user.username}/sales`,
            type: "website",
            siteName: "Manchae",
        };
    }

    async generateWishlistPreview(username: string) {
        const user = await this.prisma.user.findUnique({
            where: { username },
            select: {
                id: true,
                username: true,
                avatarUrl: true,
                wishlist: {
                    select: { imageUrl: true },
                },
            },
        });

        if (!user) {
            throw new NotFoundException("User not found");
        }

        const wishlistCount = user.wishlist.length;
        const previewImage = user.wishlist[0]?.imageUrl || user.avatarUrl;

        return {
            title: `${user.username}'s K-Pop Wishlist | Manchae`,
            description: `View ${wishlistCount} K-Pop photocards on ${user.username}'s wishlist`,
            image: previewImage,
            url: `${process.env.FRONTEND_URL || "http://localhost:3001"}/${user.username}/wishlist`,
            type: "website",
            siteName: "Manchae",
        };
    }
}
