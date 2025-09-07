import heroImg from "./assets/Illustration.png";
import Button from "./components/Button";
import Client from "./components/Client";
import logo from "./assets/Logo.png";
import logo1 from "./assets/Logo-1.png";
import logo2 from "./assets/Logo-2.png";
import logo3 from "./assets/Logo-3.png";
import logo5 from "./assets/Logo-5.png";
import logo4 from "./assets/Logo-4.png";
import logo6 from "./assets/Logo-6.png";

function App() {
  const allLogos = [logo, logo1, logo2, logo3, logo4, logo5, logo6];

  return (
    <>
      <div className="px-26 py-15 flex flex-row justify-center items-center gap-20 w-full h-[90.5vh] bg-gray-200 ">
        <div className="flex flex-col  gap-6">
          <h2 className="text-[#494949] font-semibold  text-6xl">
            Lessons and insights
            <br /> <span className="text-[#4CAF4F]">From 8 years </span>{" "}
          </h2>
          <p className="text-gray-500">
            Where to grow your business as a photographer: site or social media?
          </p>
          <Button />
        </div>

        <div>
          <img className="w-[372px] h-[382px]" src={heroImg} alt="" />
        </div>
      </div>
      <div className="my-6">
        <Client
          title="Our Clients"
          text="We have been working with some Fortune 500+ clients"
          logos={allLogos} 
         className="h-12"
        />
      </div>
      <div className="my-6"></div>
    </>
  );
}

export default App;
