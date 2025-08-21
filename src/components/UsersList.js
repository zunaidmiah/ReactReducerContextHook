import UserInfo from "./UserInfo";
import { useUsersContext } from "../Hooks/useUsersContext";

function UsersList() {

    const { value } = useUsersContext();

    return (
        <div className="users-list">
            <div className="users">
                {value.users.map((user) => (
                    <div className="user" key={user.id}>
                        <UserInfo user={user} />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default UsersList;