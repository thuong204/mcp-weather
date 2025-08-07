import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { WeatherModule } from './weather/weather.module';
import { McpModule } from '@rekog/mcp-nest';
import { WeatherTool } from './weather/weather.tool';
import { WeatherService } from './weather/weather.service';

@Module({
  imports: [
    WeatherModule,
    McpModule.forRoot({
      name: 'weather',
      version: '1.0.0',
    }),
  ],
  controllers: [AppController],
  providers: [AppService, WeatherTool, WeatherService],
})
export class AppModule {}
