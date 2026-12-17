
"use client";

import {
    createContext,
    useContext,
    useEffect,
    useMemo,
    useState,
} from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
    const [cart, setCart] = useState([]);
    const [isInitialized, setIsInitialized] = useState(false);

    // تحميل السلة المحفوظة
    useEffect(() => {
        try {
            const savedCart = localStorage.getItem("mazarly-cart");

            if (savedCart) {
                // eslint-disable-next-line react-hooks/set-state-in-effect
                setCart(JSON.parse(savedCart));
            }
        } catch (error) {
            console.error("Error loading cart:", error);
        } finally {
            setIsInitialized(true);
        }
    }, []);

    // حفظ السلة عند حدوث أي تغيير
    useEffect(() => {
        if (isInitialized) {
            localStorage.setItem("mazarly-cart", JSON.stringify(cart));
        }
    }, [cart, isInitialized]);

    // إضافة منتج إلى السلة
    function addToCart(product) {
        setCart((currentCart) => {
            const existingProduct = currentCart.find(
                (item) => item.id === product.id
            );

            if (existingProduct) {
                return currentCart.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [...currentCart, { ...product, quantity: 1 }];
        });
    }

    // حذف منتج من السلة
    function removeFromCart(productId) {
        setCart((currentCart) =>
            currentCart.filter((item) => item.id !== productId)
        );
    }

    // تغيير كمية المنتج
    function updateQuantity(productId, quantity) {
        if (quantity < 1) return;

        setCart((currentCart) =>
            currentCart.map((item) =>
                item.id === productId
                    ? { ...item, quantity }
                    : item
            )
        );
    }

    // إفراغ السلة
    function clearCart() {
        setCart([]);
    }

    const cartCount = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const cartTotal = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const value = useMemo(
        () => ({
            cart,
            cartCount,
            cartTotal,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
        }),
        [cart, cartCount, cartTotal]
    );

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error("useCart must be used inside CartProvider");
    }

    return context;
}
