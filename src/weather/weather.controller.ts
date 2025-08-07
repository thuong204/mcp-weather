import { Body, Controller, Post } from '@nestjs/common';
import { WeatherService } from './weather.service';

@Controller('weather')
export class WeatherController {
    constructor(private readonly weatherService: WeatherService) {}

    @Post('/')
    getWeather(@Body() body: { city: string }) {
        return this.weatherService.getWeather(body.city);
    }
}
