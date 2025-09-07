import { IsString, IsOptional, IsHexColor, Length } from "class-validator";

export class CreateBinderDto {
    @IsString()
    @Length(1, 50)
    name: string;

    @IsString()
    @Length(1, 2)
    icon: string;

    @IsOptional()
    @IsHexColor()
    color?: string;
}
