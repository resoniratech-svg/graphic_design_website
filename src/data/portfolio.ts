import pamphletImg from '../assets/images/service-pamphlets.jpg';
import pamphletHealthcareRedImg from '../assets/images/pamphlet-healthcare-red.jpg';
import pamphletMedicalGreenImg from '../assets/images/pamphlet-medical-green.jpg';
import pamphletCorporateBlueImg from '../assets/images/pamphlet-corporate-blue.jpg';
import pamphletRealestateBlackImg from '../assets/images/pamphlet-realestate-black.jpg';
import pamphletBusinessPackageImg from '../assets/images/pamphlet-business-package.jpg';

import brochureImg from '../assets/images/service-brochures.jpg';
import brochureCorporateTealImg from '../assets/images/brochure-corporate-teal.jpg';
import brochureCorporateNavyImg from '../assets/images/brochure-corporate-navy.jpg';
import brochureNatureTrifoldImg from '../assets/images/brochure-nature-trifold.jpg';

import visitingCardImg from '../assets/images/service-visiting-cards.jpg';
import visitingCardQrImg from '../assets/images/visiting-card-corporate-qr.jpg';
import visitingCardRoundedBlueImg from '../assets/images/visiting-card-rounded-blue.jpg';
import visitingCardTwoSidedImg from '../assets/images/visiting-card-twosided.jpg';
import visitingCardManairImg from '../assets/images/visiting-card-manair-karimnagar.jpg';
import visitingCardResoniraFrontImg from '../assets/images/visiting-card-resonira-front.jpg';
import visitingCardResoniraBackImg from '../assets/images/visiting-card-resonira-back.jpg';

import idCardStaffVisitorImg from '../assets/images/idcard-staff-visitor.jpg';
import idCardSchoolOrangeImg from '../assets/images/idcard-school-orange.jpg';
import idCardSchoolBlueImg from '../assets/images/idcard-school-blue.jpg';
import idCardLanyardBlueImg from '../assets/images/idcard-lanyard-blue.jpg';
import idCardHoldersSetImg from '../assets/images/idcard-holders-set.jpg';
import idCardQrBackImg from '../assets/images/idcard-qr-back.jpg';
import idCardImg from '../assets/images/service-idcards.jpg';

import flexPrinterColorjetImg from '../assets/images/flex-printer-colorjet.jpg';
import flexPrinterCloseupImg from '../assets/images/flex-printer-closeup.jpg';
import flexPrinterSolventImg from '../assets/images/flex-printer-solvent.jpg';

import invitationPurpleRibbonImg from '../assets/images/invitation-purple-ribbon.jpg';
import invitationWeddingMandapImg from '../assets/images/invitation-wedding-mandap.jpg';
import invitationBifoldFloralImg from '../assets/images/invitation-bifold-floral.jpg';
import invitationGrandOpeningImg from '../assets/images/invitation-grand-opening.jpg';
import invitationPhotoBookmarkImg from '../assets/images/invitation-photo-bookmark.jpg';
import invitationTeluguFestivalImg from '../assets/images/invitation-telugu-festival.jpg';
import invitationGreenEnvelopeImg from '../assets/images/invitation-green-envelope.jpg';
import invitationVidhatriFlyerImg from '../assets/images/invitation-vidhatri-flyer.jpg';

import posterTelanganaDayImg from '../assets/images/poster-telangana-day.jpg';
import posterOpeningSoonImg from '../assets/images/poster-opening-soon.jpg';
import posterMahaShivratriImg from '../assets/images/poster-maha-shivratri.jpg';

import stickerFoilDiecutImg from '../assets/images/sticker-foil-diecut.jpg';
import stickerRoundGoldImg from '../assets/images/sticker-round-gold.jpg';
import stickerCosmeticLabelImg from '../assets/images/sticker-cosmetic-label.jpg';

import letterheadBlueWaveImg from '../assets/images/letterhead-blue-wave.jpg';
import letterheadNavyTealImg from '../assets/images/letterhead-navy-teal.jpg';
import letterheadCyanCorporateImg from '../assets/images/letterhead-cyan-corporate.jpg';

import certificateGoldAchievementImg from '../assets/images/certificate-gold-achievement.jpg';
import certificateBlackGoldImg from '../assets/images/certificate-black-gold.jpg';
import certificateRedModernImg from '../assets/images/certificate-red-modern.jpg';

import menuRestaurantNavyImg from '../assets/images/menu-restaurant-navy.jpg';
import menuTrifoldFoodImg from '../assets/images/menu-trifold-food.jpg';
import menuTableStandImg from '../assets/images/menu-table-stand.jpg';
import menuCafeSheetImg from '../assets/images/menu-cafe-sheet.jpg';
import menuPalleInsideImg from '../assets/images/menu-palle-inside.jpg';
import menuMatteCoverImg from '../assets/images/menu-matte-cover.jpg';
import menuMatteSpecsImg from '../assets/images/menu-matte-specs.jpg';

import designLogoGridImg from '../assets/images/design-logo-grid.jpg';
import designProfessionalEmblemImg from '../assets/images/design-professional-emblem.jpg';
import designCmykBrandImg from '../assets/images/design-cmyk-brand.jpg';

import rapidDigitalPrinterImg from '../assets/images/rapid-digital-printer.jpg';
import rapidLaminationSilverImg from '../assets/images/rapid-lamination-silver.jpg';
import rapidLaminationPouchImg from '../assets/images/rapid-lamination-pouch.jpg';

import diecutOrangeWindowImg from '../assets/images/diecut-orange-window.jpg';
import diecutPuzzleFolderImg from '../assets/images/diecut-puzzle-folder.jpg';
import diecutShapedFolderImg from '../assets/images/diecut-shaped-folder.jpg';

import wiroSpiralNotebooksImg from '../assets/images/wiro-spiral-notebooks.jpg';
import wiroMetalBlueImg from '../assets/images/wiro-metal-blue.jpg';
import wiroCombSpinesImg from '../assets/images/wiro-comb-spines.jpg';
import wiroMenuPeacockImg from '../assets/images/wiro-menu-peacock.jpg';
import wiroMenuPalleImg from '../assets/images/wiro-menu-palle.jpg';

export type PortfolioCategory =
  | 'All'
  | 'Pamphlets'
  | 'Brochures'
  | 'Visiting Cards'
  | 'ID Cards'
  | 'Flex Banners'
  | 'Invitation Cards'
  | 'Posters & Menus'
  | 'Stickers & Die-Cuts'
  | 'Stationery & Certificates'
  | 'Design, Print & Binding';

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Pamphlets',
  'Brochures',
  'Visiting Cards',
  'ID Cards',
  'Flex Banners',
  'Invitation Cards',
  'Posters & Menus',
  'Stickers & Die-Cuts',
  'Stationery & Certificates',
  'Design, Print & Binding',
];

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  serviceName: string;
  image: string;
  alt: string;
  finish: string;
  description: string;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  // Featured 9 across diverse categories (shown initially in "All")
  {
    id: 'port-brochure-01',
    title: 'Corporate Services Tri-Fold Brochure',
    category: 'Brochures',
    serviceName: 'Brochure Printing',
    image: brochureCorporateTealImg,
    alt: 'Cyan and white tri-fold corporate services brochure showing front and inside spreads',
    finish: '250 GSM Matte Art Card',
    description:
      'Precision-creased tri-fold corporate brochure printed with crisp CMYK calibration and clean geometric sections.',
  },
  {
    id: 'port-cards-01',
    title: 'Rounded-Corner Corporate QR Visiting Card',
    category: 'Visiting Cards',
    serviceName: 'Visiting Cards',
    image: visitingCardQrImg,
    alt: 'Rounded-corner navy and white corporate visiting card with scannable QR code',
    finish: '350 GSM Matte + Rounded Cut',
    description:
      'Double-sided executive business card with navy reverse branding and integrated QR contact code.',
  },
  {
    id: 'port-pamphlet-01',
    title: 'Healthcare Promotional Leaflet',
    category: 'Pamphlets',
    serviceName: 'Pamphlet Printing',
    image: pamphletHealthcareRedImg,
    alt: 'Red and white healthcare promotional pamphlet and medical services leaflet',
    finish: '170 GSM Gloss Art Paper',
    description:
      'High-contrast promotional clinic pamphlet with structured service highlights and contact layout.',
  },
  {
    id: 'port-idcard-01',
    title: 'Staff & Visitor Dual PVC ID Cards',
    category: 'ID Cards',
    serviceName: 'ID Card Printing',
    image: idCardStaffVisitorImg,
    alt: 'Purple staff and visitor PVC ID cards with custom printed lanyards',
    finish: '800 Micron Fused PVC',
    description:
      'Durable employee and visitor identification badges paired with custom-printed satin lanyards.',
  },
  {
    id: 'port-flex-01',
    title: 'ColorJet Wide-Format Flex Banner',
    category: 'Flex Banners',
    serviceName: 'Flex Printing',
    image: flexPrinterColorjetImg,
    alt: 'ColorJet wide-format commercial flex printing machine producing a vivid landscape banner',
    finish: '440 GSM Star Flex • 1440 DPI',
    description:
      'Weatherproof outdoor banner output printed at high resolution on our wide-format commercial press.',
  },
  {
    id: 'port-invite-01',
    title: 'Purple Satin-Ribbon Wedding Invite Suite',
    category: 'Invitation Cards',
    serviceName: 'Invitation Cards',
    image: invitationPurpleRibbonImg,
    alt: 'Purple satin-ribbon pocket wedding invitation card with floral crest',
    finish: '350 GSM Pearl + Satin Ribbon',
    description:
      'Bespoke pocket-fold wedding invitation finished with floral crest typography and matching purple ribbon bow.',
  },
  {
    id: 'port-poster-01',
    title: 'Telangana Formation Day Brand Poster',
    category: 'Posters & Menus',
    serviceName: 'Poster Printing',
    image: posterTelanganaDayImg,
    alt: 'Purple and white Telangana Formation Day corporate greeting poster',
    finish: '220 GSM Satin Poster Stock',
    description:
      'High-impact commemorative corporate poster printed with rich purple gradients and sharp typography.',
  },
  {
    id: 'port-sticker-01',
    title: 'Foil Contour Die-Cut Product Label',
    category: 'Stickers & Die-Cuts',
    serviceName: 'Sticker Printing',
    image: stickerFoilDiecutImg,
    alt: 'Custom contour die-cut product sticker label with metallic blue foil accents',
    finish: 'Waterproof Vinyl + Foil',
    description:
      'Custom-shaped product packaging seal sticker featuring metallic foil detailing and clean contour die cutting.',
  },
  {
    id: 'port-wiro-01',
    title: 'Spiral & Wiro Bound Laminated Notebooks',
    category: 'Design, Print & Binding',
    serviceName: 'Wiro Spiral Binding',
    image: wiroSpiralNotebooksImg,
    alt: 'Stacked colorful spiral coil bound notebooks with glossy laminated covers',
    finish: 'Metal Coil + Gloss Cover',
    description:
      'Full 360-degree lay-flat spiral bound notebooks and manuals with durable laminated cardstock covers.',
  },

  // Remaining Pamphlets
  {
    id: 'port-pamphlet-02',
    title: 'The Art of Impression Marketing Flyer',
    category: 'Pamphlets',
    serviceName: 'Pamphlet Printing',
    image: pamphletImg,
    alt: 'Glossy promotional marketing flyer printed on 170 GSM art paper',
    finish: '170 GSM Gloss Art Paper',
    description:
      'Promotional A5 retail campaign flyer designed for sharp product photography and bold headings.',
  },
  {
    id: 'port-pamphlet-03',
    title: 'Medical Lab Folded Leaflet',
    category: 'Pamphlets',
    serviceName: 'Pamphlet Printing',
    image: pamphletMedicalGreenImg,
    alt: 'Green and white medical laboratory folded promotional pamphlet',
    finish: '130 GSM Matte Art Paper',
    description:
      'Clean two-panel diagnostic lab leaflet highlighting services, hours, and branch contact information.',
  },
  {
    id: 'port-pamphlet-04',
    title: 'Corporate Brand Promotional Suite',
    category: 'Pamphlets',
    serviceName: 'Pamphlet Printing',
    image: pamphletCorporateBlueImg,
    alt: 'Cyan and navy corporate promotional pamphlet and branded marketing collateral',
    finish: '170 GSM Art Card',
    description:
      'Coordinated corporate promotional flyers, folders, and matching cards with unified geometric identity.',
  },
  {
    id: 'port-pamphlet-05',
    title: 'Real Estate Villa & Master Layout Pamphlet',
    category: 'Pamphlets',
    serviceName: 'Pamphlet Printing',
    image: pamphletRealestateBlackImg,
    alt: 'Printed black and gold real estate villa project pamphlet showing floor plans and master layout',
    finish: '250 GSM Matte Art Card',
    description:
      'Full-color real estate project pamphlet displaying villa elevations, floor plans, and site master layout.',
  },
  {
    id: 'port-pamphlet-06',
    title: 'Business Package & Plan Promotional Booklet',
    category: 'Pamphlets',
    serviceName: 'Pamphlet Printing',
    image: pamphletBusinessPackageImg,
    alt: 'Saddle-stitched horizontal business package promotional pamphlet and plan booklet',
    finish: '170 GSM Gloss Art Paper',
    description:
      'Center-pinned horizontal business package booklet printed in vibrant full color on glossy art paper.',
  },

  // Remaining Brochures
  {
    id: 'port-brochure-02',
    title: 'Elevated Branding Tri-Fold Brochure',
    category: 'Brochures',
    serviceName: 'Brochure Printing',
    image: brochureImg,
    alt: 'Open tri-fold corporate brochure with royal purple and sky blue grid layout',
    finish: '250 GSM Matte Art Card',
    description:
      'Machine-creased tri-fold corporate profile brochure featuring clean editorial columns.',
  },
  {
    id: 'port-brochure-03',
    title: 'Navy IT Solutions Company Profile Brochure',
    category: 'Brochures',
    serviceName: 'Brochure Printing',
    image: brochureCorporateNavyImg,
    alt: 'Navy blue and white company profile tri-fold brochure with clean grid layout',
    finish: '300 GSM Velvet Matte',
    description:
      'Double-sided corporate IT services tri-fold brochure engineered for trade expos and client meetings.',
  },
  {
    id: 'port-brochure-04',
    title: 'Nature & Agri Product Tri-Fold Brochure',
    category: 'Brochures',
    serviceName: 'Brochure Printing',
    image: brochureNatureTrifoldImg,
    alt: 'Three-view showcase of a green tri-fold brochure held in hand',
    finish: '170 GSM Satin Art Paper',
    description:
      'Crisply folded product showcase brochure displaying multi-panel photo grids and pricing tables.',
  },

  // Remaining Visiting Cards
  {
    id: 'port-cards-02',
    title: 'Architectural Studio Matte Cards',
    category: 'Visiting Cards',
    serviceName: 'Visiting Cards',
    image: visitingCardImg,
    alt: 'Double-sided thick matte visiting cards stacked cleanly on a white studio desk',
    finish: '350 GSM Velvet Matte',
    description:
      'Heavyweight duplex business cards with clean minimalist typography and crisp trimmed edges.',
  },
  {
    id: 'port-cards-03',
    title: 'Rounded Blue Service Business Card',
    category: 'Visiting Cards',
    serviceName: 'Visiting Cards',
    image: visitingCardRoundedBlueImg,
    alt: 'Blue and white double-sided service business card with rounded corners',
    finish: '350 GSM Matte Laminated',
    description:
      'Die-cut rounded-corner visiting card featuring social handles and concise service overview.',
  },
  {
    id: 'port-cards-04',
    title: 'Two-Sided Corporate Service Card',
    category: 'Visiting Cards',
    serviceName: 'Visiting Cards',
    image: visitingCardTwoSidedImg,
    alt: 'Double-sided business card showing clean front branding and back services list',
    finish: '350 GSM Art Card',
    description:
      'Balanced front-logo and back-services visiting card built for field sales and service teams.',
  },
  {
    id: 'port-cards-05',
    title: 'Resonira Corporate Purple Visiting Card',
    category: 'Visiting Cards',
    serviceName: 'Visiting Cards',
    image: visitingCardResoniraFrontImg,
    alt: 'Royal purple corporate visiting card front for Resonira Technologies',
    finish: '350 GSM Matte Laminated',
    description:
      'Deep royal-purple matte corporate visiting card with clean white tagline stripe and sharp branding.',
  },
  {
    id: 'port-cards-06',
    title: 'Executive QR Contact Visiting Card',
    category: 'Visiting Cards',
    serviceName: 'Visiting Cards',
    image: visitingCardResoniraBackImg,
    alt: 'Executive visiting card reverse side with scannable QR code and Karimnagar office details',
    finish: '350 GSM Velvet Matte + QR',
    description:
      'Double-sided executive card reverse layout featuring scannable QR code and multi-office details.',
  },
  {
    id: 'port-cards-07',
    title: 'Manair Cosmetics Retail Visiting Card',
    category: 'Visiting Cards',
    serviceName: 'Visiting Cards',
    image: visitingCardManairImg,
    alt: 'Printed retail beauty store visiting card for Manair Cosmetics Karimnagar',
    finish: '350 GSM Full-Color Card',
    description:
      'Vibrant full-color local retail storefront visiting card with custom beauty emblem and contact details.',
  },

  // Remaining ID Cards
  {
    id: 'port-idcard-02',
    title: 'School Student Vertical ID Card',
    category: 'ID Cards',
    serviceName: 'ID Card Printing',
    image: idCardSchoolOrangeImg,
    alt: 'School student ID card with vertical layout and woven lanyard',
    finish: '800 Micron PVC + Holder',
    description:
      'Student identity card with variable photo merge, emergency contact strip, and woven lanyard.',
  },
  {
    id: 'port-idcard-03',
    title: 'Custom Printed School Lanyard & Case',
    category: 'ID Cards',
    serviceName: 'ID Card Printing',
    image: idCardSchoolBlueImg,
    alt: 'School ID card in hard case with custom branded blue satin lanyard',
    finish: 'Sublimated Satin Lanyard',
    description:
      'Custom school name printed satin ribbon lanyard paired with hard plastic card holder.',
  },
  {
    id: 'port-idcard-04',
    title: 'Corporate Sublimated Lanyard Design',
    category: 'ID Cards',
    serviceName: 'ID Card Printing',
    image: idCardLanyardBlueImg,
    alt: 'Custom sublimated corporate lanyard layout with safety buckle and hook',
    finish: '20 mm Satin + Metal Hook',
    description:
      'Full-color custom brand lanyard featuring detachable safety buckle and swivel metal clasp.',
  },
  {
    id: 'port-idcard-05',
    title: 'ID Card Holders, Reels & Clips Set',
    category: 'ID Cards',
    serviceName: 'ID Card Printing',
    image: idCardHoldersSetImg,
    alt: 'Complete set of purple lanyards, retractable badge reels, and vertical or horizontal ID card holders',
    finish: 'Lanyards, Yo-Yo Reels & Cases',
    description:
      'Complete range of vertical/horizontal badge cases, retractable yo-yo reels, and metal hooks.',
  },
  {
    id: 'port-idcard-06',
    title: 'Studio Staff PVC Badge & Lanyard',
    category: 'ID Cards',
    serviceName: 'ID Card Printing',
    image: idCardImg,
    alt: 'Glossy PVC staff ID card attached to a royal-purple woven lanyard',
    finish: '800 Micron Fused PVC',
    description:
      'Scratch-resistant employee badge paired with woven royal-purple lanyard and swivel clasp.',
  },
  {
    id: 'port-idcard-07',
    title: 'QR-Enabled Corporate PVC ID Card',
    category: 'ID Cards',
    serviceName: 'ID Card Printing',
    image: idCardQrBackImg,
    alt: 'Printed double-sided PVC ID card reverse showing scannable QR code and company contact details',
    finish: '800 Micron Fused PVC + QR',
    description:
      'Double-sided corporate PVC card printed with sharp scannable QR verification and address details.',
  },

  // Remaining Flex Banners
  {
    id: 'port-flex-02',
    title: 'High-DPI Eco-Solvent Banner Output',
    category: 'Flex Banners',
    serviceName: 'Flex Printing',
    image: flexPrinterCloseupImg,
    alt: 'Close-up of high-DPI large-format flex printer head printing vibrant geometric graphics',
    finish: '1440 DPI Eco-Solvent Ink',
    description:
      'Rich color saturation and sharp gradient transitions on weatherproof outdoor flex media.',
  },
  {
    id: 'port-flex-03',
    title: 'Roll-to-Roll Wide-Format Banner Press',
    category: 'Flex Banners',
    serviceName: 'Flex Printing',
    image: flexPrinterSolventImg,
    alt: 'Industrial roll-to-roll solvent flex and vinyl banner printing machine',
    finish: 'Seamless Wide Vinyl Media',
    description:
      'Large-scale storefront hoardings, stage backdrops, and promotional street banners.',
  },

  // Remaining Invitation Cards
  {
    id: 'port-invite-02',
    title: 'Traditional Mandap Save The Date Card',
    category: 'Invitation Cards',
    serviceName: 'Invitation Cards',
    image: invitationWeddingMandapImg,
    alt: 'Traditional floral mandap Save the Date Indian wedding invitation card',
    finish: '350 GSM Pearl Cardstock',
    description:
      'Illustrated Indian wedding Save the Date featuring floral canopy borders and custom calligraphy.',
  },
  {
    id: 'port-invite-03',
    title: 'Bi-Fold Floral Wedding Card with Map',
    category: 'Invitation Cards',
    serviceName: 'Invitation Cards',
    image: invitationBifoldFloralImg,
    alt: 'Bi-fold floral wedding invitation showing venue direction map and gold ring motif',
    finish: '300 GSM Matte Textured',
    description:
      'Two-panel wedding invitation featuring ceremony schedule, color theme palette, and illustrated venue route.',
  },
  {
    id: 'port-invite-04',
    title: 'Grand Opening Ribbon Event Invitation',
    category: 'Invitation Cards',
    serviceName: 'Invitation Cards',
    image: invitationGrandOpeningImg,
    alt: 'Grand Opening red ribbon and gold ornament event invitation card',
    finish: '300 GSM Ivory + Gold Print',
    description:
      'Formal storefront launch and inaugural celebration invitation card with ornamental borders.',
  },
  {
    id: 'port-invite-05',
    title: 'Couple Photo Wedding Invite with Ribbon Tag',
    category: 'Invitation Cards',
    serviceName: 'Invitation Cards',
    image: invitationPhotoBookmarkImg,
    alt: 'Custom couple photo wedding invitation card with blue ribbon bookmark tag',
    finish: '350 GSM Matte + Die-Cut Corners',
    description:
      'Personalized couple-photo wedding card finished with rounded corners and matching ribbon tag insert.',
  },
  {
    id: 'port-invite-06',
    title: 'Textured Olive Envelope with Monogram Seal',
    category: 'Invitation Cards',
    serviceName: 'Invitation Cards',
    image: invitationGreenEnvelopeImg,
    alt: 'Textured olive-green wedding invitation envelope sealed with custom monogram sticker',
    finish: 'Textured Kraft + Foil Seal',
    description:
      'Handcrafted olive-green textured invitation envelope closed with a custom die-cut monogram seal.',
  },
  {
    id: 'port-invite-07',
    title: 'Regional Telugu Festival & Temple Invitation',
    category: 'Invitation Cards',
    serviceName: 'Invitation Cards',
    image: invitationTeluguFestivalImg,
    alt: 'Traditional Telugu community and temple festival invitation cover printed in color',
    finish: '170 GSM Color Print Envelope',
    description:
      'Traditional bilingual and regional Telugu ceremonial invitation printed in crisp full color.',
  },
  {
    id: 'port-invite-08',
    title: 'Event & Business Program Booklet',
    category: 'Invitation Cards',
    serviceName: 'Invitation Cards',
    image: pamphletBusinessPackageImg,
    alt: 'Saddle-stitched horizontal event and business package booklet',
    finish: '170 GSM Gloss Art Paper',
    description:
      'Center-pinned horizontal event and program booklet printed in vibrant full color.',
  },
  {
    id: 'port-invite-09',
    title: 'School Admissions & Event Announcement Card',
    category: 'Invitation Cards',
    serviceName: 'Invitation Cards',
    image: invitationVidhatriFlyerImg,
    alt: 'Full-color printed school admissions and event announcement flyer',
    finish: '170 GSM Glossy Color Print',
    description:
      'Vibrant full-color school open house and admissions invitation flyer printed in Karimnagar.',
  },

  // Posters & Menus
  {
    id: 'port-poster-02',
    title: 'Restaurant Opening Soon Campaign Poster',
    category: 'Posters & Menus',
    serviceName: 'Poster Printing',
    image: posterOpeningSoonImg,
    alt: 'Restaurant grand opening promotional campaign poster',
    finish: '250 GSM Matte Art Card',
    description:
      'Warm architectural grand-opening display poster tailored for retail windows and hoardings.',
  },
  {
    id: 'port-poster-03',
    title: 'Maha Shivratri Festive Event Poster',
    category: 'Posters & Menus',
    serviceName: 'Poster Printing',
    image: posterMahaShivratriImg,
    alt: 'Festive Maha Shivratri devotional and event greeting poster',
    finish: '170 GSM Gloss Photo Stock',
    description:
      'Vibrant cultural and festival greeting poster printed with crisp tonal highlights.',
  },
  {
    id: 'port-menu-01',
    title: 'Navy & Yellow Dine-In Restaurant Menu',
    category: 'Posters & Menus',
    serviceName: 'Menu Card Printing',
    image: menuRestaurantNavyImg,
    alt: 'Navy and yellow laminated restaurant menu cards held in hand',
    finish: '350 GSM Matte Laminated',
    description:
      'Spill-proof restaurant menu featuring bold category headers and crisp food photography.',
  },
  {
    id: 'port-menu-02',
    title: 'Tri-Fold Takeaway Food Menu with QR',
    category: 'Posters & Menus',
    serviceName: 'Menu Card Printing',
    image: menuTrifoldFoodImg,
    alt: 'Tri-fold restaurant food menu card with QR code and full-color dish photos',
    finish: '250 GSM Creased Tri-Fold',
    description:
      'Multi-panel dine-in and takeaway menu structured for starters, mains, specials, and QR ordering.',
  },
  {
    id: 'port-menu-03',
    title: 'Acrylic Table Tent Vegetarian Menu',
    category: 'Posters & Menus',
    serviceName: 'Menu Card Printing',
    image: menuTableStandImg,
    alt: 'Acrylic table tent menu stand displaying fresh vegetarian restaurant menu',
    finish: '300 GSM Gloss Insert',
    description:
      'Countertop and table-tent menu print designed for clear visibility across dining tables.',
  },
  {
    id: 'port-menu-04',
    title: 'Single-Sheet Café Food & Drinks Menu',
    category: 'Posters & Menus',
    serviceName: 'Menu Card Printing',
    image: menuCafeSheetImg,
    alt: 'Single-sheet café food and beverage menu card with drink photography',
    finish: '300 GSM Waterproof Laminated',
    description:
      'Clean single-sheet café menu pairing food and beverage lists with vibrant dish photography.',
  },
  {
    id: 'port-menu-05',
    title: 'Palle Ruchulu Open Wiro Menu Spread',
    category: 'Posters & Menus',
    serviceName: 'Menu Card Printing',
    image: menuPalleInsideImg,
    alt: 'Open wiro-bound restaurant menu spread showing Veg Rice, Non-Veg Rice, Biryani, Breads, and Desserts',
    finish: '300 GSM Laminated + Wiro',
    description:
      'Full two-page restaurant menu layout featuring dish photography, pricing columns, and durable wiro binding.',
  },
  {
    id: 'port-menu-06',
    title: 'Matte-Black & Gold Laminated Cover Sheet',
    category: 'Posters & Menus',
    serviceName: 'Menu Card Printing',
    image: menuMatteCoverImg,
    alt: 'Matte-black and rose-gold laminated front cover sheet printed in Karimnagar',
    finish: '350 GSM Velvet Matte Card',
    description:
      'Rich matte-black laminated presentation cover printed with metallic gold graphics and scannable QR code.',
  },
  {
    id: 'port-menu-07',
    title: 'Matte-Black Multi-Column Specification Sheet',
    category: 'Posters & Menus',
    serviceName: 'Menu Card Printing',
    image: menuMatteSpecsImg,
    alt: 'Matte-black full-sheet structured grid layout with crisp white and gold typography',
    finish: '350 GSM Matte Laminated',
    description:
      'High-contrast dark matte multi-column layout engineered for crisp readability and zero glare.',
  },

  // Stickers & Die-Cuts
  {
    id: 'port-sticker-02',
    title: 'Round Gold-Bordered Honey Jar Stickers',
    category: 'Stickers & Die-Cuts',
    serviceName: 'Sticker Printing',
    image: stickerRoundGoldImg,
    alt: 'Sheet of round gold-bordered kiss-cut brand stickers held in hand',
    finish: 'Half-Cut Vinyl Sheet',
    description:
      'Easy-peel round packaging stickers printed on waterproof vinyl sheets for jars and boxes.',
  },
  {
    id: 'port-sticker-03',
    title: 'Botanical Skincare Jar Product Labels',
    category: 'Stickers & Die-Cuts',
    serviceName: 'Sticker Printing',
    image: stickerCosmeticLabelImg,
    alt: 'Full-color botanical round skincare jar product label stickers',
    finish: 'Matte Waterproof Vinyl',
    description:
      'Oil- and moisture-resistant cosmetic container labels printed in rich full color.',
  },
  {
    id: 'port-diecut-01',
    title: 'Geometric Window Die-Cut Folder',
    category: 'Stickers & Die-Cuts',
    serviceName: 'Program & Die Cutting',
    image: diecutOrangeWindowImg,
    alt: 'Precision die-cut terracotta orange corporate folder with geometric window cutout',
    finish: '350 GSM + Custom Die-Cut',
    description:
      'Custom precision die-cut presentation folder revealing layered inner typography.',
  },
  {
    id: 'port-diecut-02',
    title: 'Puzzle Contour Die-Cut Welcome Folder',
    category: 'Stickers & Die-Cuts',
    serviceName: 'Program & Die Cutting',
    image: diecutPuzzleFolderImg,
    alt: 'Deep blue puzzle-shaped die-cut welcome folder with white inner insert',
    finish: 'Heavy Matte + Spot Print',
    description:
      'Interlocking puzzle-edge die-cut institutional folder built for welcome kits.',
  },
  {
    id: 'port-diecut-03',
    title: 'Custom Letter-Shaped Pocket Brochure',
    category: 'Stickers & Die-Cuts',
    serviceName: 'Program & Die Cutting',
    image: diecutShapedFolderImg,
    alt: 'Custom letter-shaped blue die-cut banking brochure and card holder',
    finish: 'Custom Contour Die-Cut',
    description:
      'Bespoke letter-shaped corporate brochure with die-cut inner pockets for visiting cards.',
  },

  // Stationery & Certificates
  {
    id: 'port-letterhead-01',
    title: 'Sky-Blue Wave A4 Corporate Letterhead',
    category: 'Stationery & Certificates',
    serviceName: 'Letterhead Printing',
    image: letterheadBlueWaveImg,
    alt: 'Sky-blue curved wave A4 corporate letterhead mockup on neutral grey surface',
    finish: '100 GSM Executive Bond',
    description:
      'Laser-printer-safe corporate A4 letterhead with flowing header and footer branding.',
  },
  {
    id: 'port-letterhead-02',
    title: 'Navy & Teal Letterhead + Visiting Cards',
    category: 'Stationery & Certificates',
    serviceName: 'Letterhead Printing',
    image: letterheadNavyTealImg,
    alt: 'Navy and teal corporate letterhead paired with matching business cards',
    finish: '120 GSM Bond + 350 GSM Cards',
    description:
      'Matched office stationery set combining official A4 letterheads and executive cards.',
  },
  {
    id: 'port-letterhead-03',
    title: 'Cyan & Charcoal Executive Letterhead',
    category: 'Stationery & Certificates',
    serviceName: 'Letterhead Printing',
    image: letterheadCyanCorporateImg,
    alt: 'Cyan and charcoal geometric header and footer corporate letterhead design',
    finish: '100 GSM Alabaster Bond',
    description:
      'Crisp geometric corporate letterhead engineered for proposals, invoices, and official correspondence.',
  },
  {
    id: 'port-cert-01',
    title: 'Gold & Black Achievement Certificate',
    category: 'Stationery & Certificates',
    serviceName: 'Certificate Printing',
    image: certificateGoldAchievementImg,
    alt: 'Printed Certificate of Achievement with gold and black curved corners and award seal',
    finish: '300 GSM Textured Ivory',
    description:
      'Prestigious training and merit certificate printed on heavy ivory stock with golden seal details.',
  },
  {
    id: 'port-cert-02',
    title: 'Corporate Certificate of Appreciation',
    category: 'Stationery & Certificates',
    serviceName: 'Certificate Printing',
    image: certificateBlackGoldImg,
    alt: 'Certificate of Appreciation with black wave border and gold medal seal',
    finish: '250 GSM Linen Cardstock',
    description:
      'Clean landscape award certificate with personalized recipient name merge and ribbon seal.',
  },
  {
    id: 'port-cert-03',
    title: 'Modern Crimson & Slate Merit Certificate',
    category: 'Stationery & Certificates',
    serviceName: 'Certificate Printing',
    image: certificateRedModernImg,
    alt: 'Modern crimson and dark slate Certificate of Appreciation with crest',
    finish: '300 GSM Matte Card',
    description:
      'Minimalist institutional appreciation certificate with bold accent curves and clean signature blocks.',
  },

  // Design, Print & Binding
  {
    id: 'port-design-01',
    title: 'Monogram Logo Construction & Grid',
    category: 'Design, Print & Binding',
    serviceName: 'Logo and Graphic Designing',
    image: designLogoGridImg,
    alt: 'Custom black and gold geometric logo construction grid with pen nib precision',
    finish: 'Vector Brand Identity',
    description:
      'Original vector brand mark constructed with geometric grid balance and print-ready color guides.',
  },
  {
    id: 'port-design-02',
    title: 'Creative Studio Graphic Emblem',
    category: 'Design, Print & Binding',
    serviceName: 'Logo and Graphic Designing',
    image: designProfessionalEmblemImg,
    alt: 'Colorful vector designer emblem featuring pencil, pen nib, and paint brush',
    finish: 'CMYK & RGB Vector Files',
    description:
      'Custom studio emblem and illustration crafted for packaging, signage, and digital branding.',
  },
  {
    id: 'port-design-03',
    title: 'CMYK Print Brand Identity Mark',
    category: 'Design, Print & Binding',
    serviceName: 'Logo and Graphic Designing',
    image: designCmykBrandImg,
    alt: 'Print identity wordmark with CMYK color ring and ink splash motif',
    finish: 'Print-Ready Vector EPS/PDF',
    description:
      'Modern commercial print logo identity designed for clear reproduction across signs and stationery.',
  },
  {
    id: 'port-rapid-01',
    title: 'High-Speed Digital Production Printing',
    category: 'Design, Print & Binding',
    serviceName: 'Rapid Print & Lamination',
    image: rapidDigitalPrinterImg,
    alt: 'High-speed color digital production printer outputting vivid full-color print sheets',
    finish: 'Konica Minolta Rapid Press',
    description:
      'Same-day high-speed color sheet printing for presentations, flyers, and short-run catalogs.',
  },
  {
    id: 'port-rapid-02',
    title: 'Thermal Gloss & Matte Sheet Lamination',
    category: 'Design, Print & Binding',
    serviceName: 'Rapid Print & Lamination',
    image: rapidLaminationSilverImg,
    alt: 'Thermal lamination machine applying protective high-gloss film over vibrant photo sheet',
    finish: 'Wide-Roller Thermal Film',
    description:
      'Bubble-free protective gloss and matte thermal lamination for photos, menus, and covers.',
  },
  {
    id: 'port-rapid-03',
    title: 'Pouch & Document Protective Lamination',
    category: 'Design, Print & Binding',
    serviceName: 'Rapid Print & Lamination',
    image: rapidLaminationPouchImg,
    alt: 'Pouch laminating machine sealing a crisp landscape print in clear protective film',
    finish: '80–125 Micron Clear Pouch',
    description:
      'Waterproof crystal-clear pouch lamination for certificates, ID sheets, and display charts.',
  },
  {
    id: 'port-wiro-02',
    title: 'Double-Loop Royal Blue Metal Wiro Book',
    category: 'Design, Print & Binding',
    serviceName: 'Wiro Spiral Binding',
    image: wiroMetalBlueImg,
    alt: 'Double-loop royal blue metal wiro bound report and presentation book',
    finish: 'Double-Loop Metal Wiro',
    description:
      'Heavyweight presentation book bound with color-matched metal wiro wire for crisp 360° opening.',
  },
  {
    id: 'port-wiro-03',
    title: 'Multi-Color Comb & Spine Report Binding',
    category: 'Design, Print & Binding',
    serviceName: 'Wiro Spiral Binding',
    image: wiroCombSpinesImg,
    alt: 'Colorful multi-size comb and spiral binding spines for reports and manuals',
    finish: 'Custom Spine Sizes & Colors',
    description:
      'Clean spine and spiral binding options for academic theses, office manuals, and project reports.',
  },
  {
    id: 'port-wiro-04',
    title: 'Glossy Laminated Wiro Restaurant Menu',
    category: 'Design, Print & Binding',
    serviceName: 'Wiro Spiral Binding',
    image: wiroMenuPeacockImg,
    alt: 'Glossy laminated restaurant menu booklet finished with double-loop black metal wiro binding',
    finish: 'Double-Loop Wiro + Gloss Film',
    description:
      'Multi-page restaurant menu book finished with high-gloss lamination and double-loop metal wiro binding.',
  },
  {
    id: 'port-wiro-05',
    title: 'Palle Ruchulu Laminated Wiro Catalog',
    category: 'Design, Print & Binding',
    serviceName: 'Wiro Spiral Binding',
    image: wiroMenuPalleImg,
    alt: 'Palle Ruchulu laminated cuisine catalog bound with sturdy black metal wiro wire',
    finish: '350 GSM Cover + Metal Wiro',
    description:
      'Heavyweight laminated food catalog bound with durable black double-loop wire for flat-lay opening.',
  },
];
