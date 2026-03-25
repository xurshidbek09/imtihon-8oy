import { BookTable, Dishes, Hero, News, Why } from "@/modules";

export default function Home() {
  return (
  <>
      <section>
      <Hero/>
      <Dishes/>
      <BookTable/>
      <Why/>
      <News/>
      
      </section>
  </>
  );
}
