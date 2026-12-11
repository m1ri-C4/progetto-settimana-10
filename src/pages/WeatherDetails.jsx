import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { API_KEY, API_URL } from "../data/api";
import { Row, Col, Spinner, Alert, Container } from "react-bootstrap";
import sun from '../assets/sun.svg';
import clouds from '../assets/clouds.svg';
import SearchBar from "../components/SearchBar";

function WeatherDetails() {
    const [details, setDetails] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [fetchError, setFetchError] = useState(null);

    // Qui lat e lon arrivano dalla risposta della Geocoding API
    const params = new URLSearchParams({
        lat: '41.90',
        lon: '12.50',
        units: 'metric',
        lang: 'it',
        appid: API_KEY,
    });

    const url = `${API_URL}?${params.toString()}`;

    useEffect(() => {
        const fetchDetails = async () => {

            setIsLoading(true);
            setFetchError(null);

            try {
                const response = await fetch(`${url}`);
                if (!response.ok) { throw new Error(`HTTP ${response.status}`); }

                const data = await response.json();
                setDetails(data);

            } catch (err) {
                setFetchError(err.message);
            } finally {
                setIsLoading(false);
            }
        };
        fetchDetails();
    }, []);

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

    const { city } = useParams();

    if (isLoading) return <Spinner animation="border" />;
    if (fetchError) return <Alert variant="danger">{fetchError}</Alert>;
    if (!details) return null;

    // da siglia 'IT' a nome 'Italia'
    const regionNames = new Intl.DisplayNames(['it'], { type: 'region' });
    const countryName = regionNames.of(details.sys.country);

    //icone di sfondo in base al tempo
    const weatherImages = {
        Clear: sun,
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

    return (

        <Container fluid className="px-0">
            <Row className="g-0 min-vh-100">
                <Col xs={12} lg={8} className="order-2 order-lg-1 p-4">
                    <SearchBar/>
                </Col>

                <Col xs={12} lg={4} className="weather-summary order-1 order-lg-2 p-4">
                    <section className="weather-summary rounded-4 p-4">

                        <div className="d-flex justify-content-between align-items-start gap-3">
                            <div>
                                <h4 className="h3 mb-1">{city}</h4>
                                <p className="mb-0">{countryName}</p>
                            </div>

                            <span className="fs-4">{formatTime(now)}</span>
                        </div>

                        {weatherImage && (
                            <img src={weatherImage} alt="" className="weather-summary-icon" />
                        )}

                        <div className="mt-4 mt-lg-5 pt-lg-4">
                            <h4>{Math.round(details.main.temp)} °C</h4>
                            <p>{details.weather[0].description}</p>
                        </div>

                        <hr />

                        <h2 className="h5 mt-4 mt-lg-5 mb-4 mb-lg-5">
                            Alba e tramonto
                        </h2>

                        <div className="d-grid gap-3 gap-lg-4">
                            <div className="sun-event d-flex flex-wrap align-items-center gap-3 rounded-4 p-3">
                                <i className="bi bi-sunrise fs-3" aria-hidden="true" />
                                <div>
                                    <div>Alba</div>
                                    <strong className="fs-5">{formatTime(details.sys.sunrise)}</strong>
                                </div>
                                <span className="ms-auto">{formatRelativeTime(details.sys.sunrise)}</span>
                            </div>

                            <div className="sun-event d-flex flex-wrap align-items-center gap-3 rounded-4 px-3 py-3 py-lg-4">
                                <i className="bi bi-sunset fs-3" aria-hidden="true" />
                                <div>
                                    <div>Tramonto</div>
                                    <strong className="fs-5">{formatTime(details.sys.sunset)}</strong>
                                </div>
                                <span className="ms-auto">{formatRelativeTime(details.sys.sunset)}</span>
                            </div>
                        </div>
                    </section>
                </Col>
            </Row>

        </Container >

    );
}

export default WeatherDetails;