import { useContext } from "react";
import { UsersContext } from "../Context/UserContext";

export const useUsersContext = () => {
    return useContext(UsersContext);
};