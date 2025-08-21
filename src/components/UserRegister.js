import {useState} from "react";

import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useUsersContext } from "../Hooks/useUsersContext";

function UsersList(props) {

    const { value, toast } = useUsersContext();
        
    const [user, setUser] = useState({
        id : 11,
        name: '',
        email: '',
        phone: '',
        about: ''
    });

    const handleChange = (event) => {
        const name = event.target.name;
        setUser((prevUsers) => {
            return { ...prevUsers, [name]: event.target.value };
        });
    }

    const handleAddUser = (event) => {
        event.preventDefault();
        value.addUser(user);
        toast(`User added suuccesfully`);
        props.onSetShowRegisterForm(false);
        setUser({
            id: user.id + 1,
            name: '',
            email: '',
            phone: '',
            about: ''
        });
    }

    return (
        <Form onSubmit={handleAddUser}>
            <Form.Group className="mb-3" controlId="formBasicName">
                <Form.Label className="labeling">Name</Form.Label>
                <Form.Control type="text" placeholder="Enter Name.." name="name" onChange={handleChange} value={user.name} />
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Label className="labeling">Email address</Form.Label>
                <Form.Control type="email" placeholder="Enter email" name="email" onChange={handleChange} value={user.email} />
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPhone">
                <Form.Label className="labeling">Phone Number</Form.Label>
                <Form.Control type="text" placeholder="Enter phone" name="phone" onChange={handleChange} value={user.phone} />
            </Form.Group>

            <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
                <Form.Label>About</Form.Label>
                <Form.Control as="textarea" rows={3} name="about" onChange={handleChange} value={user.about} />
            </Form.Group>

            <Button variant="primary" type="submit">
                Submit
            </Button>
        </Form>
    )
}

export default UsersList;