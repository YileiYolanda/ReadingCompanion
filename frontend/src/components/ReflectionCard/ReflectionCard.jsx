import "./ReflectionCard.css";

function ReflectionCard({ book }) {
  return (
    <section className="reflection-card">
      <blockquote>
        "{book.reflection}"
      </blockquote>

      <p>
        You wrote this while reading{" "}
        <strong>{book.title}</strong>.
      </p>
    </section>
  );
}

export default ReflectionCard;