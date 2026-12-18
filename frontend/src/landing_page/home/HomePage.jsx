import React from 'react';
import Awards from './Awards';
import Education from './Education';
import Hero from './Hero';
import Pricing from './Pricing';
import Stats from './Stats';
import Footer from '../../Footer';
import Navbar from '../../Navbar';
import OpenAccount from '../../OpenAccount';

function HomePage() {
    return ( 
        <div>
        
        <Hero></Hero>
        <Awards></Awards>
        <Stats></Stats>
        
        <Pricing></Pricing>
        <Education></Education>
        <OpenAccount></OpenAccount>
        


        </div>
         );
}

export default HomePage;