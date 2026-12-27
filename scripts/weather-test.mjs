import fs from 'node:fs';
import assert from 'node:assert/strict';

const html = fs.readFileSync('dist/index.html', 'utf8');
const weather = html.match(/<section id="clima"[^>]*>[\s\S]*?<\/section>/)?.[0];
assert(weather, 'The home page keeps its weather section');
assert(weather.includes('href="https://t.me/s/canalINAMEH"'));
assert(!/<(?:script|iframe)\b|(?:data-weather-url|open-meteo\.com)/i.test(weather));
assert(!/api\.open-meteo\.com/.test(html));
const privacy = fs.readFileSync('dist/privacidad/index.html', 'utf8');
assert(privacy.includes('El sitio no solicita datos meteorológicos automáticamente'));
const cookies = fs.readFileSync('dist/cookies/index.html', 'utf8');
assert(cookies.includes('El sitio no solicita datos meteorológicos automáticamente'));
console.log('PASS the weather section links to the official bulletin without fetching weather data.');
