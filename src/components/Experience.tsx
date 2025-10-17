import { CardExperience } from "./cards/CardExperience";

export const Experience = () => {
  const cardData = [
    {
      date: "Nov 2024 - Mar 2025",
      company:"ASIA SERMKIJ LEASING PUBLIC COMPANY LIMITED",
      title: "Programmer (Cooperative Education)",
      
      link: "#", // ใส่ลิงก์ปลายทางจริง
      description:
        "Analyzed, designed, and developed a web application to display and track customers' outstanding installment payments, with search, filter, sorting, and Excel export functionalities.",
      tags: [
        "Angular (TypeScript)",
        "Spring boot (Java)",
        "Oracle Database",
        "PL/SQL",
        "PrimeNG",
        "Ant Design",
      ],
    },
    {
      date: "Apr 2024 - May 2024",
      company:"RED EXCELLENT COMPANY LIMITED",
      title: "Programmer (Internship)",
      link: "#", // ใส่ลิงก์ปลายทางจริง
      description:
        "Analyzed, designed, and developed a website to display call information for contact center systems, with search, filter, and sorting functionalities.",
      tags: [
        "PHP",
        "HTML",
        "CSS",
        "JavaScript",
        "Tailwind",
        "Microsoft SQL Server",
      ],
    },
  ];
  return (
    <div className="mt-8">
      <div className="flex items-center text-xl font-semibold text-white  hover:text-blue-300 transition-colors">
        <span
          className={`h-0.5 w-full transition-all duration-300 mr-2 bg-white`}
        ></span>
          EXPERIEACE
        <span
          className={`h-0.5 w-full transition-all duration-300 ml-2 bg-white`}
        ></span>
      </div>
      <div className="mt-2 flex flex-col  justify-center space-y-4">
        {cardData.map((card, index) => (
          <CardExperience
            key={index}
            date={card.date}
            title={card.title}
            company={card.company}
            link={card.link}
            description={card.description}
            tags={card.tags}
          />
        ))}
      </div>
    </div>
  );
};
