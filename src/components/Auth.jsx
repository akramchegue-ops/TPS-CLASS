import { useState } from "react";

function Auth() {
    const [nom, setNom] = useState("");
    const [email, setEmail] = useState("");
    const [checked, setChecked] = useState(false);
    const [message, setMessage] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!checked) {
            setMessage("Veuillez cocher la case !");
        } else {
            setMessage("Formulaire validé avec succès !");
        }
    };

    return (
        <div className="container mt-5">
            <h2>Formulaire d'inscription</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Nom"
                    value={nom}
                    onChange={(e) => setNom(e.target.value)}
                    required
                />

                <input
                    type="email"
                    className="form-control mb-3"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <div className="form-check mb-3">
                    <input
                        type="checkbox"
                        className="form-check-input"
                        id="check"
                        checked={checked}
                        onChange={(e) =>
                            setChecked(e.target.checked)
                        }
                    />

                    <label
                        className="form-check-label"
                        htmlFor="check"
                    >
                        J'accepte les conditions
                    </label>
                </div>

                <button className="btn btn-primary">
                    Valider
                </button>

                <p className="mt-3">{message}</p>

            </form>
        </div>
    );
}

export default Auth;