
import { useState, useEffect } from "react";
import Card from "./components/Card";


function A() {

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        async function fetchUsers() {
            try {
                const response = await fetch(
                    "https://jsonplaceholder.typicode.com/users"
                );

                if (!response.ok) {
                    throw new Error("Erreur API");
                }

                const data = await response.json();
                setUsers(data);

            } catch (error) {
                console.error(error);
                setError("Erreur de chargement des utilisateurs");
            } finally {
                setLoading(false);
            }
        }

        fetchUsers();

    }, []);

    if (loading) {
        return <p>Chargement des utilisateurs...</p>;
    }

    if (error) {
        return <p className="text-danger">{error}</p>;
    }

    return (
        <div className="container mt-5">

            <h1 className="text-center mb-4">
                User Details
            </h1>

            <div className="d-flex flex-wrap gap-4 justify-content-center">

                {users.slice(0, 10).map((user) => (

                    <Card
                        key={user.id}
                        nom={user.name}
                        prenom={user.username}
                        email={user.email}
                        phone={user.phone}
                        image={`https://i.pravatar.cc/150?img=${user.id + 10}`}
                    />

                ))}

            </div>

        </div>
    );
}

export default A;