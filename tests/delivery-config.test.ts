import { describe, it, expect } from 'vitest';
import {
  deliveryConfig,
  getServiceableStates,
  getDeliveryCharge,
} from '@/data/delivery-config';

describe('Delivery Charge Matrix', () => {
  it('West Bengal delivery charge must be configured to ₹130 as required', () => {
    expect(getDeliveryCharge('West Bengal')).toBe(130);
  });

  it('provides delivery charges for all major Indian states', () => {
    expect(getDeliveryCharge('Maharashtra')).toBeGreaterThan(0);
    expect(getDeliveryCharge('Delhi')).toBeGreaterThan(0);
    expect(getDeliveryCharge('Karnataka')).toBeGreaterThan(0);
    expect(getDeliveryCharge('Tamil Nadu')).toBeGreaterThan(0);
  });

  it('returns null for unconfigured or unknown regions', () => {
    expect(getDeliveryCharge('Unknown State XYZ')).toBeNull();
    expect(getDeliveryCharge('')).toBeNull();
  });

  it('serviceable states list is sorted alphabetically', () => {
    const states = getServiceableStates();
    expect(states.length).toBeGreaterThanOrEqual(28);
    const sorted = [...states].sort();
    expect(states).toEqual(sorted);
  });

  it('does not silently assume free delivery when charge is missing', () => {
    expect(deliveryConfig.freeDeliveryThreshold).toBeNull();
  });
});
