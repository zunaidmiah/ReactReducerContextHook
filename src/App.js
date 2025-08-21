import { useState, useEffect } from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { ToastContainer } from 'react-toastify';

import UsersList from './components/UsersList';
import UserRegister from './components/UserRegister';
import Search from './components/Search';
import UserProvider from './Context/UserProvider';

function App() {

  const [showRegisterForm, setShowRegisterForm] = useState(false);

  const toggleRegisterForm = () => {
      setShowRegisterForm(!showRegisterForm);
  }
  
  return (
    <UserProvider>
      <div className="App">
        {showRegisterForm &&
          <>
            <div className="registerForm">
              <h1>User Registration</h1>
              <UserRegister onSetShowRegisterForm={setShowRegisterForm} />
            </div>
            <hr />
          </>
        }
        <div>
          <ToastContainer />
          <h1 className='headerTitle'>Users list</h1>
          <hr />
          <div className='d-flex justify-content-between align-items-center mb-3 px-4'>
            <Search />
            <button className="btn btn-primary" onClick={toggleRegisterForm}>
              {showRegisterForm ? 'Close Form' : 'Add User'}
            </button>
          </div>
          <UsersList />
        </div>
      </div>
    </UserProvider>
  );
}

export default App;
