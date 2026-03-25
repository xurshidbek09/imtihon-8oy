import Button from "@/components/Button";
import { BookTableIcon } from "@/icons";







const BookTable = () =>  {
    return (<>
          <div className="relative"  style={{backgroundImage: "url('BookTable-img.png')",backgroundSize: "auto",backgroundRepeat:"no-repeat",height: "1000px",  backgroundPositionX:"785px"}}>
                 <div className="containers">
                    <div className="bg-linear-to-r from-[#ffffff66] from-30% to-[#ffffff66] to-45% w-115.75 rounded-[30px] p-5">
                        <div className="w-31.5 h-30.75 rounded-[100px]  flex items-center justify-center absolute -top-9 left-39">
                             <BookTableIcon/>
                        </div>
                    <div className="pt-23 pl-5">
                        <h2 className="text-[32px] font-bold ">Забронировать стол</h2>
                    <form className="flex flex-col gap-10.25 mt-8.5">
                        <input type="text" placeholder="Ваш номер" className="border-b w-full pb-2 text-[16px]"/>
                        <input type="text" placeholder="На сколько человек?" className="border-b w-full pb-2 text-[16px]"/>
                        <input type="text" placeholder="Выберите дату" className="border-b w-full pb-2 text-[16px]"/>
                        <input type="text" placeholder="Выберите время" className="border-b w-full pb-2 text-[16px]"/>
                        <label className="flex flex-col gap-2">
                        <input type="text" placeholder="Выберите место" className="border-b w-full pb-2 text-[16px]"/>
                        <a href="/" className="text-[13px] text-[#06004C]">Выбрать места на карте      </a>
                        </label>
                        <Button title="Забронировать" reserve="reserve" extraClass="w-[169px] justify-center py-[18px] rounded-[13px]! mb-[65px]" />
                    </form>
                    </div>
                    </div>
                 </div>
         </div>
    </>);
}

export default BookTable;