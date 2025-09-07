import { IsString, IsOptional, IsUrl } from "class-validator";

export class CreateWishlistItemDto {
    @IsOptional()
    @IsString()
    name?: string;

    @IsUrl()
    imageUrl: string;
}
