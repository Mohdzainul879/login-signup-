import React from "react";
import './Loginsignup.css';
import { IoPerson } from "react-icons/io5";
import { MdEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { useState } from "react";

const Loginsignup = () => {

    const[action , setAction] = useState("Sign Up")
     return (
        <div className="container">
            <div className="header">
                <div className="text">{action}</div>
            </div>

            <div className="inputs">
                {action==="Login"?<div></div>:
                <div className="input">
                    <IoPerson className="icon" />
                    <input type="text" placeholder="Name" required />
                </div>
}

                <div className="input">
                    <MdEmail className="icon" />
                    <input type="email" placeholder="Email" required />
                </div>

                <div className="input">
                    <RiLockPasswordFill className="icon" />
                    <input type="password" placeholder="Password" required />
                </div>
            </div>

            {action === "Sign Up"?<div></div>:
            <div className="forget-password">Forget Password? <span>Click Here</span></div>
}

            <div className="submit-container">
                <div className="signup" onClick={() => {setAction("Sign Up")}}>SignUp</div>
                <div className="login" onClick={() => {setAction("Login")}}>Login</div>
            </div>
        </div>
    )
}

export default Loginsignup;
