import React from "react";
import { 
  Coffee, Pizza, IceCream, Wine, 
  Utensils, Beef, Soup, GlassWater 
} from "lucide-react";

export const categories = [
  { id: 'traditional', name: 'Traditional', icon: <Utensils size={18} /> },
  { id: 'breakfast', name: 'Breakfast', icon: <Coffee size={18} /> },
  { id: 'meat', name: 'Meat Lovers', icon: <Beef size={18} /> },
  { id: 'fastfood', name: 'Fast Food', icon: <Pizza size={18} /> },
  { id: 'dessert', name: 'Desserts', icon: <IceCream size={18} /> },
  { id: 'drinks', name: 'Drinks', icon: <Wine size={18} /> },
];

export const menuItems = [
  // --- TRADITIONAL ---
  { id: 1, name: "Special Doro Wat", description: "The king of Ethiopian stews. Chicken simmered in berbere, served with 2 eggs.", price: 1200, category: "traditional", image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84" },
  { id: 2, name: "Beyaynetu (Special)", description: "12+ varieties of vegan stews including Shiro, Misir, and Gomen.", price: 550, category: "traditional", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd" },
  { id: 3, name: "Bozena Shiro", description: "Powdered chickpeas cooked with dried beef (Quanta) and spiced butter.", price: 480, category: "traditional", image: "https://images.unsplash.com/photo-1589118949245-7d38baf380d6" },
  { id: 4, name: "Gomen Be Siga", description: "Collard greens cooked with succulent beef cubes and garlic.", price: 650, category: "traditional", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd" },
  { id: 5, name: "Assa Gulash", description: "Fish cubes sautéed in a spicy berbere sauce with peppers.", price: 720, category: "traditional", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2" },
  { id: 6, name: "Kitfo Special", description: "Minced raw beef marinated in Mitmita and Niter Kibbeh. Served with Ayibe.", price: 950, category: "meat", image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b" },
  { id: 7, name: "Tibs (Shekla)", description: "Sizzling beef tibs served on a clay pot with rosemary and peppers.", price: 880, category: "meat", image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143" },
  { id: 8, name: "Chikina Tibs", description: "Tenderloin beef sautéed with onions, green chili, and tomatoes.", price: 820, category: "meat", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1" },

  // --- BREAKFAST ---
  { id: 9, name: "Special Ful Medames", description: "Fava beans mashed with oil, onions, chili, eggs, and yogurt.", price: 320, category: "breakfast", image: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea" },
  { id: 10, name: "Chechebsa (Kita Firfir)", description: "Shredded flatbread braised with berbere and niter kibbeh. Served with honey.", price: 380, category: "breakfast", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836" },
  { id: 11, name: "Enkulal Firfir", description: "Scrambled eggs with onions, tomatoes, and green peppers. Served with bread.", price: 290, category: "breakfast", image: "https://images.unsplash.com/photo-1525351484163-7529414344d8" },
  { id: 12, name: "Fatira with Honey", description: "Pancake-like pastry served with scrambled eggs and local honey.", price: 340, category: "breakfast", image: "https://images.unsplash.com/photo-1528279027-68f0d7fce9f1" },
  { id: 13, name: "Bula Genfo", description: "Traditional porridge made from false banana flour, served with spiced butter.", price: 420, category: "breakfast", image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1" },

  // --- FAST FOOD ---
  { id: 14, name: "Flora Special Pizza", description: "Beef, mushrooms, black olives, and double mozzarella.", price: 950, category: "fastfood", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591" },
  { id: 15, name: "Chicken Burger", description: "Crispy chicken breast, mayo, pickles, and handmade brioche bun.", price: 680, category: "fastfood", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd" },
  { id: 16, name: "Double Cheese Burger", description: "Two prime beef patties with cheddar and house sauce.", price: 850, category: "fastfood", image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add" },
  { id: 17, name: "Margherita Pizza", description: "Classic tomato sauce, fresh basil, and mozzarella cheese.", price: 650, category: "fastfood", image: "https://images.unsplash.com/photo-1574071318508-1cdbad80ad38" },
  { id: 18, name: "Club Sandwich", description: "Triple-layer sandwich with chicken, eggs, and bacon (beef).", price: 580, category: "fastfood", image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af" },
  { id: 19, name: "Penne Arrabbiata", description: "Spicy tomato sauce with garlic and chili flakes.", price: 520, category: "fastfood", image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8" },

  // --- DESSERTS ---
  { id: 20, name: "Chocolate Fondant", description: "Warm chocolate cake with a molten center, served with vanilla ice cream.", price: 450, category: "dessert", image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51" },
  { id: 21, name: "Cheesecake", description: "New York style cheesecake with strawberry coulis.", price: 380, category: "dessert", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad" },
  { id: 22, name: "Tiramisu", description: "Classic Italian dessert with coffee-soaked ladyfingers.", price: 420, category: "dessert", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9" },
  { id: 23, name: "Fruit Platter", description: "Seasonal fresh fruits from local markets.", price: 300, category: "dessert", image: "https://images.unsplash.com/photo-1526318896980-cf78c088247c" },

  // --- DRINKS ---
  { id: 24, name: "Macchiato", description: "Double shot espresso with steamed milk foam.", price: 85, category: "drinks", image: "https://images.unsplash.com/photo-1485808191679-5f63bb3fd2ec" },
  { id: 25, name: "Avocado Spris Juice", description: "Layered avocado, papaya, and mango juice with lime.", price: 180, category: "drinks", image: "https://images.unsplash.com/photo-1623065422902-30a2ad299dd4" },
  { id: 26, name: "Ethiopian Honey Wine (Tej)", description: "Traditional fermented honey wine.", price: 250, category: "drinks", image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3" },
  { id: 27, name: "St. George Beer", description: "Local premium lager.", price: 120, category: "drinks", image: "https://images.unsplash.com/photo-1535958636474-b021ee887b13" },
  { id: 28, name: "Iced Caramel Latte", description: "Cold espresso with caramel syrup and milk.", price: 210, category: "drinks", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735" },
  
  // Adding more to reach the 50 goal...
  { id: 29, name: "Quanta Firfir", description: "Dried beef jerky pieces sautéed with injera and berbere.", price: 550, category: "traditional", image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143" },
  { id: 30, name: "Minchet Abish", description: "Finely minced beef stew cooked with fenugreek.", price: 490, category: "traditional", image: "https://images.unsplash.com/photo-1589118949245-7d38baf380d6" },
  { id: 31, name: "Dulet", description: "Tripe, liver, and lean beef minced and sautéed with mitmita.", price: 580, category: "meat", image: "https://images.unsplash.com/photo-1544025162-d76694265947" },
  { id: 32, name: "Goden Tibs", description: "Ribs fried until crispy with onions and rosemary.", price: 920, category: "meat", image: "https://images.unsplash.com/photo-1544025162-d76694265947" },
  { id: 33, name: "Special Agelgil", description: "Traditional leather-wrapped basket with various stews.", price: 2500, category: "traditional", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd" },
  { id: 34, name: "Veggie Burger", description: "Lentil patty with avocado and tahini sauce.", price: 520, category: "fastfood", image: "https://images.unsplash.com/photo-1550547660-d9450f859349" },
  { id: 35, name: "Fish Chips", description: "Nile perch fillets fried in batter with tartar sauce.", price: 690, category: "fastfood", image: "https://images.unsplash.com/photo-1573313438588-fb30607633d0" },
  { id: 36, name: "Lasagna Bolognese", description: "Classic beef lasagna with bechamel sauce.", price: 780, category: "fastfood", image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3" },
  { id: 37, name: "Espresso", description: "Single shot of dark roasted Ethiopian highland coffee.", price: 65, category: "drinks", image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04" },
  { id: 38, name: "Fresh Lemonade", description: "Freshly squeezed lemons with mint.", price: 140, category: "drinks", image: "https://images.unsplash.com/photo-1523472721958-978152f4d69b" },
  { id: 39, name: "Mango Mousse", description: "Light and airy tropical mango dessert.", price: 320, category: "dessert", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb" },
  { id: 40, name: "Baklava", description: "Layered filo pastry with nuts and honey.", price: 280, category: "dessert", image: "https://images.unsplash.com/photo-1519676867240-f03562e64548" },
  { id: 41, name: "Pasta Carbonara", description: "Creamy sauce with beef bacon and parmesan.", price: 620, category: "fastfood", image: "https://images.unsplash.com/photo-1612874742237-6526221588e3" },
  { id: 42, name: "Yebeg Tibs", description: "Lamb cubes sautéed with onions and garlic.", price: 980, category: "meat", image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143" },
  { id: 43, name: "Derek Tibs", description: "Well-done, crispy fried beef ribs.", price: 890, category: "meat", image: "https://images.unsplash.com/photo-1544025162-d76694265947" },
  { id: 44, name: "Injera Fitfit", description: "Injera pieces soaked in a chilled spicy sauce.", price: 320, category: "traditional", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd" },
  { id: 45, name: "Hibiscus Tea", description: "Hot or cold herbal tea from dried hibiscus petals.", price: 110, category: "drinks", image: "https://images.unsplash.com/photo-1558160074-4d7d8bdf4256" },
  { id: 46, name: "Margarita Cocktail", description: "Tequila, lime juice, and triple sec.", price: 450, category: "drinks", image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b" },
  { id: 47, name: "Cappuccino", description: "Espresso with thick steamed milk foam.", price: 95, category: "drinks", image: "https://images.unsplash.com/photo-1534778101976-62847782c213" },
  { id: 48, name: "Ice Cream Scoop", description: "Vanilla, Chocolate, or Strawberry choice.", price: 150, category: "dessert", image: "https://images.unsplash.com/photo-1501443762994-82bd5dabb89a" },
  { id: 49, name: "Hawaiian Pizza", description: "Pineapple, beef ham, and cheese.", price: 880, category: "fastfood", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38" },
  { id: 50, name: "Lentil Soup", description: "Traditional spiced red lentil soup.", price: 280, category: "traditional", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd" },
];