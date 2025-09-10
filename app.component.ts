import { Component } from '@angular/core';
import {CommonModule} from '@angular/common';
import {WeatherService} from './weather.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone:true,
  imports: [CommonModule , FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  cityName:string='Kuniamuthur';
  weatherData:any=null;
  errorMessage:string='';

  constructor(private weatherService: WeatherService) {}

  getWeather(){
    this.errorMessage='';
    this.weatherData=null;

    this.weatherService.getWeather(this.cityName).subscribe({
      next:(data)=>{
        this.weatherData=data;
        console.log(data);
      },
      error:(err)=>{
        this.errorMessage ='City not found or API key is Invalid. please try again.';
        console.error(err);

      }
    });
  
  }
}
