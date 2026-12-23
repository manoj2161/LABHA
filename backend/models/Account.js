import mongoose from "mongoose";

const accountSchema = new mongoose.Schema(
  {
    // User who owns this account
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Account name
    name: {
      type: String,
      required: [true, "Account name is required"],
      trim: true,
      maxlength: 50,
    },

    // Account type
    type: {
      type: String,
      required: true,
      enum: ["cash", "bank", "upi", "wallet", "creditCard"],
    },

    // Balance when the account is first created
    openingBalance: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },

    // Credit card specific information
    creditLimit: {
      type: Number,
      min: 0,
      default: null,
    },

    billingCycleDay: {
      type: Number,
      min: 1,
      max: 31,
      default: null,
    },

    paymentDueDay: {
      type: Number,
      min: 1,
      max: 31,
      default: null,
    },

    lastFourDigits: {
      type: String,
      match: /^\d{4}$/,
      default: null,
    },

    // Account status
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

const Account = mongoose.model("Account", accountSchema);

export default Account;
