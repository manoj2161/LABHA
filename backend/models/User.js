import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: 2,
      maxlength: 50,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 8,
      select: false,
    },

    settings: {
      currency: {
        type: String,
        default: "INR",
      },

      theme: {
        type: String,
        enum: ["light", "dark", "system"],
        default: "system",
      },

      notifications: {
        budgetWarnings: {
          type: Boolean,
          default: true,
        },

        lowBalance: {
          type: Boolean,
          default: true,
        },

        dailySummary: {
          type: Boolean,
          default: true,
        },

        repaymentReminders: {
          type: Boolean,
          default: true,
        },

        recurringPayments: {
          type: Boolean,
          default: true,
        },
      },
    },
  },
  {
    timestamps: true,
  },
);

// Hash password before saving
userSchema.pre("save", async function () {
  if (!this.isModified("password")) {
    return;
  }

  this.password = await bcrypt.hash(this.password, 12);
});

// Compare entered password with stored hash
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model("User", userSchema);

export default User;
