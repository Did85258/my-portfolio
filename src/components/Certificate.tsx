import { CardCertificate } from "./cards/CardCertificate";


export const Certificate = () => {
    const cardData = [
    {
      imageSrc: "/sec.jpg", 
      institute:"Kasetsart University Kamphaeng saen Campus",
      title: "Trained in testing and securing computer and network systems.",
      link: "#", 
      
    },
    {
      imageSrc: "/machinelearning-ku.png", 
      institute:"Kasetsart University and Depa",
      title: "Trained in Introduction to Machine Learning.",
      link: "#", 
      
    },
    {
      imageSrc: "/webJavaScript.jpg", 
      institute:"Udemy",
      title: "Trained in creating websites using JavaScript.",
      link: "#", 
      
    },
    {
      imageSrc: "/react-workshop.jpg", 
      institute:"Udemy",
      title: "Trained in developing websites with React.",
      link: "#", 
      
    },
  ];
  return (
    <div className="mt-8">
        <div className="flex items-center text-xl font-semibold text-white  hover:text-blue-300 transition-colors">
        <span
          className={`h-0.5 w-full transition-all duration-300 mr-2 bg-white`}
        ></span>
        CERTIFICATES<span
          className={`h-0.5 w-full transition-all duration-300 ml-2 bg-white`}
        ></span>
      </div>
      <div className="mt-2 flex flex-col  justify-center space-y-4">
        {cardData.map((card, index) => (
          <CardCertificate
            key={index}
            imageSrc={card.imageSrc}
            title={card.title}
            institute={card.institute}
            link={card.link}
          />
        ))}
      </div>
    </div>
  );
};
