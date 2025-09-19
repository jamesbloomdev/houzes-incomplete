import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    FaCog,
    FaWallet,
    FaAddressBook,
    FaProjectDiagram,
    FaTh,
    FaUsers,
    FaRobot,
    FaFileWord,
    FaGoogle,
    FaLanguage
} from 'react-icons/fa';
import Header from '@/UIComponents/header';
import Footer from '@/UIComponents/Footer';

const icons = [
    { icon: <FaCog />, label: 'Settings', dropdown: ['Profil', 'Préférences', 'Sécurité'], baseRoute: '/settings' },
    { icon: <FaWallet />, label: 'Wallet', dropdown: ['Transactions', 'Recharge', 'History'], baseRoute: '/wallet' },
    { icon: <FaAddressBook />, label: 'Contacts', dropdown: ['Coordonnées', 'Ajouter', 'Groupes'], baseRoute: '/contacts' },
    { icon: <FaProjectDiagram />, label: 'Stories', dropdown: ['Mes stories', 'Créer', 'Brouillons'], baseRoute: '/stories' },
    { icon: <FaTh />, label: 'Dashboard', dropdown: ['Vue générale', 'Statistiques'], baseRoute: '/dashboard' },
    { icon: <FaUsers />, label: 'Network', dropdown: ['Mes amis', 'Invitations', 'Trouver'], baseRoute: '/network' },
    { icon: <FaRobot />, label: 'ChatGPT', dropdown: ['Discuter', 'Historique'], baseRoute: '/chatgpt' },
    { icon: <FaFileWord />, label: 'Word', dropdown: ['Nouveau document', 'Ouvrir'], baseRoute: '/word' },
    { icon: <FaGoogle />, label: 'Google', dropdown: ['Recherche', 'Maps', 'Drive'], baseRoute: '/google' },
    { icon: <FaLanguage />, label: 'Translate', dropdown: ['Traduire', 'Historique'], baseRoute: '/translate' },
];

const ProfileDashboard = () => {
    const [openIndex, setOpenIndex] = useState(null);
    const containerRef = useRef();
    const navigate = useNavigate();

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (containerRef.current && !containerRef.current.contains(event.target)) {
                setOpenIndex(null);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const toggleDropdown = (index) => {
        setOpenIndex((prev) => (prev === index ? null : index));
    };

    const handleNavigation = (base, sub) => {
        const path = `${base}/${sub.toLowerCase().replace(/\s+/g, '-')}`;
        navigate(path);
        setOpenIndex(null);
    };

    return (
        <>
            <Header />
            <div ref={containerRef} className="max-w-6xl mx-auto p-4 h-[70vh] flex justify-center flex-col pt-24">
                <div className="flex items-center space-x-4 mb-6 px-2">
                    <img
                        src="/images/profile.png"
                        alt="User"
                        className="w-28 h-28 rounded-full object-cover"
                    />
                    <div>
                        <h2 className="text-xl font-bold">LEON JUSTE <span className="font-extrabold">IBOMBO</span></h2>
                        <p className="text-sm text-gray-600">tenant</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {icons.map((item, index) => (
                        <div key={index} className="relative">
                            <button
                                onClick={() => toggleDropdown(index)}
                                className="w-full flex flex-col items-center p-4 bg-gray-100 hover:bg-gray-200 rounded-xl shadow-md text-center transition duration-200"
                            >
                                <div className="text-2xl mb-1">{item.icon}</div>
                                <span className="text-sm font-medium">{item.label}</span>
                            </button>

                            {openIndex === index && (
                                <div className="absolute left-1/2 -translate-x-1/2 mt-2 z-10 bg-white shadow-xl rounded-md w-48 py-2 border transition-all">
                                    {item.dropdown.map((option, i) => (
                                        <div
                                            key={i}
                                            onClick={() => handleNavigation(item.baseRoute, option)}
                                            className="px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer transition"
                                        >
                                            {option}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </>
    );
};

export default ProfileDashboard;
