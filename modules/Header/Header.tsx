"use client"
import { EmailIcon, TelIcon, UserIcon } from "@/icons";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import LanguageSelect from "@/components/HeaderSelect";
import { useEffect, useState } from "react";
import { getCookie } from "cookies-next";





const Header = () => {
    const t = useTranslations("Navbar")
    const path = usePathname()
    const IsAuthPage = path.includes("sign-in") || path.includes("sign-up")
    const [user,setUser] = useState<string | null>(null)
    useEffect(()=>{
        const CookiUser= getCookie("user")
        if(CookiUser){
            setUser(CookiUser.toString())
            
        }
    },[])
    console.log(user);

    return (
        <>
            <header className={`${IsAuthPage? "hidden" : ""}`}>
                <div className="containers">
                <div className="flex items-center justify-between pt-3.25">
                    <div className="flex gap-6.75">
                        <Link className="text-[16px] font-normal flex items-center gap-3" href={"99890758383833"}>
                        <TelIcon/>
                        +998(90)758383833
                        </Link>
                        <Link className=" flex items-center gap-3" href={'info@bmgsoft.com'}>
                        <EmailIcon/>
                        info@bmgsoft.com
                        </Link>
                    </div>
                    <div className="flex gap-6.75 ">
                      







        <div className="flex relative popap-wrapper items-center cursor-pointer  ">
           
            <LanguageSelect/>

        </div>
    
     

















                <Link href={"sign-in"}>
                    <button className={` bg-black text-white py-0.5 px-2 rounded-lg flex items-center hover:cursor-pointer duration-300 gap-3`}>
                        <UserIcon/>
                        {(user ? user : "Вход в аккаунт")}
                    </button>
                </Link>
                    </div>
                </div>
                </div>
            </header>
        </>
    );
}

export default Header;