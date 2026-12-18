 import React from 'react';
 
 function Education() {
    return ( 
       <div className='container'>
        <div className='row'>
            <div className='col-4 mt-5'>
            <img src="src/media/images/education.svg" alt="img" style={{width:"80%"}}/>
        </div>
        <div className='col-2'></div>
        <div className='col-6 mb-5 mt-5'>
            <h1 className='mb-3 fs-3'>Free and Open market education</h1>
            <p className='mb-3'>
                versity, the largest online stock market education book in the world covering from the basics to advanced trading
            </p>
            <a className='mb-3' href="/">Versity <i class="fa-solid fa-arrow-right-arrow-left"></i></a>
            <p className='mb-3'>
                Trading Q&A the most important market related questions 
            </p>
            <a className='mb-3' href="/">Trading Q&A <i class="fa-solid fa-arrow-right-arrow-left"></i></a>
        </div>

        </div>
        
       </div>
     );
 }
 
 export default Education;