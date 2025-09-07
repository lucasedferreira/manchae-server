import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { AuthModule } from "./auth/auth.module";
import { UsersModule } from "./users/users.module";
import { BindersModule } from "./binders/binders.module";
import { PhotocardsModule } from "./photocards/photocards.module";
import { WishlistModule } from "./wishlist/wishlist.module";
import { UploadsModule } from "./uploads/uploads.module";
import { PreviewModule } from "./preview/preview.module";
import { PrismaModule } from "./shared/prisma/prisma.module";

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
        }),
        PrismaModule,
        AuthModule,
        UsersModule,
        BindersModule,
        PhotocardsModule,
        WishlistModule,
        UploadsModule,
        PreviewModule,
    ],
})
export class AppModule {}
