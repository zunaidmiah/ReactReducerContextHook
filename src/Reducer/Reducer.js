import React from "react";

export const initialState = {
    users: [],
    filteredUsers: []
}

export const reducer = (state, action) => {
    const { type, payload } = action;
    switch (type) {
        case 'ADD_USER':
            return {
                ...state,
                users: [ ...state.users, payload ],
                filteredUsers: [ ...state.filteredUsers, payload ]
            }
        case 'DELETE_USER':
            const filteredUser = state.users.filter(user => user.id !== payload);
            return {
                ...state,
                users: filteredUser,
                filteredUsers: filteredUser
            }
        case 'SEARCH_USER':
            const searchTerms = payload.toLowerCase();
            const filteredUser1 = state.users.filter((user) => {
                const userName = user.name.toLowerCase();
                return userName.startsWith(searchTerms);
            });
            return {
                ...state,
                filteredUsers: filteredUser1
            }
        default:
            return state;
    }
}