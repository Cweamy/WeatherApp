const API_KEY = '80e307991946e26c0cb6ce51960403b3';
const BASE_URL = 'https://openweathermap.org/data/2.5'; // weather api url

function isApiKeyConfigured() {
    return Boolean(API_KEY && BASE_URL);
}

