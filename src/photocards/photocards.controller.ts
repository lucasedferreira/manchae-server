import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    Delete,
    UseGuards,
    Request,
    Query,
} from "@nestjs/common";
import { PhotocardsService } from "./photocards.service";
import { CreatePhotocardDto } from "./dto/create-photocard.dto";
import { UpdatePhotocardDto } from "./dto/update-photocard.dto";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { Public } from "../auth/decorators/public.decorator";

@Controller("photocards")
export class PhotocardsController {
    constructor(private readonly photocardsService: PhotocardsService) {}

    @Post()
    @UseGuards(JwtAuthGuard)
    create(@Request() req, @Body() createPhotocardDto: CreatePhotocardDto) {
        return this.photocardsService.create(
            req.user.userId,
            createPhotocardDto
        );
    }

    @Get()
    @UseGuards(JwtAuthGuard)
    findAll(
        @Request() req,
        @Query("sale") isForSale?: string,
        @Query("binder") binderId?: string,
        @Query("q") search?: string
    ) {
        const filters: any = {};

        if (isForSale !== undefined) {
            filters.isForSale = isForSale === "true";
        }

        if (binderId) {
            filters.binderId = parseInt(binderId);
        }

        if (search) {
            filters.q = search;
        }

        return this.photocardsService.findAllByUser(req.user.userId, filters);
    }

    @Get("user/:username")
    @Public()
    getUserPhotocards(
        @Param("username") username: string,
        @Query("sale") isForSale?: string,
        @Query("binder") binderId?: string,
        @Query("q") search?: string
    ) {
        const filters: any = {};

        if (isForSale !== undefined) {
            filters.isForSale = isForSale === "true";
        }

        if (binderId) {
            filters.binderId = parseInt(binderId);
        }

        if (search) {
            filters.q = search;
        }

        return this.photocardsService.findAllByUsername(username, filters);
    }

    @Get(":id")
    @UseGuards(JwtAuthGuard)
    findOne(@Request() req, @Param("id") id: string) {
        return this.photocardsService.findOne(+id, req.user.userId);
    }

    @Patch(":id")
    @UseGuards(JwtAuthGuard)
    update(
        @Request() req,
        @Param("id") id: string,
        @Body() updatePhotocardDto: UpdatePhotocardDto
    ) {
        return this.photocardsService.update(
            +id,
            req.user.userId,
            updatePhotocardDto
        );
    }

    @Delete(":id")
    @UseGuards(JwtAuthGuard)
    remove(@Request() req, @Param("id") id: string) {
        return this.photocardsService.remove(+id, req.user.userId);
    }

    @Get("user/:username/sales")
    getSales(
        @Param("username") username: string,
        @Query("binder") binderId?: string,
        @Query("q") search?: string
    ) {
        const filters: any = {};

        if (binderId) {
            filters.binderId = parseInt(binderId);
        }

        if (search) {
            filters.q = search;
        }

        return this.photocardsService.getSalesByUser(username, filters);
    }
}
