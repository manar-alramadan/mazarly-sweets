import Link from "next/link";

const categories = [

    {
        id: "oriental-sweets",
        name: "الحلويات الشرقية",
        number: "07",
        image: "/images/categories/easternsweets.jpg",
    },
    {
        id: "cakes",
        name: "الكيك والتورت",
        number: "1",
        image: "/images/categories/cakes.jpg",
    },
    {
        id: "ice-cream",
        name: "المثلجات",
        number: "6",
        image: "/images/categories/icecream1.jpg",
    },
    {
        id: "chocolate",
        name: "الشوكولاتة",
        number: "2",
        image: "/images/categories/chocolate.jpg",
    },
    {
        id: "ashet-al-bulbul",
        name: "عش البلبل",
        number: "08",
        image: "/images/categories/ashet-al-bulbul.jpg",
    },
    {
        id: "mansaf",
        name: "المناسف",
        number: "09",
        image: "/images/categories/mansaf.jpg",
    },
    {
        id: "baklava",
        name: "البقلاوة",
        number: "3",
        image: "/images/categories/baklava.jpg",
    },
    {
        id: "maamoul",
        name: "المعمول",
        number: "4",
        image: "/images/categories/maamoul.jpg",
    },
    {
        id: "western-sweets",
        name: "الحلويات الغربية",
        number: "5",
        image: "/images/categories/western-sweets.jpg",
    },


];

export default function CategoriesSection() {
    return (
        <section className="categories-section" id="categories">
            <div className="categories-heading">
                <span className="section-subtitle">اكتشف تشكيلتنا</span>
                <h2>أصناف من الحلاوة</h2>
                <p>
                    تشكيلة متنوعة من الحلويات المحضّرة بعناية لتناسب جميع الأذواق.
                </p>
            </div>

            <div className="categories-grid">
                {categories.map((category) => (
                    <Link
                        key={category.id}
                        href={`/products?category=${category.id}`}
                        className="category-card"
                        style={{ backgroundImage: `url(${category.image})` }}
                    >
                        <h3>{category.name}</h3>

                        <span className="category-cta">
    استكشف الأصناف
  </span>
                    </Link>
                ))}
            </div>
        </section>
    );
}