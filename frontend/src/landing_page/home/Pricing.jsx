import React from 'react';

function Pricing() {
    return ( 
        <div className='container'>
            <div className='row'>
                <div className='col-4 mt-5 mb-5'>
                    <h2 className='mb-2'>Unbeatable pricing</h2>
                    <p className='mb-2'>We pioneered the concept of discount broking and price transparency in India.Flat fees and no hidden changes</p>
                    <a href="/">see pricing</a>
                </div>
                <div className='col-2'></div>
                <div className='col-6 mt-5 mb-5'>
                    <div className='row'>
                        <div className='col border p-3'>
                            <h1>$10</h1>
                            <p>Free equilimy delivery and  direct mutul funds</p>
                        </div>
                        <div className='col border p-3'>
                            <h1>$20</h1>
                            <p>Intra trade and F&O</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Pricing;