import mongoose from "mongoose";

const repaymentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    settlement: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Settlement",
      required: true,
    },

    amount: {
      type: Number,
      required: [true, "Repayment amount is required"],
      min: [0.01, "Repayment amount must be greater than zero"],
    },

    account: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Account",
      required: true,
    },

    date: {
      type: Date,
      required: true,
      default: Date.now,
    },

    description: {
      type: String,
      trim: true,
      maxlength: 200,
      default: "",
    },
  },
  {
    timestamps: true,
  },
);

const Repayment = mongoose.model("Repayment", repaymentSchema);

export default Repayment;
