import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import StepProgress from "./components/stepProgress";
import RoundedButton from "@/UIComponents/RoundedButton";

export default function AuthenticateCode() {
    const [otp, setOtp] = useState(["", "", "", ""]);
    const inputsRef = useRef([]);
    const [focusedIndex, setFocusedIndex] = useState(null);

    const handleChange = (value, index) => {
        if (/^[0-9]?$/.test(value)) {
            const newOtp = [...otp];
            newOtp[index] = value;
            setOtp(newOtp);
            if (value && index < 3) {
                inputsRef.current[index + 1]?.focus();
            }
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputsRef.current[index - 1]?.focus();
        }
    };

    const isOtpComplete = otp.every((digit) => digit !== "");

    return (
        <>
            <div className="flex flex-col items-center justify-center min-h-[90vh] px-4">
                <h1 className="text-2xl font-bold mb-2">Sign in</h1>
                <p className="text-gray-500 mb-6 text-sm">Bien plus qu’un appartement</p>

                <div className="flex gap-3 mt-4">
                    {otp.map((digit, i) => (
                        <input
                            key={i}
                            type="text"
                            maxLength={1}
                            value={digit}
                            onChange={(e) => handleChange(e.target.value, i)}
                            onKeyDown={(e) => handleKeyDown(e, i)}
                            onFocus={() => setFocusedIndex(i)}
                            onBlur={() => setFocusedIndex(null)}
                            ref={(el) => (inputsRef.current[i] = el)}
                            className={`w-12 h-12 text-center text-xl border-2 rounded-md outline-none transition
                                ${focusedIndex === i
                                    ? "border-[#5b8b8b]"
                                    : digit
                                        ? "border-gray-400"
                                        : "border-gray-200"
                                }`}
                        />
                    ))}
                </div>

                <div className="flex flex-col items-center mt-6 gap-2">
                    <p className="text-sm text-gray-500">Send again?</p>
                    <Link to={isOtpComplete ? "/startProfile" : "#"}>
                        <RoundedButton
                            label="Submit"
                            disabled={!isOtpComplete}
                        />
                    </Link>
                </div>
            </div>

            <StepProgress currentStep={3} />
        </>
    );
}
