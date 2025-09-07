import { PartialType } from "@nestjs/mapped-types";
import { CreateBinderDto } from "./create-binder.dto";

export class UpdateBinderDto extends PartialType(CreateBinderDto) {}
