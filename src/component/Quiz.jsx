import React, { useState, useEffect } from "react";

const Quiz = () => {
  // State to hold quiz questions after fetching
  const [questions, setQuestions] = useState([]);

  // State to track loading state while fetching data
  const [loading, setLoading] = useState(true);

  // Tracks which question index user is currently on
  const [currentIndex, setCurrentIndex] = useState(0);

  // Keeps count of how many correct answers the user has
  const [score, setScore] = useState(0);

  // useEffect runs only once after component mounts (empty dependency array [])
  // It fetches 10 quiz questions from the Open Trivia DB API
  useEffect(() => {
    fetch("https://opentdb.com/api.php?amount=10&type=multiple")
      .then((res) => res.json()) // Convert API response to JSON
      .then((data) => {
        // Format the questions so answers are shuffled
        const formatted = data.results.map((q) => {
          // Copy incorrect answers into a new array
          const answers = [...q.incorrect_answers];

          // Insert correct answer into a random position in the answers array
          answers.splice(
            Math.floor(Math.random() * (answers.length + 1)),
            0,
            q.correct_answer
          );

          // Return the question with shuffled answers included
          return { ...q, answers };
        });

        // Save formatted questions in state
        setQuestions(formatted);
        // Stop loading spinner
        setLoading(false);
      })
      .catch((err) => console.error("Error fetching quiz:", err));
  }, []);

  // Function to handle user selecting an answer
  const handleAnswer = (answer) => {
    // If the chosen answer is correct, increase the score
    if (answer === questions[currentIndex].correct_answer) {
      setScore(score + 1);
    }
    // Move to the next question
    setCurrentIndex((prev) => prev + 1);
  };

  // Show loading state while data is being fetched
  if (loading) return <p>Loading questions...</p>;

  // If we've gone through all questions, show final score
  if (currentIndex >= questions.length)
    return (
      <div className="text-center p-6">
        <h2 className="text-xl font-bold">Quiz Completed!</h2>
        <p>
          Your Score: {score} / {questions.length}
        </p>
      </div>
    );

  // Destructure the current question and its shuffled answers
  const { question, answers } = questions[currentIndex];

  return (
    <div className="max-w-xl mx-auto p-4">
      {/* Show question number */}
      <h2 className="text-lg font-semibold mb-4">
        Question {currentIndex + 1} / {questions.length}
      </h2>

      {/* Render question text (HTML decoding enabled via dangerouslySetInnerHTML) */}
      <p className="mb-6" dangerouslySetInnerHTML={{ __html: question }}></p>

      {/* Render all possible answers as buttons */}
      <div className="space-y-3">
        {answers.map((ans, i) => (
          <button
            key={i}
            onClick={() => handleAnswer(ans)} // Check answer on click
            className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
            dangerouslySetInnerHTML={{ __html: ans }} // Prevent HTML entities
          ></button>
        ))}
      </div>
    </div>
  );
};

export default Quiz;
