import { DeliveryConfig } from '@/types';

export const deliveryConfig: DeliveryConfig = {
  stateCharges: {
    'West Bengal': 130,
    'Odisha': 150,
    'Jharkhand': 150,
    'Bihar': 160,
    'Assam': 180,
    'Delhi': 170,
    'Maharashtra': 180,
    'Karnataka': 190,
    'Tamil Nadu': 190,
    'Uttar Pradesh': 160,
    'Madhya Pradesh': 170,
    'Rajasthan': 175,
    'Gujarat': 175,
    'Telangana': 185,
    'Andhra Pradesh': 185,
    'Kerala': 195,
    'Punjab': 165,
    'Haryana': 165,
    'Chhattisgarh': 160,
    'Uttarakhand': 170,
    'Himachal Pradesh': 180,
    'Goa': 180,
    'Tripura': 190,
    'Meghalaya': 195,
    'Manipur': 200,
    'Nagaland': 200,
    'Mizoram': 200,
    'Arunachal Pradesh': 210,
    'Sikkim': 190,
    'Jammu and Kashmir': 210,
    'Ladakh': 250,
    'Puducherry': 185,
    'Chandigarh': 165,
    'Andaman and Nicobar Islands': 300,
    'Dadra and Nagar Haveli and Daman and Diu': 180,
    'Lakshadweep': 350,
  },
  freeDeliveryThreshold: null,
  serviceableStates: [],
  defaultCharge: null,
  isDeliveryAvailable: true,
};

/** Helper to get all serviceable states sorted alphabetically */
export const getServiceableStates = (): string[] =>
  Object.keys(deliveryConfig.stateCharges).sort();

/** Helper to get delivery charge for a state, returns null if not serviceable */
export const getDeliveryCharge = (state: string): number | null => {
  return deliveryConfig.stateCharges[state] ?? null;
};
