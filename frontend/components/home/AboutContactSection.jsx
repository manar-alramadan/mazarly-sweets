
import Image from "next/image";
import Link from "next/link";

export default function AboutContactSection() {
    return (
        <section className="about-contact-section" id="about">

            {/* About Section */}
            <div className="about-content">

                <div className="about-image">
                    <Image
                        src="/images/about/about.png"
                        alt="حلويات المازرلي"
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                    />
                </div>

                <div className="about-text">
                    <span className="about-subtitle">هويتنا | حلويات المازرلي</span>

                    <h2>لكل مناسبة حكاية… ونحن نصنع لها أجمل التفاصيل</h2>

                    <p>
                        في حلويات المازرلي، لا نقدم لكم مجرد حلويات،
                        بل نشارككم أجمل لحظات العمر، ونحرص على أن تكون
                        ضيافتكم عنواناً للذوق والفخامة.
                    </p>

                    <p>
                        من حفلات الزفاف والخطوبة، إلى أعياد الميلاد والتخرج،
                        وسائر الأفراح والمناسبات، نحن على أتم الاستعداد
                        لتلبية طلباتكم وتجهيز ما يناسب احتفالاتكم،
                        بتشكيلة واسعة من الحلويات الشرقية والغربية
                        التي ترضي مختلف الأذواق.
                    </p>

                    <h3>لماذا تختارون حلويات المازرلي؟</h3>

                    <ul className="about-features">
                        <li>خيارات متنوعة تناسب الأفراح والاحتفالات والضيافات الخاصة.</li>
                        <li>جاهزون لاستقبال طلباتكم وتلبية احتياجاتكم.</li>
                        <li>تشكيلة من الحلويات الشرقية والغربية لمختلف الأذواق.</li>
                        <li>اهتمام بجودة الحلويات وأناقة تقديمها.</li>
                    </ul>

                    <h3 className="about-highlight">
                        أنتم تحتفلون… ونحن نتولى أحلى التفاصيل.
                    </h3>

                    <a
                        href="https://wa.me/963937481961"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="about-button whatsapp-button"
                    >
                        اطلب الآن عبر واتساب
                    </a>
                </div>

            </div>
            <div className="contact-map">
                <h3>زورونا في متجرنا</h3>
                <p>منبج، طريق حلب، جانب دوار السفينة</p>

                <iframe
                    src="https://www.google.com/maps?q=36.52546264379621,37.94431979078304&output=embed"
                    width="100%"
                    height="350"
                    style={{ border: 0 }}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    title="موقع حلويات المازرلي"
                />

                <a
                    href="https://www.google.com/maps/search/?api=1&query=36.52546264379621,37.94431979078304"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    افتح الموقع في خرائط Google
                </a>
            </div>
            {/* Contact Section */}
            <div className="contact-content" id="contact">

                <div className="contact-heading">
                    <span>نسعد بتواصلكم</span>
                    <h2>تواصل معنا</h2>
                    <p>
                        نحن هنا للإجابة عن استفساراتكم واستقبال طلباتكم.
                    </p>
                </div>


                <div className="contact-details">

                    <div className="contact-card">
                        <h3>تواصل معنا عبر واتساب</h3>
                        <p dir="ltr">+963 937 481 961</p>
                        <a
                            href="https://wa.me/963937481961"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            انقر هنا لتتواصل معنا الأن
                        </a>
                    </div>

                    <a
                        href="https://www.google.com/maps/search/?api=1&query=36.52546264379621,37.94431979078304"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-card location-card"
                    >
                        <h3>موقعنا</h3>
                        <p>منبج، طريق حلب، جانب دوار السفينة</p>
                        <span>اضغط لمعرفة موقعنا على الخريطة </span>
                    </a>



                </div>


            </div>

        </section>
    );
}
