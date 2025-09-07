import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
    console.log("Seeding database...");

    // Criar usuário de teste
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash("password123", saltRounds);

    const user = await prisma.user.create({
        data: {
            username: "testuser",
            email: "test@manchae.com",
            passwordHash: hashedPassword,
            pronouns: "they/them",
            bio: "K-Pop enthusiast and photocard collector!",
            emoji: "💖",
            avatarUrl: "https://i.ibb.co/default-avatar.png",
        },
    });

    console.log(`Created user: ${user.username}`);

    // Criar grupos seguidos
    const groups = await prisma.groupFollow.createMany({
        data: [
            { userId: user.id, name: "BTS", isFavorite: true },
            { userId: user.id, name: "BLACKPINK", isFavorite: false },
            { userId: user.id, name: "TWICE", isFavorite: false },
            { userId: user.id, name: "Stray Kids", isFavorite: false },
        ],
    });

    console.log(`Created ${groups.count} group follows`);

    // Criar binders
    const binder1 = await prisma.binder.create({
        data: {
            userId: user.id,
            name: "BTS Collection",
            icon: "💜",
            color: "#8A2BE2",
        },
    });

    const binder2 = await prisma.binder.create({
        data: {
            userId: user.id,
            name: "Random Photocards",
            icon: "🌟",
            color: "#FFD700",
        },
    });

    console.log("Created binders");

    // Criar photocards
    const photocards = await prisma.photocard.createMany({
        data: [
            {
                userId: user.id,
                binderId: binder1.id,
                name: "Jungkook - Proof",
                imageUrl: "https://i.ibb.co/jungkok-proof.jpg",
                isForSale: false,
            },
            {
                userId: user.id,
                binderId: binder1.id,
                name: "V - Love Yourself",
                imageUrl: "https://i.ibb.co/v-love-yourself.jpg",
                isForSale: true,
            },
            {
                userId: user.id,
                binderId: binder2.id,
                name: "Lisa - Born Pink",
                imageUrl: "https://i.ibb.co/lisa-born-pink.jpg",
                isForSale: false,
            },
            {
                userId: user.id,
                binderId: binder2.id,
                name: "Nayeon - POP!",
                imageUrl: "https://i.ibb.co/nayeon-pop.jpg",
                isForSale: true,
            },
        ],
    });

    console.log(`Created ${photocards.count} photocards`);

    // Criar wishlist items
    const wishlistItems = await prisma.wishlistItem.createMany({
        data: [
            {
                userId: user.id,
                name: "Jimin - Face",
                imageUrl: "https://i.ibb.co/jimin-face.jpg",
            },
            {
                userId: user.id,
                name: "Jisoo - Flower",
                imageUrl: "https://i.ibb.co/jisoo-flower.jpg",
            },
        ],
    });

    console.log(`Created ${wishlistItems.count} wishlist items`);

    console.log("Seeding completed!");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
