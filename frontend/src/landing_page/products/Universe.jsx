import React from 'react';


function Universe() {
    return ( 
        
        <div className='container'>
            <div className='row'>
                <h1 className='mt-3 mb-4'>The Zerodha Universe</h1>
                <p className='mb-5'>Extend your trading and investment experience even further with our partner platforms</p>
                <div className='col-4'>
                    <div>
                        <img src="src/media/images/smallcaseLogo.png"  alt="img" />
                        <p className='mb-5 p1 text-muted'>Thematic investment platform</p>
                    </div>
                    <div className='mt-5'>
                        <img src="src/media/images/zerodhaFundhouse.png" alt="img"    style={{width:"50%"}}     />
                         <p className='mb-5 p1 text-muted'>Asset management</p>
                    </div>
                </div>
                <div className='col-4'>
                    <div className='mb-5'>
                      <img src="src/media/images/streakLogo.png" alt="img"  style={{width:"50%"}}/>
                       <p className='mb-5 p1 text-muted'>Algo & strategy platform</p>
                    </div>
                    <div className='mt-5'>
                        <img src="src/media/images/goldenpiLogo.png" alt="img"  style={{width:"50%"}}/>
                        <p className=' mb-5 p1 text-muted'>Fundamental research platform</p>
                    </div>
                </div>
                <div className='col-4'>
                    <div>
                       <img src="src/media/images/sensibullLogo.svg" alt="img"  style={{width:"70%"}}/> 
                       <p className='mb-5 p1 text-muted'>Options trading platform</p>
                    </div>
                    <div>
                       <img src="src/media/images/dittoLogo.png" alt="img"  style={{width:"50%"}}/>
                       <p className=' mb-5 p1 text-muted'>Insurance</p>
                    </div>
                    
                </div>
                <button className='p-2 btn btn-primary fs-7 mt-3' style={{width:"20%",margin:"0 auto"}}>Signup Now</button>
            </div>
        </div>
     );
}

export default Universe;