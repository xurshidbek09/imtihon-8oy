import NewsImg from "@/public/news-img.png"
import Love from "@/public/love.png"
import NewsContent from "@/components/NewsContent";

const News = () => {
    return (<>
        <NewsContent NewsImg={NewsImg} UserImg={Love} Description="Используйте гибкие структуры, чтобы предоставить надежный обзор для обзоров высокого уровня. Итеративные подходы к данным корпоративной." 
         UserName="Сергей"     />
    </>);
}

export default News;