export interface BusinessConfig {
  name: string;
  marathiName: string;
  branch: string;
  city: string;
  category: string;
  address: string;
  shortAddress: string;
  tagline: string;
  rating: {
    value: number;
    reviewCount: number;
    source: string;
  };
  priceRange: string;
  openingHoursNote: string;
  verifiedServices: string[];
  /** Additional attributes shown in Page 7 of the supplied PDF; confirm against the live Monginis store before publishing. */
  referenceAmenities: {
    serviceOptions: string[];
    offerings: string[];
    planning: string[];
    payments: string[];
    parking: string[];
    ownership: string;
  };
  googleMapsUrl: string;
  /** Editable placeholders — only displayed as live links when populated with verified details. */
  phone: string | null;
  whatsapp: string | null;
  email: string | null;
  socialLinks: {
    instagram: string | null;
    facebook: string | null;
  };
}

export const BUSINESS: BusinessConfig = {
  name: 'Monginis Cake Shop',
  marathiName: 'मंगिनिस केक शॉप',
  branch: 'Rajarampuri',
  city: 'Kolhapur',
  category: 'Cake shop',
  address:
    'No 1787, 1st Ln, near Janta Bazaar, E Ward, Mahalaxminagar, Rajarampuri, Kolhapur, Maharashtra 416008',
  shortAddress: 'No 1787, 1st Ln, near Janta Bazaar, Rajarampuri, Kolhapur 416008',
  tagline: 'A Party Without Monginis Cake Is Just a Meeting.',
  rating: {
    value: 4.4,
    reviewCount: 172,
    source: 'Google Maps listing',
  },
  priceRange: '₹200–400 per person',
  openingHoursNote: 'Opens 10 AM Sun (confirm daily hours at the store)',
  verifiedServices: ['Takeaway', 'Delivery'],
  referenceAmenities: {
    serviceOptions: ['Kerbside pickup', 'Delivery', 'On-site services', 'Takeaway', 'Dine-in'],
    offerings: ['Coffee'],
    planning: ['Quick visit'],
    payments: ['Credit cards', 'Debit cards', 'NFC mobile payments'],
    parking: ['Free street parking'],
    ownership: 'Identifies as women-owned (per supplied reference PDF)',
  },
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Monginis+Cake+Shop+No+1787+1st+Ln+near+Janta+Bazaar+Rajarampuri+Kolhapur+Maharashtra+416008',
  phone: null,
  whatsapp: null,
  email: null,
  socialLinks: {
    instagram: null,
    facebook: null,
  },
};
