import React, { useEffect, useState } from "react";
import Button from "../../components/button/button";
import HeadingPage from "../../components/heading";
import Loader from "../../components/Loader";

const HomePage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 4000);
  }, []);

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <div className="flex flex-col text-center items-center bg-[url('./assets/images/homePic.jpeg')] bg-cover bg-center bg-green-100 p-64 brightness-30 ">
          <div className="w-100 relative z-10 ">
            <HeadingPage
              className="text-5xl text-white font-black "
              title="Your waste pickup solution"
              subtitle="Waste pickup"
            />
            <p className="text-white">
              Lorem ipsum dolorum ossimus soluta corporis exercitationem alias
              debitis.
            </p>
            <Button
              className="bg-primary p-3 text-white mt-5"
              title="Read More"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default HomePage;
