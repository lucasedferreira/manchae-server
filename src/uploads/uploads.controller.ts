import {
    Controller,
    Post,
    UseInterceptors,
    UploadedFile,
    UseGuards,
    HttpException,
    HttpStatus,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { UploadsService } from "./uploads.service";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";

@Controller("uploads")
@UseGuards(JwtAuthGuard)
export class UploadsController {
    constructor(private readonly uploadsService: UploadsService) {}

    @Post("image")
    @UseInterceptors(FileInterceptor("file"))
    async uploadImage(@UploadedFile() file: Express.Multer.File) {
        if (!file) {
            throw new HttpException("No file provided", HttpStatus.BAD_REQUEST);
        }

        try {
            const result = await this.uploadsService.uploadImage(file);
            return result;
        } catch (error) {
            throw new HttpException(
                error.message || "Failed to upload image",
                HttpStatus.BAD_REQUEST
            );
        }
    }
}
