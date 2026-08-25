import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import NewArrivals from "../pages/NewArrivals_page";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Categories />
      <NewArrivals />
    </>
  );
}