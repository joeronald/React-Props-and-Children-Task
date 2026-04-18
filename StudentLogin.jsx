import React from 'react';
import {useState} from 'react';
import { useNavigate } from 'react-router-dom';

const StudentLogin = ({setStudentId, children}) => {
    
    const [inputId, setInputId] = useState("");
    const navigate = useNavigate();

    const handleSubmit = () => {
        setStudentId(inputId);
        navigate("/StudentDetails");

    }
    
    return(
        <>
        
        <div className='studentLoginCls' style={{textAlign: 'center', color:'blue'}}>
        <h1> Student Login</h1>
        <h4>{children}</h4>
        
        <input type="text" placeholder="Enter Student Id" value={inputId} 
        onChange={(e) => setInputId(e.target.value)} />

        <br></br>
        <br></br>
        
        <button onClick={handleSubmit}>Submit</button>

        </div>


        </>
    )
}

export default StudentLogin;