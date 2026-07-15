// OpenWeather API Key - Replace with your actual API key
const API_KEY = 'd5c69ddd0f8cd897cead3a3dfecc48c9';

// Function 1: Load list of cities
const cities = [
    'Johannesburg',
    'Pretoria',
    'Cape Town',
    'Durban',
    'Bloemfontein',
    'Kimberley',
    'Port Elizabeth',
    'Polokwane',
    'Nelspruit',
    'East London',
    'Pietermaritzburg',
    'Rustenburg',
    'Welkom',
    'Mbombela',
    'George',
    'New York',
    'London',
    'Paris',
    'Tokyo',
    'Sydney',
    'Berlin',
    'Rome',
    'Madrid',
    'Moscow',
    'Beijing',
    'Shanghai',
    'Dubai',
    'Singapore',
    'Hong Kong',
    'Toronto',
    'Vancouver',
    'Los Angeles',
    'Chicago',
    'Miami',
    'San Francisco',
    'Seattle',
    'Amsterdam',
    'Barcelona',
    'Lisbon',
    'Vienna',
    'Prague',
    'Warsaw',
    'Budapest',
    'Athens',
    'Istanbul',
    'Cairo',
    'Mumbai',
    'Delhi',
    'Bangalore',
    'Sao Paulo',
    'Buenos Aires',
    'Mexico City',
    'Lagos',
    'Nairobi',
    'Cape Town',
    'Casablanca',
    'Bangkok',
    'Jakarta',
    'Manila',
    'Ho Chi Minh City',
    'Kuala Lumpur',
    'Seoul',
    'Osaka',
    'Melbourne',
    'Auckland',
    'Perth',
    'Brisbane',
    'Adelaide'
];

// DOM Elements
const searchInput = document.getElementById('searchInput');
const searchButton = document.getElementById('searchButton');
const autocompleteDropdown = document.getElementById('autocompleteDropdown');
const weatherOutput = document.getElementById('weatherOutput');
const errorMessage = document.getElementById('errorMessage');

// Weather output elements
const weatherIcon = document.getElementById('weatherIcon');
const temperature = document.getElementById('temperature');
const cityName = document.getElementById('cityName');
const country = document.getElementById('country');
const weatherDescription = document.getElementById('weatherDescription');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');
const pressure = document.getElementById('pressure');
const feelsLike = document.getElementById('feelsLike');
const visibility = document.getElementById('visibility');

// Function 2: Autocomplete
function showAutocomplete(input) {
    const inputValue = input.toLowerCase();
    autocompleteDropdown.innerHTML = '';
    
    if (inputValue.length === 0) {
        autocompleteDropdown.classList.remove('show');
        return;
    }
    
    const filteredCities = cities.filter(city => 
        city.toLowerCase().startsWith(inputValue)
    );
    
    if (filteredCities.length === 0) {
        autocompleteDropdown.classList.remove('show');
        return;
    }
    
    filteredCities.forEach(city => {
        const item = document.createElement('div');
        item.className = 'autocomplete-item';
        item.textContent = city;
        item.addEventListener('click', () => {
            searchInput.value = city;
            autocompleteDropdown.classList.remove('show');
            searchWeather();
        });
        autocompleteDropdown.appendChild(item);
    });
    
    autocompleteDropdown.classList.add('show');
}

// Function 3: Search Weather
function searchWeather() {
    const city = searchInput.value.trim();
    
    if (city === '') {
        displayError('Please enter a city name');
        return;
    }
    
    autocompleteDropdown.classList.remove('show');
    fetchWeatherData(city);
}

// Function 4: Fetch Weather Data
async function fetchWeatherData(city) {
    // Hide previous results and errors
    weatherOutput.classList.add('hidden');
    errorMessage.classList.add('hidden');
    
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
    
    try {
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error('Location not found');
        }
        
        const data = await response.json();
        displayWeather(data);
        
    } catch (error) {
        displayError(error.message || 'Unable to fetch weather data');
    }
}

// Function 5: Display Weather
function displayWeather(data) {
    const { main, weather, wind, visibility, sys, name } = data;
    
    // Weather icon
    const iconCode = weather[0].icon;
    weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
    
    // Temperature
    temperature.textContent = `${Math.round(main.temp)}°C`;
    
    // Location
    cityName.textContent = name;
    country.textContent = sys.country || '';
    
    // Weather description
    weatherDescription.textContent = weather[0].description;
    
    // Weather details
    humidity.textContent = `${main.humidity}%`;
    windSpeed.textContent = `${Math.round(wind.speed * 3.6)} km/h`;
    pressure.textContent = `${main.pressure} hPa`;
    feelsLike.textContent = `${Math.round(main.feels_like)}°C`;
    visibility.textContent = `${(visibility / 1000).toFixed(1)} km`;
    
    // Show weather output
    weatherOutput.classList.remove('hidden');
}

// Function 6: Display Error
function displayError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
    weatherOutput.classList.add('hidden');
}

// Event Listeners
searchInput.addEventListener('input', (e) => {
    showAutocomplete(e.target.value);
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchWeather();
    }
});

searchButton.addEventListener('click', searchWeather);

// Close autocomplete when clicking outside
document.addEventListener('click', (e) => {
    if (!searchInput.contains(e.target) && !autocompleteDropdown.contains(e.target)) {
        autocompleteDropdown.classList.remove('show');
    }
});
