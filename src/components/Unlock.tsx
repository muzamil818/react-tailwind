
import Button from './Button'
type img = {
    frame: string,
    title?: string,
    text: string
}
const Unlock = ({frame, title, text}: img) => {
  return (
    <div>
          <div className="my-6 flex justify-center items-center gap-6 m-auto">
            <img src={frame} alt="" />

            <div className="w-[480px] flex flex-col gap-4">
              <h1 className="text-3xl font-bold text-[#4d4d4d]">{title}</h1>
              <p className="text-[#717171] text-[12px]">{text}</p>
                <div>
                  <Button btnText='Learn More'/>
                </div>
            </div>
          </div>
    </div>
  )
}

export default Unlock
