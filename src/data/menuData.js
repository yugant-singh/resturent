
export const menuData = {
  starters: [
    {
      id: 1,
      name: "Paneer Tikka",
      category: "starters",
      price: 250,
      description: "Marinated cottage cheese grilled to perfection",
      image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400",
      rating: 4.5,
      isVeg: true
    },
    {
      id: 2,
      name: "Chicken Wings",
      category: "starters",
      price: 320,
      description: "Crispy chicken wings tossed in spicy sauce",
      image: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=400",
      rating: 4.7,
      isVeg: false
    },
    {
      id: 3,
      name: "Veg Spring Rolls",
      category: "starters",
      price: 180,
      description: "Crispy rolls filled with fresh vegetables",
      image: "https://images.unsplash.com/photo-1625398407796-82650a8c135f?w=400",
      rating: 4.2,
      isVeg: true
    }
  ],
  mainCourse: [
    {
      id: 4,
      name: "Butter Chicken",
      category: "mainCourse",
      price: 380,
      description: "Tender chicken in rich tomato and butter gravy",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400",
      rating: 4.8,
      isVeg: false
    },
    {
      id: 5,
      name: "Paneer Butter Masala",
      category: "mainCourse",
      price: 320,
      description: "Cottage cheese in creamy tomato gravy",
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400",
      rating: 4.5,
      isVeg: true
    }
  ],
  desserts: [
    {
      id: 6,
      name: "Gulab Jamun",
      category: "desserts",
      price: 120,
      description: "Soft milk dumplings in sweet syrup",
      image: "https://images.unsplash.com/photo-1589119908995-c6b8b1ab9ed5?w=400",
      rating: 4.6,
      isVeg: true
    }
  ]
};

// Helper function - Saare items ek array me
export const getAllItems = () => {
  return [
    ...menuData.starters,
    ...menuData.mainCourse,
    ...menuData.desserts
  ];
};