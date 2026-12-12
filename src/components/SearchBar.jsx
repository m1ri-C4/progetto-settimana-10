import { Form, Nav, Navbar, Container } from "react-bootstrap";
import { NavLink, useNavigate } from "react-router-dom";
import soleNuvole from '../assets/sole-nuvole.png';
import { useState } from "react";

function SearchBar() {
    const [query, setQuery] = useState('');

    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        const city = query.trim();
        if (!city) return;

        navigate(`/meteo/${city}`);
    };
    return (
        <>
            <Navbar expand="lg" className="weather-navbar">
                <Container fluid>
                    <Navbar.Brand as={NavLink} to='/'><img src={soleNuvole} alt="solenuvole" width={100} /> </Navbar.Brand>
                    <Form
                                onSubmit={handleSubmit}>

                                <Form.Control
                                    type="search"
                                    placeholder="Search"
                                    className="me-2"
                                    aria-label="Search"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                />
                            </Form>
                    <Navbar.Toggle aria-controls='basic-navbar-nav' />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="align-items-lg-center gap-0 gap-lg-3">
                            
                        </Nav>
                        <Nav className='me-auto fw-bold text-black'>
                            <NavLink to='/' className='nav-link'>Home</NavLink>
                            <NavLink to="/meteo/Genova" className='nav-link'>Genova</NavLink>
                            <NavLink to="/meteo/Palermo" className='nav-link'>Palermo</NavLink>
                            <NavLink to="/meteo/Milano" className='nav-link'>Milano</NavLink>
                            <NavLink to="/meteo/Torino" className='nav-link'>Torino</NavLink>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </>
    )
}

export default SearchBar;