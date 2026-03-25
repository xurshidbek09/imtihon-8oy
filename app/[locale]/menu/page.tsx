import DishesCard from "@/components/DishesCard";
import HeaderPart from "@/components/HeaderPart";
import NewsContent from "@/components/NewsContent";
import food from "@/public/food.png"
import NewsImg from "@/public/news-img.png"
import Love from "@/public/love.png"


const Menu = () => {
    return (

        <>
        <div style={{backgroundImage: "url('menu-bg.png')",backgroundSize: "cover",backgroundRepeat:"no-repeat"}}>
          <div className="containers"> 
            <div className="relative bg-linear-to-r from-[#ffffff66] from-30% to-[#ffffff66] to-45% mt-11.25! pt-13! rounded-[50px] pb-17.75 mb-13.75">
            <HeaderPart/>
            <div  className="flex flex-wrap items-center justify-center  gap-17.5 mt-31.75 ">
                <DishesCard  ProductImage={food} ProductName={"Chicken soup"} desctription={"Spicy with garlic"} Price={"$10.00"}/>
                <DishesCard  ProductImage={food} ProductName={"Chicken soup"} desctription={"Spicy with garlic"} Price={"$10.00"}/>
                <DishesCard  ProductImage={food} ProductName={"Chicken soup"} desctription={"Spicy with garlic"} Price={"$10.00"}/>
                <DishesCard  ProductImage={food} ProductName={"Chicken soup"} desctription={"Spicy with garlic"} Price={"$10.00"}/>
                <DishesCard  ProductImage={food} ProductName={"Chicken soup"} desctription={"Spicy with garlic"} Price={"$10.00"}/>
                <DishesCard  ProductImage={food} ProductName={"Chicken soup"} desctription={"Spicy with garlic"} Price={"$10.00"}/>
                <DishesCard  ProductImage={food} ProductName={"Chicken soup"} desctription={"Spicy with garlic"} Price={"$10.00"}/>
                <DishesCard  ProductImage={food} ProductName={"Chicken soup"} desctription={"Spicy with garlic"} Price={"$10.00"}/>
                <DishesCard  ProductImage={food} ProductName={"Chicken soup"} desctription={"Spicy with garlic"} Price={"$10.00"}/>
                <DishesCard  ProductImage={food} ProductName={"Chicken soup"} desctription={"Spicy with garlic"} Price={"$10.00"}/>
                <DishesCard  ProductImage={food} ProductName={"Chicken soup"} desctription={"Spicy with garlic"} Price={"$10.00"}/>
                <DishesCard  ProductImage={food} ProductName={"Chicken soup"} desctription={"Spicy with garlic"} Price={"$10.00"}/>
                <DishesCard  ProductImage={food} ProductName={"Chicken soup"} desctription={"Spicy with garlic"} Price={"$10.00"}/>
                <DishesCard  ProductImage={food} ProductName={"Chicken soup"} desctription={"Spicy with garlic"} Price={"$10.00"}/>
                <DishesCard  ProductImage={food} ProductName={"Chicken soup"} desctription={"Spicy with garlic"} Price={"$10.00"}/>
                <DishesCard  ProductImage={food} ProductName={"Chicken soup"} desctription={"Spicy with garlic"} Price={"$10.00"}/>
                <DishesCard  ProductImage={food} ProductName={"Chicken soup"} desctription={"Spicy with garlic"} Price={"$10.00"}/>
                <DishesCard  ProductImage={food} ProductName={"Chicken soup"} desctription={"Spicy with garlic"} Price={"$10.00"}/>
                <DishesCard  ProductImage={food} ProductName={"Chicken soup"} desctription={"Spicy with garlic"} Price={"$10.00"}/>
                
            </div>
            </div>
             <NewsContent NewsImg={NewsImg} UserImg={Love} Description="Используйте гибкие структуры, чтобы предоставить надежный обзор для обзоров высокого уровня. Итеративные подходы к данным корпоративной." 
         UserName="Сергей"     />
            </div>
        </div>
        </>
    );
}

export default Menu;