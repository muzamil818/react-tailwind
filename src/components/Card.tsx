import Client from "./Client";
import card1 from "../assets/card1.png";
import card2 from "../assets/card2.png";
import card3 from "../assets/card3.png";

const Card = () => {
  const carddata = [
    { img: card1, text: "Creating Streamlined Safeguarding Processes with OneRen" },
    { img: card2, text: "What are your safeguarding responsibilities and how can you manage them?" },
    { img: card3, text: "Revamping the Membership Model with Triathlon Australia" }
  ];

  return (
    <div className="py-10 flex flex-col justify-center items-center w-full">
      {/* Section heading */}
      <div className="w-[90%] md:w-[70%] mb-8 text-center">
        <Client
          title="Caring is the new marketing"
          text="The Nextcent blog is the best place to read about the latest membership insights, trends and more. See who's joining the community, read about how our community are increasing their membership income and lots more.​"
        />
      </div>

      {/* Cards */}
      <div className="flex flex-col md:flex-row justify-center items-center md:items-stretch gap-8 w-full max-w-6xl px-6">
        {carddata.map((card, i) => (
          <div
            key={i}
            className="relative flex flex-col items-center w-full md:w-1/3"
          >
            {/* Card image */}
            <img src={card.img} alt={`card-${i}`} className="w-full rounded-lg shadow-md" />

            {/* Card overlay */}
            <div className="absolute bottom-[-20px] left-1/2 -translate-x-1/2 w-[90%] bg-white rounded-lg shadow-lg px-4 py-3 text-center">
              <p className="text-sm md:text-base text-[#717171] font-bold">
                {card.text}
              </p>
              <button className="mt-3 text-[#4CAF4F] font-semibold hover:underline">
                Read more →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Card;
