import { describe, it, expect } from 'vitest';
import { customerDetailsSchema } from '@/lib/validators';

describe('Customer Details & Checkout Validation', () => {
  const validData = {
    fullName: 'Rahul Sharma',
    phone: '9876543210',
    address: 'Flat 402, Sunshine Apartments, Main Road',
    state: 'West Bengal',
    city: 'Kolkata',
    pincode: '700001',
  };

  it('accepts completely valid Indian customer details', () => {
    const result = customerDetailsSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  describe('Phone Number Validation', () => {
    it('accepts valid 10-digit Indian numbers starting with 6, 7, 8, 9', () => {
      ['9876543210', '8765432109', '7654321098', '6543210987'].forEach((num) => {
        const res = customerDetailsSchema.safeParse({ ...validData, phone: num });
        expect(res.success).toBe(true);
      });
    });

    it('rejects phone numbers with fewer than 10 digits', () => {
      const res = customerDetailsSchema.safeParse({ ...validData, phone: '987654321' });
      expect(res.success).toBe(false);
    });

    it('rejects phone numbers with more than 10 digits', () => {
      const res = customerDetailsSchema.safeParse({ ...validData, phone: '98765432100' });
      expect(res.success).toBe(false);
    });

    it('rejects numbers starting with invalid digits (0-5)', () => {
      ['0987654321', '1234567890', '5987654321'].forEach((num) => {
        const res = customerDetailsSchema.safeParse({ ...validData, phone: num });
        expect(res.success).toBe(false);
      });
    });

    it('rejects non-numeric characters', () => {
      const res = customerDetailsSchema.safeParse({ ...validData, phone: '98765abcde' });
      expect(res.success).toBe(false);
    });
  });

  describe('PIN Code Validation', () => {
    it('accepts valid 6-digit Indian PIN codes', () => {
      ['700001', '721422', '110001', '560001', '400001'].forEach((pin) => {
        const res = customerDetailsSchema.safeParse({ ...validData, pincode: pin });
        expect(res.success).toBe(true);
      });
    });

    it('rejects PIN codes starting with 0', () => {
      const res = customerDetailsSchema.safeParse({ ...validData, pincode: '012345' });
      expect(res.success).toBe(false);
    });

    it('rejects PIN codes with fewer or more than 6 digits', () => {
      expect(customerDetailsSchema.safeParse({ ...validData, pincode: '70000' }).success).toBe(false);
      expect(customerDetailsSchema.safeParse({ ...validData, pincode: '7000001' }).success).toBe(false);
    });
  });

  describe('Required Fields & Minimum Lengths', () => {
    it('rejects empty or single character names', () => {
      expect(customerDetailsSchema.safeParse({ ...validData, fullName: '' }).success).toBe(false);
      expect(customerDetailsSchema.safeParse({ ...validData, fullName: 'A' }).success).toBe(false);
    });

    it('rejects addresses under 10 characters', () => {
      expect(customerDetailsSchema.safeParse({ ...validData, address: 'Road 5' }).success).toBe(false);
    });

    it('rejects empty city or state', () => {
      expect(customerDetailsSchema.safeParse({ ...validData, city: '' }).success).toBe(false);
      expect(customerDetailsSchema.safeParse({ ...validData, state: '' }).success).toBe(false);
    });
  });
});
