import { CardProject } from "./cards/CardProject";

export const Project = () => {
  const cardData = [
    {
      imageSrc: "/webChatPJ.png", // เปลี่ยนเป็น URL หรือ path รูปภาพจริง
      title: "Web Chat Security.",
      link: "https://github.com/Did85258/WebChatSecurity", // ใส่ลิงก์ปลายทางจริง
      description:
        "Designed and developed a secure real-time web chat application with end-to-end encryption. Implemented AES + RSA encryption for both messages and image files to ensure user privacy. Utilized WebSocket for live communication.",
        tags: [
        "Spring Boot (Java)",
        "Next (TypeScript)",
        "MongoDb",
        "WebSocket",
        "Tailwind",
      ],
    },
    {
      imageSrc: "/washSystemPJ.png", 
      title: "Laundry Web Application.",
      link: "https://github.com/Did85258/washsystem_Frontend", // ใส่ลิงก์ปลายทางจริง
      description:
        "Designed and developed a website for laundry services and delivery using API to add, delete, edit, and display laundry data from the database.",
        tags: [
        "Spring Boot(Java)",
        "React (JavaScript)",
        "MySQL",
        "Tailwind",

      ],
    },
    {
      imageSrc: "/borrowSportPJ.png", 
      title: "Borrow sports equipment Web Application.",
      link: "https://github.com/Did85258/BorrowSports_PHP_Docker", // ใส่ลิงก์ปลายทางจริง
      description:
        "Designed and developed a website for borrowing sports equipment using Docker to run image PHP MySQL phpmyadmin to manage the environment.",
        tags: [
        "PHP",
        "HTML",
        "CSS",
        "Bootstrap",
        "MySQL",

      ],
    },
  ];
  return (
    <div className="mt-8">
      <div className="flex items-center text-xl font-semibold text-white  hover:text-blue-300 transition-colors">
        <span
          className={`h-0.5 w-full transition-all duration-300 mr-2 bg-white`}
        ></span>
        PROJECT
        <span
          className={`h-0.5 w-full transition-all duration-300 ml-2 bg-white`}
        ></span>
      </div>
      <div className="mt-2 flex flex-col  justify-center space-y-4">
        {cardData.map((card, index) => (
          <CardProject
            key={index}
            imageSrc={card.imageSrc}
            title={card.title}
            link={card.link}
            description={card.description}
            tags={card.tags}
          />
        ))}
      </div>
    </div>
  );
};
