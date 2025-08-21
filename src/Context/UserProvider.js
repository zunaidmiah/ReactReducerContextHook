import { useState, useEffect, useReducer, useId } from "react";
import { UsersContext } from "./UserContext";
import { toast } from 'react-toastify';
import { initialState, reducer } from "../Reducer/Reducer";

const UserProvider = ({children}) => {

    const [state, dispatch] = useReducer(reducer, initialState);

    const value = {
        users: state.filteredUsers,
        addUser: (newUser) => {
            dispatch({ type: 'ADD_USER', payload: newUser });
        },
        deleteUser: (id) => {
            dispatch({ type: 'DELETE_USER', payload: id });
        },
        searchUser: (term) => {
            dispatch({ type: 'SEARCH_USER', payload: term });
        }
    };
    

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then(response => response.json())
            .then(data => {
                data.forEach(user => {
                     const userInfo = {
                        id: user.id,
                        name: user.name,
                        email: user.email,
                        phone: user.phone,
                        about: user.company.catchPhrase
                    };
                    value.addUser(userInfo);
                });
            });
        },
        []
    );


    return (
        <UsersContext.Provider value={{ value, toast }}>
            {children}
        </UsersContext.Provider>
    );
}

export default UserProvider;