import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StepProgress from './components/stepProgress';
import RoundedButton from '../UIComponents/RoundedButton';

function CompleteProfile() {
    const [status, setStatus] = useState('');
    const [district, setDistrict] = useState('');
    const [address, setAddress] = useState('');
    const navigate = useNavigate();

    const isFormValid = status !== '' && district !== '' && address.trim() !== '';

    const handleSubmit = () => {
        navigate('/property');
    };

    return (
        <>
            <div className="flex items-center justify-center min-h-[90vh] bg-white px-4">
                <div className="w-full max-w-sm">
                    <h2 className="text-xl font-bold text-center mb-6">Complete your account</h2>

                    
                    <label className="block text-sm font-bold text-black mb-1">Statut :</label>
                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        className="w-full bg-gray-200 h-9 px-2 rounded focus:outline-none focus:ring-2 focus:ring-[#5b8b8b] mb-4"
                    >
                        <option value="">-- Select --</option>
                        <option value="tenant">Tenant</option>
                        <option value="owner">Owner</option>
                    </select>

                    
                    <label className="block text-sm font-bold text-black mb-1">District :</label>
                    <select
                        value={district}
                        onChange={(e) => setDistrict(e.target.value)}
                        className="w-full bg-gray-200 h-9 px-2 rounded focus:outline-none focus:ring-2 focus:ring-[#5b8b8b] mb-4"
                    >
                        <option value="">-- Select --</option>
                        <option value="Brazzaville">Brazzaville</option>
                        <option value="Kinshasa">Kinshasa</option>
                    </select>

                    
                    <label className="block text-sm font-bold text-black mb-1">Address :</label>
                    <input
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#5b8b8b] mb-4"
                    />

                    
                    <p className="text-xs italic text-center text-gray-500 mb-4">
                        Les données sont cryptées de bout en bout. Votre profil et vos données seront visibles à vos contacts.
                    </p>

                    
                    <div className="flex items-center justify-between">
                        <button
                            onClick={() => navigate(-1)}
                            className="text-black text-lg"
                        >
                            ←
                        </button>

                        <RoundedButton
                            label="Sign up"
                            onClick={handleSubmit}
                            disabled={!isFormValid}
                            className='w-[90%]'
                        />
                    </div>
                </div>
            </div>

            <div className="flex justify-center mt-4">
                <StepProgress currentStep={4} />
            </div>
        </>
    );
}

export default CompleteProfile;
