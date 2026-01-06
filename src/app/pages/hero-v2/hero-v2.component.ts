import { Component } from '@angular/core';
import { ConfigModule } from '../../config/config.module';

@Component({
  selector: 'app-hero-v2',
  standalone: true,
  imports: [ConfigModule],
  templateUrl: './hero-v2.component.html',
  styleUrl: './hero-v2.component.css',
})
export class HeroV2Component {}
