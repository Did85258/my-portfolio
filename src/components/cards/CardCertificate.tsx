

export const CardCertificate = ({
  imageSrc,
  title,
  institute,
  link,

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
        <a
            href={link}
            className="flex flex-col   font-semibold text-white hover:text-blue-300 transition-colors"
          >
            <div className="text-lg">
              {title}
            </div>
            <div className="text-base">
              <span className="text-gray-400">Institute : </span> {institute}
            </div>

          </a>
        
      </div>
    </div>
  );
};
