import React from 'react';
import {Link} from "react-router-dom";
import { useNavigate } from "react-router-dom";
import "../assets/CSS/Home.css";


const Home = () => {
    const Navigate = useNavigate();

    return(
        <>
        <h1> Hey Hi, Welcome to the Page! </h1>
        <br></br>

        <div className='containerCls'>
            <button className='btnCls' onClick={() => Navigate("/StudentLogin")}>
                Student Login
            </button>

            <button className='btnCls' onClick={() => Navigate("/TrainerLogin")}>
                Trainer Login
            </button>
        </div>
        </>
    )

}


export default Home;