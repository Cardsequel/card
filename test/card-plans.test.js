const assert = require('node:assert/strict');
const test = require('node:test');
const {
  getCardPlanByType,
  getEligibleCardPlans,
  getUpgradeAmountCents
} = require('../utils/card-plans');

test('card plan lookup accepts the stored plan name without case sensitivity', () => {
  assert.equal(getCardPlanByType('rtp17 cash card').id, 'rtp17');
  assert.equal(getCardPlanByType('unknown card'), null);
});

test('only tiers above the current plan are eligible', () => {
  assert.deepEqual(
    getEligibleCardPlans(getCardPlanByType('RTP1 Cash Card')).map(plan => plan.id),
    ['rtp17', 'rtp21']
  );
  assert.deepEqual(getEligibleCardPlans(getCardPlanByType('rtp21')), []);
});

test('upgrade charge is the price difference and rejects same-tier or lower plans', () => {
  const rtp1 = getCardPlanByType('rtp1');
  const rtp17 = getCardPlanByType('rtp17');

  assert.equal(rtp17.priceCents, 119999);
  assert.equal(getUpgradeAmountCents(rtp1, rtp17), 40000);
  assert.equal(getUpgradeAmountCents(rtp17, rtp1), null);
  assert.equal(getUpgradeAmountCents(rtp1, rtp1), null);
});
