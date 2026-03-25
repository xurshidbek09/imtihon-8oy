import Image from "next/image";
import Soup from "@/public/soup.png"


const Why = () =>  {
    return (<>
        <div className="containers">
            <h1 className="text-[48px] font-bold text-center">Почему именно мы?</h1>
            <div className="pt-16.75 pb-17.75 flex flex-wrap gap-17 justify-center ">
                <div>
                    <Image src={Soup} alt="/" width={70} height={70}/>
                    <h2 className="text-[32px] font-bold">Качественные продукты</h2>
                    <p className="text-[16px] w-92.25">Входные билеты в музеи, для посещения достопримечательностей, памятников</p>
                </div>
                 <div>
                    <Image src={Soup} alt="/" width={70} height={70}/>
                    <h2 className="text-[32px] font-bold">Быстрая доставка</h2>
                    <p className="text-[16px] w-92.25">Входные билеты в музеи, для посещения достопримечательностей, памятников</p>
                </div>
                 <div>
                    <Image src={Soup} alt="/" width={70} height={70}/>
                    <h2 className="text-[32px] font-bold">Вкусные рецепты</h2>
                    <p className="text-[16px] w-92.25">Входные билеты в музеи, для посещения достопримечательностей, памятников</p>
                </div>
                 <div>
                    <Image src={Soup} alt="/" width={70} height={70}/>
                    <h2 className="text-[32px] font-bold">Уютная атмосфера</h2>
                    <p className="text-[16px] w-92.25">Входные билеты в музеи, для посещения достопримечательностей, памятников</p>
                </div>
                 <div>
                    <Image src={Soup} alt="/" width={70} height={70}/>
                    <h2 className="text-[32px] font-bold">Опытные повара</h2>
                    <p className="text-[16px] w-92.25">Входные билеты в музеи, для посещения достопримечательностей, памятников</p>
                </div>
                 <div>
                    <Image src={Soup} alt="/" width={70} height={70}/>
                    <h2 className="text-[32px] font-bold">Обслуживания</h2>
                    <p className="text-[16px] w-92.25">Входные билеты в музеи, для посещения достопримечательностей, памятников</p>
                </div>
            </div>
        </div>
    </>);
}

export default Why;