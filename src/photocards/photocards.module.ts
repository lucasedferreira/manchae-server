import { Module } from "@nestjs/common";
import { PhotocardsService } from "./photocards.service";
import { PhotocardsController } from "./photocards.controller";
import { PrismaModule } from "../shared/prisma/prisma.module";

@Module({
    imports: [PrismaModule],
    controllers: [PhotocardsController],
    providers: [PhotocardsService],
    exports: [PhotocardsService],
})
export class PhotocardsModule {}
