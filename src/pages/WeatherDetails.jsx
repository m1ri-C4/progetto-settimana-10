import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { API_KEY, API_URL } from "../data/api";
import { Row, Col, Spinner, Alert, Container } from "react-bootstrap";
import sun from '../assets/sun.svg';
import clouds from '../assets/clouds.svg';
import moon from '../assets/moon.svg';
import SearchBar from "../components/SearchBar";
import ForecastChart from "../components/ForecastChart";
const NEW_API = 'https://api.openweathermap.org/geo/1.0/direct'
const FORECAST_API_URL = 'https://api.openweathermap.org/data/2.5/forecast';

function WeatherDetails() {
    const [details, setDetails] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [fetchError, setFetchError] = useState(null);
    const [forecast, setForecast] = useState(null);

    const { city } = useParams();

    useEffect(() => {
        const fetchDetails = async () => {

            setIsLoading(true);
            setFetchError(null);

            try {
                const newParmans = new URLSearchParams({
                    q: city,
                    limit: 1,
                    appid: API_KEY,
                });

                const newUrl = `${NEW_API}?${newParmans.toString()}`;
                const newResponse = await fetch(`${newUrl}`);
                if (!newResponse.ok) { throw new Error(`HTTP ${newResponse.status}`); }

                const newData = await newResponse.json();
                if (newData.length === 0) { throw new Error(`Città non trovata, prova con un altra!`); }

                const params = new URLSearchParams({
                    lat: newData[0].lat,
                    lon: newData[0].lon,
                    units: 'metric',
                    lang: 'it',
                    appid: API_KEY,
                });

                const url = `${API_URL}?${params.toString()}`;
                const response = await fetch(`${url}`);
                if (!response.ok) { throw new Error(`HTTP ${response.status}`); }

                const data = await response.json();
                setDetails(data);

                //previsioni
                const forecastUrl = `${FORECAST_API_URL}?${params.toString()}`;
                const forecastResponse = await fetch(forecastUrl);

                if (!forecastResponse.ok) {
                    throw new Error(`HTTP ${forecastResponse.status}`);
                }

                const forecastData = await forecastResponse.json();
                setForecast(forecastData);

            } catch (err) {
                setFetchError(err.message);
            } finally {
                setIsLoading(false);
            }
        };
        fetchDetails();
    }, [city]);

    // aggiorna l'orario ogni secondo e ferma il timer quando si esce dalla pagina
    const [now, setNow] = useState(() => Math.floor(Date.now() / 1000));

    useEffect(() => {
        const timer = setInterval(() => {
            setNow(Math.floor(Date.now() / 1000));
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    // mostra quanto manca all'evento o da quanto è passato
    const relativeTime = new Intl.RelativeTimeFormat('it', { numeric: 'always' });

    const formatRelativeTime = (eventTime) => {
        // negativo se l'evento è già passato, positivo se deve ancora accadere
        const seconds = eventTime - now;

        if (Math.abs(seconds) < 60) return 'Adesso';

        if (Math.abs(seconds) < 3600) {
            return relativeTime.format(Math.round(seconds / 60), 'minute');
        }

        return relativeTime.format(Math.round(seconds / 3600), 'hour');
    };

    //icone di sfondo in base al tempo
    const isNight = details ? now < details.sys.sunrise || now >= details.sys.sunset : false;
    const dashboardClass = `weather-dashboard min-vh-100${isNight ? ' weather-dashboard--night' : ''}`;

    if (isLoading) {
        return (
            <Container
                fluid
                className={`${dashboardClass} d-flex flex-column align-items-center justify-content-center gap-3`}
                role="status"
            >
                <Spinner animation="border" aria-hidden="true" />
                <span>Caricamento del meteo…</span>
            </Container>
        );
    }

    if (fetchError) {
        return (
            <Container fluid className={`${dashboardClass} p-3 p-xl-4`}>
                <div className="weather-surface rounded-4 mb-3">
                    <SearchBar />
                </div>

                <Alert variant="danger" className="mb-0">
                    {fetchError}
                </Alert>
            </Container>
        );
    }

    if (!details) return null;

    // da siglia 'IT' a nome 'Italia'
    const regionNames = new Intl.DisplayNames(['it'], { type: 'region' });
    const countryName = regionNames.of(details.sys.country);


    const weatherImages = {
        Clear: isNight ? moon : sun,
        Clouds: clouds,
    };

    const weatherImage = weatherImages[details.weather[0].main];

    //formatta tempo 
    const formatTime = (time) => {
        const localTime = new Date((time + details.timezone) * 1000);

        return localTime.toLocaleTimeString('it-IT', {
            hour: '2-digit',
            minute: '2-digit',
            timeZone: 'UTC',
        });
    };

    //data del giorno corrente
    const today = new Date();
    const nameMonth = today.toLocaleDateString('it-IT', { month: 'long' });
    const nameDayWeek = today.toLocaleDateString('it-IT', { weekday: 'long' });

    const upper = (str) => str.charAt(0).toUpperCase() + str.slice(1)
    const NameDayUpper = upper(nameDayWeek);
    const NameMonthUpper = upper(nameMonth);

    const day = today.getDate();
    const year = today.getFullYear();

    return (

        <Container fluid className={`weather-dashboard min-vh-100 p-3 p-xl-4 ${isNight ? 'weather-dashboard--night' : ''}`}>
            <Row className="weather-layout g-3 g-xl-4">
                {/* Colonna sinistra */}
                <Col xs={12} lg={8} className="order-2 order-lg-1">
                    <div className="d-flex flex-column gap-3 gap-xl-4">
                        <div className="weather-surface rounded-4 px-2">
                            <SearchBar />
                        </div>

                        <div>
                            <h5 className="fw-bold">{NameMonthUpper} {year}</h5>
                            <p>{NameDayUpper} {day} {NameMonthUpper} {year}</p>
                        </div>

                        <Row className="g-3">

                            {/* Vento */}
                            <Col xs={12} md={6}>
                                <div className="weather-surface h-100 rounded-4 p-3 p-xl-4 py-xxl-5 d-flex align-items-center gap-3">
                                    <i className="bi bi-wind fs-1 lh-1" aria-hidden="true" />
                                    <div className="border-start ps-3">
                                        <div>Vento</div>
                                        <strong className="d-block fs-3">
                                            {(details.wind.speed * 3.6).toFixed(1)} km/h
                                        </strong>
                                    </div>
                                </div>
                            </Col>

                            {/* Probabilità di pioggia */}
                            <Col xs={12} md={6}>
                                <div className="weather-surface h-100 rounded-4 p-3 p-xl-4 py-xxl-5 d-flex align-items-center gap-3">
                                    <i className="bi bi-cloud-rain fs-1 lh-1" aria-hidden="true" />
                                    <div className="border-start ps-3">
                                        <div>Probabilità di pioggia</div>
                                        <strong className="d-block fs-3">
                                            {forecast?.list?.[0]?.pop != null
                                                ? `${Math.round(forecast.list[0].pop * 100)}%`
                                                : '—'}
                                        </strong>
                                    </div>
                                </div>
                            </Col>

                            {/* Temperatura */}
                            <Col xs={12} md={6}>
                                <div className="weather-surface h-100 rounded-4 p-3 p-xl-4 py-xxl-5 d-flex align-items-center gap-3">
                                    <i className="bi bi-thermometer-half fs-1 lh-1" aria-hidden="true" />
                                    <div className="border-start ps-3">
                                        <div>Temperatura</div>
                                        <strong className="d-block fs-3">
                                            {Math.round(details.main.temp)} °C
                                        </strong>
                                    </div>
                                </div>
                            </Col>

                            {/* Umidità */}
                            <Col xs={12} md={6}>
                                <div className="weather-surface h-100 rounded-4 p-3 p-xl-4 py-xxl-5 d-flex align-items-center gap-3">
                                    <i className="bi bi-droplet fs-1 lh-1" aria-hidden="true" />
                                    <div className="border-start ps-3">
                                        <div>Umidità</div>
                                        <strong className="d-block fs-3">
                                            {details.main.humidity}%
                                        </strong>
                                    </div>
                                </div>
                            </Col>
                        </Row>

                        {/*Grafico */}
                        <section className="weather-surface rounded-4 p-3 p-xl-4">
                            <h2 className="h5 fw-semibold mb-3">
                                Temperature dei prossimi giorni
                            </h2>
                            <ForecastChart forecast={forecast} isNight={isNight} />
                        </section>
                    </div>
                </Col>

                {/* Pannello meteo a destra */}
                <Col xs={12} lg={4} className="order-1 order-lg-2">
                    <section className="weather-summary h-100 rounded-4 p-3 p-xl-4">
                        <div className="d-flex justify-content-between align-items-start gap-3">
                            <div>
                                <h1 className="display-6 fw-bold mb-1">{city}</h1>
                                <p className="fs-5 mb-0">{countryName}</p>
                            </div>

                            <span className="fs-5">{formatTime(now)}</span>
                        </div>

                        {weatherImage && (
                            <img
                                src={weatherImage}
                                alt=""
                                className="weather-summary-icon"
                            />
                        )}

                        <div className="py-4 py-xl-5">
                            <p className="display-4 fw-bold mb-1">
                                {Math.round(details.main.temp)} °C
                            </p>
                            <p className="fs-5 mb-0">
                                {details.weather[0].description}
                            </p>
                        </div>

                        <hr className="mt-0 mb-4" />

                        <h2 className="h5 fw-semibold mb-3">Alba e tramonto</h2>

                        <Row className="g-3">
                            {/* Alba */}
                            <Col xs={6} lg={12}>
                                <div className="sun-event h-100 rounded-4 p-3 text-center">
                                    <i className="bi bi-sunrise fs-2" aria-hidden="true" />
                                    <div>Alba</div>
                                    <strong className="d-block fs-4">
                                        {formatTime(details.sys.sunrise)}
                                    </strong>
                                    <div className="small">
                                        {formatRelativeTime(details.sys.sunrise)}
                                    </div>
                                </div>
                            </Col>

                            {/* Tramonto */}
                            <Col xs={6} lg={12}>
                                <div className="sun-event h-100 rounded-4 p-3 text-center">
                                    <i className="bi bi-sunset fs-2" aria-hidden="true" />
                                    <div>Tramonto</div>
                                    <strong className="d-block fs-4">
                                        {formatTime(details.sys.sunset)}
                                    </strong>
                                    <div className="small">
                                        {formatRelativeTime(details.sys.sunset)}
                                    </div>
                                </div>
                            </Col>
                        </Row>
                    </section>
                </Col>
            </Row>
        </Container>

    );
}

export default WeatherDetails;