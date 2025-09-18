import { useEffect, useState } from "react";
import Loader from "../../components/Loader";
import { Link } from "react-router-dom";

interface props {
  key: string;
  title?: string;
  cover_i?: string;
  author_name: string;
  ebook_access: string;
}
const ContactPage = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [book, setBook] = useState<props[]>([]);
  const [load, setLoad] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoad(false);
    }, 3000);
  }, []);

  useEffect(() => {
    fetch("https://openlibrary.org/search.json?q=python")
      .then((res) => {
        console.log(res);
        if (!res.ok) throw new Error("failed to fetch data");
        return res.json();
      })
      .then((data) => setBook(data.docs))
      .catch(() => console.log("Error"))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <div>
          <h1 className="pt-30 flex justify-center items-center text-4xl">
            Python Books
          </h1>
          <div className="grid grid-cols-5 gap-10 p-20 max-lg:grid-cols-none">
            {book.map((data) =>
              load ? (
                <div className="flex justify-center items-center h-full">
                  <div className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin" />
                </div>
              ) : (
                <div
                  className="p-3 border bg-green-50 rounded-lg shadow-xl"
                  key={data.key}
                >
                  <img
                    className="w-full h-50 mb-5"
                    src={
                      data.cover_i
                        ? `https://covers.openlibrary.org/b/id/${data.cover_i}-M.jpg`
                        : `https://via.placeholder.com/150text=No+Cover`
                    }
                    alt=""
                  />
                  <h1 className="mb-2">
                    <span className="text-orange-600 text-xl">Author: </span>
                    {data.author_name}
                  </h1>
                  <p>
                    <span className="text-orange-600 mt-2 text-xl">
                      Title:{" "}
                    </span>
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
        </div>
      )}
    </>
  );
};

export default ContactPage;
