require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const MenuItem = require('./models/MenuItem');
const Coupon = require('./models/Coupon');

const menuItems = [
  // Lunch
  { name: 'Thakali Khana Set', description: 'Traditional Thakali set with dal, bhat, tarkari, achar, and ghee', price: 180, category: 'Lunch', preparationTime: 15, available: true },
  { name: 'Dal Bhat Tarkari', description: 'Classic Nepali dal bhat with seasonal vegetables', price: 120, category: 'Lunch', preparationTime: 12, available: true },
  { name: 'Chicken Curry Set', description: 'Spicy chicken curry with steamed rice and salad', price: 160, category: 'Lunch', preparationTime: 18, available: true },
  { name: 'Mutton Curry Set', description: 'Slow-cooked mutton curry with rice and pickles', price: 200, category: 'Lunch', preparationTime: 20, available: true },
  { name: 'Veg Thali', description: 'Full vegetarian thali with 4 sabzi, dal, rice, roti', price: 100, category: 'Lunch', preparationTime: 10, available: true },

  // Breakfast
  { name: 'Sel Roti with Achar', description: 'Traditional Nepali ring-shaped rice bread with tomato achar', price: 60, category: 'Breakfast', preparationTime: 8, available: true },
  { name: 'Chiura Tarkari', description: 'Beaten rice with spiced potato curry — a Nepali classic', price: 70, category: 'Breakfast', preparationTime: 7, available: true },
  { name: 'Aloo Paratha', description: 'Stuffed flatbread with spiced potato filling and butter', price: 80, category: 'Breakfast', preparationTime: 10, available: true },
  { name: 'Bread Omelette', description: 'Fluffy egg omelette with toasted bread and chutney', price: 60, category: 'Breakfast', preparationTime: 8, available: true },
  { name: 'Poha', description: 'Flattened rice with mustard seeds, curry leaves, and peanuts', price: 50, category: 'Breakfast', preparationTime: 6, available: true },

  // Snacks
  { name: 'Steam Momo (8 pcs)', description: 'Handmade dumplings with minced chicken and spices', price: 80, category: 'Snacks', preparationTime: 12, available: true },
  { name: 'Fried Momo (8 pcs)', description: 'Crispy fried dumplings with spicy tomato chutney', price: 90, category: 'Snacks', preparationTime: 15, available: true },
  { name: 'Chowmein', description: 'Stir-fried noodles with vegetables and Nepali spices', price: 70, category: 'Snacks', preparationTime: 10, available: true },
  { name: 'Samosa (2 pcs)', description: 'Crispy pastry filled with spiced potatoes and peas', price: 30, category: 'Snacks', preparationTime: 5, available: true },
  { name: 'Pakoda Platter', description: 'Mixed vegetable fritters with mint chutney', price: 60, category: 'Snacks', preparationTime: 8, available: true },
  { name: 'Chatpate', description: 'Spicy puffed rice with vegetables, lemon, and spices', price: 40, category: 'Snacks', preparationTime: 3, available: true },

  // Drinks
  { name: 'Masala Chiya', description: 'Nepali spiced milk tea with ginger, cardamom, and cinnamon', price: 25, category: 'Drinks', preparationTime: 5, available: true },
  { name: 'Black Tea', description: 'Strong Nepali black tea — the classic canteen staple', price: 15, category: 'Drinks', preparationTime: 3, available: true },
  { name: 'Lassi (Sweet)', description: 'Chilled yogurt drink with sugar and cardamom', price: 40, category: 'Drinks', preparationTime: 4, available: true },
  { name: 'Nimbu Pani', description: 'Fresh lemon water with black salt and cumin', price: 30, category: 'Drinks', preparationTime: 3, available: true },
  { name: 'Cold Coffee', description: 'Chilled coffee with milk and ice cream', price: 60, category: 'Drinks', preparationTime: 5, available: true },

  // Dinner
  { name: 'Kwati Soup', description: 'Traditional Nepali mixed bean soup — rich and nutritious', price: 90, category: 'Dinner', preparationTime: 15, available: true },
  { name: 'Dhido with Gundruk', description: 'Traditional buckwheat porridge with fermented leafy greens', price: 110, category: 'Dinner', preparationTime: 12, available: true },
  { name: 'Egg Curry Set', description: 'Boiled egg curry with rice and seasonal vegetables', price: 130, category: 'Dinner', preparationTime: 12, available: true },

  // Desserts
  { name: 'Kheer', description: 'Creamy rice pudding with cardamom, saffron, and dry fruits', price: 50, category: 'Desserts', preparationTime: 5, available: true },
  { name: 'Juju Dhau', description: 'Famous Bhaktapur king curd — thick, creamy, and sweet', price: 60, category: 'Desserts', preparationTime: 3, available: true },
  { name: 'Yomari', description: 'Traditional Newari rice flour dumpling with molasses filling', price: 70, category: 'Desserts', preparationTime: 8, available: true },
];

const coupons = [
  { code: 'NAMASTE10', discountPercent: 10, maxUses: 200, active: true },
  { code: 'DASHAIN20', discountPercent: 20, maxUses: 100, active: true },
  { code: 'TIHAR15',   discountPercent: 15, maxUses: 150, active: true },
  { code: 'NEWUSER30', discountPercent: 30, maxUses: 50,  active: true },
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  // Clear existing
  await Promise.all([User.deleteMany(), MenuItem.deleteMany(), Coupon.deleteMany()]);
  console.log('Cleared existing data');

  // Create admin
  await User.create({
    name: 'Admin',
    email: 'admin@thakalibite.com',
    password: 'admin123',
    role: 'admin',
    phone: '+977 9800000000'
  });
  console.log('✅ Admin created: admin@thakalibite.com / admin123');

  // Create demo user
  await User.create({
    name: 'Ram Bahadur',
    email: 'ram@example.com',
    password: 'user123',
    role: 'user',
    phone: '+977 9811111111'
  });
  console.log('✅ Demo user created: ram@example.com / user123');

  // Create menu items
  await MenuItem.insertMany(menuItems);
  console.log(`✅ ${menuItems.length} menu items created`);

  // Create coupons
  await Coupon.insertMany(coupons);
  console.log(`✅ ${coupons.length} coupons created: NAMASTE10, DASHAIN20, TIHAR15, NEWUSER30`);

  console.log('\n🎉 Seed complete! ThakaliBite is ready 🇳🇵🍛');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
