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
import pana from './assets/pana.png'
import tesla from './assets/tesla.png'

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
      <div className="px-26 py-15 flex flex-row justify-center items-center gap-20 w-full h-[90.5vh] bg-gray-200 ">
        <div className="flex flex-col  gap-6">
          <h2 className="text-[#494949] font-semibold  text-6xl">
            Lessons and insights
            <br /> <span className="text-[#4CAF4F]">From 8 years </span>{" "}
          </h2>
          <p className="text-gray-500">
            Where to grow your business as a photographer: site or social media?
          </p>
          <Button btnText="Register" />
        </div>

        <div>
          <img className="w-[372px] h-[382px]" src={heroImg} alt="" />
        </div>
      </div>
      <div className="my-12">
        <Client
          title="Our Clients"
          text="We have been working with some Fortune 500+ clients"
          logos={allLogos}
          className="h-12"
        />
      </div>
      <div className="flex  flex-col justify-center items-center my-6">
        <Client
          title={
            <>
              Manage your entire community
              <br />
              in a single system
            </>
          }
          text="Who is Nextcent suitable for?
"
        />
        <div className="flex gap-63">
          <div className="iconsDetail ">
            <img src={icon2} alt="" />
            <p className="text-2xl font-bold">
              Membership
              <br />
              Organisations
            </p>
          </div>
          <div className="iconsDetail">
            <img src={icon} alt="" />
            <p className="text-2xl font-bold">
              Clubs And
              <br />
              Groups
            </p>
          </div>

          <div className="iconsDetail">
            <img src={icon1} alt="" />
            <p className="text-2xl font-bold">
              National
              <br />
              Associations
            </p>
          </div>
        </div>
      </div>
      {/* Body section*/}
      <div className="h-[120vh]">

        <Unlock frame={frame} title="The unseen of spending three years at Pixelgrade" text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet justo ipsum. Sed accumsan quam vitae est varius fringilla. Pellentesque placerat vestibulum lorem sed porta. Nullam mattis tristique iaculis. Nullam pulvinar sit amet risus pretium auctor. Etiam quis massa pulvinar, aliquam quam vitae, tempus sem. Donec elementum pulvinar odio."/>
        {/*Achivements section*/}

        <div className=" w-full flex justify-between items-center px-[7%] bg-gray-200">
          <div>
            <h3 className="text-[#494949] text-3xl font-bold">
              Helping a local
              <br />
              <span className="text-[#4CAF4F]">business reinvent itself</span>
            </h3>
            <p className="text-[#717171]">
              reached here with our hard work and dedication
            </p>
          </div>

          <div>
            <div className="flex justify-center items-start gap-10 py-[45px]">
              {stats.map((col, i) => (
                <div key={i} className="flex flex-col gap-6">
                  {col.map((item, j) => (
                    <div
                      key={j}
                      className="flex items-center  gap-4"
                    >
                      <img
                        src={item.img}
                        alt={item.label}
                        className="h-10 w-10"
                      />
                      <div className="flex flex-col">
                        <h4 className="font-bold text-lg">{item.value}</h4>
                        <p className="text-sm text-gray-600">{item.label}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
                {/* Calender */}
                <Unlock frame={pana} title="How to design your site footer like we did" text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet justo ipsum. Sed accumsan quam vitae est varius fringilla. Pellentesque placerat vestibulum lorem sed porta. Nullam mattis tristique iaculis. Nullam pulvinar sit amet risus pretium auctor. Etiam quis massa pulvinar, aliquam quam vitae, tempus sem. Donec elementum pulvinar odio."/>
         <div className="py-8 bg-gray-200">

    {/* <div className="my-8"> */}
                <Unlock frame={tesla} text="Lorem ipsum dolor sit amet consectetur adipisicing elit. Est maiores omnis consectetur cupiditate aperiam, consequatur quisquam accusantium repellat dolorum unde fuga sit quos? Est, officiis! Vero veritatis, vitae rerum laboriosam unde exercitationem ipsam quisquam sequi corrupti nisi ut impedit repellat qui? Molestias blanditiis, vero, sed, suscipit perferendis aut deserunt quia quam sequi veniam hic quas!"/>
                <div>
                  <p className="text-[#4CAF4F]">Tim Smith</p>
                </div>
                {/* </div> */}
         </div>

      </div>
    </>
  );
}

export default App;
