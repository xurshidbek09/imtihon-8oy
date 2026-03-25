import HeaderPart from "@/components/HeaderPart";
import NewsContent from "@/components/NewsContent";
import NewsImg from "@/public/news-img.png"
import Love from "@/public/love.png"
import Image from "next/image";
import galareya from "@/public/galareya.png"



const News = () => {
    return (<>
    
         <div style={{backgroundImage: "url('menu-bg.png')",backgroundSize: "cover",backgroundRepeat:"no-repeat"}}>
          <div className="containers"> 
            <div className="relative bg-linear-to-r from-[#ffffff66] from-30% to-[#ffffff66] to-45% mt-11.25! pt-13! rounded-[50px] pb-17.75 mb-13.75">
            <HeaderPart/>
            <div className="pt-47">

            <h2 className="text-[48px] font-bold text-center ">Новости</h2>
            <div className="flex flex-wrap justify-center gap-11.75">
             <div className="flex items-center gap-27 mt-16 pt-16">
                <div className="relative w-90 h-69.25 bg-[#FFFFFF66] rounded-[30px]">
                    <Image className="absolute left-5 -top-20 rounded-4xl " src={NewsImg} alt="/"/>
                    <p className="pt-25 pl-6.5 w-84">Используйте гибкие структуры, чтобы предоставить надежный обзор для обзоров высокого уровня. Итеративные подходы к данным корпоративной. </p>
                    <div className="flex items-center gap-3 pt-5 pl-6.5">
                        <Image src={Love} alt="/"/>
                        <span className="font-bold">Сергей</span>
                    </div>
                </div>
            </div>

             <div className="flex items-center gap-27 mt-16 pt-16">
                <div className="relative w-90 h-69.25 bg-[#FFFFFF66] rounded-[30px]">
                    <Image className="absolute left-5 -top-20 rounded-4xl " src={NewsImg} alt="/"/>
                    <p className="pt-25 pl-6.5 w-84">Используйте гибкие структуры, чтобы предоставить надежный обзор для обзоров высокого уровня. Итеративные подходы к данным корпоративной. </p>
                    <div className="flex items-center gap-3 pt-5 pl-6.5">
                        <Image src={Love} alt="/"/>
                        <span className="font-bold">Сергей</span>
                    </div>
                </div>
            </div>
            <div className="flex items-center gap-27 mt-16 pt-16">
                <div className="relative w-90 h-69.25 bg-[#FFFFFF66] rounded-[30px]">
                    <Image className="absolute left-5 -top-20 rounded-4xl " src={NewsImg} alt="/"/>
                    <p className="pt-25 pl-6.5 w-84">Используйте гибкие структуры, чтобы предоставить надежный обзор для обзоров высокого уровня. Итеративные подходы к данным корпоративной. </p>
                    <div className="flex items-center gap-3 pt-5 pl-6.5">
                        <Image src={Love} alt="/"/>
                        <span className="font-bold">Сергей</span>
                    </div>
                </div>
            </div>
            </div>

            <div className="mt-13.5">
                <h3 className="text-[48px] font-bold text-center">Галерея</h3>
                <div className="flex flex-wrap items-center justify-center gap-6.25 mt-18.75">
                    <Image src={galareya} alt="/"/>
                    <Image src={galareya} alt="/"/>
                    <Image src={galareya} alt="/"/>
                    <Image src={galareya} alt="/"/>
                    <Image src={galareya} alt="/"/>
                    <Image src={galareya} alt="/"/>
                    <Image src={galareya} alt="/"/>
                    <Image src={galareya} alt="/"/>
                    <Image src={galareya} alt="/"/>
                    <Image src={galareya} alt="/"/>
                    <Image src={galareya} alt="/"/>
                    <Image src={galareya} alt="/"/>

                </div>
            </div>

            </div>
            </div>
            </div>
        </div>
    
    </>);
}

export default News;


 