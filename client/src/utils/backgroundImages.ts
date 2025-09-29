// Kent Golf Carts - Professional Dealership Background Images
// 8 new professional Kent County Golf Cart dealership images for dynamic backgrounds

import kentImage1 from "@assets/Kent County Delaware Golf Carts - LSV - NEV-UTV-MSV-ATV-PTV_1759158447683.png";
import kentImage2 from "@assets/Kent County Delaware Golf Carts - LSV - NEV-UTV-MSV-ATV-PTV 2_1759158447683.png";
import kentImage3 from "@assets/Kent County Delaware Golf Carts - LSV - NEV-UTV-MSV-ATV-PTV 3_1759158447683.png";
import kentImage4 from "@assets/Kent County Delaware Golf Carts - LSV - NEV-UTV-MSV-ATV-PTV 4_1759158447682.png";
import kentImage5 from "@assets/Kent County Delaware Golf Carts - LSV - NEV-UTV-MSV-ATV-PTV 5_1759158447682.png";
import kentImage6 from "@assets/Kent County Delaware Golf Carts - LSV - NEV-UTV-MSV-ATV-PTV 6_1759158447682.png";
import kentImage7 from "@assets/Kent County Delaware Golf Carts - LSV - NEV-UTV-MSV-ATV-PTV 7_1759158447684.png";
import kentImage8 from "@assets/Kent County Delaware Golf Carts - LSV - NEV-UTV-MSV-ATV-PTV 8_1759158447684.png";

export const backgroundImages = [
  kentImage1,
  kentImage2,
  kentImage3,
  kentImage4,
  kentImage5,
  kentImage6,
  kentImage7,
  kentImage8,
];

// Page-specific background image assignments for consistency
export const pageBackgrounds = {
  home: kentImage1,           // Kent Golf Carts main dealership showroom for homepage
  inventory: kentImage2,      // Kent Golf Carts professional showroom display
  rentals: kentImage3,        // Kent Golf Carts service-focused interior view
  services: kentImage4,       // Kent Golf Carts professional service area
  about: kentImage5,          // Kent Golf Carts welcoming showroom interior
  contact: kentImage6,        // Kent Golf Carts customer service area
  showroom: kentImage7,       // Kent Golf Carts premium showroom experience
  denago: kentImage8,         // Kent Golf Carts premium dealership for Denago vehicles
  evolution: kentImage1,      // Kent Golf Carts dealership for Evolution vehicles
  vehicle: kentImage2,        // Kent Golf Carts individual vehicle display
  vehicleDetail: kentImage3,  // Kent Golf Carts detailed vehicle showcase
  counties: kentImage4,       // Kent Golf Carts for county pages
  locations: kentImage5,      // Kent Golf Carts for location pages
  financing: kentImage6,      // Kent Golf Carts for financing page
  eco: kentImage7,           // Kent Golf Carts for eco impact page
  'eco-cta': kentImage8,     // Kent Golf Carts for eco CTA sections
  'policy-terms': kentImage1, // Kent Golf Carts for terms policy page
  'policy-privacy': kentImage2, // Kent Golf Carts for privacy policy page
  'policy-rental': kentImage3,  // Kent Golf Carts for rental policy page
  'policy-warranty': kentImage4, // Kent Golf Carts for warranty policy page
  'policy-shipping': kentImage5, // Kent Golf Carts for shipping policy page
  'policy-returns': kentImage6,  // Kent Golf Carts for returns policy page
  'policy-financing': kentImage7, // Kent Golf Carts for financing policy page
  'policy-publishing': kentImage8, // Kent Golf Carts for publishing policy page
  'policy-feedback': kentImage1,   // Kent Golf Carts for feedback policy page
  'policy-ethics': kentImage2,     // Kent Golf Carts for ethics policy page
  'policy-diversity': kentImage3,  // Kent Golf Carts for diversity policy page
  'policy-delivery': kentImage4,   // Kent Golf Carts for delivery policy page
  'policy-corrections': kentImage5, // Kent Golf Carts for corrections policy page
  
  // Vehicle-specific backgrounds
  'vehicle-nomad': kentImage6,     // Kent Golf Carts for Nomad vehicle page
  'vehicle-city': kentImage7,      // Kent Golf Carts for City vehicle page
  'vehicle-classic': kentImage8,   // Kent Golf Carts for Classic vehicle page
  'vehicle-rover-xxl': kentImage1, // Kent Golf Carts for Rover XXL vehicle page
  'vehicle-rover-xl6': kentImage2, // Kent Golf Carts for Rover XL6 vehicle page
  'vehicle-rover-xl': kentImage3,  // Kent Golf Carts for Rover XL vehicle page
  'vehicle-d5-maverick-4-plus': kentImage4, // Kent Golf Carts for D5 Maverick 4 Plus
  'vehicle-d5-maverick-6': kentImage5,      // Kent Golf Carts for D5 Maverick 6
  'vehicle-d5-ranger-4-plus': kentImage6,   // Kent Golf Carts for D5 Ranger 4 Plus
  'vehicle-d5-ranger-6-plus': kentImage7,   // Kent Golf Carts for D5 Ranger 6 Plus
  'vehicle-d6-max-gt4': kentImage8,         // Kent Golf Carts for D6 Max GT4
  'vehicle-d6-max-xt4': kentImage1,         // Kent Golf Carts for D6 Max XT4
  'vehicle-d6-max-xt6': kentImage2,         // Kent Golf Carts for D6 Max XT6
  'vehicle-forester-4-plus': kentImage3,    // Kent Golf Carts for Forester 4 Plus
  'vehicle-forester-6-plus': kentImage4,    // Kent Golf Carts for Forester 6 Plus
  'vehicle-carrier-6-plus': kentImage5,     // Kent Golf Carts for Carrier 6 Plus
  'vehicle-classic-2-plus': kentImage6,     // Kent Golf Carts for Classic 2 Plus
  'vehicle-classic-4-plus': kentImage7,     // Kent Golf Carts for Classic 4 Plus
  'vehicle-turfman-1000': kentImage8,       // Kent Golf Carts for Turfman 1000
  'vehicle-turfman-800': kentImage1,        // Kent Golf Carts for Turfman 800
  'vehicle-turfman-200': kentImage2,        // Kent Golf Carts for Turfman 200
  'vehicle-nomad-xl': kentImage3,           // Kent Golf Carts for Nomad XL vehicle page

  // Dynamic fallback patterns - these will catch any county-* or location-* patterns
  default: kentImage1,        // Kent Golf Carts main dealership as fallback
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