import "./client.css";


type props = {
  title: React.ReactNode;
  text: string;
  logos?:string[],
  className?: string
};


const Client = ({ title, text, logos, className }: props) => {
  return (
    <div className=" flex flex-col justify-center items-center gap-6 w-full h-[133px] py-3.5 px-32">
      <div className="flex flex-col justify-center items-center gap-3 text-center">
        <h1 className="text-4xl text-[#4D4D4D] font-semibold">{title}</h1>
        <p className="text-[#717171] text-[13.5px]">{text}</p>
      </div>

      {logos && 
      ( 
      <div className="flex gap-28  ">
        {
            logos.map((logo, i)=> (
                <img className={className} key={i} src={`${logo}`} alt="" />
                
            ))
      }  
      </div>
    )}
    </div>
  );
};

export default Client;
