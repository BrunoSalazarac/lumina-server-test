import { Controller, Get, Post, Put, Body, Param, Query } from '@nestjs/common';
import { SitesService } from './sites.service';
import { Site } from './site.model';

@Controller('sites')
export class SitesController {
  constructor(private readonly sitesService: SitesService) {}

  // Endpoint principal: obtener config por dominio
  @Get('config')
  async getConfigByDomain(@Query('domain') domain: string): Promise<Site> {
    return this.sitesService.findByDomain(domain);
  }

  // Endpoints para el panel admin
  @Get()
  async findAll(): Promise<Site[]> {
    return this.sitesService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Site> {
    return this.sitesService.findOne(+id);
  }

  @Post()
  async create(@Body() createData: Partial<Site>): Promise<Site> {
    return this.sitesService.create(createData);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateData: Partial<Site>,
  ): Promise<Site> {
    return this.sitesService.update(+id, updateData);
  }
}
