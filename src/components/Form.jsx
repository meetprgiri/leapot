import React, { useState } from 'react'

const Form = ({ sendDataToParent }) => {
    const [count, setCount] = useState(1);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [plan, setPlan] = useState('');
    const [addOn, setAddOn] = useState({})
    const [userData, setUserData] = useState({})
    const [userinfo, setUserInfo] = useState({
        checkedValues: [],
        response: [],
    });

    const handleCheck = (e) => {

        const { value, checked } = e.target;
        const { checkedValues } = userinfo;

        if (checked) {
            setUserInfo({
                checkedValues: [...checkedValues, value],
                response: [...checkedValues, value],
            });
        }


        else {
            setUserInfo({
                checkedValues: checkedValues.filter(
                    (e) => e !== value
                ),
                response: checkedValues.filter(
                    (e) => e !== value
                ),
            });
        }
    };


    const handleClick = () => {
        if (count >= 5) {
            setCount(1);
            sendDataToParent(1);
        } else {
            const newCount = count + 1;
            setCount(newCount);
            sendDataToParent(newCount);
        }
    };

    const goBack = () => {
        if (count > 1) {
            const newCount = count - 1;
            setCount(newCount);
            sendDataToParent(newCount);
        }
    };


    const trackUserData = () => {
        console.log(name, email, phoneNumber, plan)
    }
    return (
        <>
            <div style={{ width: "60%" }}>
                <div style={{ width: "80%", height: "80vh", border: "1px solid black" }}>
                    <form action="">
                        {count === 1 && (
                            <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "20px" }}>
                                <div>
                                    <h1>Personal info</h1>
                                    <h4>Please provide your name, email address and phone number.</h4>
                                </div>
                                <input type='text' placeholder='Your name' onChange={(e) => { setName(e.target.value) }} />
                                <input type='email' placeholder='yourmail@gmail.com' onChange={(e) => { setEmail(e.target.value) }} />
                                <input type='text' placeholder='e.g. +123456789' onChange={(e) => { setPhoneNumber(e.target.value) }} />

                            </div>
                        )}
                        {count === 2 && (
                            <>
                                <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "20px" }}>
                                    <div><h1>Select your plan</h1>
                                        <h4>You have the option of monthly or yearly billing</h4></div>
                                    <div style={{ display: "flex", gap: "20px" }}>
                                        <div className="card" onClick={() => { setPlan(9) }}
                                            style={plan === 9 ? { backgroundColor: "blue" } : null}
                                        >
                                            <p><span>Arcade</span> <br />$9/month</p>
                                        </div>
                                        <div className="card" onClick={() => { setPlan(12) }}
                                            style={plan === 12 ? { backgroundColor: "blue" } : null}
                                        >
                                            <p><span>Advanced</span> <br /> $12/month</p>
                                        </div>
                                        <div className="card" onClick={() => { setPlan(15) }}
                                            style={plan === 15 ? { backgroundColor: "blue" } : null}
                                        >
                                            <p> <span>Pro</span> <br /> $15/month</p>
                                        </div>

                                    </div>
                                </div>

                            </>
                        )}
                        {count === 3 && (
                            <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "20px" }}>
                                <div>
                                    <h1>Pick add-ons</h1>
                                    <h4>Add on help enhance your gaming experience</h4>
                                </div>
                                <div style={{ width: "full", border: "1px solid black", borderRadius: "5px" }}>
                                    <input type="checkbox" id="Online-service" name="Online-service" value="1" style={{ width: "full", border: "1px solid black" }} onChange={handleCheck} />
                                    <label for="Online-service"> <span style={{ fontSize: "24px", fontWeight: "200" }}>Online service <br /> Access to multiplayer game</span></label><br />
                                </div>
                                <div style={{ width: "full", border: "1px solid black", borderRadius: "5px" }}>
                                    <input type="checkbox" id="large-storage" name="large-storage" value="2" style={{ width: "full", border: "1px solid black" }} onChange={handleCheck} />
                                    <label for="large-storage"> <span style={{ fontSize: "24px", fontWeight: "200" }}>Large Storage <br /> Extra 1TB of cloud save</span></label><br />
                                </div>
                                <div style={{ width: "full", border: "1px solid black", borderRadius: "5px" }}>
                                    <input type="checkbox" id="customize-profile" name="customize-profile" value="2" style={{ width: "full", border: "1px solid black" }} onChange={handleCheck} />
                                    <label for="customize-profile"> <span style={{ fontSize: "24px", fontWeight: "200" }}>Customizable profile <br /> Custom theme on your profile</span></label><br />
                                </div>


                            </div>
                        )
                        }
                        {
                            count === 4 && (
                                <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "20px" }}>
                                    <h1>Finishing up</h1>
                                    <h4>Double-check everything looks OK before confirming.</h4>
                                    <div className="card2">
                                        {plan === 9 && (
                                            <div className="card3" onClick={() => { setPlan(9) }}>
                                                <p><span>Arcade</span> <br />$9/month</p>
                                            </div>)
                                        }
                                        {plan === 12 && (
                                            <div className="card3" onClick={() => { setPlan(12) }}>
                                                <p><span>Advanced</span> <br /> $12/month</p>
                                            </div>
                                        )}
                                        {plan === 15 && (
                                            <div className="card3" onClick={() => { setPlan(15) }}>
                                                <p> <span>Pro</span> <br /> $15/month</p>
                                            </div>
                                        )

                                        }
                                    </div>

                                </div>
                            )
                        }
                        {
                            count === 5 && (
                                <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "20px" }}>
                                    <h1>Thank you </h1>
                                    <h4>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto corrupti distinctio reiciendis ullam, minima quasi unde consectetur tenetur saepe placeat expedita nostrum laboriosam ab nihil soluta repellat! Magnam sed provident ducimus voluptatum nisi deleniti repellendus dignissimos eos. Cumque sapiente vero nobis laudantium velit labore?</h4>


                                </div>
                            )
                        }
                    </form >


                </div >
                {count === 5 ? (<></>) : (<div style={{ border: "1px solid black", width: "80%", display: "flex", flexDirection: "row-reverse", justifyContent: "space-between" }}>
                    {count === 4 && <button style={{ padding: "30px", width: "200px" }} onClick={() => trackUserData()}  >Confirm</button>}
                    {count !== 4 && <button style={{ padding: "30px", width: "200px" }} onClick={() => handleClick()}  >Next Step</button>}
                    {count !== 1 && <button style={{ border: "none", fontSize: "20px", backgroundColor: "none" }} onClick={() => goBack()}>Go back</button>}</div>)}
            </div>
        </>
    )
}

export default Form
