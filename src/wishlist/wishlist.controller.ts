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
} from "@nestjs/common";
import { WishlistService } from "./wishlist.service";
import { CreateWishlistItemDto } from "./dto/create-wishlist-item.dto";
import { UpdateWishlistItemDto } from "./dto/update-wishlist-item.dto";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";

@Controller("wishlist")
export class WishlistController {
    constructor(private readonly wishlistService: WishlistService) {}

    @Post()
    @UseGuards(JwtAuthGuard)
    create(
        @Request() req,
        @Body() createWishlistItemDto: CreateWishlistItemDto
    ) {
        return this.wishlistService.create(
            req.user.userId,
            createWishlistItemDto
        );
    }

    @Get()
    @UseGuards(JwtAuthGuard)
    findAll(@Request() req) {
        return this.wishlistService.findAllByUser(req.user.userId);
    }

    @Get(":id")
    @UseGuards(JwtAuthGuard)
    findOne(@Request() req, @Param("id") id: string) {
        return this.wishlistService.findOne(+id, req.user.userId);
    }

    @Patch(":id")
    @UseGuards(JwtAuthGuard)
    update(
        @Request() req,
        @Param("id") id: string,
        @Body() updateWishlistItemDto: UpdateWishlistItemDto
    ) {
        return this.wishlistService.update(
            +id,
            req.user.userId,
            updateWishlistItemDto
        );
    }

    @Delete(":id")
    @UseGuards(JwtAuthGuard)
    remove(@Request() req, @Param("id") id: string) {
        return this.wishlistService.remove(+id, req.user.userId);
    }

    @Get("user/:username")
    getUserWishlist(@Param("username") username: string) {
        return this.wishlistService.getUserWishlist(username);
    }
}
