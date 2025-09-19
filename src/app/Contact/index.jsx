import React from 'react'
import Header from '@/UIComponents/header'
import InnerPageBanner from '@/UIComponents/InnerPageBanner'
import Footer from '@/UIComponents/Footer'
import ContactUs from './components/Contactus'

export default function Contact() {
    return (
        <>
            <Header />
            <InnerPageBanner titleKey="contact" />
            <ContactUs />
            <Footer />
        </>
    )
}
