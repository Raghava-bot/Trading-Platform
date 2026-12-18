import React from 'react';

function Hero() {
    return (
        <div style={{ backgroundColor: "blue", width: "100%", margin: 0, padding: "30px 0" }}>
            <div className="container">
                {/* Top row with Support Portal and Track Tickets */}
                <div className="row mb-4">
                    <div className="col-6">
                        <h4 style={{ color: "white" }}>Support Portal</h4>
                    </div>
                    <div className="col-6 text-end">
                        <a href="#" style={{ color: "white", textDecoration: "underline" }}>
                            Track tickets
                        </a>
                    </div>
                </div>

                {/* Main row with search and featured */}
                <div className="row mt-4">
                    {/* Left side: search + quick links */}
                    <div className="col-6">
                        <h3 style={{ color: "white", textAlign: "justify" }}>
                            Search for an answer or browse help topics to create a ticket
                        </h3>
                        <input
                            type="text"
                            placeholder="Eg. How do I activate F&O"
                            style={{
                                width: "95%",
                                height: "45px",
                                borderRadius: "20px",
                                padding: "10px",
                                marginTop: "15px"
                            }}
                        />
                        <div style={{ marginTop: "20px" }}>
                            <a
                                href="#"
                                style={{
                                    color: "white",
                                    textDecoration: "underline",
                                    display: "block",
                                    marginBottom: "8px"
                                }}
                            >
                                Track account opening
                            </a>
                            <a
                                href="#"
                                style={{
                                    color: "white",
                                    textDecoration: "underline",
                                    display: "block",
                                    marginBottom: "8px"
                                }}
                            >
                                Track segment activation
                            </a>
                            <a
                                href="#"
                                style={{
                                    color: "white",
                                    textDecoration: "underline",
                                    display: "block",
                                    marginBottom: "8px"
                                }}
                            >
                                Intraday margins
                            </a>
                            <a
                                href="#"
                                style={{
                                    color: "white",
                                    textDecoration: "underline",
                                    display: "block"
                                }}
                            >
                                Kite user manual
                            </a>
                        </div>
                    </div>

                    {/* Right side: featured */}
                    <div className="col-6">
                        <h3 style={{ color: "white" }}>Featured</h3>
                        <a href="#" style={{ color: "white", textDecoration: "underline" }}>
                            <p>1. Current Takeovers and Delisting - January 2024</p>
                        </a>
                        <a href="#" style={{ color: "white", textDecoration: "underline" }}>
                            <p>2. Latest Intraday leverages - MIS & CO</p>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Hero;
