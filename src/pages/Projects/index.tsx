import React, { useEffect, useState } from "react";
import Loader from "../../components/Loader";
import axios from "axios";
import HeadingPage from "../../components/heading";
import { Link } from "react-router-dom";

interface props {
  author_name: string;
  title: string;
  ebook_access: string;
  cover_i: string;
  key: string;
}

const ProjectPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isLoad, setIsLoad] = useState(true);
  const [info, setinfo] = useState<props[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    setTimeout(() => {
      setIsLoad(false);
    }, 2000);
  }, []);

  useEffect(() => {
    axios
      .get("https://openlibrary.org/search.json?q=javascript")
      .then((res) => setinfo(res.data.docs))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <div>
          <HeadingPage
            className="p-15 text-4xl"
            title="Javascript Books"
            subtitle="Python made easy"
          />
          <div className="px-20 grid grid-cols-5 gap-15 max-lg:grid-cols-none">
            {info.map((data, index) =>
              isLoad ? (
                <div className="flex justify-center items-center h-full">
                  <div className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin" />
                </div>
              ) : (
                <div
                  className="p-2 border bg-green-50 rounded-lg shadow-xl"
                  key={index}
                >
                  <img
                    className="w-full h-50 mb-3"
                    src={
                      data.cover_i
                        ? `https://covers.openlibrary.org/b/id/${data.cover_i}-M.jpg`
                        : `https://via.placeholder.com/150text=No+Cover`
                    }
                    alt=""
                  />
                  <h1 className="mb-2">
                    <span className="text-orange-600 text-lg">Author: </span>
                    {data.author_name}
                  </h1>
                  <p>
                    <span className="text-orange-600 mt-2 text-lg">Title: </span>
                    <Link to={`/book/${data.key.split("/")[2]}`}>
                      {data.title}
                    </Link>
                  </p>
                  <button className="bg-green-700 p-1 px-5 rounded-lg text-white mt-5">
                    {data.ebook_access}
                  </button>
                </div>
              )
            )}
          </div>
          {error && <p className="p-70 text-red-600">{error}</p>}
        </div>
      )}
    </>
  );
};

export default ProjectPage;
