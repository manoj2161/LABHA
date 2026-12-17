import Settlement from "../models/Settlement.js";

// Calculate remaining settlement amount
const getSettlementBalance = async (settlementId, userId) => {
  try {
    const settlement = await Settlement.findOne({
      _id: settlementId,
      user: userId,
      isActive: true,
    });

    if (!settlement) {
      return null;
    }

    const remainingAmount = settlement.amount - settlement.paidAmount;

    return {
      settlementId: settlement._id,
      person: settlement.person,
      type: settlement.type,
      totalAmount: settlement.amount,
      paidAmount: settlement.paidAmount,
      remainingAmount,
      status: settlement.status,
    };
  } catch (error) {
    console.error("Calculating settlement balance error:", error);
    throw error;
  }
};

export default getSettlementBalance;
