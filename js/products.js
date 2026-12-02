
// ===================================
// STYLENEST - PRODUCTS DATA
// ===================================

const products = [

    // PRODUCT 1
    {
        id: 1,
        name: "Classic Beige Blazer",
        category: "WOMEN'S FASHION",
        price: 1499,
        oldPrice: 1999,
        discount: "25% OFF",
        badge: "NEW",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPt65xkNSHtCDbTmYwuvlUtYX-k6s4AaaG8iYyodHnKg&s=10",
        rating: 4.5,
        reviews: 24,
        description: "Upgrade your wardrobe with this elegant beige blazer. Designed for a sophisticated look, it is perfect for office wear, casual outings and special occasions.",
        details: [
            "Premium quality fabric",
            "Formal and casual style",
            "Perfect for office and special occasions"
        ],
        colors: ["Beige", "Black", "Brown", "Cream"],
        sizes: ["S", "M", "L", "XL", "XXL"],
        customerReviews: [
            {
                name: "Priya Sharma",
                rating: 5,
                comment: "Beautiful blazer! The quality is great and the fitting is perfect."
            },
            {
                name: "Ananya Patel",
                rating: 4,
                comment: "Loved the color and design. Perfect for office wear."
            }
        ]
    },

    // PRODUCT 2
    {
        id: 2,
        name: "Premium Casual Shirt",
        category: "MEN'S FASHION",
        price: 999,
        oldPrice: 1499,
        discount: "33% OFF",
        badge: "SALE",
        image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&auto=format&fit=crop&q=85",
        rating: 4.5,
        reviews: 18,
        description: "Refresh your everyday style with this premium casual shirt. Its versatile design makes it suitable for casual outings, office wear and everyday occasions.",
        details: [
            "Comfortable everyday fabric",
            "Modern casual design",
            "Easy to style with jeans and trousers"
        ],
        colors: ["White", "Blue", "Black", "Grey"],
        sizes: ["S", "M", "L", "XL", "XXL"],
        customerReviews: [
            {
                name: "Rahul Verma",
                rating: 5,
                comment: "Great shirt with a comfortable fit. Looks stylish."
            },
            {
                name: "Amit Sharma",
                rating: 4,
                comment: "Good quality and perfect for daily wear."
            }
        ]
    },

    // PRODUCT 3
    {
        id: 3,
        name: "Everyday Handbag",
        category: "ACCESSORIES",
        price: 1299,
        oldPrice: 1799,
        discount: "28% OFF",
        badge: "",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&auto=format&fit=crop&q=85",
        rating: 4.6,
        reviews: 32,
        description: "Complete your look with this elegant everyday handbag. Its stylish appearance makes it a perfect accessory for daily outings and special occasions.",
        details: [
            "Elegant everyday design",
            "Spacious main compartment",
            "Suitable for casual and formal looks"
        ],
        colors: ["Red", "Black", "Brown", "Cream"],
        sizes: ["Standard"],
        customerReviews: [
            {
                name: "Neha Gupta",
                rating: 5,
                comment: "Beautiful handbag. The color and design are lovely."
            },
            {
                name: "Sneha Joshi",
                rating: 4,
                comment: "Stylish and useful for everyday use."
            }
        ]
    },

    // PRODUCT 4
    {
        id: 4,
        name: "Classic Sneakers",
        category: "FOOTWEAR",
        price: 1799,
        oldPrice: 2299,
        discount: "22% OFF",
        badge: "POPULAR",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=85",
        rating: 4.7,
        reviews: 45,
        description: "Step into everyday comfort with these classic sneakers. Designed for a sporty and stylish look, they are ideal for casual wear and daily activities.",
        details: [
            "Sporty everyday design",
            "Comfortable fit",
            "Suitable for casual outings"
        ],
        colors: ["Red", "Black", "White", "Blue"],
        sizes: ["6", "7", "8", "9", "10"],
        customerReviews: [
            {
                name: "Karan Mehta",
                rating: 5,
                comment: "Very stylish sneakers and comfortable for daily use."
            },
            {
                name: "Arjun Singh",
                rating: 4,
                comment: "Good design and nice quality."
            }
        ]
    },

    // PRODUCT 5
    {
        id: 5,
        name: "Elegant Floral Dress",
        category: "WOMEN'S FASHION",
        price: 1899,
        oldPrice: 2499,
        discount: "24% OFF",
        badge: "NEW",
        image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600&auto=format&fit=crop&q=85",
        rating: 4.8,
        reviews: 28,
        description: "Add elegance to your wardrobe with this beautiful floral dress. Perfect for parties, outings and special occasions.",
        details: [
            "Premium lightweight fabric",
            "Elegant floral pattern",
            "Perfect for parties and outings"
        ],
        colors: ["Pink", "Blue", "Black", "White"],
        sizes: ["S", "M", "L", "XL"],
        customerReviews: [
            {
                name: "Riya Sharma",
                rating: 5,
                comment: "Beautiful dress with a lovely design."
            },
            {
                name: "Pooja Verma",
                rating: 4,
                comment: "Comfortable and perfect for outings."
            }
        ]
    },

    // PRODUCT 6
    {
        id: 6,
        name: "Classic Men's T-Shirt",
        category: "MEN'S FASHION",
        price: 799,
        oldPrice: 1099,
        discount: "27% OFF",
        badge: "SALE",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&auto=format&fit=crop&q=85",
        rating: 4.4,
        reviews: 21,
        description: "A classic everyday T-shirt designed for comfort and effortless style.",
        details: [
            "Soft and breathable fabric",
            "Classic everyday design",
            "Easy to pair with jeans"
        ],
        colors: ["White", "Black", "Grey", "Navy Blue"],
        sizes: ["S", "M", "L", "XL", "XXL"],
        customerReviews: [
            {
                name: "Rahul Patel",
                rating: 5,
                comment: "Great fabric and comfortable fitting."
            },
            {
                name: "Vishal Kumar",
                rating: 4,
                comment: "Simple, stylish and good quality."
            }
        ]
    },

    // PRODUCT 7
    {
        id: 7,
        name: "Premium Leather Handbag",
        category: "ACCESSORIES",
        price: 2199,
        oldPrice: 2799,
        discount: "21% OFF",
        badge: "TRENDING",
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&auto=format&fit=crop&q=85",
        rating: 4.7,
        reviews: 36,
        description: "A premium handbag that adds a sophisticated touch to your everyday and party looks.",
        details: [
            "Premium finish",
            "Spacious storage",
            "Stylish and versatile design"
        ],
        colors: ["Brown", "Black", "Cream", "Tan"],
        sizes: ["Standard"],
        customerReviews: [
            {
                name: "Simran Kaur",
                rating: 5,
                comment: "Looks premium and has a beautiful finish."
            },
            {
                name: "Meera Joshi",
                rating: 4,
                comment: "Good storage space and elegant design."
            }
        ]
    },

    // PRODUCT 8
    {
        id: 8,
        name: "Urban Running Sneakers",
        category: "FOOTWEAR",
        price: 1999,
        oldPrice: 2599,
        discount: "23% OFF",
        badge: "POPULAR",
        image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600&auto=format&fit=crop&q=85",
        rating: 4.6,
        reviews: 40,
        description: "Stay comfortable and stylish with these urban running sneakers, suitable for daily activities and casual outings.",
        details: [
            "Sporty modern design",
            "Comfortable everyday fit",
            "Suitable for casual wear"
        ],
        colors: ["White", "Black", "Blue", "Grey"],
        sizes: ["6", "7", "8", "9", "10"],
        customerReviews: [
            {
                name: "Aditya Singh",
                rating: 5,
                comment: "Very comfortable and stylish sneakers."
            },
            {
                name: "Rohit Sharma",
                rating: 4,
                comment: "Good design and comfortable for walking."
            }
        ]
    }

];
