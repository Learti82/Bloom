// All dummy data — 12 hardcoded products.
// Each product has a real product photo (hotlinked from Pexels, free to use)
// plus a soft gradient that is used as a graceful fallback while the image
// loads or if it fails to load.

// Build a sized Pexels CDN URL from a numeric photo id.
const px = (id, w = 800) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}`

export const products = [
  {
    id: 1,
    name: 'Rosehip Renewal Serum',
    category: 'Serums',
    price: 48,
    image: px(34939744),
    gradient: 'linear-gradient(135deg, #F6ECE0 0%, #EDDBC8 100%)',
    bestseller: true,
  },
  {
    id: 2,
    name: 'Hyaluronic Dew Drops',
    category: 'Serums',
    price: 52,
    image: px(14395196),
    gradient: 'linear-gradient(135deg, #EAF1E8 0%, #C9DDC4 100%)',
    bestseller: true,
  },
  {
    id: 3,
    name: 'Calendula Day Cream',
    category: 'Moisturisers',
    price: 44,
    image: px(4735943),
    gradient: 'linear-gradient(135deg, #FBF1E7 0%, #F0D9BE 100%)',
    bestseller: false,
  },
  {
    id: 4,
    name: 'Overnight Repair Balm',
    category: 'Moisturisers',
    price: 56,
    image: px(6847858),
    gradient: 'linear-gradient(135deg, #EFE7DD 0%, #D8C2A8 100%)',
    bestseller: true,
  },
  {
    id: 5,
    name: 'Marula Glow Oil',
    category: 'Oils',
    price: 62,
    image: px(34939737),
    gradient: 'linear-gradient(135deg, #FAEAD3 0%, #E6C58E 100%)',
    bestseller: true,
  },
  {
    id: 6,
    name: 'Jojoba Balancing Oil',
    category: 'Oils',
    price: 50,
    image: px(11465971),
    gradient: 'linear-gradient(135deg, #F3EEDC 0%, #D9CE9E 100%)',
    bestseller: false,
  },
  {
    id: 7,
    name: 'Soothing Ritual Set',
    category: 'Sets',
    price: 120,
    image: px(5240623),
    gradient: 'linear-gradient(135deg, #F1ECE6 0%, #D5C3B0 100%)',
    bestseller: true,
  },
  {
    id: 8,
    name: 'Botanical Starter Kit',
    category: 'Sets',
    price: 98,
    image: px(34939742),
    gradient: 'linear-gradient(135deg, #EDF1EA 0%, #BFD3B7 100%)',
    bestseller: false,
  },
  {
    id: 9,
    name: 'Vitamin C Bright Serum',
    category: 'Serums',
    price: 54,
    image: px(4841353),
    gradient: 'linear-gradient(135deg, #FDF1DE 0%, #F2CE94 100%)',
    bestseller: true,
  },
  {
    id: 10,
    name: 'Aloe Recovery Gel',
    category: 'Moisturisers',
    price: 38,
    image: px(4612151),
    gradient: 'linear-gradient(135deg, #E9F2E7 0%, #BCD8B6 100%)',
    bestseller: false,
  },
  {
    id: 11,
    name: 'Rose Quartz Facial Oil',
    category: 'Oils',
    price: 68,
    image: px(34939747),
    gradient: 'linear-gradient(135deg, #F7E8E2 0%, #E6BFB0 100%)',
    bestseller: true,
  },
  {
    id: 12,
    name: 'The Complete Edit',
    category: 'Sets',
    price: 165,
    image: px(8945933),
    gradient: 'linear-gradient(135deg, #EFEAE3 0%, #CDB89F 100%)',
    bestseller: false,
  },
]

export const categories = [
  {
    name: 'Serums',
    tint: 'rgba(143, 175, 138, 0.22)',
    image: px(7321723, 500),
    gradient: 'linear-gradient(135deg, #EAF1E8 0%, #C9DDC4 100%)',
  },
  {
    name: 'Moisturisers',
    tint: 'rgba(230, 197, 142, 0.28)',
    image: px(4735943, 500),
    gradient: 'linear-gradient(135deg, #FBF1E7 0%, #F0D9BE 100%)',
  },
  {
    name: 'Oils',
    tint: 'rgba(217, 187, 110, 0.30)',
    image: px(11465971, 500),
    gradient: 'linear-gradient(135deg, #FAEAD3 0%, #E6C58E 100%)',
  },
  {
    name: 'Sets',
    tint: 'rgba(213, 195, 176, 0.32)',
    image: px(5240623, 500),
    gradient: 'linear-gradient(135deg, #F1ECE6 0%, #D5C3B0 100%)',
  },
]

// Editorial hero photograph (used with a soft cream overlay for legibility).
export const heroImage = px(34939742, 1600)

export const navCategories = ['Serums', 'Moisturisers', 'Oils', 'Sets']
