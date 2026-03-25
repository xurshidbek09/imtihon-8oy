"use client"
import Button from "@/components/Button";
import { Link, useRouter } from "@/i18n/navigation";
import { BookTableIcon } from "@/icons";
import { SignIn } from "@/service/page";
import { setCookie } from "cookies-next";
import { SubmitEvent } from "react";
import toast, { Toaster } from "react-hot-toast";

const SignPage = () => {
    const router = useRouter()
    function handleSubmit (e:SubmitEvent<HTMLFormElement>){
        e.preventDefault()
        const data = {
            username:e.target.username.value,
            password:e.target.password.value
        }
        SignIn(data).then((res)=>res.json()).then((data)=>{
            if(data?.data?.accessToken){
                    setCookie("token", data.data.accessToken)
                    setCookie("token", `${data.data.user.firstName} ${data.data.user.lastName}`)
               setTimeout(()=>{
                    router.push("/")
                },1500)
               
                    setTimeout(()=>{
                    toast.success("Muvaffaqqiyatli Kirdingiz!!")
                },1000)
                
            }else{
                toast.error("Ism yoki Parol noto'g'ri !!")
            }
        })  
    }
    
    
    return (<>
    <div className="flex items-center justify-center mx-auto h-screen">
                    <div className="bg-slate-200 w-115.75 rounded-[30px] p-5 relative">
                        <div className="w-31.5 h-30.75 rounded-[100px] absolute -top-10 left-10 bg-slate-200 flex items-center justify-center ">
                             <BookTableIcon/>
                        </div>
                    <div className="pt-23 pl-5">
                        <h2 className="text-[32px] font-bold ">Вход в аккаунт</h2>
                    <form onSubmit={handleSubmit} className="flex flex-col gap-10.25 mt-8.5">
                        <input name="username" type="text" placeholder="Ваш номер" className="border-b w-full pb-2 text-[16px]"/>                       
                        <label className="flex flex-col gap-2">
                        <input name="password" type="text" placeholder="Выберите место" className="border-b w-full pb-2 text-[16px]"/>
                        <a href="/" className="text-[13px] text-[#06004C]">Забыли пароль?</a>
                        </label>
                        <div className="flex flex-col items-center">
                        <Button title="Вход в аккаунт" reserve="reserve" extraClass="w-[169px] py-[18px] justify-center rounded-[13px]! mb-[7px]" />
                        <Link className="text-[12px] text-[#06004C]" href={"sign-up"}>Еще нет учетной записи?</Link>
                        </div>
                    </form>
                    </div>
                    </div>
    </div>
    </>);
}

export default SignPage;