import Button from "./Button";

type UnlockProps = {
  frame: string;
  title?: string;
  text: string;
  showButton?: boolean;
  extraTitle?: string;
  extraText?: string;
  logos?: string[]; // optional logos array
};

const Unlock = ({
  frame,
  title,
  text,
  showButton = true,
  extraTitle,
  extraText,
  logos,
}: UnlockProps) => {
  return (
    <div className="my-10 flex flex-col md:flex-row justify-center items-center gap-8 px-6">
      {/* Image */}
      <img src={frame} alt="unlock-frame" className="w-full max-w-sm md:max-w-md" />

      {/* Text Section */}
      <div className="w-full max-w-lg flex flex-col gap-4 text-center md:text-left">
        {/* main title & text */}
        {title && (
          <h1 className="text-2xl md:text-3xl font-bold text-[#4d4d4d]">
            {title}
          </h1>
        )}
        <p className="text-[#717171] text-sm md:text-base">{text}</p>

        {/* extra title & text (optional) */}
        {extraTitle && (
          <h2 className="text-lg md:text-xl font-semibold text-[#4CAF4F]">
            {extraTitle}
          </h2>
        )}
        {extraText && (
          <p className="text-[#717171] text-sm md:text-base">{extraText}</p>
        )}

        {/* logos (optional) */}
        {logos && (
          <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-2">
            {logos.map((logo, i) => (
              <img
                key={i}
                src={logo}
                alt={`logo-${i}`}
                className="h-8 md:h-10"
              />
            ))}
          </div>
        )}

        {/* button (optional) */}
        {showButton && (
          <div className="mt-4">
            <Button btnText="Learn More" />
          </div>
        )}
      </div>
    </div>
  );
};

export default Unlock;
