import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../UIComponents/header';
import { EmblaCarousel } from './components/EmblaCarousel';
import PropertySearchBar from '../../UIComponents/searchBar';
import PropertyList from '../../UIComponents/PropertyList';
import RealEstateMarketValue from '../../UIComponents/RealEstateMarketValue';
import ValuationForm from './components/ValuationForm';
import ServiceProvider from './components/ServiceProvider';
import Testimonials from '../../UIComponents/Testimonials';
import Footer from '@/UIComponents/Footer';


export default function Home() {
    const navigate = useNavigate();

    const handleSend = () => {
        navigate('/telSignin');
    };

    return (
        <div className=''>
            <Header />
            <EmblaCarousel />
            <PropertySearchBar />
            <PropertyList />
            <RealEstateMarketValue />
            <ValuationForm />
            <ServiceProvider />
            <Testimonials />
            <Footer />
        </div>
    );
}
