
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function User() {
    const { id } = useParams();

    const [user, setUser] = useState(null);

    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
            .then((response) => response.json())
            .then((data) => setUser(data))
            .catch((error) =>
                console.error("Erreur de chargement", error)
            );
    }, [id]);

    return (
        <div>
            <h1>Profil de l'utilisateur</h1>

            {user ? (
                <div>
                    <p>
                        <strong>ID :</strong> {user.id}
                    </p>

                    <p>
                        <strong>Nom :</strong> {user.name}
                    </p>

                    <p>
                        <strong>Email :</strong> {user.email}
                    </p>
                </div>
            ) : (
                <p>Chargement...</p>
            )}
        </div>
    );
}
