// Kent Golf Carts - Professional Vehicle Background Images
// Using existing vehicle images for hero backgrounds

import vehicleImage1 from "@assets/EVOLUTIOND5MAVERICK4PLUS_1751893115781_1753135231312.jpg";
import vehicleImage2 from "@assets/EVOLUTIOND6MAXGT4_1751893159004_1753135350620.jpg";
import vehicleImage3 from "@assets/DENAGONEVCITY_1751893047472_1753135231313.jpg";
import vehicleImage4 from "@assets/EVOLUTIONFORESTER4PLUS_1751893159005_1753135437836.jpg";
import vehicleImage5 from "@assets/EVOLUTIOND5RANGER4PLUS_1751893115782_1753135350622.jpg";
import vehicleImage6 from "@assets/DENAGONEVNOMAD_1751893047472_1753135231313.jpg";
import vehicleImage7 from "@assets/EVOLUTIONCARRIER6PLUS_1751893115778_1753135231314.jpg";
import vehicleImage8 from "@assets/EVOLUTIONTURFMAN1000_1751893159006_1753135437836.jpg";

export const backgroundImages = [
  vehicleImage1,
  vehicleImage2,
  vehicleImage3,
  vehicleImage4,
  vehicleImage5,
  vehicleImage6,
  vehicleImage7,
  vehicleImage8,
];

// Page-specific background image assignments for consistency
export const pageBackgrounds = {
  home: vehicleImage1,           // Evolution D5 Maverick 4 Plus for homepage
  inventory: vehicleImage2,      // Evolution D6 Max GT4 showroom display
  rentals: vehicleImage3,        // Denago EV City for rentals
  services: vehicleImage4,       // Evolution Forester 4 Plus for services
  about: vehicleImage5,          // Evolution D5 Ranger 4 Plus for about
  contact: vehicleImage6,        // Denago EV Nomad for contact
  showroom: vehicleImage7,       // Evolution Carrier 6 Plus for showroom
  denago: vehicleImage3,         // Denago EV City for Denago brand pages
  evolution: vehicleImage1,      // Evolution D5 Maverick for Evolution pages
  vehicle: vehicleImage2,        // Evolution D6 Max GT4 for vehicle pages
  vehicleDetail: vehicleImage4,  // Evolution Forester for vehicle details
  counties: vehicleImage5,       // Evolution D5 Ranger for county pages
  locations: vehicleImage6,      // Denago EV Nomad for location pages
  financing: vehicleImage7,      // Evolution Carrier for financing page
  eco: vehicleImage8,           // Evolution Turfman for eco impact page
  'eco-cta': vehicleImage8,     // Evolution Turfman for eco CTA sections
  'policy-terms': vehicleImage1, // Evolution D5 Maverick for terms policy page
  'policy-privacy': vehicleImage2, // Evolution D6 Max GT4 for privacy policy page
  'policy-rental': vehicleImage3,  // Denago EV City for rental policy page
  'policy-warranty': vehicleImage4, // Evolution Forester for warranty policy page
  'policy-shipping': vehicleImage5, // Evolution D5 Ranger for shipping policy page
  'policy-returns': vehicleImage6,  // Denago EV Nomad for returns policy page
  'policy-financing': vehicleImage7, // Evolution Carrier for financing policy page
  'policy-publishing': vehicleImage8, // Evolution Turfman for publishing policy page
  'policy-feedback': vehicleImage1,   // Evolution D5 Maverick for feedback policy page
  'policy-ethics': vehicleImage2,     // Evolution D6 Max GT4 for ethics policy page
  'policy-diversity': vehicleImage3,  // Denago EV City for diversity policy page
  'policy-delivery': vehicleImage4,   // Evolution Forester for delivery policy page
  'policy-corrections': vehicleImage5, // Evolution D5 Ranger for corrections policy page
  
  // Vehicle-specific backgrounds
  'vehicle-nomad': vehicleImage6,     // Denago EV Nomad for Nomad vehicle page
  'vehicle-city': vehicleImage3,      // Denago EV City for City vehicle page
  'vehicle-classic': vehicleImage1,   // Evolution D5 Maverick for Classic vehicle page
  'vehicle-rover-xxl': vehicleImage2, // Evolution D6 Max GT4 for Rover XXL vehicle page
  'vehicle-rover-xl6': vehicleImage3, // Denago EV City for Rover XL6 vehicle page
  'vehicle-rover-xl': vehicleImage4,  // Evolution Forester for Rover XL vehicle page
  'vehicle-d5-maverick-4-plus': vehicleImage1, // Evolution D5 Maverick for D5 Maverick 4 Plus
  'vehicle-d5-maverick-6': vehicleImage2,      // Evolution D6 Max GT4 for D5 Maverick 6
  'vehicle-d5-ranger-4-plus': vehicleImage5,   // Evolution D5 Ranger for D5 Ranger 4 Plus
  'vehicle-d5-ranger-6-plus': vehicleImage5,   // Evolution D5 Ranger for D5 Ranger 6 Plus
  'vehicle-d6-max-gt4': vehicleImage2,         // Evolution D6 Max GT4 for D6 Max GT4
  'vehicle-d6-max-xt4': vehicleImage2,         // Evolution D6 Max GT4 for D6 Max XT4
  'vehicle-d6-max-xt6': vehicleImage2,         // Evolution D6 Max GT4 for D6 Max XT6
  'vehicle-forester-4-plus': vehicleImage4,    // Evolution Forester for Forester 4 Plus
  'vehicle-forester-6-plus': vehicleImage4,    // Evolution Forester for Forester 6 Plus
  'vehicle-carrier-6-plus': vehicleImage7,     // Evolution Carrier for Carrier 6 Plus
  'vehicle-classic-2-plus': vehicleImage1,     // Evolution D5 Maverick for Classic 2 Plus
  'vehicle-classic-4-plus': vehicleImage1,     // Evolution D5 Maverick for Classic 4 Plus
  'vehicle-turfman-1000': vehicleImage8,       // Evolution Turfman for Turfman 1000
  'vehicle-turfman-800': vehicleImage8,        // Evolution Turfman for Turfman 800
  'vehicle-turfman-200': vehicleImage8,        // Evolution Turfman for Turfman 200
  'vehicle-nomad-xl': vehicleImage6,           // Denago EV Nomad for Nomad XL vehicle page

  // Dynamic fallback patterns - these will catch any county-* or location-* patterns
  default: vehicleImage1,        // Evolution D5 Maverick as fallback
};

// Function to get background image for a specific page
export const getPageBackground = (pageName: string): string => {
  return pageBackgrounds[pageName as keyof typeof pageBackgrounds] || pageBackgrounds.default;
};

// Function to get a random background image
export const getRandomBackground = (): string => {
  const randomIndex = Math.floor(Math.random() * backgroundImages.length);
  return backgroundImages[randomIndex];
};

// Function to get hero background style with overlay for readability
export const getHeroBackgroundStyle = (pageName: string) => {
  const backgroundImage = getPageBackground(pageName);
  return {
    backgroundImage: `linear-gradient(rgba(14, 46, 85, 0.75), rgba(14, 46, 85, 0.75)), url(${backgroundImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  };
};

// Function to get lighter background style for content sections
export const getLightBackgroundStyle = (pageName: string) => {
  const backgroundImage = getPageBackground(pageName);
  return {
    backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.9)), url(${backgroundImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  };
};