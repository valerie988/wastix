import React, { useEffect, useState } from "react";
import HeadingPage from "../../components/heading";
import { cardItems } from "../../types/card";
import { GrLinkNext } from "react-icons/gr";
import Loader from "../../components/Loader";

const ServicePage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [showCard, setShowCard] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 4000);
  }, []);

  useEffect(() => {
    setTimeout(() => {
      setShowCard(false);
    }, 6000);
  }, []);

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <div>
          <div className="flex flex-col text-center items-center bg-[url('/src/assets/images/service.jpeg')] bg-cover bg-center p-71 brightness-30">
            <HeadingPage
              className="text-5xl text-white font-black relative z-10 "
              title="Our Services"
              subtitle="Waste pickup"
            />
          </div>
          <div className="flex flex-col items-center my-15">
            <HeadingPage
              className="text-4xl font-black mb-10"
              title="A wide range of waste disposal serices"
              subtitle="Features Services"
            />
            <div className="grid grid-cols-3 gap-14 max-lg:grid-cols-none ">
              {cardItems.map((item) =>
                showCard ? (
                  <Loader />
                ) : (
                  <div className="shadow-lg w-90 rounded-br-4xl max-lg:w-180">
                    <img
                      className="w-90 h-70 rounded-tl-4xl max-lg:w-180 max-lg:h-100"
                      src={`/images/${item.image}`}
                      alt=""
                    />
                    <div className="p-3">
                      <h1 className="font-bold mt-3 mb-3">{item.title}</h1>
                      <p>{item.body}</p>
                      <GrLinkNext
                        fontSize={40}
                        className="bg-primary rounded-full p-3 m-5 relative left-60"
                      />
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ServicePage;
