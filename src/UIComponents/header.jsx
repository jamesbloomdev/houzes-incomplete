import { Close, Menu, ArrowDropDown } from "@mui/icons-material";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PersonIcon from "@mui/icons-material/Person";
import { useTranslation } from "react-i18next";
import SquareButton from "./SquareButton";
import LoginModal from "@/auth/LoginModal";
import { useAuth } from "@/context/AuthContext";

const Header = () => {
    const [open, setOpen] = useState(false);
    const [showLogin, setShowLogin] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();

    const { user, login, logout } = useAuth(); 
    const isAuthenticated = !!user;
    const profileImage = "/images/user.jpg"; 

    const changeLanguage = (e) => {
        i18n.changeLanguage(e.target.value);
    };

    const handleLogin = (data) => {
        login(data); 
        setShowLogin(false);
    };

    const handleLogout = () => {
        logout(); 
        setShowDropdown(false);
        navigate("/welcome");
    };

    return (
        <div className="shadow-lg w-full fixed top-0 left-0 z-[100] border-b border-gray-400 py-7 bg-white">
            <div className="md:flex items-center justify-between py-1 md:px-16 px-7">
                
                <div className="flex items-center justify-between w-full lg:w-auto">
                    <img
                        src="/images/logo-houzez.png"
                        alt="logo"
                        className="w-[120px] cursor-pointer"
                        onClick={() => navigate("/")}
                    />

                    
                    <div className="flex items-center gap-4 lg:hidden">
                        {isAuthenticated ? (
                            <button
                                onClick={() => navigate("/ProfilePage")}
                                className="rounded-full border border-[#5b8b8b]"
                            >
                                <img
                                    src={profileImage}
                                    alt="Profile"
                                    className="w-8 h-8 rounded-full object-cover"
                                />
                            </button>
                        ) : (
                            <button onClick={() => navigate("/welcome")} className="text-[#5b8b8b] p-2">
                                <PersonIcon fontSize="large" />
                            </button>
                        )}

                        <div onClick={() => setOpen(!open)} className="cursor-pointer text-black">
                            {open ? <Close /> : <Menu />}
                        </div>
                    </div>
                </div>

                
                <ul
                    className={`md:flex md:items-center absolute md:static bg-white left-0 w-full md:w-auto md:pl-0 pl-9 transition-all duration-500 ease-in z-[10] ${open ? "top-20" : "top-[-490px]"}`}
                >
                    {["home", "about", "property", "contact"].map((item, idx) => (
                        <li key={idx} className="md:ml-8 md:my-0 my-7 font-semibold">
                            <Link
                                to={`/${item === "home" ? "" : item}`}
                                className="hover:text-[#5b8b8b] duration-500 capitalize"
                            >
                                {t(item)}
                            </Link>
                        </li>
                    ))}

                    
                    <li className="md:hidden my-3">
                        <select
                            value={i18n.language}
                            onChange={changeLanguage}
                            className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none"
                        >
                            <option value="en">English</option>
                            <option value="fr">French</option>
                        </select>
                    </li>
                </ul>

                
                <div className="hidden lg:flex items-center gap-4 relative">
                    <select
                        value={i18n.language}
                        onChange={changeLanguage}
                        className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none"
                    >
                        <option value="en">🇬🇧 English</option>
                        <option value="fr">🇫🇷 French</option>
                    </select>

                    {isAuthenticated ? (
                        <div className="relative">
                            <button
                                onClick={() => setShowDropdown(!showDropdown)}
                                className="flex items-center gap-2 border border-[#5b8b8b] px-3 py-1 rounded-full"
                            >
                                <img
                                    src={profileImage}
                                    alt="Profile"
                                    className="w-8 h-8 rounded-full object-cover"
                                />
                                <ArrowDropDown className="text-[#5b8b8b]" />
                            </button>

                            {showDropdown && (
                                <div className="absolute right-0 top-12 bg-white border rounded-md shadow-lg z-50 w-40">
                                    <button
                                        onClick={() => {
                                            navigate("/ProfilePage");
                                            setShowDropdown(false);
                                        }}
                                        className="w-full text-left px-4 py-2 hover:bg-gray-100"
                                    >
                                        {t("profile")}
                                    </button>
                                    <button
                                        onClick={handleLogout}
                                        className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-500"
                                    >
                                        {t("logout")}
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <>
                            <SquareButton label={t("login")} onClick={() => setShowLogin(true)} />
                            <LoginModal open={showLogin} onClose={() => setShowLogin(false)} onLogin={handleLogin} />
                            <button
                                onClick={() => navigate("/welcome")}
                                className="text-lg bg-white text-[#5b8b8b] border border-[#5b8b8b] hover:bg-[#5b8b8b] hover:text-white transition-all font-semibold py-2 px-5 rounded-xl shadow-md"
                            >
                                {t("signup")}
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Header;
