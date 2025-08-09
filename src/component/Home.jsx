import React, { useState } from "react";
import Quiz from "./Quiz";

const Home = () => {
  const [name, setName] = useState("");
  const [quizStarted, setQuizStarted] = useState(false); // Here we are setting up state variable, so i can render quiz component as per quiz started or not and im updating every time state varible.

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-500 via-cyan-500 to-green-400 text-white">
      {/* Header */}
      <header className="w-full bg-black bg-opacity-40 py-4 text-center shadow-md">
        <h1 className="text-3xl font-bold">React Quiz Challenge</h1>
      </header>

      {/* Main Content */}
      <main className="flex flex-col items-center justify-center flex-grow p-6">
        {/* Player name */}
        <h2 className="text-lg mt-12 mb-6">Welcome {name || "Player"}</h2>
        {/* // Here in h2, im trying to display the user name which is im taking fom input feild and if user name is not there, Player will be displayed. */}

        {/* Description */}
        <p className="text-center max-w-md mb-6 text-2xl">
          Test your knowledge and climb the leaderboard! You will face 10
          questions, each worth 1 point.
        </p>
        <br />
        <p className="text-2xl text-orange-400">
          <i>Let's see how far you can go..!</i>
        </p>
        <br />

        {/* Name Input */}
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          className="p-3 rounded-lg text-black w-64 mb-6 focus:outline-none focus:ring-2 focus:ring-yellow-400 bg-yellow-100"
        />

        {/* Start Button */}
        <div className="flex flex-col items-center justify-center">
          {!quizStarted ? (
            <div className="text-center">
              <h1 className="text-2xl font-bold mb-4">Welcome to the Quiz!</h1>
              <button
                onClick={() => setQuizStarted(true)}
                className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Start Quiz
              </button>
            </div>
          ) : (
            <Quiz />
          )}

          {/* 
  Here, I am checking if the quiz has started.
  - If quizStarted is false → show the welcome message and the "Start Quiz" button.
  - When the button is clicked → change the quizStarted state to true.
  - If quizStarted is true → render the <Quiz /> component.
*/}
        </div>
      </main>
    </div>
  );
};

export default Home;
