import { Component } from '@angular/core';
import { ConfigModule } from '../../config/config.module';

@Component({
  selector: 'app-hero-v1',
  standalone: true,
  imports: [ConfigModule],
  templateUrl: './hero-v1.component.html',
  styleUrl: './hero-v1.component.css',
})
export class HeroV1Component {}
