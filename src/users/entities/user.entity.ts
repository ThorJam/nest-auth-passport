import { ApiProperty } from "@nestjs/swagger";
import { UserType, User } from "@prisma/client";

type UserWithOutPassword = Omit<User, 'password'>;

export class UserEntity implements UserWithOutPassword {
    
    @ApiProperty()
    id: string;

    @ApiProperty()
    email: string;

    @ApiProperty()
    telephone: string | null;

    @ApiProperty()
    firstName: string;

    @ApiProperty()
    lastName: string | null;

    @ApiProperty()
    type: UserType = UserType.USER;

    @ApiProperty()
    createdAt: Date;

    @ApiProperty()
    updatedAt: Date;


    




}
