import HeaderPart from "@/components/HeaderPart";
import NewsContent from "@/components/NewsContent";
import NewsImg from "@/public/news-img.png"
import Love from "@/public/love.png"
import Image from "next/image";
import Bronimg from "@/public/Bron-img.png"
import { useTranslations } from "next-intl";
import Button from "@/components/Button";
import { Map, MessageIcon, TelContact } from "@/icons";

function BookTable() {
    const t = useTranslations("Booking")
    const d = useTranslations("Days")
    return (<>
             <div style={{backgroundImage: "url('menu-bg.png')",backgroundSize: "cover",backgroundRepeat:"no-repeat"}}>
          <div className="containers"> 
            <div className="relative bg-linear-to-r from-[#ffffff66] from-30% to-[#ffffff66] to-45% mt-11.25! pt-13! rounded-[50px] pb-17.75 mb-13.75">
            <HeaderPart/>

            <div>
                <h1 className="text-[48px] font-bold text-center mt-43.25">{t("title")}</h1>
                <div className="flex items-center justify-center gap-30 mt-14 mb-17.75">
                    <div>
                        <h2 className="text-[32px] font-bold mb-9">{t("hoursTitle")}</h2>
                        <ul className="flex flex-col gap-6"> 
                            <li className="flex items-center border-b gap-79.75 text-[20px]">
                                <p>{d("monday")}</p>
                                <span>10:00-23:00</span>
                            </li>
                             <li className="flex items-center border-b justify-between text-[20px]">
                                <p>{d("tuesday")}</p>
                                <span>10:00-23:00</span>
                            </li>
                             <li className="flex items-center border-b justify-between text-[20px]">
                                <p>{d("wednesday")}</p>
                                <span>10:00-23:00</span>
                            </li>
                             <li className="flex items-center border-b justify-between text-[20px]">
                                <p>{d("thursday")}</p>
                                <span>10:00-23:00</span>
                            </li>
                             <li className="flex items-center border-b justify-between text-[20px]">
                                <p>{d("friday")}</p>
                                <span>10:00-23:00</span>
                            </li>
                             <li className="flex items-center border-b justify-between text-[20px]">
                                <p>{d("sunday")}</p>
                                <span>11:00-22:00</span>
                            </li>
                             
                        </ul>
                    </div>
                    <Image src={Bronimg} alt="/"/>
                </div>
            </div>
            

         <div>
            <h2 className="text-[48px] font-bold text-center">{t("subtitle")}</h2>

              <form className="flex flex-col gap-10.25 mt-8.5 w-225.5 ml-47.25 ">
                        <input type="text" placeholder={t("inputPhone")} className="border-b w-full pb-2 text-[16px]"/>
                        <input type="text" placeholder={t("inputPeople")} className="border-b w-full pb-2 text-[16px]"/>
                        <input type="text" placeholder={t("inputDate")} className="border-b w-full pb-2 text-[16px]"/>
                        <input type="text" placeholder={t("inputTime")} className="border-b w-full pb-2 text-[16px]"/>
                        <input type="text" placeholder={t("inputPlace")} className="border-b w-full pb-2 text-[16px]"/>
                        <Button title={t("submit")} reserve="reserve" extraClass="w-[169px] justify-center py-[18px] rounded-[13px]! mb-[65px] ml-[735px]" />
                    </form>
         </div>

         <div>
             <h1 className="text-[48px] font-bold text-center mt-43.25">Связаться с нами</h1>
             <ul className="flex flex-wrap justify-center gap-38.75 mt-20.75">
                                <li className="w-42 flex flex-wrap justify-center">
                                    <MessageIcon/>
                                    <strong className="text-[23px] mt-7 mb-1">Напишите нам</strong>
                                    <p className="text-[16px]">info@bmgsoft.com</p>
                                    <p className="text-[16px]">t.me/bmgsoft.com</p>
                                </li>
                                  <li className="w-45 flex flex-wrap justify-center">
                                    <TelContact/>
                                    <strong className="text-[23px] mt-7 mb-1">Позвоните нам</strong>
                                    <p className="text-[16px]">+9998908767888</p>
                                    <p className="text-[16px]">+9989865332322</p>
                                </li>
                                  <li className="w-42 flex flex-wrap justify-center">
                                    <Map/>
                                    <strong className="text-[23px] mt-7 mb-1">Посетите нас</strong>
                                    <p className="text-[16px]">Узбекистан, Ташкент</p>
                                    <p className="text-[16px]">Улица, 24</p>
                                </li>
                            </ul>
         </div>

            
            </div>
             <NewsContent NewsImg={NewsImg} UserImg={Love} Description="Используйте гибкие структуры, чтобы предоставить надежный обзор для обзоров высокого уровня. Итеративные подходы к данным корпоративной." 
         UserName="Сергей"     />
            </div>
        </div>
    </>);
}

export default BookTable;