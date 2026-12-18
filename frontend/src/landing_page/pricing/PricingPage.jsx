import React from 'react';
import Brokerage from './Brokerage';
import Hero from './Hero';
import OpenAccount from '../../OpenAccount';

function PricingPage() {
    return ( 
        <div>
            <Hero></Hero>
            <OpenAccount></OpenAccount><hr />
            <Brokerage></Brokerage>
            

        </div>
     );
}

export default PricingPage;