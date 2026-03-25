import { DishesCardType } from "@/@type";
import { SecondLike, SecondSave } from "@/icons";
import Image from "next/image";


const DishesCard = ({ProductImage, ProductName,desctription,Price}: DishesCardType) => {
    return (
        <div className="w-60.25 h-66.5  relative rounded-[38px] bg-linear-to-r from-[#ffffff66] from-30% to-[#ffffff66] to-45%">
                <Image className="absolute w-53.5 -top-17 left-5" src={ProductImage} alt="/" width={214} height={199}/>
                <div className="ml-4">
                <div className="pt-35  flex items-center gap-16">
                    <h3 className="text-[20px] font-bold">{ProductName}</h3>
                    <SecondLike/>
                </div>
                <div>
                    <span className="text-[13px] mt-0.75">{desctription}</span>
                    <div className="flex items-end gap-25 mt-4">
                        <p className="text-[20px] font-bold">{Price}</p>
                        <button><SecondSave/></button>
                    </div>
                </div>
                </div>
            </div>
    );
}

export default DishesCard;