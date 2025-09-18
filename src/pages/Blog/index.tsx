import React, { useEffect, useState } from "react";
import Loader from "../../components/Loader";
import axios, { AxiosError } from "axios";

interface User {
  id: number;
  name: string;
}

const BlogPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    // get returns a promise
    axios
      .get<User[]>("https://jsonplaceholder.typicode.com/users")
      .then((res) => setUsers(res.data))
      .catch((err) => setError(err.message));
  });

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get<User[]>(
          "https://jsonplaceholder.typicode.com/users"
        );
        setUsers(res.data);
      } catch (err) {
        setError((err as AxiosError).message);
      }
    };
    fetchUsers();
  });
  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <div>
          <h1 className="flex justify-center items-center">
            Welcome to my blog page
          </h1>
          <ul className="p-20">
            {users.map((user) => (
              <li key={user.id}>{user.name}</li>
            ))}
          </ul>
          {error && <p className="p-20 text-red-600">{error}</p>}
        </div>
      )}
    </>
  );
};

export default BlogPage;
