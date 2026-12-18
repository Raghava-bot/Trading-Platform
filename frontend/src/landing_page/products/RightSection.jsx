import React from 'react';

function RightSection({
    imageURL,
    productName,
    productDescription,
    learMore,
}) {
    return ( 
        <div className='container '>
            <div className='row '>
                <div className='col-6 mt-5 div1 p-5 '>
                    <h1 className='fs-2'>{productName}</h1>
                    <p>{productDescription}</p>
                    <a href="/">Learn More</a>  
                </div>
                <div className='col-6  '>
                    <img src={imageURL} alt="img" style={{width:"100%"}}  />
                </div>
            </div>
        </div>
     );
}

export default RightSection;