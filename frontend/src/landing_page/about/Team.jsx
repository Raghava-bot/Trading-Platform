 import React from 'react';
 
 function Team() {
    return ( 
        <div className='row'>
                <h3 className='mb-5'>People</h3>
                <div className='col-2'></div>
                <div className='col-4'>
                    <img src="src/media/images/nithinKamath.jpg" alt="img" style={{borderRadius:"50%",width:"75%"}} />
                    <h4 className='mt-5 text-muted'>Nithin Kamath</h4>
                    <h5>Founder, CEO</h5>
                </div>
                <div className='col-4'>
                    <p className="p">
                        Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.
                    </p>
                    <p className="p">
                        He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).
                    </p>
                    <p className="p">
                        Playing basketball is his zen.
                    </p>
                    <p className="p">
                        Connect On <a href="/">Homepage</a>/
                        <a href="/">TradingPage</a>/
                        <a href="/">Twitter</a>
                    </p>
                </div>
                <div className='col-2'></div>
            </div>
     );
 }
 
 export default Team;