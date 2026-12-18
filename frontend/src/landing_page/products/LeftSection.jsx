import React from 'react';

function LeftSection({
    imageURL,
    productName,
    productDescription,
    tryDemo,
    learMore,
    googlePlay,
    appStore}) {
    return ( 
        <div className='container '>
            <div className='row mb-5'>
                <div className='col-6 mt-5 '>
                    <img src={imageURL} alt="img" style={{width:"90%"}}  />
                </div>
                <div className='col-6 mt-5 div p-5'>
                    <h1 className='fs-2'>{productName}</h1>
                    <p>{productDescription}</p>
                    <a href="/" className='p-5'>Try Demo</a>
                    <a href="/">Learn More</a>
                    <div className='mt-3'>
                        <a href="/" className='p-5'><img src="src/media/images/googlePlayBadge.svg" alt="img" /></a>
                        <a href="/"><img src="src/media/images/appstoreBadge.svg" alt="img" /></a>
                    </div>
                    
                    
                </div>
            </div>
        </div>
     );
}

export default LeftSection;