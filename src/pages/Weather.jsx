import soleNuvole from '../assets/sole-nuvole.png';
import { Container, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Weather() {
    return (
        <>
            <section className='welcome-page'>
                <Container className='min-vh-100 d-flex flex-column justify-content-center align-items-center text-center'>
                    <img src={soleNuvole} alt="" className="img-fluid welcome-image" />
                    <h1> Benvenuto nella tua Meteo App</h1>

                    <Button
                        as={Link}
                        to="/meteo/Roma"
                        className="entrance-button rounded-pill fw-bold px-4 d-inline-flex align-items-center gap-2">
                        Entra
                        <i className="bi bi-chevron-right" aria-hidden="true" />
                    </Button>
                </Container>
            </section>
        </>
    )
}

export default Weather;