import {
    Controller,
    Get,
    Put,
    Param,
    Body,
    UseGuards,
    Request,
} from "@nestjs/common";
import { UsersService } from "./users.service";
import { UpdateUserDto } from "./dto/update-user.dto";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";

@Controller("users")
export class UsersController {
    constructor(private readonly usersService: UsersService) {}

    @Get(":username")
    async findOne(@Param("username") username: string) {
        return this.usersService.findByUsername(username);
    }

    @Put("profile")
    @UseGuards(JwtAuthGuard)
    async updateProfile(@Request() req, @Body() updateUserDto: UpdateUserDto) {
        return this.usersService.updateUser(req.user.userId, updateUserDto);
    }

    @Get("profile/me")
    @UseGuards(JwtAuthGuard)
    async getProfile(@Request() req) {
        return this.usersService.getUserProfile(req.user.userId);
    }
}
