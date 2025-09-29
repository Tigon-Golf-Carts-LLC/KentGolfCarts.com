export interface Municipality {
  name: string;
  type: 'Town' | 'City' | 'Village';
  slug: string;
  url: string;
  population: number;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export const KENT_COUNTY_MUNICIPALITIES: Municipality[] = [
  { name: 'Camden', type: 'Town', slug: 'camden', url: '/camden-golf-carts', population: 3715, coordinates: { lat: 39.1109, lng: -75.5521 } },
  { name: 'Wyoming', type: 'Town', slug: 'wyoming', url: '/wyoming-golf-carts', population: 1313, coordinates: { lat: 39.1187, lng: -75.5596 } },
  { name: 'Cheswold', type: 'Town', slug: 'cheswold', url: '/cheswold-golf-carts', population: 1923, coordinates: { lat: 39.2170, lng: -75.5821 } },
  { name: 'Clayton', type: 'Town', slug: 'clayton', url: '/clayton-golf-carts', population: 2918, coordinates: { lat: 39.2901, lng: -75.6335 } },
  { name: 'Dover', type: 'City', slug: 'dover', url: '/dover-golf-carts', population: 39403, coordinates: { lat: 39.1573, lng: -75.5277 } },
  { name: 'Felton', type: 'Town', slug: 'felton', url: '/felton-golf-carts', population: 1316, coordinates: { lat: 38.9548, lng: -75.5721 } },
  { name: 'Frederica', type: 'Town', slug: 'frederica', url: '/frederica-golf-carts', population: 1073, coordinates: { lat: 38.9723, lng: -75.4646 } },
  { name: 'Harrington', type: 'City', slug: 'harrington', url: '/harrington-golf-carts', population: 3774, coordinates: { lat: 38.9234, lng: -75.5799 } },
  { name: 'Hartly', type: 'Town', slug: 'hartly', url: '/hartly-golf-carts', population: 73, coordinates: { lat: 39.1587, lng: -75.7124 } },
  { name: 'Houston', type: 'Town', slug: 'houston', url: '/houston-golf-carts', population: 374, coordinates: { lat: 38.9162, lng: -75.5099 } },
  { name: 'Kenton', type: 'Town', slug: 'kenton', url: '/kenton-golf-carts', population: 261, coordinates: { lat: 39.2262, lng: -75.6688 } },
  { name: 'Magnolia', type: 'Town', slug: 'magnolia', url: '/magnolia-golf-carts', population: 225, coordinates: { lat: 39.0701, lng: -75.4765 } },
  { name: 'Marydel', type: 'Town', slug: 'marydel', url: '/marydel-golf-carts', population: 177, coordinates: { lat: 39.3084, lng: -75.7688 } },
  { name: 'Smyrna', type: 'Town', slug: 'smyrna', url: '/smyrna-golf-carts', population: 12883, coordinates: { lat: 39.2998, lng: -75.6049 } },
  { name: 'Viola', type: 'Town', slug: 'viola', url: '/viola-golf-carts', population: 157, coordinates: { lat: 38.9909, lng: -75.5685 } },
  { name: 'Woodside', type: 'Town', slug: 'woodside', url: '/woodside-golf-carts', population: 181, coordinates: { lat: 39.0717, lng: -75.5654 } }
];