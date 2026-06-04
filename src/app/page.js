import Image from "next/image";
import Banner from "../components/Banner";
import PopularSports from "@/components/PopularSports";
import WhyChoose from "@/components/WhyChoose";
import Testimonials from "@/components/Testimonials";
import FeaturedFaculties from "@/components/FeaturedFaculties";
export default function Home() {
  return (
    <div>
      <Banner/>
      <PopularSports/>
      <FeaturedFaculties/>
      <WhyChoose/>  
      <Testimonials/>
    </div>
  );
}
