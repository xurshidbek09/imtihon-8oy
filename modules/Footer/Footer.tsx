"use client"
import Image from "next/image";
import Link from "next/link";
import logo from "@/public/logo.svg"
import { Facebook, Instagram, Telegram, WhatsApp } from "@/icons";
import { usePathname } from "@/i18n/navigation";







const Footer = () => {
    const path = usePathname()
    const IsAuthPage = path.includes("sign-in") || path.includes("sign-up")
    return (<>
    <footer className={`${IsAuthPage? "hidden" : ""}`}>

     <div  style={{backgroundImage: "url('Footer-bg.png')",backgroundSize: "cover",backgroundRepeat:"no-repeat",height: "314px"}}>
        <div className="containers">
            <div className="flex justify-between pt-14.5">
                <div>
                <Link href={"/"}><Image src={logo} alt="/" width={136} height={71}/></Link>
                <div className="flex items-center gap-2.5 mt-5">
                    <Telegram/>
                    <WhatsApp/>
                    <Facebook/>
                    <Instagram/>
                </div>
                </div>

                <div>
                    <h2 className="text-[25px] font-bold">Наши услуги</h2>
                    <div className="flex flex-col gap-2 mt-3">
                    <Link href={"/"}>Цены</Link>
                    <Link href={"/"}>Отслеживание</Link>
                    <Link href={"/"}>Cообщить об ошибке</Link>
                    <Link href={"/"}>Условия услуг</Link>
                    </div>
                </div>

                  <div>
                    <h2 className="text-[25px] font-bold">Наша компания</h2>
                    <div className="flex flex-col gap-2 mt-3">
                    <Link href={"/"}>Отчетность</Link>
                    <Link href={"/"}>Cвяжитесь с нами</Link>
                    <Link href={"/"}>Управление</Link>
                    </div>
                </div>

                   <div>
                    <h2 className="text-[25px] font-bold">Адрес</h2>
                    <div className="flex flex-col gap-2 mt-3">
                    <Link className="w-40" href={"/"}>Узбекистан, Ташкент Улица, 24</Link>
                    <Link href={"/"}>+99894848844848</Link>
                    <Link href={"/"}>info@bmgsoft.com</Link>
                    </div>
                </div>


            </div>
        </div>
    </div>
    </footer>
    
    </>);
}

export default Footer;