type text = {
  btnText: string
}
const Button = ({btnText}: text) => {
  return (
    <div>
        
        <button className="bg-[#4CAF4F] py-[8px] px-[12px] rounded text-white cursor-pointer">{btnText}</button>
    </div>
  )
}

export default Button