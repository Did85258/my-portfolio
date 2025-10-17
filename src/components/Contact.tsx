import { FaGithub } from "react-icons/fa";
import { IoCall } from "react-icons/io5";
import { MdEmail } from "react-icons/md";

export const Contact = () => {
  return (
    <div className="mt-10  pl-6 pb-6">
      <div className="max-w-lvh text-left mt-4 text-white leading-relaxed items-center text-xl font-semibold  hover:text-blue-300 transition-colors">
        Contact
      </div>
      <div className="flex flex-col gap-1 text-sm mt-2 font-medium ">
        <p className="flex items-center max-w-lvh text-left mt-4 gap-6 text-gray-200 leading-relaxed">
          <span>
            <MdEmail size={36} />
          </span>
          <span className="text-lg">chayut.sangkadamrong@gmail.com</span>
        </p>
        <p className="flex items-center max-w-lvh text-left mt-4 gap-6 text-gray-200 leading-relaxed">
          <span>
            <IoCall size={36} />
          </span>
          <span className="text-lg">092-637-1615</span>
        </p>
        <p className="flex items-center max-w-lvh text-left mt-4 gap-6 text-gray-200 leading-relaxed">
          <span>
            <FaGithub size={36} />
          </span>
          <span className="text-lg">Did85258</span>
        </p>
      </div>
    </div>
  );
};
