import mongoose from "mongoose";

const settlementSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    person: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Person",
      required: true,
    },

    type: {
      type: String,
      required: true,
      enum: ["lent", "borrowed"],
    },

    amount: {
      type: Number,
      required: [true, "Settlement amount is required"],
      min: [0.01, "Amount must be greater than zero"],
    },

    paidAmount: {
      type: Number,
      default: 0,
      min: 0,
    },

    account: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Account",
      required: true,
    },

    description: {
      type: String,
      trim: true,
      maxlength: 200,
      default: "",
    },

    date: {
      type: Date,
      required: true,
      default: Date.now,
    },

    dueDate: {
      type: Date,
      default: null,
    },

    status: {
      type: String,
      enum: ["pending", "partial", "settled"],
      default: "pending",
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

const Settlement = mongoose.model("Settlement", settlementSchema);

export default Settlement;
