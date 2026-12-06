const cardPlans = Object.freeze([
  Object.freeze({ id: 'rtp1', name: 'RTP1 Cash Card', priceCents: 79999, rank: 1 }),
  Object.freeze({ id: 'rtp17', name: 'RTP17 Cash Card', priceCents: 111999, rank: 2 }),
  Object.freeze({ id: 'rtp21', name: 'RTP21 Cash Card', priceCents: 159999, rank: 3 })
]);

function getCardPlanById(id) {
  return cardPlans.find(plan => plan.id === id) || null;
}

function getCardPlanByType(type) {
  if (typeof type !== 'string') {
    return null;
  }

  const normalizedType = type.trim().toLowerCase();
  return cardPlans.find(plan =>
    plan.id === normalizedType || plan.name.toLowerCase() === normalizedType
  ) || null;
}

function getEligibleCardPlans(currentPlan) {
  return currentPlan
    ? cardPlans.filter(plan => plan.rank > currentPlan.rank)
    : [];
}

function getUpgradeAmountCents(currentPlan, targetPlan) {
  if (!currentPlan || !targetPlan || targetPlan.rank <= currentPlan.rank) {
    return null;
  }

  return targetPlan.priceCents - currentPlan.priceCents;
}

function formatCardPrice(priceCents) {
  return (priceCents / 100).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

module.exports = {
  cardPlans,
  getCardPlanById,
  getCardPlanByType,
  getEligibleCardPlans,
  getUpgradeAmountCents,
  formatCardPrice
};
