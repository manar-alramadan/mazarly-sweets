
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
    return (
        <section className="hero-section">
            <Image
                src="/images/hero/hero-banner.png"
                alt="حلويات المازرلي - تشكيلة من الحلويات الشرقية بالفستق الحلبي"
                fill
                priority
                sizes="100vw"
                className="hero-image"
            />

            <div className="hero-content">
                <a href="/#featured-products" className="hero-button">
                    استكشف منتجاتنا
                    <span aria-hidden="true">←</span>
                </a>
            </div>
        </section>
    );
}
