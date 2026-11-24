'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import { CustomerDetails } from '@/types';

// ---------------------------------------------------------------------------
// Context interface
// ---------------------------------------------------------------------------

interface CheckoutContextValue {
  customerDetails: CustomerDetails | null;
  setCustomerDetails: (details: CustomerDetails) => void;
  policyAccepted: boolean;
  setPolicyAccepted: (accepted: boolean) => void;
  resetCheckout: () => void;
}

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

const CheckoutContext = createContext<CheckoutContextValue | undefined>(
  undefined,
);

// ---------------------------------------------------------------------------
// Provider
// ---------------------------------------------------------------------------

export function CheckoutProvider({ children }: { children: React.ReactNode }) {
  const [customerDetails, setCustomerDetailsState] =
    useState<CustomerDetails | null>(null);
  const [policyAccepted, setPolicyAcceptedState] = useState<boolean>(false);

  const setCustomerDetails = useCallback((details: CustomerDetails) => {
    setCustomerDetailsState(details);
  }, []);

  const setPolicyAccepted = useCallback((accepted: boolean) => {
    setPolicyAcceptedState(accepted);
  }, []);

  const resetCheckout = useCallback(() => {
    setCustomerDetailsState(null);
    setPolicyAcceptedState(false);
  }, []);

  const value: CheckoutContextValue = {
    customerDetails,
    setCustomerDetails,
    policyAccepted,
    setPolicyAccepted,
    resetCheckout,
  };

  return (
    <CheckoutContext.Provider value={value}>
      {children}
    </CheckoutContext.Provider>
  );
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

export function useCheckout(): CheckoutContextValue {
  const context = useContext(CheckoutContext);
  if (context === undefined) {
    throw new Error('useCheckout must be used within a CheckoutProvider');
  }
  return context;
}
