import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { products } from "../../../data/products";
import ProductActions from "../../../components/products/ProductActions";

export function generateStaticParams() {
    return [
        { id: "oriental-sweets" },
        { id: "cakes" },
        { id: "ice-cream" },
        { id: "chocolate" },
        { id: "ashet-al-bulbul" },
        { id: "mansaf" },
        { id: "baklava" },
        { id: "maamoul" },
        { id: "western-sweets" },
    ];
}
export default async function CategoryPage({ params }) {
    const { id } = await params;

    const categoryNames = {
        "oriental-sweets": "الحلويات الشرقية",
        cakes: "الكيك",
        "ice-cream": "المثلجات",
        chocolate: "الشوكولاتة",
        "ashet-al-bulbul": "عش البلبل",
        mansaf: "المناسف",
        baklava: "البقلاوة",
        maamoul: "المعمول",
        "western-sweets": "الحلويات الغربية",
    };

    const categoryName = categoryNames[id];

    if (!categoryName) {
        notFound();
    }

    const categoryProducts = products.filter(
        (product) => product.category === id
    );

    return (
        <main className="category-page">
            <div className="category-page-heading">
                <span>حلويات المازرلي</span>
                <h1>تشكيلة {categoryName}</h1>
                <Link href="/#categories" className="back-to-products">
                    ← العودة إلى قائمة المنتجات
                </Link>
            </div>

            <div className="category-products-grid">
                {categoryProducts.map((product) => (
                    <article className="product-card" key={product.id}>
                        <div className="product-card-image">
                            <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                sizes="(max-width: 768px) 100vw, 33vw"
                            />
                        </div>

                        <div className="product-card-content">
                            <h2>{product.name}</h2>

                            <div className="product-price">
                                <strong>${product.price}</strong>
                                <span>{product.unit}</span>
                            </div>

                            <ProductActions product={product} />

                        </div>
                    </article>
                ))}
            </div>
        </main>
    );
}
