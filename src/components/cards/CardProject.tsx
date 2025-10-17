
const Tag = ({ children }:any) => (
    <span className="inline-block bg-blue-600/50 text-blue-200 text-sm px-3 py-1 rounded-full mr-2 mb-2 font-medium">
        {children}
    </span>
);
export const CardProject = ({
  imageSrc,
  title,
  link,
  description,
  tags,
}: any) => {
  
  return (
    <div className="p-6 rounded-xl hover:shadow-lg hover:bg-slate-800 w-full max-w-lvh text-white">
      <div className="flex space-x-6 h-full">
        {/* ส่วนของรูปภาพ / กราฟ */}
        <div className="flex-shrink-0 py-1">
          <img
            src={imageSrc}
            alt={`${title} Preview`}
            className="mt-2 w-36   object-cover rounded-lg border border-gray-700/50"
            // เนื่องจากภาพต้นฉบับเป็นกราฟ, คุณสามารถกำหนดขนาดให้เหมาะกับเนื้อหา
            style={{ minWidth: "128px"  }}
          />
        </div>

        {/* ส่วนของเนื้อหา */}
        <div>
          {/* ชื่อเรื่องและลิงค์ */}
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center text-xl font-semibold text-white hover:text-blue-300 transition-colors"
          >
            {title}
            {/* <ExternalLinkIcon /> */}
          </a>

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
