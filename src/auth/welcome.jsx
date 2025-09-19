import React from 'react'
import { Link } from 'react-router-dom';
import StepProgress from './components/stepProgress';
import RoundedButton from '../UIComponents/RoundedButton';

export default function Welcome() {
    return (
        <><div className='relative' >
            <div className='flex flex-col justify-center items-center h-[90vh]'>
                <h1 className='text-[64px]'>Welcome</h1>
                <img className='!pb-10' src="/images/Ellipse.png" alt="welcome-image" />
                <Link to="/telsignin">
                    <RoundedButton
                        label="next"
                        className='w-[300px]'
                    />
                </Link>
            </div>

            <div className='flex justify-center'>
                <StepProgress currentStep={1} />
            </div>
        </div>
        </>
    )
}
