import "./App.css";
import heroImg from "./assets/Illustration.png";
import Button from "./components/Button";
import Client from "./components/Client";
import logo from "./assets/Logo.png";
import logo1 from "./assets/Logo-1.png";
import logo2 from "./assets/Logo-2.png";
import logo3 from "./assets/Logo-3.png";
import logo4 from "./assets/Logo-5.png";
import logo5 from "./assets/Logo-4.png";
import logo6 from "./assets/Logo-6.png";
import icon from "./assets/Icon.png";
import icon1 from "./assets/Icon (1).png";
import icon2 from "./assets/Icon (2).png";
import payment from "./assets/payment.png";
import event from "./assets/event.png";
import clubs from "./assets/clubs.png";
import members from "./assets/member.png";
import frame from "./assets/Frame 35.png";
import Unlock from "./components/Unlock";
import pana from "./assets/pana.png";
import tesla from "./assets/tesla.png";
import Card from "./components/Card";
import Footer from "./components/Footer";

function App() {
  const allLogos = [logo, logo1, logo2, logo3, logo4, logo5, logo6];
  const stats = [
    [
      { img: members, value: "4321+", label: "Members" },
      { img: event, value: "76321+", label: "Events booking" },
    ],
    [
      { img: clubs, value: "31221+", label: "Clubs" },
      { img: payment, value: "76321+", label: "Payments made" },
    ],
  ];
return (
    <>
      {/* Hero Section */}
      <div className="px-6 md:px-26 py-10 flex flex-col md:flex-row justify-center items-center gap-10 md:gap-20 w-full bg-gray-200">
        <div className="flex flex-col gap-6 text-center md:text-left">
          <h2 className="text-[#494949] font-semibold text-3xl sm:text-4xl md:text-6xl leading-tight">
            Lessons and insights
            <br />
            <span className="text-[#4CAF4F]">From 8 years </span>
          </h2>
          <p className="text-gray-500 text-sm sm:text-base">
            Where to grow your business as a photographer: site or social media?
          </p>
          <div className="flex justify-center md:justify-start">
            <Button btnText="Register" />
          </div>
        </div>

        <div>
          <img
            className="w-64 h-64 sm:w-80 sm:h-80 md:w-[372px] md:h-[382px]"
            src={heroImg}
            alt=""
          />
        </div>
      </div>

      {/* Clients */}
      <div className="my-12">
        <Client
          title="Our Clients"
          text="We have been working with some Fortune 500+ clients"
          logos={allLogos}
          className="h-10 sm:h-12"
        />
      </div>

      {/* Community */}
      <div className="flex flex-col justify-center items-center my-6">
        <Client
          title={
            <>
              Manage your entire community
              <br />
              in a single system
            </>
          }
          text="Who is Nextcent suitable for?"
        />
        <div className="flex flex-wrap justify-center gap-10 md:gap-20 mt-6">
          <div className="iconsDetail">
            <img src={icon2} alt="" />
            <p className="text-lg md:text-2xl font-bold">
              Membership <br /> Organisations
            </p>
          </div>
          <div className="iconsDetail">
            <img src={icon} alt="" />
            <p className="text-lg md:text-2xl font-bold">
              Clubs And <br /> Groups
            </p>
          </div>
          <div className="iconsDetail">
            <img src={icon1} alt="" />
            <p className="text-lg md:text-2xl font-bold">
              National <br /> Associations
            </p>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="my-12">
        <Unlock
          frame={frame}
          title="The unseen of spending three years at Pixelgrade"
          text="Lorem ipsum dolor sit amet, consectetur adipiscing elit..."
        />

        {/* Achievements */}
        <div className="w-full flex flex-col md:flex-row justify-between items-center gap-10 px-6 md:px-[7%] py-10 bg-gray-200">
          <div className="text-center md:text-left">
            <h3 className="text-[#494949] text-2xl md:text-3xl font-bold">
              Helping a local
              <br />
              <span className="text-[#4CAF4F]">business reinvent itself</span>
            </h3>
            <p className="text-[#717171] text-sm md:text-base mt-2">
              reached here with our hard work and dedication
            </p>
          </div>

          <div className="flex flex-wrap justify-center md:flex-nowrap gap-8">
            {stats.map((col, i) => (
              <div key={i} className="flex flex-col gap-6">
                {col.map((item, j) => (
                  <div key={j} className="flex items-center gap-4">
                    <img
                      src={item.img}
                      alt={item.label}
                      className="h-8 w-8 sm:h-10 sm:w-10"
                    />
                    <div className="flex flex-col">
                      <h4 className="font-bold text-base sm:text-lg">
                        {item.value}
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-600">
                        {item.label}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Footer section */}
        <Unlock
          frame={pana}
          title="How to design your site footer like we did"
          text="Lorem ipsum dolor sit amet..."
        />

        <div className="flex gap-6 flex-col items-center py-8 m-auto bg-gray-200">
          <Unlock
            frame={tesla}
            text="Lorem ipsum dolor sit amet consectetur adipisicing elit..."
            showButton={false}
            extraTitle="Tim Smith"
            extraText="British Dragon Boat Racing Association"
            logos={allLogos}
          />
        </div>

        <Card />
        <Footer />
      </div>
    </>
  );
}


export default App;
