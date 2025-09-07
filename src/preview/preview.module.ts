import { Module } from "@nestjs/common";
import { PreviewService } from "./preview.service";
import { PreviewController } from "./preview.controller";
import { PrismaModule } from "../shared/prisma/prisma.module";

@Module({
    imports: [PrismaModule],
    controllers: [PreviewController],
    providers: [PreviewService],
    exports: [PreviewService],
})
export class PreviewModule {}
