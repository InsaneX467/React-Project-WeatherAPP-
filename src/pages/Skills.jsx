import { useState, useEffect } from "react";

export default function Skills(){
    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((res) => res.json())
            .then((data) => setUsers(data));
        }, []);
    return(
        <div>
            <div className="skills">
            <h1>Skills</h1>
            <ul>
                <p>FrontEnd :
                    <li>HTML</li>
                    <li>CSS</li>
                    <li>JavaScript (Basics)</li>
                </p>
                <p>BackEnd:
                    <li>C++</li>
                    <li>Java</li>
                    <li>Python</li>
                </p>
                <p>DataBases:
                    <li>MySQL</li>
                </p>
            </ul>
            </div>
            <div className="user">
            {users.map((user) => (
        <p key={user.id}>{user.name}</p>
                )
            )
        }
        </div>
    </div>
    );
}