import { IsString, IsOptional, IsUrl, IsBoolean } from "class-validator";

export class CreatePhotocardDto {
    @IsOptional()
    @IsString()
    name?: string;

    @IsUrl()
    imageUrl: string;

    @IsOptional()
    @IsBoolean()
    isForSale?: boolean;

    @IsOptional()
    binderId?: number;
}
