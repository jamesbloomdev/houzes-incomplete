import React from 'react';
import { Link } from 'react-router-dom';
import RoundedButton from '@/UIComponents/RoundedButton';
import StepProgress from './components/stepProgress';

export default function TelSignin() {
    const [phone, setPhone] = React.useState('');

    const handleInputChange = (e) => {
        const input = e.target.value;
        const onlyNums = input.replace(/[^0-9]/g, '');
        setPhone(onlyNums);
    };

    const isPhoneValid = phone.length === 9;

    const handleSend = () => {
        if (isPhoneValid) {
        }
    };

    return (
        <>
            <div className="flex flex-col items-center justify-center min-h-[90vh] px-4">
                <h1 className="text-2xl font-bold mb-2">Sign in</h1>
                <p className="text-gray-500 mb-6 text-sm">Bien plus qu’un appartement</p>

                <div className="w-full max-w-sm">
                    <p className="text-gray-400 text-sm w-[70%] mx-auto mb-1 text-left">
                        Code&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Type your phone number
                    </p>

                    <div className="flex items-center border border-gray-300 rounded w-[70%] mx-auto px-3 py-2 mb-4">
                        <span className="text-black text-lg font-bold mr-2 whitespace-nowrap">+242</span>
                        <input
                            type="text"
                            value={phone}
                            onChange={handleInputChange}
                            inputMode="numeric"
                            pattern="[0-9]*"
                            maxLength={9}
                            className="w-full text-lg tracking-widest focus:outline-none"
                        />
                    </div>

                    <div className="text-center mb-4">
                        <Link to={isPhoneValid ? "/AuthenticateCode" : "#"}>                         
                            <RoundedButton
                                label="send"
                                onClick={handleSend}
                                disabled={!isPhoneValid}
                            />

                        </Link>
                    </div>

                    <p className="text-xs text-gray-500 text-center">
                        Rassurez-vous de bien lire votre numéro de téléphone
                        avant d’appuyer sur le bouton “envoyer”
                    </p>
                </div>
            </div>
            <StepProgress currentStep={2} />
        </>
    );
}
