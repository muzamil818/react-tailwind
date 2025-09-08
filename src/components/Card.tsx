import Client from "./Client";
import card1 from "../assets/card1.png";
import card2 from "../assets/card2.png";
import card3 from "../assets/card3.png";



const Card = () => {
    const carddata = [
        {img:card1, text:  "Creating Streamlined Safeguarding Processes with OneRen"},
        {img:card2, text:  "What are your safeguarding responsibilities and how can you manage them?"},
        {img: card3, text:  "Revamping the Membership Model with Triathlon Australia"}
    ]



  return (
    <div className="py-10 flex gap-3 flex-col justify-center items-center w-full">
      <div className="w-[70%]">
        <Client
          title="Caring is the new marketing"
          text="The Nextcent blog is the best place to read about the latest membership insights, trends and more. See who's joining the community, read about how our community are increasing their membership income and lot's more.​"
        />
      </div>
      <div className="flex relative justify-center items-center">
        {carddata.map((img, i) => (
          <div key={i} className=" m-4 relative">
            <img src={img.img} alt="" />
            <div className="absolute shadow-2xl text-center bottom-[-20px] left-1/2 w-[90%] h-[130px] -translate-x-1/2 bg-white px-4 py-2 rounded">
              <p className="text-[15px] text-[#717171] font-bold" >{img.text}</p>

                <p className="py-4 px-7 text-[#4CAF4F] text-1xl font-bold" >Read more →</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Card;
