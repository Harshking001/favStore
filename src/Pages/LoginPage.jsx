import { useGSAP } from "@gsap/react"
import "./LoginPage.css"
import gsap from "gsap/all"
import { useState } from "react";

const LoginPage = () => {

    const [form, setForm] = useState("login");
    const [popup, setPopup] = useState(false);
    useGSAP(()=>{
        {form ? gsap.from("#form",{
            yPercent: 100,
            duration: 1,
            ease: "expo",
        }) : ""}
    },[form])

    useGSAP(()=>{
        {popup ? gsap.from(".login-popup",{
            yPercent: 100,
            duration: 1,
            ease: "expo",
        }): ""}
    },[popup])

    const [phone, setPhone] = useState("")
    const [password, setPassword] = useState("")
    const [username, setUsername] = useState("")
    const [loading, setLoading] = useState(false)
  return (
    <>
        <div id="login-page">
            {form == "login"?

            <div id="form">
                <form action="" className="form" >
                    
                    <h1>Welcome Back</h1>
                    <div className="input">
                        <input type="number" placeholder="eg +254700000000"required  value={phone} onChange={(e)=>{
                            setPhone(e.target.value)
                        }} />
                    </div>

                    <div className="input">
                        <input type="password" placeholder="password" required value={password} onChange={(e)=>{
                            setPassword(e.target.value)
                        }} />
                    </div>

                    <div className="button-container">
                        <input type="reset" className="button cancel-button" value="cancel" onClick={()=>{
                            setPhone("")
                            setPassword("")
                            setUsername("")
                        }}/>
                        {!loading ? <input type="submit" className="login-button button" value="login" />:
                        <div className="login-button button loader-container"><div className="loader"></div></div>}
                    </div>

                    <p>don't have an account <span onClick={()=>{
                        form == "login" && !loading ? setForm("register") : setForm("login")
                    }}>register</span></p>
                </form>

                <div>
                    <p>Lorem ipsum douatur dolores Accusantium incidunt esse illo dolorem eligendi sequi laudantium possimus.</p>
                </div>
            </div>
            :
            form == "register" ? 

            <div id="form">
                <form action="" className="form">
                    
                    <h1>Create Account</h1>
                    <div className="input">
                        <input type="text" placeholder="username" required value={username} onChange={(e)=>{
                            setUsername(e.target.value)
                        }}/>
                    </div>
                    <div className="input">
                        <input type="number" placeholder="eg +254700000000" required value={phone} onChange={(e)=>{
                            setPhone(e.target.value)
                        }}/>
                    </div>

                    <div className="input">
                        <input type="password" placeholder="password" required value={password} onChange={(e)=>{
                            setPassword(e.target.value)
                        }}/>
                    </div>

                    <div className="button-container">
                        <input type="reset" className="button cancel-button" value="cancel" onClick={()=>{
                            setPhone("")
                            setPassword("")
                            setUsername("")
                        }}/>
                        {!loading ? <input type="submit" className="login-button button" value="login" />:
                        <div className="login-button button loader-container"><div className="loader"></div></div>}
                    </div>

                    <p>Already have an account <span onClick={()=>{
                        form == "login" && !loading ? setForm("register") : setForm("login")
                    }}>login</span></p>

                    <div className="options">
                        <i className="bi-google"></i>
                        <i className="bi-facebook"></i>
                    </div>
                </form>

                <div>
                    Lorem ipsum, dolor rchitecto, deserunt. Aperiam, qui. Facere, eum. Deleniti mollitia fuga distinctio nemo dignissimos!
                </div>
            </div>
            : ""}
        </div>

        {popup ?
        <div className="popup">
            <div id="popup" className="login-popup">
                <h3>Just a moment</h3>

                <div className="loader"></div>
            </div>
        </div> : ""}
    </>
  )
}

export default LoginPage
