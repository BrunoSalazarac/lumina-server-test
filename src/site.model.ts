import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

export interface SiteConfig {
  sections: {
    hero: boolean;
    services: boolean;
    properties: boolean;
    testimonials: boolean;
    about: boolean;
    contact: boolean;
  };
  theme: {
    primaryColor: string;
    secondaryColor: string;
    logo: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string;
  };
  content: {
    companyName: string;
    email: string;
    phone: string;
    address: string;
  };
}

@Entity('sites')
export class Site {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  domain: string; // 'uno.tudominio.com'

  @Column()
  template_id: string; // 'template-a', 'template-b', 'template-c'

  @Column('jsonb')
  config: SiteConfig;

  @Column({ default: true })
  is_active: boolean;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
