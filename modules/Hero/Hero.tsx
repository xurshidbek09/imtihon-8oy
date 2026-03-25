"use client"
import Button from "@/components/Button";
import HeaderPart from "@/components/HeaderPart";
import Image from "next/image";
import Heroimage from "@/public/hero-small-bg.png"
import { useTranslations } from "next-intl";

const Hero = () => {
    const t = useTranslations("Hero")
    return (<>
    <div className="containers">
        <div className="h-223.5 relative bg-linear-to-r from-[#ffffff66] from-30% to-[#ffffff66] to-45% mt-11.25! pt-13! rounded-[50px]">
            <HeaderPart/>
            <div className="ml-10  pt-60" style={{backgroundImage: "url('hero-big-bg.png')",backgroundSize: "auto",backgroundRepeat:"no-repeat",height: "732px", backgroundPositionX:"210px", backgroundPositionY:"45px"}}>
                <Image className="absolute top-35 -left-22  " src={Heroimage} alt="/"/>
              <div className="">
                <h1 className="text-[64px] font-bold uppercase w-90 mb-4.25">
                   {t("title")}
                </h1>
                <Button title={t("button")} extraClass="px-4! py-[15px]! rounded-br-none text-start! "/>
              </div>
            </div>
    </div>
    </div>
    
    </>);
}

export default Hero;