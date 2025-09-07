import { PartialType } from "@nestjs/mapped-types";
import { CreatePhotocardDto } from "./create-photocard.dto";

export class UpdatePhotocardDto extends PartialType(CreatePhotocardDto) {}
