import "./Greeting.css";

function Greeting() {
    const hour = new Date().getHours();

    let message;

    if (hour < 12) {
        message = "A little reading to start your day.";
    } else if (hour < 18) {
        message = "Take a break with a few pages.";
    } else {
        message = "Unwind with a good book.";
    }

    return (
        <div className="greeting">
            <p>{message}</p>
        </div>
    );
}

export default Greeting;