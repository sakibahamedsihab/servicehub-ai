export interface SlotStatus {
  time: string;
  available: boolean;
}

/**
 * Generates availability status for each of the vendor's slots
 * by checking them against currently booked slots.
 */
export function generateSlots(
  vendorSlots: string[],
  bookedSlots: string[]
): SlotStatus[] {
  const bookedSet = new Set(bookedSlots);
  return vendorSlots.map((slot) => ({
    time: slot,
    available: !bookedSet.has(slot),
  }));
}
