export const AboutMe = () => {
  return (
    <div  className="mt-10 lg:mt-20 ">
      <div className="flex items-center text-xl font-semibold text-white  hover:text-blue-300 transition-colors">
        <span
          className={`h-0.5 w-full transition-all duration-300 mr-2 bg-white`}
        ></span>
        ABOUT
        <span
          className={`h-0.5 w-full transition-all duration-300 ml-2 bg-white`}
        ></span>
      </div>
      <div className=" pl-6">
        <p className="max-w-lvh text-left mt-4 text-gray-400 leading-relaxed">
          I graduated with a Bachelor's degree in Computer Engineering from
          Kasetsart University, Kamphaeng Saen Campus. I possess knowledge and
          skills in software development, system design, and database
          management, as well as hands-on experience from academic projects,
          internships, and cooperative education. I am always eager to learn new
          technologies and continuously improve my skills.
        </p>
      </div>
    </div>
  );
};
