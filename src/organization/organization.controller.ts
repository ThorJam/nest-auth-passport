import { Controller, Post, Body } from '@nestjs/common';
import { CreateOrganizationDto } from './dto/create-organization.dto';
import { OrganizationService } from './organization.service';
import { ApiResponse, ApiTags } from '@nestjs/swagger';

@Controller('organization')
@ApiTags('organization')
export class OrganizationController {

    constructor(private readonly organizationService: OrganizationService) {}

    @Post()
    @ApiResponse({
        status: 201,
        description: 'The record has been successfully created.',
        type: CreateOrganizationDto,
    })
    async createOrganization(@Body() createOrganizationDto: CreateOrganizationDto) {
        const organization = await this.organizationService.create(createOrganizationDto);
        return {
            id: organization.id,
            name: organization.name
        }

    }


}
