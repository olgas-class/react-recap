// Stampiamo difficulty, tags, ingredients e prepTimeMinutes. Nella difficoltà se è easy mettiamo verde, altrimenti mettiamo giallo

export default function Card({ recipe }) {
  const {
    image,
    name,
    instructions,
    difficulty,
    tags,
    ingredients,
    prepTimeMinutes,
  } = recipe;
  return (
    <div className="col">
      <div className="card h-100">
        <img src={image} className="card-img-top" alt={name} />
        <div className="card-body">
          <h5 className="card-title">{name}</h5>
          <p className="card-text">{instructions.join(" ")}</p>
          <span
            className={`badge text-bg-${
              difficulty === "Easy" ? "success" : "warning"
            }`}
          >
            {difficulty}
          </span>

          <p>{tags.join(", ")}</p>

          <p>{ingredients.join(", ")}</p>

          <p>{prepTimeMinutes} minutes </p>
        </div>
      </div>
    </div>
  );
}
