import React from 'react'

const Display = ({ data }) => {

    return (
        <div style={{ width: "30%", height: "90vh", border: "1px solid black" }}>
            <ul style={{ listStyle: "number", fontSize: "30px", margin: "30px" }}>
                <li style={data === 1 ? { backgroundColor: "blue" } : null}>YOUR INFO</li>
                <li style={data === 2 ? { backgroundColor: "blue" } : null}>SELECT PLAN</li>
                <li style={data === 3 ? { backgroundColor: "blue" } : null}>ADD-ON</li>
                <li style={data === 4 ? { backgroundColor: "blue" } : null}>SUMMARY</li>
            </ul>
        </div>
    )
}

export default Display
