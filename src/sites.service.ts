import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Site } from './site.model';

@Injectable()
export class SitesService {
  constructor(
    @InjectRepository(Site)
    private sitesRepository: Repository<Site>,
  ) {}

  async findByDomain(domain: string): Promise<Site> {
    const site = await this.sitesRepository.findOne({
      where: { domain, is_active: true },
    });

    if (!site) {
      throw new NotFoundException(`Site with domain ${domain} not found`);
    }

    return site;
  }

  async findAll(): Promise<Site[]> {
    return this.sitesRepository.find();
  }

  async findOne(id: number): Promise<Site> {
    const site = await this.sitesRepository.findOne({ where: { id } });
    if (!site) {
      throw new NotFoundException(`Site with id ${id} not found`);
    }
    return site;
  }

  async update(id: number, updateData: Partial<Site>): Promise<Site> {
    await this.sitesRepository.update(id, updateData);
    return this.findOne(id);
  }

  async create(siteData: Partial<Site>): Promise<Site> {
    const site = this.sitesRepository.create(siteData);
    return this.sitesRepository.save(site);
  }
}
