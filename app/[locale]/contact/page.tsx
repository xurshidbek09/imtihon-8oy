
import Button from "@/components/Button";
import HeaderPart from "@/components/HeaderPart";

import { Map, MessageIcon, TelContact, TelIcon } from "@/icons";


const Contact = () => {
    return (

        <>
        <div style={{backgroundImage: "url('menu-bg.png')",backgroundSize: "cover",backgroundRepeat:"no-repeat"}}>
          <div className="containers"> 
            <div className="relative bg-linear-to-r from-[#ffffff66] from-30% to-[#ffffff66] to-45% mt-11.25! pt-13! rounded-[50px] pb-17.75 mb-13.75">
            <HeaderPart/>


            <div>
                <h1 className="text-[48px] font-bold text-center mt-43.25">Контакты</h1>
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
            
            <div>
            <h3 className="text-[48px] font-bold text-center pt-19">Написать нам</h3>
            <form className="flex flex-wrap justify-center gap-5  pt-15.25">
                <input className="border text-[#585858] w-201 py-2.5 pl-6.5" type="text" placeholder="Ваше имя" />
                <input className="border text-[#585858] w-201 py-2.5 pl-6.5" type="text" placeholder="Ваш E-mail" />
                <input className="border text-[#585858] w-201 py-2.5 pl-6.5" type="text" placeholder="Ваш номер телефона" />
                <input className="border text-[#585858] w-201 py-2.5 pl-6.5" type="text" placeholder="Ваше сообщение" />
            </form>
            <Button title="Отправить" reserve="reserve" extraClass="py-4 px-[35px] rounded-[13px]! ml-[884px] mt-[31px]"/>
            </div>

            </div>
            
            </div>
        </div>
        </>
    );
}

export default Contact;