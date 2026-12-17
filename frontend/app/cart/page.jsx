
"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "../../context/CartContext";

export default function CartPage() {
    const {
        cart,
        cartTotal,
        removeFromCart,
        updateQuantity,
    } = useCart();
    const handleWhatsAppOrder = () => {
        const phone = "963937481961";

        const productsMessage = cart
            .map((item, index) => {
                const subtotal = item.price * item.quantity;

                return `${index + 1}. ${item.name}
الكمية: ${item.quantity}
السعر: $${item.price} ${item.unit}
الإجمالي: $${subtotal.toFixed(2)}`;
            })
            .join("\n\n");

        const message = `مرحباً، أريد تأكيد الطلب التالي من حلويات المازرلي:

${productsMessage}

--------------------
الإجمالي الكلي: $${cartTotal.toFixed(2)}

شكراً لكم.`;

        const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    };
    return (
        <main className="cart-page">
            <div className="cart-heading">
                <span>حلويات المازرلي</span>
                <h1>سلة التسوق</h1>
            </div>
            <Link href="/#categories" className="cart-continue">
                <span>←</span>
                العودة إلى قائمة المنتجات
            </Link>
            {cart.length === 0 ? (
                <div className="cart-empty">
                    <h2>سلتك فارغة حالياً</h2>
                    <p>اكتشف تشكيلتنا واختر منتجاتك المفضلة.</p>


                </div>
            ) : (
                <div className="cart-content">
                    <div className="cart-items">
                        {cart.map((item) => (
                            <article className="cart-item" key={item.id}>
                                <div className="cart-item-image">
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        fill
                                        sizes="100px"
                                    />
                                </div>

                                <div className="cart-item-details">
                                    <h2>{item.name}</h2>

                                    <strong>
                                        ${item.price} <span>{item.unit}</span>
                                    </strong>

                                    <div className="cart-quantity">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                updateQuantity(
                                                    item.id,
                                                    item.quantity - 1
                                                )
                                            }
                                            disabled={item.quantity <= 1}
                                            aria-label="تقليل الكمية"
                                        >
                                            تقليل الكمية
                                        </button>

                                        <span>{item.quantity}</span>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                updateQuantity(
                                                    item.id,
                                                    item.quantity + 1
                                                )
                                            }
                                            aria-label="زيادة الكمية"
                                        >
                                            زيادة الكمية
                                        </button>
                                    </div>
                                </div>

                                <div className="cart-item-actions">
                                    <strong>
                                        ${(item.price * item.quantity).toFixed(2)}
                                    </strong>

                                    <button
                                        type="button"
                                        className="cart-remove"
                                        onClick={() => removeFromCart(item.id)}
                                    >
                                        حذف
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>

                    <div className="cart-summary">
                        <h2>ملخص الطلب</h2>

                        <div className="cart-total">
                            <span>الإجمالي</span>
                            <strong>${cartTotal.toFixed(2)}</strong>
                        </div>

                        <p>الأسعار بالدولار الأمريكي.</p>
                        <button
                            type="button"
                            className="cart-whatsapp-button"
                            onClick={handleWhatsAppOrder}
                        >
                            إرسال الطلب عبر واتساب
                        </button>
                    </div>
                </div>
            )}
        </main>
    );
}
