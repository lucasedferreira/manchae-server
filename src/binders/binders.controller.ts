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
import { BindersService } from "./binders.service";
import { CreateBinderDto } from "./dto/create-binder.dto";
import { UpdateBinderDto } from "./dto/update-binder.dto";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { Public } from "../auth/decorators/public.decorator";

@Controller("binders")
@UseGuards(JwtAuthGuard)
export class BindersController {
    constructor(private readonly bindersService: BindersService) {}

    @Post()
    create(@Request() req, @Body() createBinderDto: CreateBinderDto) {
        return this.bindersService.create(req.user.userId, createBinderDto);
    }

    @Get()
    findAll(@Request() req) {
        return this.bindersService.findAllByUser(req.user.userId);
    }

    @Get(":id")
    findOne(@Request() req, @Param("id") id: string) {
        return this.bindersService.findOne(+id, req.user.userId);
    }

    @Get("user/:username")
    @Public()
    findAllByUsername(@Param("username") username: string) {
        return this.bindersService.findAllByUsername(username);
    }

    @Get("user/:username/:id")
    @Public()
    findOneByUsername(
        @Param("username") username: string,
        @Param("id") id: string
    ) {
        return this.bindersService.findOneByUsername(username, +id);
    }

    @Patch(":id")
    update(
        @Request() req,
        @Param("id") id: string,
        @Body() updateBinderDto: UpdateBinderDto
    ) {
        return this.bindersService.update(
            +id,
            req.user.userId,
            updateBinderDto
        );
    }

    @Delete(":id")
    remove(@Request() req, @Param("id") id: string) {
        return this.bindersService.remove(+id, req.user.userId);
    }
}
