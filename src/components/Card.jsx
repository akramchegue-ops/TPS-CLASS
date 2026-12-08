import { useState } from "react";

function Card({ nom, prenom, image, email, phone }) {

    const [reaction, setReaction] = useState("");
    const [likeCount, setLikeCount] = useState(0);
    const [dislikeCount, setDislikeCount] = useState(0);

    const [comment, setComment] = useState("");
    const [comments, setComments] = useState([]);

    const handleReaction = () => {
        if (reaction === "") {
            setReaction("like");
            setLikeCount(likeCount + 1);
        }
        else if (reaction === "like") {
            setReaction("dislike");
            setLikeCount(likeCount - 1);
            setDislikeCount(dislikeCount + 1);
        }
        else {
            setReaction("like");
            setDislikeCount(dislikeCount - 1);
            setLikeCount(likeCount + 1);
        }
    };

    const addComment = () => {
        if (comment.trim() !== "") {
            setComments([...comments, comment.trim()]);
            setComment("");
        }
    };

    return (
        <div className="card shadow-sm"
             style={{ width: "20rem" }}>

            <div className="card-body text-center">

                <img
                    src={image}
                    alt={nom}
                    className="rounded-circle mb-3"
                    style={{
                        width: "130px",
                        height: "130px",
                        objectFit: "cover"
                    }}
                />

                <h4>{nom}</h4>
                <p className="text-muted">{prenom}</p>

                <p>
                    <strong>Email:</strong> {email}
                </p>

                <p>
                    <strong>Phone:</strong> {phone}
                </p>

                <hr />

                <p>👍 Like: {likeCount}</p>
                <p>👎 Dislike: {dislikeCount}</p>

                <button
                    className="btn btn-primary w-100 mb-3"
                    onClick={handleReaction}
                >
                    {reaction === "like"
                        ? "👎 Dislike"
                        : "👍 Like"}
                </button>

                <h6>
                    💬 Commentaires ({comments.length})
                </h6>

                <input
                    type="text"
                    className="form-control mb-2"
                    placeholder="Ajouter un commentaire..."
                    value={comment}
                    onChange={(e) =>
                        setComment(e.target.value)
                    }
                />

                <button
                    className="btn btn-primary w-100"
                    onClick={addComment}
                >
                    Publier
                </button>

                <div className="mt-3 text-start">
                    {comments.map((item, index) => (
                        <p
                            key={index}
                            className="bg-light p-2 rounded"
                        >
                            💬 {item}
                        </p>
                    ))}
                </div>

            </div>
        </div>
    );
}

export default Card;