import React from 'react';

function Stats() {
    return ( 
        <div className='container'>
            <div className='row'>
                <div className='col-6 mt-5 mb-5'>
                    <h1 className='mb-4 fs-3'>Trust with confidence</h1>
                    <h2 className='mb-2 fs-4'>Customer-first always</h2>
                    <p className='mb-2 text-muted'>That's why 1.3+ croe customers trust zerodha with 3.5+ lakh crores worth of equity investments</p>
                    <h2 className='mb-2 fs-4'>No spam or gimmicks</h2>
                    <p className='mb-2  text-muted'>No gimmicks sapm 'gamification' or annoying push notification.High quality apps that you use at ypur pace, the way you like</p>
                    <h2 className='mb-2 fs-4'>The Zerodha universe</h2>
                    <p className='mb-2  text-muted'>Not just an app, but a whole ecosystem. Our investements in 30+ fintech startups offer you tailored specific to your needs</p>
                    <h2 className='mb-2 fs-4'>Do better with money</h2>
                    <p className='mb-2  text-muted'>With initiatives like Nudge and Kill switch we don't just facilitate transactions, but activeely help you do better with your money</p>
                </div>
                <div className='col-6 mt-5'>
                    <img src="src/media/images/ecosystem.png" alt="img" style={{width:"75%"}}/>
                    <div className='row mb-5'>
                        <div className='col-6'>
                            <a href="/">Explore our products</a>
                        </div>
                        <div className='col-6'>
                            <a href="/">Try</a>
                        </div>
                    </div>
                </div>
                

            </div>

        </div>
     );
}

export default Stats;