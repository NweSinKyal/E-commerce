// Enhanced Food E-commerce JavaScript with More Menu Items

// Expanded Product Data (50+ items)
const products = [
    // Breakfast Items (10)
    {
        id: 1,
        name: "Avocado Toast",
        description: "Multigrain toast with smashed avocado, cherry tomatoes, and poached eggs",
        price: 8.99,
        image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "breakfast",
        rating: 4.8,
        deliveryTime: "10-15 min",
        calories: "320 cal",
        tags: ["vegetarian", "healthy"]
    },
    {
        id: 2,
        name: "Blueberry Pancakes",
        description: "Fluffy pancakes with fresh blueberries and maple syrup",
        price: 9.99,
        image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "breakfast",
        rating: 4.7,
        deliveryTime: "15-20 min",
        calories: "450 cal",
        tags: ["vegetarian", "sweet"]
    },
    {
        id: 3,
        name: "Greek Yogurt Bowl",
        description: "Greek yogurt with honey, granola, and mixed berries",
        price: 7.49,
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "breakfast",
        rating: 4.6,
        deliveryTime: "5-10 min",
        calories: "280 cal",
        tags: ["vegetarian", "healthy", "gluten-free"]
    },
    {
        id: 4,
        name: "Breakfast Burrito",
        description: "Scrambled eggs, cheese, black beans, and avocado in a tortilla",
        price: 10.99,
        image: "https://images.unsplash.com/photo-1551782450-17144efb9c50?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "breakfast",
        rating: 4.5,
        deliveryTime: "20-25 min",
        calories: "520 cal",
        tags: ["spicy", "hearty"]
    },
    {
        id: 5,
        name: "Acai Bowl",
        description: "Acai smoothie bowl topped with banana, strawberries, and coconut",
        price: 11.99,
        image: "https://images.unsplash.com/photo-1570196911496-66bd58a5b7b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "breakfast",
        rating: 4.9,
        deliveryTime: "10-15 min",
        calories: "380 cal",
        tags: ["vegan", "healthy", "superfood"]
    },
    {
        id: 6,
        name: "Eggs Benedict",
        description: "Poached eggs with Canadian bacon on English muffins, hollandaise sauce",
        price: 12.99,
        image: "https://images.unsplash.com/photo-1588347818123-2575d1e71c1c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "breakfast",
        rating: 4.7,
        deliveryTime: "25-30 min",
        calories: "560 cal",
        tags: ["classic", "hearty"]
    },
    {
        id: 7,
        name: "Smoothie Bowl",
        description: "Mixed berry smoothie with chia seeds, almonds, and fresh fruit",
        price: 8.99,
        image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "breakfast",
        rating: 4.6,
        deliveryTime: "10-15 min",
        calories: "320 cal",
        tags: ["vegan", "healthy"]
    },
    {
        id: 8,
        name: "French Toast",
        description: "Brioche French toast with powdered sugar and berry compote",
        price: 9.49,
        image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "breakfast",
        rating: 4.8,
        deliveryTime: "15-20 min",
        calories: "420 cal",
        tags: ["vegetarian", "sweet"]
    },
    {
        id: 9,
        name: "Breakfast Sandwich",
        description: "Egg, cheese, and bacon on a croissant",
        price: 8.99,
        image: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "breakfast",
        rating: 4.5,
        deliveryTime: "15-20 min",
        calories: "480 cal",
        tags: ["classic", "hearty"]
    },
    {
        id: 10,
        name: "Chia Pudding",
        description: "Chia seeds soaked in almond milk with mango and coconut",
        price: 6.99,
        image: "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "breakfast",
        rating: 4.4,
        deliveryTime: "5-10 min",
        calories: "240 cal",
        tags: ["vegan", "healthy", "gluten-free"]
    },

    // Lunch Items (15)
    {
        id: 11,
        name: "Quinoa Salad Bowl",
        description: "Quinoa with roasted vegetables, feta cheese, and lemon dressing",
        price: 12.99,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "lunch",
        rating: 4.7,
        deliveryTime: "15-20 min",
        calories: "380 cal",
        tags: ["vegetarian", "healthy", "gluten-free"]
    },
    {
        id: 12,
        name: "Chicken Caesar Salad",
        description: "Grilled chicken, romaine lettuce, croutons, and Caesar dressing",
        price: 13.99,
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "lunch",
        rating: 4.6,
        deliveryTime: "15-20 min",
        calories: "420 cal",
        tags: ["classic", "healthy"]
    },
    {
        id: 13,
        name: "Beef Burger",
        description: "Angus beef patty with cheese, lettuce, tomato, and special sauce",
        price: 14.99,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "lunch",
        rating: 4.8,
        deliveryTime: "20-25 min",
        calories: "680 cal",
        tags: ["hearty", "classic"]
    },
    {
        id: 14,
        name: "Veggie Wrap",
        description: "Whole wheat wrap with hummus, fresh vegetables, and tahini",
        price: 10.99,
        image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "lunch",
        rating: 4.5,
        deliveryTime: "10-15 min",
        calories: "320 cal",
        tags: ["vegan", "healthy"]
    },
    {
        id: 15,
        name: "Turkey Club Sandwich",
        description: "Turkey, bacon, lettuce, tomato, and mayo on toasted bread",
        price: 11.99,
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "lunch",
        rating: 4.6,
        deliveryTime: "15-20 min",
        calories: "520 cal",
        tags: ["classic", "hearty"]
    },
    {
        id: 16,
        name: "Sushi Roll Platter",
        description: "Assorted sushi rolls with soy sauce and wasabi",
        price: 18.99,
        image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "lunch",
        rating: 4.9,
        deliveryTime: "25-30 min",
        calories: "420 cal",
        tags: ["healthy", "japanese"]
    },
    {
        id: 17,
        name: "Falafel Plate",
        description: "Falafel balls with pita, hummus, and Israeli salad",
        price: 12.49,
        image: "https://images.unsplash.com/photo-1598214886806-c87b84b7078b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "lunch",
        rating: 4.7,
        deliveryTime: "20-25 min",
        calories: "480 cal",
        tags: ["vegetarian", "mediterranean"]
    },
    {
        id: 18,
        name: "Chicken Tikka Masala",
        description: "Grilled chicken in creamy tomato sauce with basmati rice",
        price: 15.99,
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "lunch",
        rating: 4.8,
        deliveryTime: "30-35 min",
        calories: "620 cal",
        tags: ["spicy", "indian"]
    },
    {
        id: 19,
        name: "Fish Tacos",
        description: "Grilled fish with cabbage slaw and chipotle sauce in corn tortillas",
        price: 13.99,
        image: "https://images.unsplash.com/photo-1551503759-13c2d2c4677b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "lunch",
        rating: 4.6,
        deliveryTime: "20-25 min",
        calories: "380 cal",
        tags: ["healthy", "mexican"]
    },
    {
        id: 20,
        name: "Poke Bowl",
        description: "Fresh tuna with rice, avocado, edamame, and sesame dressing",
        price: 16.99,
        image: "https://images.unsplash.com/photo-1574926054530-540288c8e678?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "lunch",
        rating: 4.9,
        deliveryTime: "15-20 min",
        calories: "520 cal",
        tags: ["healthy", "hawaiian"]
    },
    {
        id: 21,
        name: "Margherita Pizza",
        description: "Classic pizza with fresh mozzarella, tomatoes, and basil",
        price: 14.99,
        image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "lunch",
        rating: 4.8,
        deliveryTime: "25-30 min",
        calories: "680 cal",
        tags: ["vegetarian", "italian"]
    },
    {
        id: 22,
        name: "Beef Pho",
        description: "Vietnamese noodle soup with beef slices and herbs",
        price: 12.99,
        image: "https://images.unsplash.com/photo-1552465011-b4e30bf7349d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "lunch",
        rating: 4.7,
        deliveryTime: "20-25 min",
        calories: "420 cal",
        tags: ["healthy", "vietnamese"]
    },
    {
        id: 23,
        name: "Chicken Shawarma",
        description: "Marinated chicken with garlic sauce in pita bread",
        price: 11.99,
        image: "https://images.unsplash.com/photo-1651501287908-b028909d1c5e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "lunch",
        rating: 4.6,
        deliveryTime: "20-25 min",
        calories: "480 cal",
        tags: ["middle-eastern", "spicy"]
    },
    {
        id: 24,
        name: "Lentil Soup",
        description: "Hearty lentil soup with vegetables and herbs",
        price: 8.99,
        image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "lunch",
        rating: 4.5,
        deliveryTime: "15-20 min",
        calories: "280 cal",
        tags: ["vegan", "healthy"]
    },
    {
        id: 25,
        name: "Grilled Cheese",
        description: "Three cheese blend on sourdough with tomato soup",
        price: 9.99,
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "lunch",
        rating: 4.4,
        deliveryTime: "10-15 min",
        calories: "520 cal",
        tags: ["vegetarian", "comfort"]
    },

    // Dinner Items (15)
    {
        id: 26,
        name: "Filet Mignon",
        description: "8oz beef tenderloin with red wine reduction and mashed potatoes",
        price: 32.99,
        image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "dinner",
        rating: 4.9,
        deliveryTime: "30-35 min",
        calories: "780 cal",
        tags: ["premium", "steak"]
    },
    {
        id: 27,
        name: "Salmon Teriyaki",
        description: "Grilled salmon with teriyaki glaze and stir-fried vegetables",
        price: 22.99,
        image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "dinner",
        rating: 4.8,
        deliveryTime: "25-30 min",
        calories: "520 cal",
        tags: ["healthy", "japanese"]
    },
    {
        id: 28,
        name: "Eggplant Parmesan",
        description: "Breaded eggplant with marinara sauce and melted mozzarella",
        price: 18.99,
        image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "dinner",
        rating: 4.7,
        deliveryTime: "30-35 min",
        calories: "620 cal",
        tags: ["vegetarian", "italian"]
    },
    {
        id: 29,
        name: "Chicken Alfredo Pasta",
        description: "Fettuccine with creamy Alfredo sauce and grilled chicken",
        price: 19.99,
        image: "https://images.unsplash.com/photo-1598866594230-a7c12756260f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "dinner",
        rating: 4.6,
        deliveryTime: "25-30 min",
        calories: "720 cal",
        tags: ["creamy", "italian"]
    },
    {
        id: 30,
        name: "Beef Stir Fry",
        description: "Sliced beef with mixed vegetables in ginger soy sauce",
        price: 17.99,
        image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "dinner",
        rating: 4.7,
        deliveryTime: "20-25 min",
        calories: "480 cal",
        tags: ["asian", "healthy"]
    },
    {
        id: 31,
        name: "Vegetable Lasagna",
        description: "Layers of pasta, roasted vegetables, and three cheeses",
        price: 16.99,
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "dinner",
        rating: 4.7,
        deliveryTime: "30-35 min",
        calories: "580 cal",
        tags: ["vegetarian", "italian"]
    },
    {
        id: 32,
        name: "Lamb Chops",
        description: "Grilled lamb chops with mint pesto and roasted potatoes",
        price: 28.99,
        image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "dinner",
        rating: 4.8,
        deliveryTime: "30-35 min",
        calories: "680 cal",
        tags: ["premium", "mediterranean"]
    },
    {
        id: 33,
        name: "Shrimp Scampi",
        description: "Garlic butter shrimp over linguine with white wine sauce",
        price: 24.99,
        image: "https://images.unsplash.com/photo-1625938144745-91bfc67a9c2e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "dinner",
        rating: 4.7,
        deliveryTime: "25-30 min",
        calories: "520 cal",
        tags: ["seafood", "italian"]
    },
    {
        id: 34,
        name: "BBQ Ribs",
        description: "Slow-cooked pork ribs with BBQ sauce and coleslaw",
        price: 26.99,
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "dinner",
        rating: 4.9,
        deliveryTime: "35-40 min",
        calories: "820 cal",
        tags: ["american", "bbq"]
    },
    {
        id: 35,
        name: "Mushroom Risotto",
        description: "Creamy arborio rice with wild mushrooms and parmesan",
        price: 17.99,
        image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "dinner",
        rating: 4.6,
        deliveryTime: "30-35 min",
        calories: "420 cal",
        tags: ["vegetarian", "creamy"]
    },
    {
        id: 36,
        name: "Chicken Curry",
        description: "Chicken in coconut curry with basmati rice and naan",
        price: 18.99,
        image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "dinner",
        rating: 4.8,
        deliveryTime: "30-35 min",
        calories: "580 cal",
        tags: ["spicy", "indian"]
    },
    {
        id: 37,
        name: "Beef Wellington",
        description: "Beef tenderloin wrapped in puff pastry with mushroom duxelles",
        price: 34.99,
        image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "dinner",
        rating: 4.9,
        deliveryTime: "40-45 min",
        calories: "880 cal",
        tags: ["premium", "british"]
    },
    {
        id: 38,
        name: "Vegetable Paella",
        description: "Spanish rice with saffron, vegetables, and herbs",
        price: 19.99,
        image: "https://images.unsplash.com/photo-1532634922-8fe0b757fb13?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "dinner",
        rating: 4.7,
        deliveryTime: "35-40 min",
        calories: "520 cal",
        tags: ["vegan", "spanish"]
    },
    {
        id: 39,
        name: "Duck Confit",
        description: "Slow-cooked duck leg with roasted potatoes and red cabbage",
        price: 27.99,
        image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "dinner",
        rating: 4.8,
        deliveryTime: "30-35 min",
        calories: "720 cal",
        tags: ["french", "premium"]
    },
    {
        id: 40,
        name: "Stuffed Bell Peppers",
        description: "Bell peppers stuffed with rice, beans, and cheese",
        price: 15.99,
        image: "https://images.unsplash.com/photo-1598214886806-c87b84b7078b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "dinner",
        rating: 4.5,
        deliveryTime: "30-35 min",
        calories: "380 cal",
        tags: ["vegetarian", "healthy"]
    },

    // Desserts (10)
    {
        id: 41,
        name: "Chocolate Lava Cake",
        description: "Warm chocolate cake with molten center, served with vanilla ice cream",
        price: 8.99,
        image: "https://images.unsplash.com/photo-1624353365286-3f8d62dadadf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "dessert",
        rating: 4.9,
        deliveryTime: "15-20 min",
        calories: "480 cal",
        tags: ["chocolate", "warm"]
    },
    {
        id: 42,
        name: "New York Cheesecake",
        description: "Creamy cheesecake with strawberry compote",
        price: 7.99,
        image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "dessert",
        rating: 4.8,
        deliveryTime: "10-15 min",
        calories: "420 cal",
        tags: ["classic", "creamy"]
    },
    {
        id: 43,
        name: "Tiramisu",
        description: "Italian dessert with coffee-soaked ladyfingers and mascarpone",
        price: 8.49,
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "dessert",
        rating: 4.9,
        deliveryTime: "10-15 min",
        calories: "380 cal",
        tags: ["italian", "coffee"]
    },
    {
        id: 44,
        name: "Apple Pie",
        description: "Homemade apple pie with cinnamon and vanilla ice cream",
        price: 6.99,
        image: "https://images.unsplash.com/photo-1562007908-859b4ba9a1a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "dessert",
        rating: 4.7,
        deliveryTime: "15-20 min",
        calories: "320 cal",
        tags: ["american", "classic"]
    },
    {
        id: 45,
        name: "Crème Brûlée",
        description: "Vanilla custard with caramelized sugar top",
        price: 7.99,
        image: "https://images.unsplash.com/photo-1563379091339-03246963d9d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "dessert",
        rating: 4.8,
        deliveryTime: "10-15 min",
        calories: "280 cal",
        tags: ["french", "creamy"]
    },
    {
        id: 46,
        name: "Chocolate Chip Cookies",
        description: "Freshly baked cookies with melting chocolate chips",
        price: 5.99,
        image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "dessert",
        rating: 4.6,
        deliveryTime: "5-10 min",
        calories: "180 cal",
        tags: ["classic", "cookies"]
    },
    {
        id: 47,
        name: "Berry Pavlova",
        description: "Meringue base with whipped cream and mixed berries",
        price: 8.99,
        image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "dessert",
        rating: 4.7,
        deliveryTime: "10-15 min",
        calories: "240 cal",
        tags: ["light", "fruity"]
    },
    {
        id: 48,
        name: "Brownie Sundae",
        description: "Warm brownie with ice cream, chocolate sauce, and nuts",
        price: 9.99,
        image: "https://images.unsplash.com/photo-1564355808539-22fda35db7aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "dessert",
        rating: 4.8,
        deliveryTime: "15-20 min",
        calories: "520 cal",
        tags: ["chocolate", "indulgent"]
    },
    {
        id: 49,
        name: "Mango Sticky Rice",
        description: "Sweet sticky rice with fresh mango and coconut milk",
        price: 6.99,
        image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "dessert",
        rating: 4.6,
        deliveryTime: "10-15 min",
        calories: "320 cal",
        tags: ["thai", "fruity"]
    },
    {
        id: 50,
        name: "Ice Cream Sampler",
        description: "Three scoops of premium ice cream with toppings",
        price: 8.49,
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "dessert",
        rating: 4.7,
        deliveryTime: "5-10 min",
        calories: "380 cal",
        tags: ["cold", "variety"]
    },

    // Drinks (10)
    {
        id: 51,
        name: "Fresh Orange Juice",
        description: "Freshly squeezed orange juice, no added sugar",
        price: 4.99,
        image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "drinks",
        rating: 4.7,
        deliveryTime: "5-10 min",
        calories: "120 cal",
        tags: ["fresh", "healthy"]
    },
    {
        id: 52,
        name: "Iced Matcha Latte",
        description: "Japanese matcha with milk and ice",
        price: 5.99,
        image: "https://images.unsplash.com/photo-1515825838458-f2a94b20105a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "drinks",
        rating: 4.8,
        deliveryTime: "5-10 min",
        calories: "80 cal",
        tags: ["healthy", "japanese"]
    },
    {
        id: 53,
        name: "Cold Brew Coffee",
        description: "Smooth cold brew coffee with optional milk",
        price: 4.49,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "drinks",
        rating: 4.6,
        deliveryTime: "5-10 min",
        calories: "5 cal",
        tags: ["caffeinated", "refreshing"]
    },
    {
        id: 54,
        name: "Berry Smoothie",
        description: "Mixed berries with yogurt and honey",
        price: 6.99,
        image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "drinks",
        rating: 4.7,
        deliveryTime: "5-10 min",
        calories: "180 cal",
        tags: ["healthy", "fruity"]
    },
    {
        id: 55,
        name: "Lemonade",
        description: "Freshly squeezed lemonade with mint",
        price: 3.99,
        image: "https://images.unsplash.com/photo-1621264968376-d1c6c1497e3a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "drinks",
        rating: 4.5,
        deliveryTime: "5-10 min",
        calories: "90 cal",
        tags: ["refreshing", "summer"]
    },
    {
        id: 56,
        name: "Hot Chocolate",
        description: "Rich hot chocolate with whipped cream",
        price: 4.99,
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "drinks",
        rating: 4.8,
        deliveryTime: "5-10 min",
        calories: "220 cal",
        tags: ["warm", "chocolate"]
    },
    {
        id: 57,
        name: "Green Detox Juice",
        description: "Kale, spinach, cucumber, and green apple juice",
        price: 6.49,
        image: "https://images.unsplash.com/photo-1502741338009-5b3f2a1d4b3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "drinks",
        rating: 4.6,
        deliveryTime: "5-10 min",
        calories: "60 cal",
        tags: ["healthy", "detox"]
    },
    {
        id: 58,
        name: "Chai Latte",
        description: "Spiced tea with steamed milk",
        price: 4.99,
        image: "https://images.unsplash.com/photo-1567396911896-88f3ce28d3a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "drinks",
        rating: 4.7,
        deliveryTime: "5-10 min",
        calories: "120 cal",
        tags: ["spiced", "warm"]
    },
    {
        id: 59,
        name: "Sparkling Water",
        description: "Natural sparkling water with lemon slice",
        price: 2.99,
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "drinks",
        rating: 4.4,
        deliveryTime: "5-10 min",
        calories: "0 cal",
        tags: ["refreshing", "zero-calorie"]
    },
    {
        id: 60,
        name: "Tropical Smoothie",
        description: "Mango, pineapple, and coconut milk smoothie",
        price: 6.99,
        image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "drinks",
        rating: 4.8,
        deliveryTime: "5-10 min",
        calories: "200 cal",
        tags: ["tropical", "creamy"]
    }
];

// Cart State
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentDisplayCount = 12; // Start with 12 items
const itemsPerLoad = 12;

// DOM Elements
const cartToggle = document.getElementById('cart-toggle');
const cartSidebar = document.getElementById('cart-sidebar');
const closeCart = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartSubtotal = document.getElementById('cart-subtotal');
const cartTotal = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');
const continueShopping = document.getElementById('continue-shopping');
const productsContainer = document.getElementById('products-container');
const categoryCards = document.querySelectorAll('.category-card');
const cartEmptyMessage = document.getElementById('cart-empty-message');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const loadMoreBtn = document.getElementById('load-more');
const addToCartDealBtns = document.querySelectorAll('.add-to-cart-deal');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    renderProducts('all');
    updateCart();
    setupEventListeners();
    startDealCountdown();
});

// Setup Event Listeners
function setupEventListeners() {
    // Cart Toggle
    cartToggle.addEventListener('click', () => {
        cartSidebar.classList.add('cart-sidebar-open');
        updateCart();
    });

    closeCart.addEventListener('click', () => {
        cartSidebar.classList.remove('cart-sidebar-open');
    });

    continueShopping.addEventListener('click', () => {
        cartSidebar.classList.remove('cart-sidebar-open');
    });

    // Mobile Menu
    mobileMenuBtn.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.toggle('hidden');
        mobileMenuBtn.innerHTML = isOpen ? 
            '<i class="fas fa-bars text-2xl"></i>' : 
            '<i class="fas fa-times text-2xl"></i>';
    });

    // Category Filter
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            // Remove active class from all cards
            categoryCards.forEach(c => {
                c.classList.remove('active');
                c.style.backgroundColor = '';
            });
            
            // Add active class to clicked card
            card.classList.add('active');
            const category = card.getAttribute('data-category');
            
            // Reset display count when filtering
            currentDisplayCount = 12;
            
            // Render filtered products
            renderProducts(category);
        });
    });

    // Load More
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', loadMoreProducts);
    }

    // Special Deals
    addToCartDealBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const dealId = this.getAttribute('data-deal-id');
            addDealToCart(dealId);
        });
    });

    // Close cart when clicking outside
    document.addEventListener('click', (e) => {
        if (!cartSidebar.contains(e.target) && !cartToggle.contains(e.target)) {
            cartSidebar.classList.remove('cart-sidebar-open');
        }
        if (!mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target) && !mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.add('hidden');
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars text-2xl"></i>';
        }
    });
}

// Render Products
function renderProducts(category = 'all') {
    productsContainer.innerHTML = '';
    
    const filteredProducts = category === 'all' 
        ? products.slice(0, currentDisplayCount)
        : products.filter(product => product.category === category).slice(0, currentDisplayCount);
    
    if (filteredProducts.length === 0) {
        productsContainer.innerHTML = `
            <div class="col-span-full text-center py-12">
                <i class="fas fa-utensils text-6xl mb-4 opacity-30" style="color: var(--secondary);"></i>
                <h3 class="text-xl font-semibold mb-2">No items found</h3>
                <p class="text-gray-600">Try selecting a different category</p>
            </div>
        `;
        return;
    }
    
    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card bg-white rounded-2xl overflow-hidden shadow-lg';
        
        // Generate stars HTML
        const stars = generateStars(product.rating);
        
        // Generate tags HTML
        const tags = product.tags.map(tag => `
            <span class="px-2 py-1 text-xs rounded-full" 
                  style="background-color: var(--light-blue); color: var(--secondary);">
                ${tag}
            </span>
        `).join('');
        
        productCard.innerHTML = `
            <div class="relative overflow-hidden">
                <img src="${product.image}" 
                     alt="${product.name}" 
                     class="product-image w-full h-48 object-cover">
                <div class="absolute top-4 right-4">
                    <span class="px-3 py-1 rounded-full text-white text-sm font-bold shadow-lg"
                          style="background-color: var(--primary);">
                        $${product.price.toFixed(2)}
                    </span>
                </div>
                ${product.calories ? `
                <div class="absolute bottom-4 left-4">
                    <span class="px-2 py-1 rounded-full text-white text-xs bg-black bg-opacity-50">
                        ${product.calories}
                    </span>
                </div>
                ` : ''}
            </div>
            
            <div class="p-6">
                <div class="flex justify-between items-start mb-2">
                    <h3 class="text-lg font-bold" style="color: var(--primary);">${product.name}</h3>
                    <div class="flex items-center">
                        ${stars}
                        <span class="text-sm text-gray-500 ml-1">(${product.rating})</span>
                    </div>
                </div>
                
                <p class="text-gray-600 text-sm mb-3">${product.description}</p>
                
                <div class="flex flex-wrap gap-1 mb-4">
                    ${tags}
                </div>
                
                <div class="flex justify-between items-center">
                    <div class="text-sm text-gray-500">
                        <i class="fas fa-clock mr-1"></i>
                        ${product.deliveryTime}
                    </div>
                    <button class="add-to-cart-btn px-4 py-2 rounded-lg font-semibold transition-all duration-300 hover:scale-105 shadow-md"
                            style="background-color: var(--primary); color: white;"
                            data-id="${product.id}">
                        <i class="fas fa-plus mr-2"></i>Add to Cart
                    </button>
                </div>
            </div>
        `;
        
        productsContainer.appendChild(productCard);
    });
    
    // Add event listeners to new add-to-cart buttons
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            addToCart(productId);
        });
    });
    
    // Update load more button visibility
    updateLoadMoreButton(category);
}

// Generate Stars
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star text-yellow-400"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt text-yellow-400"></i>';
    }
    
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star text-yellow-400"></i>';
    }
    
    return stars;
}

// Load More Products
function loadMoreProducts() {
    currentDisplayCount += itemsPerLoad;
    const activeCategory = document.querySelector('.category-card.active').getAttribute('data-category');
    renderProducts(activeCategory);
    
    // Smooth scroll to new items
    productsContainer.lastElementChild.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Update Load More Button
function updateLoadMoreButton(category) {
    if (!loadMoreBtn) return;
    
    const filteredProducts = category === 'all' 
        ? products 
        : products.filter(product => product.category === category);
    
    if (currentDisplayCount >= filteredProducts.length) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'inline-flex';
    }
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update cart UI
    updateCart();
    
    // Show notification
    showNotification(`${product.name} added to cart!`, 'success');
    
    // Open cart sidebar
    cartSidebar.classList.add('cart-sidebar-open');
}

// Add Deal to Cart
function addDealToCart(dealId) {
    let dealItems = [];
    
    switch(dealId) {
        case 'deal1':
            // Family Combo Pack
            dealItems = [
                { id: 5, name: "Pepperoni Pizza", price: 13.99, quantity: 2 },
                { id: 8, name: "Garlic Bread", price: 4.99, quantity: 1 },
                { id: 51, name: "Fresh Orange Juice", price: 4.99, quantity: 4 }
            ];
            break;
        case 'deal2':
            // Healthy Bowl Combo
            dealItems = [
                { id: 11, name: "Quinoa Salad Bowl", price: 12.99, quantity: 2 },
                { id: 52, name: "Green Detox Juice", price: 6.49, quantity: 2 }
            ];
            break;
        case 'deal3':
            // Dessert Duo
            dealItems = [
                { id: 41, name: "Chocolate Lava Cake", price: 8.99, quantity: 1 }
            ];
            break;
    }
    
    // Add deal items to cart
    dealItems.forEach(item => {
        const existingItem = cart.find(cartItem => cartItem.id === item.id);
        if (existingItem) {
            existingItem.quantity += item.quantity;
        } else {
            cart.push({
                ...products.find(p => p.id === item.id),
                quantity: item.quantity
            });
        }
    });
    
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update cart UI
    updateCart();
    
    // Show notification
    showNotification('Special deal added to cart!', 'success');
    
    // Open cart sidebar
    cartSidebar.classList.add('cart-sidebar-open');
}

// Update Cart
function updateCart() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartEmptyMessage.classList.remove('hidden');
        checkoutBtn.disabled = true;
        cartItemsContainer.innerHTML = `
            <div class="text-center py-12">
                <i class="fas fa-shopping-basket text-6xl mb-4 opacity-30" style="color: var(--secondary);"></i>
                <p class="text-gray-500">Your cart is empty</p>
            </div>
        `;
    } else {
        cartEmptyMessage.classList.add('hidden');
        checkoutBtn.disabled = false;
        
        cart.forEach((item, index) => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item mb-4 p-4 rounded-xl border';
            cartItem.style.borderColor = 'var(--accent)';
            cartItem.style.backgroundColor = 'rgba(255, 255, 255, 0.5)';
            
            cartItem.innerHTML = `
                <div class="flex items-start">
                    <img src="${item.image}" 
                         alt="${item.name}" 
                         class="w-20 h-20 rounded-xl object-cover mr-4">
                    
                    <div class="flex-1">
                        <div class="flex justify-between items-start mb-2">
                            <h4 class="font-semibold" style="color: var(--primary);">${item.name}</h4>
                            <button class="remove-item text-gray-400 hover:text-red-500 transition-colors duration-300"
                                    data-index="${index}">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                        
                        <p class="text-sm text-gray-600 mb-3">${item.description.substring(0, 60)}...</p>
                        
                        <div class="flex justify-between items-center">
                            <div class="flex items-center space-x-3">
                                <button class="decrease-qty w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-gray-100"
                                        data-index="${index}">
                                    <i class="fas fa-minus text-sm"></i>
                                </button>
                                <span class="font-semibold w-8 text-center">${item.quantity}</span>
                                <button class="increase-qty w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-gray-100"
                                        data-index="${index}">
                                    <i class="fas fa-plus text-sm"></i>
                                </button>
                            </div>
                            <div class="font-bold" style="color: var(--primary);">
                                $${(item.price * item.quantity).toFixed(2)}
                            </div>
                        </div>
                    </div>
                </div>
            `;
            
            cartItemsContainer.appendChild(cartItem);
        });
        
        // Add event listeners to cart item buttons
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                removeFromCart(index);
            });
        });
        
        document.querySelectorAll('.increase-qty').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                updateQuantity(index, 1);
            });
        });
        
        document.querySelectorAll('.decrease-qty').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                updateQuantity(index, -1);
            });
        });
    }
    
    // Update totals
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = 2.99;
    const total = subtotal + deliveryFee;
    
    cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    cartTotal.textContent = `$${total.toFixed(2)}`;
}

// Remove from Cart
function removeFromCart(index) {
    if (index >= 0 && index < cart.length) {
        const removedItem = cart[index];
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCart();
        showNotification(`${removedItem.name} removed from cart`, 'info');
    }
}

// Update Quantity
function updateQuantity(index, change) {
    if (index >= 0 && index < cart.length) {
        cart[index].quantity += change;
        
        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }
        
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCart();
    }
}

// Show Notification
function showNotification(message, type = 'success') {
    // Remove existing notifications
    document.querySelectorAll('.notification').forEach(notification => {
        notification.remove();
    });
    
    const notification = document.createElement('div');
    notification.className = 'notification';
    
    let bgColor = 'var(--primary)';
    if (type === 'error') bgColor = '#EF4444';
    if (type === 'info') bgColor = 'var(--secondary)';
    if (type === 'success') bgColor = 'var(--success)';
    
    notification.innerHTML = `
        <div class="flex items-center space-x-3 p-4 rounded-lg shadow-lg text-white" style="background-color: ${bgColor};">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 3000);
}

// Scroll Functions
function scrollToMenu() {
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
}

function scrollToCategories() {
    document.getElementById('categories').scrollIntoView({ behavior: 'smooth' });
}

// Deal Countdown Timer
function startDealCountdown() {
    const countdownElements = document.querySelectorAll('.deal-card .font-bold.text-lg');
    
    // Set initial time (12 hours from now)
    let timeLeft = 12 * 60 * 60; // 12 hours in seconds
    
    function updateCountdown() {
        timeLeft--;
        
        if (timeLeft <= 0) {
            timeLeft = 12 * 60 * 60; // Reset to 12 hours
        }
        
        const hours = Math.floor(timeLeft / 3600);
        const minutes = Math.floor((timeLeft % 3600) / 60);
        const seconds = timeLeft % 60;
        
        countdownElements.forEach(element => {
            element.textContent = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        });
    }
    
    // Update every second
    setInterval(updateCountdown, 1000);
    updateCountdown(); // Initial update
}

// Make functions globally available
window.scrollToMenu = scrollToMenu;
window.scrollToCategories = scrollToCategories;