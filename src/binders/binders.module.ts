import { Module } from "@nestjs/common";
import { BindersService } from "./binders.service";
import { BindersController } from "./binders.controller";
import { PrismaModule } from "../shared/prisma/prisma.module";

@Module({
    imports: [PrismaModule],
    controllers: [BindersController],
    providers: [BindersService],
    exports: [BindersService],
})
export class BindersModule {}
