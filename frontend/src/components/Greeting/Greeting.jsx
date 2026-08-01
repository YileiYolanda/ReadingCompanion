import "./Greeting.css";

function Greeting() {
  const hour = new Date().getHours();

  let greeting = "";

  if (hour < 12) {
    greeting = "Good Morning";
  } else if (hour < 18) {
    greeting = "Good Afternoon";
  } else {
    greeting = "Good Evening";
  }

  return (
    <section className="greeting">
      <h2>{greeting}, Yolanda</h2>
    </section>
  );
}

export default Greeting;