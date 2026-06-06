// All dummy data — 12 hardcoded products.
// Each product uses a soft gradient placeholder instead of a real image.

export const products = [
  {
    id: 1,
    name: 'Rosehip Renewal Serum',
    category: 'Serums',
    price: 48,
    gradient: 'linear-gradient(135deg, #F6ECE0 0%, #EDDBC8 100%)',
    bestseller: true,
  },
  {
    id: 2,
    name: 'Hyaluronic Dew Drops',
    category: 'Serums',
    price: 52,
    gradient: 'linear-gradient(135deg, #EAF1E8 0%, #C9DDC4 100%)',
    bestseller: true,
  },
  {
    id: 3,
    name: 'Calendula Day Cream',
    category: 'Moisturisers',
    price: 44,
    gradient: 'linear-gradient(135deg, #FBF1E7 0%, #F0D9BE 100%)',
    bestseller: false,
  },
  {
    id: 4,
    name: 'Overnight Repair Balm',
    category: 'Moisturisers',
    price: 56,
    gradient: 'linear-gradient(135deg, #EFE7DD 0%, #D8C2A8 100%)',
    bestseller: true,
  },
  {
    id: 5,
    name: 'Marula Glow Oil',
    category: 'Oils',
    price: 62,
    gradient: 'linear-gradient(135deg, #FAEAD3 0%, #E6C58E 100%)',
    bestseller: true,
  },
  {
    id: 6,
    name: 'Jojoba Balancing Oil',
    category: 'Oils',
    price: 50,
    gradient: 'linear-gradient(135deg, #F3EEDC 0%, #D9CE9E 100%)',
    bestseller: false,
  },
  {
    id: 7,
    name: 'Soothing Ritual Set',
    category: 'Sets',
    price: 120,
    gradient: 'linear-gradient(135deg, #F1ECE6 0%, #D5C3B0 100%)',
    bestseller: true,
  },
  {
    id: 8,
    name: 'Botanical Starter Kit',
    category: 'Sets',
    price: 98,
    gradient: 'linear-gradient(135deg, #EDF1EA 0%, #BFD3B7 100%)',
    bestseller: false,
  },
  {
    id: 9,
    name: 'Vitamin C Bright Serum',
    category: 'Serums',
    price: 54,
    gradient: 'linear-gradient(135deg, #FDF1DE 0%, #F2CE94 100%)',
    bestseller: true,
  },
  {
    id: 10,
    name: 'Aloe Recovery Gel',
    category: 'Moisturisers',
    price: 38,
    gradient: 'linear-gradient(135deg, #E9F2E7 0%, #BCD8B6 100%)',
    bestseller: false,
  },
  {
    id: 11,
    name: 'Rose Quartz Facial Oil',
    category: 'Oils',
    price: 68,
    gradient: 'linear-gradient(135deg, #F7E8E2 0%, #E6BFB0 100%)',
    bestseller: true,
  },
  {
    id: 12,
    name: 'The Complete Edit',
    category: 'Sets',
    price: 165,
    gradient: 'linear-gradient(135deg, #EFEAE3 0%, #CDB89F 100%)',
    bestseller: false,
  },
]

export const categories = [
  {
    name: 'Serums',
    tint: 'rgba(143, 175, 138, 0.22)',
    gradient: 'linear-gradient(135deg, #EAF1E8 0%, #C9DDC4 100%)',
  },
  {
    name: 'Moisturisers',
    tint: 'rgba(230, 197, 142, 0.28)',
    gradient: 'linear-gradient(135deg, #FBF1E7 0%, #F0D9BE 100%)',
  },
  {
    name: 'Oils',
    tint: 'rgba(217, 187, 110, 0.30)',
    gradient: 'linear-gradient(135deg, #FAEAD3 0%, #E6C58E 100%)',
  },
  {
    name: 'Sets',
    tint: 'rgba(213, 195, 176, 0.32)',
    gradient: 'linear-gradient(135deg, #F1ECE6 0%, #D5C3B0 100%)',
  },
]

export const navCategories = ['Serums', 'Moisturisers', 'Oils', 'Sets']
