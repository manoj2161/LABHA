import Category from "../models/Category.js";
import User from "../models/User.js";

// Increment this whenever new default categories or subcategories are added.
export const DEFAULT_CATEGORIES_VERSION = 1;

const defaultCategories = {
  expense: [
    {
      name: "Food & Dining",
      subcategories: [
        "Groceries",
        "Vegetables",
        "Fruits",
        "Dairy",
        "Restaurant",
        "Takeaway",
        "Snacks",
        "Tea & Coffee",
      ],
    },
    {
      name: "Transportation",
      subcategories: [
        "Auto",
        "Taxi / Cab",
        "Bus",
        "Train",
        "Metro",
        "Fuel",
        "Parking",
        "Vehicle Maintenance",
      ],
    },
    {
      name: "Shopping",
      subcategories: [
        "Clothing",
        "Shoes",
        "Electronics",
        "Accessories",
        "Household Items",
      ],
    },
    {
      name: "Bills & Utilities",
      subcategories: [
        "Electricity",
        "Water",
        "Gas",
        "Mobile Recharge",
        "Internet",
        "Rent",
      ],
    },
    {
      name: "Health & Medical",
      subcategories: [
        "Medicines",
        "Doctor",
        "Hospital",
        "Dental",
        "Medical Tests",
        "Health Insurance",
      ],
    },
    {
      name: "Personal Care",
      subcategories: ["Haircut", "Skincare", "Toiletries", "Grooming"],
    },
    {
      name: "Entertainment",
      subcategories: ["Movies", "Games", "Events", "Subscriptions", "Hobbies"],
    },
    {
      name: "Education",
      subcategories: ["Courses", "Books", "Stationery", "Tuition", "Exam Fees"],
    },
    {
      name: "Home & Living",
      subcategories: [
        "Furniture",
        "Appliances",
        "Repairs",
        "Cleaning",
        "Household Supplies",
      ],
    },
    {
      name: "Travel",
      subcategories: [
        "Flights",
        "Hotels",
        "Accommodation",
        "Travel Food",
        "Local Transport",
        "Activities",
      ],
    },
    {
      name: "Financial Expenses",
      subcategories: [
        "Bank Charges",
        "Credit Card Fees",
        "Credit Card Interest",
        "Loan Interest",
      ],
    },
    {
      name: "Family & Personal",
      subcategories: [
        "Gifts",
        "Donations",
        "Family Expenses",
        "Personal Transfers",
      ],
    },
    {
      name: "Other",
      subcategories: ["Miscellaneous"],
    },
  ],

  income: [
    {
      name: "Salary",
      subcategories: ["Monthly Salary", "Bonus", "Incentives"],
    },
    {
      name: "Business",
      subcategories: ["Business Profit", "Freelance", "Consulting"],
    },
    {
      name: "Investments",
      subcategories: ["Interest", "Dividends", "Investment Returns"],
    },
    {
      name: "Other Income",
      subcategories: [
        "Cashback",
        "Refund",
        "Gift Received",
        "Rental Income",
        "Miscellaneous Income",
      ],
    },
  ],
};

// Sync default categories for a user
const createDefaultCategories = async (userId) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new Error("User not found while syncing default categories");
  }

  // Already synced with the current version
  if (user.defaultCategoriesVersion >= DEFAULT_CATEGORIES_VERSION) {
    return false;
  }

  for (const [type, categories] of Object.entries(defaultCategories)) {
    for (const categoryData of categories) {
      // Find or create parent category
      let parentCategory = await Category.findOne({
        user: userId,
        name: categoryData.name,
        type,
        parent: null,
      });

      if (!parentCategory) {
        parentCategory = await Category.create({
          user: userId,
          name: categoryData.name,
          type,
          parent: null,
        });
      }

      // Find or create missing subcategories
      for (const subcategoryName of categoryData.subcategories) {
        const existingSubcategory = await Category.findOne({
          user: userId,
          name: subcategoryName,
          type,
          parent: parentCategory._id,
        });

        if (!existingSubcategory) {
          await Category.create({
            user: userId,
            name: subcategoryName,
            type,
            parent: parentCategory._id,
          });
        }
      }
    }
  }

  // Update version only after successful syncing
  user.defaultCategoriesVersion = DEFAULT_CATEGORIES_VERSION;
  await user.save();

  return true;
};

export default createDefaultCategories;
