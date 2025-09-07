import { Injectable, BadRequestException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import axios from "axios";
import * as FormData from "form-data";

@Injectable()
export class UploadsService {
    constructor(private configService: ConfigService) {}

    async uploadImage(file: Express.Multer.File) {
        const imgbbApiKey = this.configService.get<string>("IMGBB_API_KEY");

        if (!imgbbApiKey) {
            throw new BadRequestException(
                "Image upload service not configured"
            );
        }

        // Validate file type
        const allowedMimeTypes = [
            "image/jpeg",
            "image/png",
            "image/webp",
            "image/gif",
        ];
        if (!allowedMimeTypes.includes(file.mimetype)) {
            throw new BadRequestException(
                "Invalid file type. Only JPEG, PNG, WebP and GIF are allowed"
            );
        }

        // Validate file size (max 5MB)
        const maxSize = 5 * 1024 * 1024; // 5MB
        if (file.size > maxSize) {
            throw new BadRequestException(
                "File size too large. Maximum size is 5MB"
            );
        }

        try {
            const formData = new FormData();
            formData.append("image", file.buffer.toString("base64"));

            const response = await axios.post(
                `https://api.imgbb.com/1/upload?key=${imgbbApiKey}`,
                formData,
                {
                    headers: formData.getHeaders(),
                }
            );

            if (response.data.status !== 200) {
                throw new BadRequestException(
                    "Failed to upload image to ImgBB"
                );
            }

            return {
                imageUrl: response.data.data.url,
                deleteUrl: response.data.data.delete_url,
            };
        } catch (error) {
            throw new BadRequestException("Failed to upload image");
        }
    }
}
