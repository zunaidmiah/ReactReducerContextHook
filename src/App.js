import React, { useState, useEffect } from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { ToastContainer, toast } from 'react-toastify';

import UsersList from './components/UsersList';
import UserRegister from './components/UserRegister';
import Search from './components/Search';

function App() {

  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState(users);
  const [showRegisterForm, setShowRegisterForm] = useState(false);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => response.json())
        .then(data => {
            setUsers(data.map(user => ({
                id: user.id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                about: user.company.catchPhrase
            })));
            setFilteredUsers(data.map(user => ({
                id: user.id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                about: user.company.catchPhrase
            })));
        });
    }, []);

  const handleAddUser = (user) => {
    setUsers((prevUsers) => {
      return [...prevUsers, user];
    });
    toast(`User added suuccesfully`);
    setFilteredUsers((prevUsers) => {
      return [...prevUsers, user];
    });
    setShowRegisterForm(false);
  }

  const handleDeleteUser = (id) => {
    setUsers((prevUsers) => {
      return prevUsers.filter(user => user.id !== id);
    });
    setFilteredUsers((prevUsers) => {
      return prevUsers.filter(user => user.id !== id);
    });
    toast(`User with ID ${id} deleted successfully`);
  }

  const handleSearchTerm = (term) => {
    const searchTerm = term.toLowerCase();
    const filteredUsers = users.filter((user) => {
        const userName = user.name.toLowerCase();
        return userName.startsWith(searchTerm);
    });
    setFilteredUsers(filteredUsers);
  }

  const toggleRegisterForm = () => {
    setShowRegisterForm(!showRegisterForm);
  }

  return (
    <div className="App">
      {showRegisterForm &&
        <>
          <div className="registerForm">
            <h1>User Registration</h1>
            <UserRegister onAddUser={handleAddUser} />
          </div>
          <hr />
        </>
      }
      <div>
        <ToastContainer />
        <h1 className='headerTitle'>Users list</h1>
        <hr />
        <div className='d-flex justify-content-between align-items-center mb-3 px-4'>
          <Search onHandleSearch={handleSearchTerm} />
          <button className="btn btn-primary" onClick={toggleRegisterForm}>
            {showRegisterForm ? 'Close Form' : 'Add User'}
          </button>
        </div>
        <UsersList users={filteredUsers} onDeleteUser={handleDeleteUser} />
      </div>
    </div>
  );
}

export default App;
