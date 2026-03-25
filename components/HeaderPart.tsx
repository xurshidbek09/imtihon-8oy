"use client"
import Image from "next/image";
import Link from "next/link";
import logo from '../public/logo.svg'
import { LikeIcon, SaveIcon } from "@/icons";
import { useState } from "react";
import { usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";



const HeaderPart = () => {

    const path = usePathname()
    const [active, setActive] = useState(path)
    const t = useTranslations("Navbar")
    

    return (<>

            <div className="flex items-center gap-50 ml-11">
                <Link href={"/"}><Image src={logo} alt="/" width={136} height={71}/></Link>
                <div className="flex items-center gap-8 text-[18px]">
                    <Link onClick={() => setActive(`/menu`)} className={` ${active == "/menu" ? "text-[#FF0000]" : "text-white"}`} href={`/menu`}>{t("menu")}</Link>
                    <Link onClick={() => setActive(`/news`)} className={` ${active == "/news" ? "text-[#FF0000]" : "text-white"}`} href={`/news`}>{t("news")}</Link>
                    <Link onClick={() => setActive(`/book`)} className={` ${active == "/book" ? "text-[#FF0000]" : "text-white"}`} href={`/book`}>{t("booking")}</Link>
                    <Link onClick={() => setActive(`/about`)} className={` ${active == "/about" ? "text-[#FF0000]" : "text-white"}`} href={'/about'}>{t("about")}</Link>
                    <Link onClick={() => setActive(`/contact`)} className={` ${active == "/contact" ? "text-[#FF0000]" : "text-white"}`} href={'/contact'}>{t("contacts")}</Link>
                </div>
                <div className="flex items-center gap-6.25">
                    <LikeIcon/>
                    <SaveIcon/>
                </div>
            </div>
    </>
    );
}

export default HeaderPart;