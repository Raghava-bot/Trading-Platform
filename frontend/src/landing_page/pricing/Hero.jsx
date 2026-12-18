import React from 'react';

function Hero() {
    return ( 
       <div className='container'>
        <h2 className='mt-5'>Pricing</h2>
        <h5 className='mb-5 '>Free equity investments and flat ₹20 intraday and F&O trades</h5><hr />
        <div className='row mb-5'>
        <div className='col-4 mt-5'>
            <div>
                <img src="src/media/images/pricingEquity.svg" alt="img" />
            </div>
            <div>
                <h3>Free equity delivery</h3>
                <p className='text-muted'>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
            </div>
        </div>
        <div className='col-4 mt-5'>
             <div>
                <img src="src/media/images/intradayTrades.svg" alt="img" />
            </div>
            <div>
                <h3>Intraday and F&O trades</h3>
                <p className='text-muted'>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
            </div>
        </div>
        <div className='col-4 mt-5'>
             <div>
                <img src="src/media/images/pricingEquity.svg" alt="img" />
            </div>
            <div>
                <h3>Free equity delivery</h3>
                <p className='text-muted'>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
            </div>
        </div>
        </div>
       </div>
     );
}

export default Hero;