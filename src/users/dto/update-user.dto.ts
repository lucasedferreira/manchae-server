import { IsOptional, IsString, IsUrl, Length } from "class-validator";

export class UpdateUserDto {
    @IsOptional()
    @IsString()
    @Length(1, 50)
    pronouns?: string;

    @IsOptional()
    @IsString()
    @Length(0, 500)
    bio?: string;

    @IsOptional()
    @IsString()
    @Length(1, 2)
    emoji?: string;

    @IsOptional()
    @IsUrl()
    avatarUrl?: string;
}
