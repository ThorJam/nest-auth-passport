import { ApiProperty } from "@nestjs/swagger";
import { MinLength } from "class-validator";

export class CreateOrganizationDto{

    @ApiProperty()
    @MinLength(1, {message: 'el nombre no puede estar vacio'})
    name!: string;
}