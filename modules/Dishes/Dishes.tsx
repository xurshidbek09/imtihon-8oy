import Image from "next/image";
import food from '@/public/food.png'
import { SecondLike, SecondSave } from "@/icons";
import Button from "@/components/Button";
import DishesCard from "@/components/DishesCard";
import { useTranslations } from "next-intl";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"


const Dishes = () => {
    const t = useTranslations("Popular")
    return (<>
    <div className=""  style={{backgroundImage: "url('popular-dishes.png')",backgroundSize: "cover",backgroundRepeat:"no-repeat",height: "732px"}}>
    <div className="containers pt-15!">
        <h2 className="text-[48px] font-bold text-center mb-6.75">{t("title")}</h2>
        <div className="flex items-center justify-center gap-17.5 mt-31.75">
            <div>
                          
<Carousel>
  <CarouselContent>
    <CarouselItem className="flex justify-center items-center gap-[50px] relative">
            <DishesCard ProductImage={food} ProductName={`${t("dishName")}`} desctription={`${t("dishDesc")}`} Price={"$10.00"}/>   
            <DishesCard ProductImage={food} ProductName={`${t("dishName")}`} desctription={`${t("dishDesc")}`} Price={"$10.00"}/> 
             <DishesCard ProductImage={food} ProductName={`${t("dishName")}`} desctription={`${t("dishDesc")}`} Price={"$10.00"}/>   
             <DishesCard ProductImage={food} ProductName={`${t("dishName")}`} desctription={`${t("dishDesc")}`} Price={"$10.00"}/>   


    </CarouselItem>

  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>
            </div>
        </div>
        <div className="flex justify-end">
        <Button title="Посмотреть меню" extraClass="px-4! py-[15px]! rounded-br-none mt-14 text-end! text-[18px]"/>
        </div>
    </div>
    </div>
    
    </>);
}

export default Dishes;