import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import StepProgress from "./components/stepProgress";
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import RoundedButton from "@/UIComponents/RoundedButton";
const StartProfile = () => {
    const [image, setImage] = useState(null);
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const navigate = useNavigate();

    const isFormValid = firstName.trim() !== "" && lastName.trim() !== "";

    const handleImageChange = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = () => setImage(reader.result);
            reader.readAsDataURL(file);
        }
    };

    return (
        <div>
            <div className="h-[90vh] flex flex-col justify-center">
                <div className="flex flex-col items-center p-6 w-full max-w-sm mx-auto">
                    <h2 className="text-xl font-bold mb-2">Complete your account</h2>
                    <p className="text-sm text-gray-500 mb-4">Add your image</p>

                    <div className="relative my-4">
                        <div className="w-24 h-24 rounded-full bg-gray-200 overflow-hidden flex items-center justify-center">
                            {image ? (
                                <img src={image} alt="Preview" className="w-full h-full object-cover" />
                            ) : (
                                <PersonOutlineIcon style={{ fontSize: "2rem", color: "#888" }} />
                            )}
                        </div>

                        <input
                            accept="image/*"
                            type="file"
                            id="upload-image"
                            hidden
                            onChange={handleImageChange}
                        />
                        <label htmlFor="upload-image">
                            <button
                                type="button"
                                className="absolute bottom-0 right-0 bg-white shadow-md rounded-full p-1"
                            >
                                <PhotoCameraIcon className="text-gray-600 text-sm" fontSize="small" />
                            </button>
                        </label>
                    </div>

                    <div className="w-full mt-2">
                        <input
                            type="text"
                            placeholder="Firstname"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            className="w-full mb-3 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#5b8b8b] text-sm"
                        />
                        <input
                            type="text"
                            placeholder="Lastname"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#5b8b8b] text-sm"
                        />
                    </div>

                    <p className="text-xs text-gray-500 text-center mt-4">
                        Les données sont cryptées de bout en bout. Votre profil et vos données
                        seront visible à vos contacts.
                    </p>

                    <div className="w-full mt-4">
                        <RoundedButton
                            label="next"
                            onClick={() => {
                                if (isFormValid) navigate("/completeProfile");
                            }}
                            disabled={!isFormValid}
                            className="w-full"
                        />
                    </div>
                </div>
            </div>
            <div className="flex justify-center">
                <StepProgress currentStep={4} />
            </div>
        </div>
    );
};

export default StartProfile;
