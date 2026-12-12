import soleNuvole from '../assets/sole-nuvole.png';
import { Container, Button } from 'react-bootstrap';
import { useNavigate, useLocation } from 'react-router-dom';

function NotFound() {
    const navigate = useNavigate();
    const location = useLocation();

    return (
        <>
            <section className='welcome-page'>
                <Container className='min-vh-100 d-flex flex-column justify-content-center align-items-center text-center'>
                    <img src={soleNuvole} alt="" className="img-fluid welcome-image" />

                    <p className='text-danger fw-semibold text-uppercase'> Pagina non trovata </p>
                    <h1 className='fw-bold'> 404 </h1>

                    <p className="text-secondary mb-3">
                        La pagina che stai cercando non esiste o non è più disponibile.
                    </p>

                    <code className="bg-light text-black rounded px-3 py-2 text-break">
                        {location.pathname}
                    </code>

                    <div className="d-flex justify-content-center flex-wrap gap-3 mt-4">

                        <Button
                            className="entrance-button rounded-pill fw-bold px-4 d-inline-flex align-items-center gap-2"
                            onClick={() => navigate("/")}
                        >
                            Torna alla Home
                        </Button>

                        <Button
                            className="entrance-button rounded-pill fw-bold px-4 d-inline-flex align-items-center gap-2"
                            onClick={() => navigate(-1)}
                        >
                            Indietro
                        </Button>
                    </div>
                </Container>
            </section>
        </>
    )
}

export default NotFound;