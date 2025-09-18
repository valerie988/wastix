import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

interface BookDetail {
  title: string;
  description?: string | { value: string };
  subjects?: string[];
}

const BookDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [book, setBook] = useState<BookDetail | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get(`https://openlibrary.org/works/${id}.json`)
      .then((res) => setBook(res.data))
      .catch((err) => setError(err.message));
  }, [id]);

  const getDescription = () => {
    if (!book?.description) return "No description available";
    return typeof book.description === "string"
      ? book.description
      : book.description.value;
  };

  return (
    <div className="p-40 h-full">
      {book ? (
        <div className="max-w-2xl mx-auto p-5 border shadow-md rounded-lg bg-white">
          <h1 className="text-3xl font-bold mb-4 text-green-700">{book.title}</h1>
          <p className="mb-3">
            <strong>Description:</strong> {getDescription()}
          </p>
          {book.subjects && (
            <p>
              <strong>Subjects:</strong> {book.subjects.join(", ")}
            </p>
          )}
        </div>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : (
        <div className="text-center text-xl">Loading book details...</div>
      )}
    </div>
  );
};

export default BookDetailsPage;
