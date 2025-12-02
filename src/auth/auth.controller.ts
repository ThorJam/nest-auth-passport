import { Body, Controller, HttpException, HttpStatus, Post, UseGuards, Get, Param } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { AuthService } from './auth.service';
import { ApiTags } from '@nestjs/swagger';
import { Public } from './decorators/public.decorator';
import { Roles } from './decorators/roles.decorator';
import { OrganizationMemberRole } from '@prisma/client';
import { OrganizationRoleGuard } from './guards/organization-manager.guard';
import { UserDto } from 'src/users/dto/user.dto';
import { UsersService } from 'src/users/users.service';
import { ApiResponse } from '@nestjs/swagger';


@Controller('auth')
@ApiTags('auth')
export class AuthController {

    constructor(private readonly authService: AuthService, private readonly userServise:UsersService) {}

    @Post('login')
    @Public()
    async login(@Body() data: LoginDto) {
        const userToken = await this.authService.validateUser(data);
        if(!userToken) 
            throw new HttpException('Invalid credentials', HttpStatus.UNAUTHORIZED);
        return userToken;
    }

    @Post('register')
    register() {
        return { message: 'Registration successful' };
    }


@UseGuards(OrganizationRoleGuard)
@Roles(OrganizationMemberRole.MANAGER, OrganizationMemberRole.MEMBER)
@Get('organization/:organizationId')
@ApiResponse({ status: 200, type: [UserDto] })
async getUsersByOrganizationId(
@Param('organizationId') organizationId: string,
){
return this.userServise.getUsersByOrganizationId(organizationId);
}
}
