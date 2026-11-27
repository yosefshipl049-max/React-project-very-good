type Tprops = {
    name : string
}


export default function ButtonTopNav( {name} : Tprops) {
  return (
    <button className="text-white cursor-pointer hover:text-second hover:bg-white duration-300 text-[14px] bg-olive px-3 sm:px-5 rounded-[5px] py-1 sm:py-1.5">
      {name}
    </button>
  )
}
