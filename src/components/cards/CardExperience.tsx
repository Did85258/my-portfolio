
const Tag = ({ children }:any) => (
    <span className="inline-block bg-blue-600/50 text-blue-200 text-sm px-3 py-1 rounded-full mr-2 mb-2 font-medium">
        {children}
    </span>
);
export const CardExperience = ({
  date,
  title,
  company,
  description,
  tags,
}: any) => {
  
  return (
    <div className="p-6 rounded-xl hover:shadow-lg hover:bg-slate-800 w-full max-w-lvh text-white">
      <div className="flex space-x-6 h-full">
        {/* ส่วนของรูปภาพ / กราฟ */}
        <div className="flex-shrink-0 py-1 ">
          <span className="text-md text-left mt-4 text-gray-500 leading-relaxed">{date}</span>

        </div>


        <div>
          <div
            className="flex flex-col   font-semibold text-white hover:text-blue-300 transition-colors"
          >
            <div className="text-xl">
              {title}
            </div>
            <div className="text-md">
              {company}
            </div>

          </div>
  

          {/* คำอธิบาย */}
          <p className="mt-2 text-gray-400 leading-relaxed text-base">
            {description}
          </p>

          {/* ส่วนของ Tags */}
          <div className="mt-4 flex flex-wrap">
            {tags.map((tag: any, index: any) => (
              <Tag key={index}>{tag}</Tag>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
