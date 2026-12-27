// This function runs on the server before rendering the page, on EVERY request
export async function getServerSideProps() {
  // Ask the joke API for one random joke
  const res = await fetch('https://official-joke-api.appspot.com/random_joke');
  // Turn the response text into a JavaScript object
  const joke = await res.json();
  return {
    props: {
      joke, // Pass the joke to the component as a prop
    },
  };
}

// The page component receives the joke and is turned into HTML on the server
export default function SSRPage({ joke }) {
  return (
    <div>
      <h1>Server-Side Rendering (SSR)</h1>
      {/* The question part of the joke */}
      <p>{joke.setup}</p>
      {/* The answer, in bold */}
      <p><strong>{joke.punchline}</strong></p>
    </div>
  );
}
