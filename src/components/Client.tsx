import "./client.css";

type Props = {
  title: React.ReactNode;
  text: string;
  logos?: string[];
  className?: string;
};

const Client = ({ title, text, logos, className }: Props) => {
  return (
    <div className="flex flex-col justify-center items-center gap-6 w-full py-6 px-6 md:px-32">
      {/* Title + Text */}
      <div className="flex flex-col justify-center items-center gap-3 text-center">
        <h1 className="text-2xl sm:text-3xl md:text-4xl text-[#4D4D4D] font-semibold">
          {title}
        </h1>
        <p className="text-[#717171] text-sm sm:text-base">{text}</p>
      </div>

      {/* Logos (optional) */}
      {logos && (
        <div className="flex flex-wrap justify-center gap-6 sm:gap-12 md:gap-20">
          {logos.map((logo, i) => (
            <img
              className={`h-8 sm:h-10 md:h-12 ${className ?? ""}`}
              key={i}
              src={logo}
              alt={`logo-${i}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Client;
