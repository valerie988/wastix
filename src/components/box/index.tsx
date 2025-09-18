import React from "react";

interface boxProps {
  icons: any;
  title: string;
  amount: string;
  text: string;
  classname?: string
}

const Box: React.FC<boxProps> = ({ icons, title, amount, text, classname }) => {
  return (
    <div className="bg-gray-100 p-5 rounded-lg">
      <div className="flex flex-row gap-3 items-center">
        <div className={classname}>{icons}</div>
        <div>
          <p className="text-gray-500">{title}</p>
          <h1 className="font-bold text-lg">{amount} FCFA</h1>
        </div>
      </div>
      <p className="text-sm text-gray-500">{text}</p>
    </div>
  );
};

export default Box;
