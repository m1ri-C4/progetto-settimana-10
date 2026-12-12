# Meteo App ⛅

Progetto settimanale del corso Full Stack Developer di **EPICODE**. L’app permette di cercare una città e consultare le condizioni meteo attuali e le previsioni dei prossimi giorni usando le API di OpenWeather.

## Funzionalità ⚙️

- Pagina di benvenuto con accesso diretto al meteo di Roma.
- Ricerca per nome della città e collegamenti rapidi a Genova, Palermo, Milano e Torino.
- Dashboard con temperatura, vento, umidità e probabilità di pioggia della prima fascia prevista.
- Orario locale della città, alba e tramonto.
- Grafico delle temperature previste, con dati a intervalli di tre ore.
- Tema diurno e notturno automatico in base agli orari di alba e tramonto.
- Layout responsive, indicatore di caricamento, messaggi di errore e pagina 404.

## Tecnologie utilizzate 🧑‍💻

- **React e Vite** per lo sviluppo dell’applicazione.
- **React Router** per la navigazione e la gestione della città nell’URL.
- **React Bootstrap, Bootstrap Icons e CSS** per il layout e i temi.
- **Chart.js e react-chartjs-2** per il grafico delle temperature.
- **OpenWeather API** per la ricerca delle coordinate, il meteo attuale e le previsioni.

## Dal codice

### Tema giorno e notte 🌇

Il tema dipende dall’orario della città visualizzata. La modalità notte si attiva prima dell’alba e a partire dal tramonto.

```js
const isNight = details
    ? now < details.sys.sunrise || now >= details.sys.sunset
    : false;
```

### Grafico delle temperature 🌡️

Il componente `ForecastChart` riceve le previsioni dalla dashboard e usa `isNight` per adattare i colori del grafico al tema.

```jsx
<ForecastChart forecast={forecast} isNight={isNight} />
```