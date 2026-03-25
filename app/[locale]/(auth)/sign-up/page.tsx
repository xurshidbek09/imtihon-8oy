import Button from "@/components/Button";
import { Link } from "@/i18n/navigation";

const SignUp = () => {
    return (<>
     <div className="flex items-center justify-center mx-auto h-screen">

                    <div className="bg-slate-200 w-115.75 rounded-[30px] p-5">
                       
                    <div className="pl-5 pt-15.75">
                        <h2 className="text-[32px] font-bold text-center">Зарегистрироваться</h2>
                    <form className="flex flex-col gap-10.25 mt-8.5">
                        <input type="text" placeholder="Ваше имя" className="border-b w-full pb-2 text-[16px]"/>   
                        <input type="text" placeholder="Фамилия" className="border-b w-full pb-2 text-[16px]"/>
                        <input type="text" placeholder="Ваш номер телефона " className="border-b w-full pb-2 text-[16px]"/>
                        <input type="text" placeholder="Ваше имя пользователя" className="border-b w-full pb-2 text-[16px]"/>
                        <input type="text" placeholder="Пароль" className="border-b w-full pb-2 text-[16px]"/>

                        <input type="text" placeholder="Подтвердите пароль " className="border-b w-full pb-2 text-[16px]"/>
                        <div className="flex flex-col items-center">
                        <Button title="Вход в аккаунт" reserve="reserve" extraClass="w-[169px] py-[18px] justify-center rounded-[13px]! mb-[7px]" />
                        <Link className="text-[12px] text-[#06004C]" href={"sign-in"}>Уже есть аккаунт?</Link>
                        </div>
                    </form>
                    </div>
                    </div>
    </div>
    </>);
}

export default SignUp