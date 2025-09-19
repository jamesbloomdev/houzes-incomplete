import React from "react";

export default function StepProgress({ currentStep, totalSteps = 4 }) {
    return (
        <div className="flex flex-col items-center gap-2">
            <div className="flex gap-2">
                {Array.from({ length: totalSteps }).map((_, index) => {
                    const step = index + 1;
                    const isActive = step === currentStep;

                    return (
                        <div
                            key={step}
                            className={`transition-all duration-300 rounded-full ${isActive ? "w-10 bg-[#5b8b8b]" : "w-3 bg-gray-300"
                                } h-3`}
                        />
                    );
                })}
            </div>
            <span className="text-sm text-gray-500 mt-1">
                {currentStep} — {totalSteps}
            </span>
        </div>
    );
}
