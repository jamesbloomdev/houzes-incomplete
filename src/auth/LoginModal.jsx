import React, { useState, useEffect } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import SquareButton from "../UIComponents/SquareButton";

const LoginModal = ({ open, onClose, onLogin }) => {
    const [authType, setAuthType] = useState("email");
    const [identifier, setIdentifier] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const isEmailValid = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const isPhoneValid = (phone) => /^\d{10,}$/.test(phone);
    const canLogin =
        password &&
        ((authType === "email" && isEmailValid(identifier)) ||
            (authType === "phone" && isPhoneValid(identifier)));

    const handleLogin = () => {
        if (!canLogin) return;
        onLogin({ type: authType, identifier, password });
        onClose();
    };

    const handleIdentifierChange = (e) => {
        const value = e.target.value;
        if (authType === "phone") {
            if (/^\d*$/.test(value)) setIdentifier(value);
        } else {
            setIdentifier(value);
        }
    };


    useEffect(() => {
        if (open) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [open]);

    if (!open) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-6 w-[90%] max-w-sm shadow-xl relative">
                <button
                    className="absolute top-2 right-3 text-gray-500 hover:text-black text-xl"
                    onClick={onClose}
                >
                    ×
                </button>

                <h2 className="text-xl font-bold text-center mb-4">
                    Login to your account
                </h2>

                <div className="flex gap-2 mb-4">
                    <button
                        className={`w-full py-2 rounded-md font-semibold transition border 
                        ${authType === "email"
                                ? "bg-[#5b8b8b] text-white border-[#5b8b8b]"
                                : "bg-white text-[#5b8b8b] border-[#5b8b8b]"
                            }`}
                        onClick={() => setAuthType("email")}
                    >
                        Email
                    </button>
                    <button
                        className={`w-full py-2 rounded-md font-semibold transition border 
                        ${authType === "phone"
                                ? "bg-[#5b8b8b] text-white border-[#5b8b8b]"
                                : "bg-white text-[#5b8b8b] border-[#5b8b8b]"
                            }`}
                        onClick={() => setAuthType("phone")}
                    >
                        Phone
                    </button>
                </div>

                <input
                    type={authType === "email" ? "email" : "text"}
                    placeholder={authType === "email" ? "Email" : "Phone Number"}
                    value={identifier}
                    onChange={handleIdentifierChange}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 mb-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b8b8b]"
                />

                <div className="relative mb-3">
                    <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b8b8b]"
                    />
                    <button
                        type="button"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                        onClick={() => setShowPassword((prev) => !prev)}
                    >
                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                </div>

                <p
                    className="text-right text-sm text-[#5b8b8b] mb-4 cursor-pointer hover:underline"
                    onClick={() => alert("Redirect to forgot password")}
                >
                    Forgot password?
                </p>

                <SquareButton
                    label="Login"
                    onClick={handleLogin}
                    className="w-full"
                    disabled={!canLogin}
                />
            </div>
        </div>
    );
};

export default LoginModal;
