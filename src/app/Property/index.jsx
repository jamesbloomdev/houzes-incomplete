import Footer from '@/UIComponents/Footer'
import Header from '@/UIComponents/header'
import InnerPageBanner from '@/UIComponents/InnerPageBanner'
import PropertyList from '@/UIComponents/PropertyList'
import PropertySearchBar from '@/UIComponents/searchBar'
import React from 'react'

export default function Property() {
  return (
    <>
      <Header />
      <InnerPageBanner titleKey="Property" />
      <PropertySearchBar />
      <PropertyList />
      <Footer />
    </>

  )
}
