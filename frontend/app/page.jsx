import HeroSection from "../components/home/HeroSection";
import CategoriesSection from "../components/home/CategoriesSection";
import FeaturedProducts from "../components/home/FeaturedProducts";
export default function Home() {
    return (
        <main>
            <HeroSection />
            <CategoriesSection />
            <FeaturedProducts />
        </main>
    );
}