import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class WeatherService {
  async getWeather(city: string) {
    try {
      // Sử dụng OpenWeatherMap API (miễn phí)
      const apiKey = process.env.OPENWEATHER_API_KEY;

      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric&lang=vi`,
      );

      const data = response.data;
      const temp = Math.round(data.main.temp);
      const description = data.weather[0].description;
      const humidity = data.main.humidity;
      const windSpeed = data.wind.speed;
      const feelsLike = Math.round(data.main.feels_like);

      return `Thời tiết ở ${city}: ${description}, nhiệt độ ${temp}°C (cảm giác như ${feelsLike}°C), độ ẩm ${humidity}%, gió ${windSpeed} m/s.`;
    } catch (error) {
      console.log('Weather API error:', error.message);
      // Fallback response nếu API thất bại
      return `Thời tiết ở ${city}: nắng, nhiệt độ 28°C. (Lưu ý: Đang sử dụng dữ liệu mẫu - vui lòng cài đặt OPENWEATHER_API_KEY để lấy dữ liệu thực)`;
    }
  }
}
