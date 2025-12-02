import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from 'src/prisma/prisma.service';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
    constructor(
        private jwtService: JwtService,
        private prisma:PrismaService
    ){}

    async validateUser(user: LoginDto){
        const foundUser = await this.prisma.user.findUnique({
            where:{email:user.email},
            include: {
                memberships: true,
            },
        });
        if(!foundUser)
            return null; 
        if(foundUser.password === user.password)
            return this.jwtService.sign({
        sub:foundUser.id, 
        email:foundUser.email, 
        type:foundUser.type,
        orgs:foundUser.memberships.map((org) => (
            {id: org.organizationId,
             role: org.role,
             
            })),
    });
        
        
    }
}
