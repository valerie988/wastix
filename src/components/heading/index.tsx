import React from "react";

interface HomeProps {
  title: string;
  subtitle: string;
  className?: string;
}

const HeadingPage: React.FC<HomeProps> = ({ title, subtitle, className }) => {
  return (
    <div className="flex flex-col text-center p-4 ">
      <p className="text-primary">{subtitle}</p>
      <h1 className={className}>{title}</h1>
    </div>
  );
};

export default HeadingPage;
