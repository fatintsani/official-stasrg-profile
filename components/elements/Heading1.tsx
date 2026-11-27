import { JSX } from "react";

interface Heading1Props {
  children: JSX.Element | string;
  className?: string;
}

const Heading1 = ({ children, className }: Heading1Props) => {
  return (
    <div className={`font-semibold tracking-widest text-3xl text-[#166000] pb-6 ${className}`}>
      {children}
    </div>
  );
};

export default Heading1;