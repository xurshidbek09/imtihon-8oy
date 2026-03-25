import { ArrowRightIcon, UserIcon } from "@/icons";

interface ButtonType {
    title:string,
    extraClass?:string,
    reserve?:"reverse"
}

const Button = ({ title, extraClass, reserve }: ButtonType) => {    
    return ( 
    <button className={` bg-black text-white py-0.5  px-2 rounded-lg flex items-center gap-3 hover:cursor-pointer duration-300 ${extraClass}`}>
                              {title}
       {!reserve ? <ArrowRightIcon/> : ""}
                           </button>);
}

export default Button;