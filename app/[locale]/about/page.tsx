

import Button from "@/components/Button";
import HeaderPart from "@/components/HeaderPart";
import Image from "next/image";
import FirstImg from '@/public/first-aboute.png'
import SecondImg from '@/public/second-aboute.png'
import SHef from "@/public/shef.png"
import NewsContent from "@/components/NewsContent";
import NewsImg from "@/public/news-img.png"
import Love from "@/public/love.png"


const Contact = () => {
    return (

        <>
        <div style={{backgroundImage: "url('menu-bg.png')",backgroundSize: "cover",backgroundRepeat:"no-repeat"}}>
          <div className="containers"> 
            <div className="relative bg-linear-to-r from-[#ffffff66] from-30% to-[#ffffff66] to-45% mt-11.25! pt-13! rounded-[50px] pb-17.75 mb-13.75">
            <HeaderPart/>
            

                <div className="mt-44 flex flex-wrap justify-center">
                    <h1 className="text-[48px] font-bold  text-center">О нас</h1>
                    <p className="text-[20px] w-284 mb-10 mt-10.5">С 1995 года наша миссия в ресторане — питать и вдохновлять каждого члена команды, гостя и сообщество, которому мы служим. Спустя все эти годы эти основные ценности остаются в основе всего, что мы делаем. От нашего меню до наших услуг и способов ведения бизнеса — наш свежий, неожиданный и человечный взгляд отличает нас. Мы называем это Необыкновенной Добротой. И это во всем, что мы делаем.</p>
                    <p className="text-[20px] w-286">Имея более 450 ресторанов в 26 штатах и ​​более 8000 членов команды, мы два года подряд были названы Forbes одним из лучших работодателей Америки в области разнообразия. Денверский деловой журнал признал нас одним из лучших мест для работы. Мы считаем, что эти успехи основаны на нашей уникальной и заботливой культуре, благодаря которой каждый, кто входит в наши двери, чувствует себя желанным гостем и оцененным по достоинству</p>
                
                </div>
                <div className="flex gap-26.75 justify-center mt-31.5">
                    <div>
                    <h2 className="text-[40px] font-bold mb-11">Наша еда</h2>
                    <p className="text-[20px] w-141 mb-10">Наша страсть — создавать исключительные впечатления от еды по отличной цене. От традиционных и современных блюд до наших собственных кулинарных творений, таких как фаршированные тортеллони премиум-класса, наши свежеприготовленные рецепты отличаются индивидуальностью, креативностью и ярким вкусом кухонь всего мира</p>
                    <p className="text-[20px] w-141 mb-12 ">От «Пенне Роза» до японской лапши, салата «Мед» и всемирно известных макарон с сыром «Висконсин» — мы используем только самые лучшие и полезные ингредиенты. Каждое блюдо готовится свежим и делается на заказ. Наше богатое меню наполнено яркими, яркими и приятными вкусами</p>
                    <Button title="Посмотреть меню" extraClass="py-[15px]"/>
                    </div>
                    <Image src={FirstImg} alt="/" className="rounded-[50px]"/>
                </div>

                     <div className="flex items-center gap-26.75 justify-center mt-31.5">
                    <Image src={SecondImg} alt="Second Img"  className="rounded-[50px]" width={500} height={500} />
                    <div>
                    <h2 className="text-[40px] font-bold mb-11">Наш путьа</h2>
                    <p className="text-[20px] w-138 mb-10">С самого начала мы взяли на себя обязательство предлагать свежие продукты, свежие ингредиенты и новый взгляд на заботу о наших гостях, членах нашей команды и наших сообществах. Мы искренне верим, что нет ничего, что могло бы объединить людей или сделать мир лучше, чем тарелка лапши.</p>
                    <p className="text-[20px] w-138 mb-12">Продолжая расти, мы реализуем ключевые инициативы во всей нашей компании, чтобы поддержать светлое будущее. В нашем отчете о влиянии рассматриваются некоторые из этих областей, такие как создание меню, наполненного свежими и захватывающими новыми вкусами; активация лучших в отрасли льгот для людей; и некоторые способы лучше заботиться о наших сообществах – и о нашей планете – которую мы называем домом.</p>
                    </div>
                </div>
                <div className="text-center mt-14.25">
                    <h3 className="text-[40px] font-bold mb-12">Наша команда</h3>
                    <div className="flex flex-wrap gap-31.25 justify-center">
                        <div className="w-66.5 text-center">
                            <div className="flex items-center justify-center border w-66.5 h-66.5 rounded-[50%]">
                            <Image src={SHef} alt="/" width={233} height={233}/>
                            </div>
                            <h3 className="text-[24px] font-bold">Александр Петро</h3>
                            <p className="text-[20px]">главный повар</p>
                        </div>
                     
                    </div>
                </div>

            </div>
                <NewsContent Description="Используйте гибкие структуры, чтобы предоставить надежный обзор для обзоров высокого уровня. Итеративные подходы к данным корпоративной." UserName="Сергей" NewsImg={NewsImg} UserImg={Love}/>            
            </div>
        </div>
        </>
    );
}

export default Contact;