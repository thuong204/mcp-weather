import { Injectable } from '@nestjs/common';
import { WeatherService } from './weather.service';
import { Resource, Tool } from '@rekog/mcp-nest';
import z from 'zod';

@Injectable()
export class WeatherTool {
  constructor(private readonly weatherService: WeatherService) {}

  @Tool({
    name: 'getWeather',
    description: 'Get the weather for a city',
    parameters: z.object({
      city: z.string(),
    }),
  })
  async getWeather(params: any) {
    console.log('Weather tool called with params:', JSON.stringify(params));
    const cityName = params?.city || 'Unknown City';
    const weather = await this.weatherService.getWeather(cityName);
    return {
      content: {
        type: 'text',
        text: weather,
      },
    };
  }

  @Resource({
    uri: 'mcp::get-weather/{city}',
    name: 'getWeather',
    description: 'Fetch weather for a city',
    mimeType: 'text/plain',
  })
  async getCurrentSchema(uri: string, city: string) {
    return {
      content: {
        type: 'text',
        text: `The current weather in ${city} is sunny`,
        mimeType: 'text/plain',
      },
    };
  }
}
