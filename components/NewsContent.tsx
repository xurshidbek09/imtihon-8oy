import Image from "next/image";
import Button from "./Button";
import { NewsContentType } from "@/@type";

const NewsContent = ({NewsImg,UserImg,Description,UserName}:NewsContentType) => {
    return (<>
     <div className="containers pb-17.75!">
            <h1 className="text-[48px] font-bold text-center pb-16 ">Новости/Галерея</h1>
            <div className="flex items-center gap-27 mt-16  ">
                <div className="relative w-90 h-69.25 bg-[#FFFFFF66] rounded-[30px]">
                    <Image className="absolute left-5 -top-20 rounded-4xl " src={NewsImg} alt="/"/>
                    <p className="pt-25 pl-6.5 w-84">{Description}</p>
                    <div className="flex items-center gap-3 pt-5 pl-6.5">
                        <Image src={UserImg} alt="/"/>
                        <span className="font-bold">{UserName}</span>
                    </div>
                </div>
             
            </div>
           <div className="flex justify-end">
        <Button title="Посмотреть меню" extraClass="px-4! py-[15px]! rounded-br-none mt-14 text-end! text-[18px]"/>
        </div>
        </div>
    
    </>);
}

export default NewsContent;