import React from 'react'

const Map = () => {
    const student = [
        { name: 'niraj', id: 1 },
        { name: 'raj', id: 2 },
        { name: 'karan', id: 3 },
        { name: 'prit', id: 4 },
        { name: 'prakash', id: 5 },
        { name: 'raman', id: 6 }
    ]

    return (
        <>
            {
                student.map((temp) => {
                    return (
                        <div 
                            key={temp.id} 
                            className="card" 
                            style={{ width: "18rem", margin: "10px" }}
                        >
                            <div className="card-body">
                                <h5 className="card-title">{temp.name}</h5>
                                <h5 className="card-title">{temp.id}</h5>
                            </div>
                        </div>
                    );
                })
            }
        </>
    );
}

export default Map;
