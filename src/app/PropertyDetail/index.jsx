import React from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Header from "@/UIComponents/header";
import Footer from "@/UIComponents/Footer";

const PropertyDetail = () => {
    const { id } = useParams();
    const { t } = useTranslation();

    return (
        <>
            <Header />
            <div className="max-w-6xl mx-auto p-6 py-[120px]">
                <h1 className="text-4xl font-bold mb-6">{t("propertyPage.property")}</h1>

                
                <div className="w-full h-[450px] rounded-xl overflow-hidden border border-blue-400 shadow-lg mb-10">
                    <img
                        src={`/images/property${id}.jpg`}
                        alt={t("propertyPage.property")}
                        className="w-full h-full object-cover"
                    />
                </div>

                
                <div className="mb-10">
                    <h2 className="text-2xl font-semibold mb-4">{t("propertyPage.description")}</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-y-3 text-[16px] font-medium">
                        <div>Dép: <span className="font-bold">Brazzaville</span></div>
                        <div>{t("propertyPage.garden")}: <span className="font-bold">YES</span></div>
                        <div>Arr: <span className="font-bold">Bacongo</span></div>
                        <div>{t("propertyPage.pool")}: <span className="font-bold">YES</span></div>
                        <div>Dim: <span className="font-bold">50m x 30m</span></div>
                        <div>{t("propertyPage.well")}: <span className="font-bold">YES</span></div>
                        <div>Qt: <span className="font-bold">Cinq chemins</span></div>
                        <div>{t("propertyPage.level")}: <span className="font-bold">R+1</span></div>
                        <div>Rue: <span className="font-bold">Moll</span></div>
                        <div>{t("propertyPage.ceiling")}: <span className="font-bold">YES</span></div>
                        <div>N°: <span className="font-bold">57</span></div>
                        <div>{t("propertyPage.status")}: <span className="font-bold">Available</span></div>
                        <div>Av: <span className="font-bold">Matsoua</span></div>
                    </div>
                </div>

                
                <div className="mb-8">
                    <h2 className="text-2xl font-semibold mb-3">{t("propertyPage.compartments")}</h2>
                    <p className="font-medium leading-relaxed text-gray-800">
                        2 bedrooms + living room + kitchen + 2 bathrooms + garage + dining room + storage
                    </p>
                </div>

                
                <div>
                    <h2 className="text-2xl font-semibold mb-3">{t("propertyPage.amenities")}</h2>
                    <p className="font-medium leading-relaxed text-gray-800">
                        Air-conditioned rooms/living room + water pump + 12h security guard + hot water + water tank
                    </p>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default PropertyDetail;
