import Header from "@/UIComponents/header";
import InnerPageBanner from "@/UIComponents/InnerPageBanner";
import RealEstateMarketValue from "@/UIComponents/RealEstateMarketValue";
import FeatureSection from "./components/FeatureSection";
import PropertyList from "@/UIComponents/PropertyList";
import Footer from "@/UIComponents/Footer";


export default function About() {
    return (
        <div>
            <Header />
            <InnerPageBanner titleKey="About" />
            <RealEstateMarketValue />
            <FeatureSection />
            <PropertyList />
            <Footer />
        </div>
    )
}
