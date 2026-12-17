
"use client";

import { useState } from "react";
import { useCart } from "../../context/CartContext";

export default function ProductActions({ product }) {
    const { addToCart } = useCart();
    const [added, setAdded] = useState(false);

    function handleAddToCart() {
        addToCart(product);
        setAdded(true);

        setTimeout(() => {
            setAdded(false);
        }, 2000);
    }

    const message = `مرحباً، أريد طلب المنتج: ${product.name}
السعر: $${product.price} ${product.unit}`;

    const whatsappUrl = `https://wa.me/963937481961?text=${encodeURIComponent(message)}`;

    return (
        <div className="product-actions">
            <button
                type="button"
                className="add-to-cart-btn"
                onClick={handleAddToCart}
            >
                {added ? "تمت الإضافة ✓" : "أضف للسلة"}
            </button>

            <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="order-whatsapp-btn"
            >
                واتساب
            </a>

            {added && (
                <p className="cart-success-message" role="status">
                    ✓ تمت إضافة المنتج إلى سلتك بنجاح
                </p>
            )}
        </div>
    );
}
