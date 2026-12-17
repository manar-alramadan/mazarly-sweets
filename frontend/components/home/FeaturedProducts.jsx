
import Link from "next/link";
import Image from "next/image";
const featuredProducts = [
    {
        id: 1,
        name: "  بيتفورات و كوكيز ",
        description: "طبقات ذهبية مقرمشة محشوة .",
        image: "/images/products/betfor2.jpg",
        price: "—",
    },
    {
        id: 2,
        name: "رأس العبد",
        description: " محضر بعناية وبحشوة  غنية.",
        image: "/images/products/chocolate5.jpg",
        price: "—",
    },
    {
        id: 3,
        name: "بيتيفور بصوص فواكة",
        description: " مقرمشة محشوة وبنكهات متنوعة  ",
        image: "/images/products/betfor3.jpg",
        price: "—",
    },
    {
        id: 4,
        name: "كنافة فاخرة",
        description: "تشكيلة كنافة بطعم غني ومذاق مميز.",
        image: "/images/products/knafa1.jpg",
        price: "2$",
    },
];

export default function FeaturedProducts() {
    return (
        <section className="featured-products-section" id="featured-products">
            <div className="featured-products-heading">
                <span>اختياراتنا لكم</span>
                <h2>منتجاتنا المميزة</h2>
                <p>
                    اكتشفوا مجموعة مختارة من أشهى حلوياتنا المحضّرة بكل عناية.
                </p>
            </div>

            <div className="featured-products-grid">
                {featuredProducts.map((product) => (
                    <article className="featured-product-card" key={product.id}>
                        <div className="featured-product-image">
                            <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                sizes="(max-width: 380px) 90vw, (max-width: 600px) 45vw, (max-width: 1024px) 45vw, 22vw"
                            />                        </div>

                        <div className="featured-product-info">
                            <h3>{product.name}</h3>
                            <p>{product.description}</p>
                        </div>
                    </article>
                ))}
            </div>

            <div className="featured-products-footer">
                <Link href="/#categories" className="featured-products-link">
                    استكشف تشكيلتنا
                </Link>
            </div>
        </section>
    );
}
