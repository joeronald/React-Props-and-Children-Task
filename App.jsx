import React from 'react';
import CustomerLogin from './Nav/customerLogin';
import SellerLogin from './Nav/sellerLogin';
import Home from './Nav/home';
import About from "./Nav/about";
import UserProfile from "./Nav/userProfile";
import {BrowserRouter as Router, Routes, Route, Link} from "react-router-dom";
import "./assets/CSS/App.css";
import {useState} from 'react';
import StudentLogin from './Nav/StudentLogin';
import StudentDetails from './Nav/StudentDetails';
import TrainerLogin from './Nav/TrainerLogin';
import TrainerDetails from './Nav/TrainerDetails';




 const App = () =>{

  const [studentId, setStudentId] = useState("");
  studentId

  

  return(
    <>
    <div className="app-containers">
    <header>JR ADDICTS</header>

    <Router>
      <div className="navbarCls">
        <div>JoeGoesReal</div> 
        <nav>
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/userProfile">UserProfile</Link></li>
          </ul>
        </nav>
      </div>

      <br></br>
      <br></br>

    
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/customerLogin" element={<CustomerLogin />}></Route>
          <Route path="/sellerLogin" element={<SellerLogin />}></Route>

          <Route path="/StudentLogin" element={<StudentLogin setStudentId={setStudentId}>
                                               <p>Welcome Student</p>
                                              </StudentLogin>}>
          </Route>
          <Route path="/StudentDetails" element={<StudentDetails studentId={studentId} />}></Route>

          <Route path="/TrainerLogin" element={<TrainerLogin setStudentId={setStudentId}>
                                              <p>Welcome Trainer</p>
                                              </TrainerLogin>}>
          </Route>
          <Route path="/TrainerDetails" element={<TrainerDetails studentId={studentId} />}></Route>
                    

        </Routes>


        

      </main>


      </Router>
      <br></br>


      <footer>
        <p>&copy; 2026 JR ADDICTS. All rights reserved.</p>
      </footer>

    

    
    
    </div>

    
    </>
  )
}

export default App;


