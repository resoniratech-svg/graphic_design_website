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
import idCardImg from '../assets/images/service-idcards.jpg';
import idCardStaffVisitorImg from '../assets/images/idcard-staff-visitor.jpg';
import idCardSchoolOrangeImg from '../assets/images/idcard-school-orange.jpg';
import idCardSchoolBlueImg from '../assets/images/idcard-school-blue.jpg';
import idCardLanyardBlueImg from '../assets/images/idcard-lanyard-blue.jpg';
import idCardHoldersSetImg from '../assets/images/idcard-holders-set.jpg';
import idCardQrBackImg from '../assets/images/idcard-qr-back.jpg';
import flexImg from '../assets/images/service-flex.svg';
import flexPrinterColorjetImg from '../assets/images/flex-printer-colorjet.jpg';
import flexPrinterSolventImg from '../assets/images/flex-printer-solvent.jpg';
import flexPrinterCloseupImg from '../assets/images/flex-printer-closeup.jpg';
import visitingCardImg from '../assets/images/service-visiting-cards.jpg';
import visitingCardQrImg from '../assets/images/visiting-card-corporate-qr.jpg';
import visitingCardRoundedBlueImg from '../assets/images/visiting-card-rounded-blue.jpg';
import visitingCardTwoSidedImg from '../assets/images/visiting-card-twosided.jpg';
import visitingCardManairImg from '../assets/images/visiting-card-manair-karimnagar.jpg';
import visitingCardResoniraFrontImg from '../assets/images/visiting-card-resonira-front.jpg';
import visitingCardResoniraBackImg from '../assets/images/visiting-card-resonira-back.jpg';
import invitationImg from '../assets/images/service-invitations.svg';
import invitationPurpleRibbonImg from '../assets/images/invitation-purple-ribbon.jpg';
import invitationWeddingMandapImg from '../assets/images/invitation-wedding-mandap.jpg';
import invitationBifoldFloralImg from '../assets/images/invitation-bifold-floral.jpg';
import invitationGrandOpeningImg from '../assets/images/invitation-grand-opening.jpg';
import invitationPhotoBookmarkImg from '../assets/images/invitation-photo-bookmark.jpg';
import invitationTeluguFestivalImg from '../assets/images/invitation-telugu-festival.jpg';
import invitationGreenEnvelopeImg from '../assets/images/invitation-green-envelope.jpg';
import invitationVidhatriFlyerImg from '../assets/images/invitation-vidhatri-flyer.jpg';
import posterImg from '../assets/images/service-posters.svg';
import posterTelanganaDayImg from '../assets/images/poster-telangana-day.jpg';
import posterOpeningSoonImg from '../assets/images/poster-opening-soon.jpg';
import posterMahaShivratriImg from '../assets/images/poster-maha-shivratri.jpg';
import stickerImg from '../assets/images/service-stickers.svg';
import stickerFoilDiecutImg from '../assets/images/sticker-foil-diecut.jpg';
import stickerRoundGoldImg from '../assets/images/sticker-round-gold.jpg';
import stickerCosmeticLabelImg from '../assets/images/sticker-cosmetic-label.jpg';
import letterheadImg from '../assets/images/service-letterheads.svg';
import letterheadBlueWaveImg from '../assets/images/letterhead-blue-wave.jpg';
import letterheadNavyTealImg from '../assets/images/letterhead-navy-teal.jpg';
import letterheadCyanCorporateImg from '../assets/images/letterhead-cyan-corporate.jpg';
import certificateImg from '../assets/images/service-certificates.svg';
import certificateGoldAchievementImg from '../assets/images/certificate-gold-achievement.jpg';
import certificateBlackGoldImg from '../assets/images/certificate-black-gold.jpg';
import certificateRedModernImg from '../assets/images/certificate-red-modern.jpg';
import menuImg from '../assets/images/service-menus.svg';
import menuRestaurantNavyImg from '../assets/images/menu-restaurant-navy.jpg';
import menuTrifoldFoodImg from '../assets/images/menu-trifold-food.jpg';
import menuTableStandImg from '../assets/images/menu-table-stand.jpg';
import menuCafeSheetImg from '../assets/images/menu-cafe-sheet.jpg';
import menuPalleInsideImg from '../assets/images/menu-palle-inside.jpg';
import menuMatteCoverImg from '../assets/images/menu-matte-cover.jpg';
import menuMatteSpecsImg from '../assets/images/menu-matte-specs.jpg';
import designImg from '../assets/images/service-design.svg';
import designLogoGridImg from '../assets/images/design-logo-grid.jpg';
import designProfessionalEmblemImg from '../assets/images/design-professional-emblem.jpg';
import designCmykBrandImg from '../assets/images/design-cmyk-brand.jpg';
import rapidPrintImg from '../assets/images/service-rapid-print.jpg';
import rapidDigitalPrinterImg from '../assets/images/rapid-digital-printer.jpg';
import rapidLaminationSilverImg from '../assets/images/rapid-lamination-silver.jpg';
import rapidLaminationPouchImg from '../assets/images/rapid-lamination-pouch.jpg';
import dieCuttingImg from '../assets/images/service-die-cutting.svg';
import diecutOrangeWindowImg from '../assets/images/diecut-orange-window.jpg';
import diecutPuzzleFolderImg from '../assets/images/diecut-puzzle-folder.jpg';
import diecutShapedFolderImg from '../assets/images/diecut-shaped-folder.jpg';
import wiroBindingImg from '../assets/images/service-wiro-binding.svg';
import wiroSpiralNotebooksImg from '../assets/images/wiro-spiral-notebooks.jpg';
import wiroMetalBlueImg from '../assets/images/wiro-metal-blue.jpg';
import wiroCombSpinesImg from '../assets/images/wiro-comb-spines.jpg';
import wiroMenuPeacockImg from '../assets/images/wiro-menu-peacock.jpg';
import wiroMenuPalleImg from '../assets/images/wiro-menu-palle.jpg';

export interface ServiceGallerySlide {
  src: string;
  alt: string;
  label: string;
}

export interface PrintService {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  imageAlt: string;
  gallery?: ServiceGallerySlide[];
  turnaround: string;
  minOrder: string;
  subServices: string[];
  specifications: {
    label: string;
    value: string;
  }[];
  idealFor: string[];
}

export const SERVICES: PrintService[] = [
  {
    id: 'pamphlet-printing',
    slug: 'pamphlet-printing',
    title: 'Pamphlet Printing',
    shortDescription:
      'High-impact promotional flyers, advertising leaflets, and marketing pamphlets with vibrant color reproduction.',
    fullDescription:
      'Capture attention at every doorstep, retail counter, and trade event. Our offset and digital pamphlet printing delivers crisp typography, vivid imagery, and smooth paper textures at competitive bulk rates.',
    image: pamphletImg,
    imageAlt: 'Printed promotional pamphlets and marketing flyers on glossy art paper',
    gallery: [
      {
        src: pamphletImg,
        alt: 'Printed promotional pamphlets and marketing flyers on glossy art paper',
        label: 'Glossy Marketing Flyer',
      },
      {
        src: pamphletHealthcareRedImg,
        alt: 'Red and white healthcare promotional pamphlet and medical services leaflet',
        label: 'Healthcare Advertising Leaflet',
      },
      {
        src: pamphletMedicalGreenImg,
        alt: 'Green and white medical laboratory folded promotional pamphlet',
        label: 'Clinic & Lab Folded Leaflet',
      },
      {
        src: pamphletCorporateBlueImg,
        alt: 'Cyan and navy corporate promotional pamphlet and branded marketing collateral',
        label: 'Corporate Promotional Suite',
      },
      {
        src: pamphletRealestateBlackImg,
        alt: 'Printed black and gold real estate villa project pamphlet showing floor plans and master layout',
        label: 'Real Estate Project Pamphlet',
      },
      {
        src: pamphletBusinessPackageImg,
        alt: 'Saddle-stitched horizontal business package promotional pamphlet and plan booklet',
        label: 'Business Plan Booklet',
      },
    ],
    turnaround: '24–48 Hours',
    minOrder: '100+ Copies',
    subServices: [
      'Promotional flyers',
      'Advertising leaflets',
      'Marketing pamphlets',
    ],
    specifications: [
      { label: 'Paper Stocks', value: '90 GSM, 130 GSM & 170 GSM Gloss / Matte Art Paper' },
      { label: 'Standard Sizes', value: 'A4, A5, A6, DL & Custom Dimensions' },
      { label: 'Print Sides', value: 'Single-sided or Double-sided Full CMYK' },
      { label: 'Finishing', value: 'Precision Trimming, Center or Z-Fold Creasing' },
    ],
    idealFor: ['Product Launches', 'Retail Store Promotions', 'Coaching & Events', 'Door-to-Door Campaigns'],
  },
  {
    id: 'brochure-printing',
    slug: 'brochure-printing',
    title: 'Brochure Printing',
    shortDescription:
      'Crisply scored bi-fold, tri-fold, and company profile brochures engineered to showcase your brand story.',
    fullDescription:
      'Present your products, services, and credentials with editorial polish. Every brochure is machine-creased to prevent cracking along the fold and finished on thick art card for a substantial hand feel.',
    image: brochureImg,
    imageAlt: 'Open tri-fold corporate brochure showcasing modern layout and sharp folds',
    gallery: [
      {
        src: brochureImg,
        alt: 'Open tri-fold corporate brochure showcasing modern layout and sharp folds',
        label: 'Studio Tri-Fold Brochure',
      },
      {
        src: brochureCorporateTealImg,
        alt: 'Cyan and white tri-fold corporate services brochure showing front and inside spreads',
        label: 'Corporate Services Tri-Fold',
      },
      {
        src: brochureCorporateNavyImg,
        alt: 'Navy blue and white company profile tri-fold brochure with clean grid layout',
        label: 'Company Profile Brochure',
      },
      {
        src: brochureNatureTrifoldImg,
        alt: 'Three-view showcase of a green tri-fold brochure held in hand',
        label: 'Product & Eco Tri-Fold',
      },
    ],
    turnaround: '2–3 Days',
    minOrder: '50+ Copies',
    subServices: [
      'Bi-fold brochures',
      'Tri-fold brochures',
      'Company profile brochures',
    ],
    specifications: [
      { label: 'Paper Stocks', value: '170 GSM, 250 GSM & 300 GSM Art Card' },
      { label: 'Fold Styles', value: 'Bi-Fold, Tri-Fold, Gate Fold & Saddle-Stitched Booklets' },
      { label: 'Lamination', value: 'Velvet Matte, Glossy or Spot UV Highlights' },
      { label: 'Scoring', value: 'Anti-crack automated creasing & folding' },
    ],
    idealFor: ['Corporate Profiles', 'Real Estate Projects', 'Healthcare Clinics', 'Hospitality & Travel'],
  },
  {
    id: 'id-card-printing',
    slug: 'id-card-printing',
    title: 'ID Card Printing',
    shortDescription:
      'Durable PVC school, college, employee, and visitor ID cards paired with custom printed lanyards and holders.',
    fullDescription:
      'Secure, scuff-resistant identification badges printed directly on fused 800-micron PVC cards. We support variable data printing—student photos, employee codes, barcodes, and QR verification—with optional branded satin lanyards.',
    image: idCardStaffVisitorImg,
    imageAlt: 'Purple staff and visitor PVC ID cards with custom printed lanyards',
    gallery: [
      {
        src: idCardStaffVisitorImg,
        alt: 'Staff and Visitor dual PVC ID cards with purple printed lanyards',
        label: 'Staff & Visitor ID Cards',
      },
      {
        src: idCardSchoolOrangeImg,
        alt: 'School student ID card with vertical layout and woven lanyard',
        label: 'School ID Card',
      },
      {
        src: idCardSchoolBlueImg,
        alt: 'School ID card in hard case with custom branded blue satin lanyard',
        label: 'Printed School Lanyard',
      },
      {
        src: idCardLanyardBlueImg,
        alt: 'Custom sublimated corporate lanyard layout with safety buckle and hook',
        label: 'Custom Sublimated Lanyard',
      },
      {
        src: idCardHoldersSetImg,
        alt: 'Complete set of purple lanyards, retractable badge reels, and vertical or horizontal ID card holders',
        label: 'Lanyards, Reels & Holders Set',
      },
      {
        src: idCardImg,
        alt: 'Glossy PVC staff ID card attached to a royal-purple woven lanyard',
        label: 'Studio Staff Badge',
      },
      {
        src: idCardQrBackImg,
        alt: 'Printed double-sided PVC ID card reverse showing scannable QR code and company contact details',
        label: 'QR Code PVC ID Card',
      },
    ],
    turnaround: '24–72 Hours',
    minOrder: '10+ Cards',
    subServices: [
      'School ID cards',
      'College ID cards',
      'Employee ID cards',
      'Visitor ID cards',
    ],
    specifications: [
      { label: 'Card Material', value: '800 Micron Fused PVC (CR80 Standard Size)' },
      { label: 'Data Features', value: 'Variable Photos, Barcodes, QR Codes & RFID Options' },
      { label: 'Accessories', value: 'Sublimated Satin Lanyards, Yo-Yo Reels & Holders' },
      { label: 'Finish', value: 'Scratch-resistant Glossy or Matte Protective Overlay' },
    ],
    idealFor: ['Schools & Universities', 'Corporate Offices', 'Conferences & Expos', 'Security & Visitor Passes'],
  },
  {
    id: 'flex-printing',
    slug: 'flex-printing',
    title: 'Flex Printing',
    shortDescription:
      'Weatherproof shop banners, event backdrops, advertising flex, and portable roll-up standees in vivid high-DPI.',
    fullDescription:
      'Command street-level and stage visibility with large-format eco-solvent and UV flex printing. Built to resist sunlight and rain without fading, complete with welded hems, brass eyelets, or sleek aluminum roll-up stands.',
    image: flexPrinterColorjetImg,
    imageAlt: 'ColorJet wide-format commercial flex printing machine producing a vivid landscape banner',
    gallery: [
      {
        src: flexPrinterColorjetImg,
        alt: 'ColorJet wide-format commercial flex printing machine producing a vivid landscape banner',
        label: 'ColorJet Wide-Format Press',
      },
      {
        src: flexPrinterCloseupImg,
        alt: 'Close-up of high-DPI large-format flex printer head printing vibrant geometric graphics',
        label: 'High-DPI Eco-Solvent Printhead',
      },
      {
        src: flexPrinterSolventImg,
        alt: 'Industrial roll-to-roll solvent flex and vinyl banner printing machine',
        label: 'Roll-to-Roll Banner Printer',
      },
      {
        src: flexImg,
        alt: 'Large-format storefront flex banner and retractable exhibition roll-up standee',
        label: 'Shop Banners & Standees',
      },
    ],
    turnaround: 'Same Day / 24 Hrs',
    minOrder: 'Custom Sq. Ft.',
    subServices: [
      'Shop banners',
      'Event banners',
      'Advertising flex',
      'Promotional banners',
    ],
    specifications: [
      { label: 'Media Grades', value: 'Normal Flex, Star Blackout Flex & Backlit Media' },
      { label: 'Print Quality', value: '1440 DPI Eco-Solvent & UV Weatherproof Inks' },
      { label: 'Hardware', value: 'Brass Eyelets, Rope Stitching & Aluminum Standees' },
      { label: 'Sizing', value: 'Seamless wide-format up to 10 ft width & custom lengths' },
    ],
    idealFor: ['Retail Storefronts', 'Stage & Wedding Backdrops', 'Trade Show Booths', 'Outdoor Hoardings'],
  },
  {
    id: 'visiting-cards',
    slug: 'visiting-cards',
    title: 'Visiting Cards',
    shortDescription:
      'Memorable corporate, matte-laminated, spot UV, and customized business cards that leave a lasting impression.',
    fullDescription:
      'Your business card is often the first tangible handshake with a client. We craft thick 350–400 GSM cards with velvety soft-touch lamination, raised spot UV, rounded corners, or metallic foil accents.',
    image: visitingCardImg,
    imageAlt: 'Two neat stacks of thick matte-finish business cards with clean geometric accents',
    gallery: [
      {
        src: visitingCardImg,
        alt: 'Two neat stacks of thick matte-finish business cards with clean geometric accents',
        label: 'Matte Duplex Studio Cards',
      },
      {
        src: visitingCardQrImg,
        alt: 'Rounded-corner corporate visiting card with navy back and QR code contact details',
        label: 'Rounded Corporate QR Card',
      },
      {
        src: visitingCardRoundedBlueImg,
        alt: 'Blue and white double-sided service business card with rounded corners',
        label: 'Custom Rounded Service Card',
      },
      {
        src: visitingCardTwoSidedImg,
        alt: 'Double-sided business card showing clean front branding and back services list',
        label: 'Double-Sided Business Card',
      },
      {
        src: visitingCardResoniraFrontImg,
        alt: 'Royal purple corporate visiting card front for Resonira Technologies',
        label: 'Corporate Purple Matte Card',
      },
      {
        src: visitingCardResoniraBackImg,
        alt: 'Executive visiting card reverse side with scannable QR code and Karimnagar office details',
        label: 'Executive QR Contact Card',
      },
      {
        src: visitingCardManairImg,
        alt: 'Printed retail beauty store visiting card for Manair Cosmetics Karimnagar',
        label: 'Retail Store Visiting Card',
      },
    ],
    turnaround: '24–48 Hours',
    minOrder: '100+ Cards',
    subServices: [
      'Corporate business cards',
      'Premium visiting cards',
      'Customized visiting cards',
    ],
    specifications: [
      { label: 'Cardstock', value: '350 GSM Art Card, 400 GSM Velvet & Textured Ivory' },
      { label: 'Special Finishes', value: 'Matte Lamination, Raised Spot UV & Gold/Silver Foil' },
      { label: 'Edges', value: 'Sharp Square Cut or Precision Die-Cut Rounded Corners' },
      { label: 'Print Sides', value: 'Single or Double-Sided High-Definition Print' },
    ],
    idealFor: ['Founders & Executives', 'Sales Teams', 'Freelancers & Studios', 'Boutique Retail Brands'],
  },
  {
    id: 'invitation-cards',
    slug: 'invitation-cards',
    title: 'Invitation Cards',
    shortDescription:
      'Bespoke wedding, birthday, and corporate event invitations crafted on textured pearl & metallic cardstocks.',
    fullDescription:
      'Celebrate milestones with tactile elegance. Our design team pairs custom typography and monograms with rich textured stocks, metallic foil borders, matching lined envelopes, and RSVP inserts.',
    image: invitationPurpleRibbonImg,
    imageAlt: 'Purple satin-ribbon pocket wedding invitation card with floral crest',
    gallery: [
      {
        src: invitationPurpleRibbonImg,
        alt: 'Purple satin-ribbon pocket wedding invitation card with floral crest',
        label: 'Ribbon Pocket Wedding Invite',
      },
      {
        src: invitationWeddingMandapImg,
        alt: 'Traditional floral mandap Save the Date Indian wedding invitation card',
        label: 'Traditional Save the Date',
      },
      {
        src: invitationBifoldFloralImg,
        alt: 'Bi-fold floral wedding invitation showing venue direction map and gold ring motif',
        label: 'Bi-Fold Wedding Card',
      },
      {
        src: invitationGrandOpeningImg,
        alt: 'Grand Opening red ribbon and gold ornament event invitation card',
        label: 'Grand Opening Event Invite',
      },
      {
        src: invitationImg,
        alt: 'Luxury wedding invitation card suite with lavender envelope and gold wax seal',
        label: 'Wax-Sealed Foil Suite',
      },
      {
        src: invitationPhotoBookmarkImg,
        alt: 'Custom couple photo wedding invitation card with blue ribbon bookmark tag',
        label: 'Photo Ribbon Wedding Invite',
      },
      {
        src: invitationGreenEnvelopeImg,
        alt: 'Textured olive-green wedding invitation envelope sealed with custom monogram sticker',
        label: 'Custom Sealed Envelope',
      },
      {
        src: invitationTeluguFestivalImg,
        alt: 'Traditional Telugu community and temple festival invitation cover printed in color',
        label: 'Regional & Event Invitation',
      },
      {
        src: pamphletBusinessPackageImg,
        alt: 'Saddle-stitched horizontal event and business package booklet',
        label: 'Event Program Booklet',
      },
      {
        src: invitationVidhatriFlyerImg,
        alt: 'Full-color printed school admissions and event announcement flyer',
        label: 'School Event Announcement',
      },
    ],
    turnaround: '3–5 Days',
    minOrder: '25+ Suites',
    subServices: [
      'Wedding invitations',
      'Birthday invitations',
      'Event invitations',
    ],
    specifications: [
      { label: 'Cardstocks', value: '300–350 GSM Pearl, Linen, Cotton & Matte Textured' },
      { label: 'Embellishments', value: 'Foil Stamping, Embossing & Custom Envelope Seals' },
      { label: 'Suite Items', value: 'Main Card, RSVP Card, Itinerary Insert & Envelopes' },
      { label: 'Customization', value: 'Tailored themes, illustrations & bilingual typesetting' },
    ],
    idealFor: ['Weddings & Receptions', 'Milestone Birthdays', 'Gala Dinners', 'Grand Openings'],
  },
  {
    id: 'poster-printing',
    slug: 'poster-printing',
    title: 'Poster Printing',
    shortDescription:
      'Vibrant A3, A2, and A1 promotional posters, gallery prints, and indoor campaign displays on satin or gloss paper.',
    fullDescription:
      'Turn blank walls and storefront windows into captivating brand moments. Printed with rich pigment inks on heavyweight photo-grade poster stocks for sharp contrast and zero glare.',
    image: posterTelanganaDayImg,
    imageAlt: 'Purple and white Telangana Formation Day corporate greeting poster',
    gallery: [
      {
        src: posterTelanganaDayImg,
        alt: 'Purple and white Telangana Formation Day corporate greeting poster',
        label: 'Corporate Greeting Poster',
      },
      {
        src: posterOpeningSoonImg,
        alt: 'Restaurant grand opening promotional campaign poster',
        label: 'Retail & Launch Poster',
      },
      {
        src: posterMahaShivratriImg,
        alt: 'Festive Maha Shivratri devotional and event greeting poster',
        label: 'Festive & Event Poster',
      },
      {
        src: posterImg,
        alt: 'Trio of vibrant framed promotional posters and a rolled satin-gloss print',
        label: 'Framed & Rolled Poster Prints',
      },
    ],
    turnaround: '24 Hours',
    minOrder: '5+ Posters',
    subServices: [
      'Event & concert posters',
      'Retail window posters',
      'Educational & medical charts',
    ],
    specifications: [
      { label: 'Paper Weights', value: '170 GSM Gloss, 220 GSM Satin Photo & 250 GSM Matte' },
      { label: 'Sizes', value: 'A3, 12×18 in, 18×24 in, A2, A1 & Custom' },
      { label: 'Coating', value: 'Optional Matte or Gloss Protective Lamination' },
      { label: 'Mounting', value: 'Optional Sunboard / Foamboard Mounting' },
    ],
    idealFor: ['Retail Campaigns', 'Cultural Events', 'Studio Decor', 'Campus Announcements'],
  },
  {
    id: 'sticker-printing',
    slug: 'sticker-printing',
    title: 'Sticker Printing',
    shortDescription:
      'Custom die-cut vinyl stickers, waterproof product labels, jar seals, and tamper-evident packaging decals.',
    fullDescription:
      'Upgrade your product packaging and unboxing experience. We produce kiss-cut sticker sheets and individual die-cut decals on waterproof PVC vinyl, kraft paper, or transparent film.',
    image: stickerFoilDiecutImg,
    imageAlt: 'Custom contour die-cut product sticker label with metallic blue foil accents',
    gallery: [
      {
        src: stickerFoilDiecutImg,
        alt: 'Custom contour die-cut product sticker label with metallic blue foil accents',
        label: 'Foil Die-Cut Brand Label',
      },
      {
        src: stickerRoundGoldImg,
        alt: 'Sheet of round gold-bordered kiss-cut brand stickers held in hand',
        label: 'Round Kiss-Cut Sticker Sheet',
      },
      {
        src: stickerCosmeticLabelImg,
        alt: 'Full-color botanical round skincare jar product label stickers',
        label: 'Product & Jar Labels',
      },
      {
        src: stickerImg,
        alt: 'Custom die-cut waterproof vinyl sticker sheet and round brand seals',
        label: 'Vinyl Packaging Decals',
      },
    ],
    turnaround: '24–48 Hours',
    minOrder: '50+ Stickers',
    subServices: [
      'Die-cut logo stickers',
      'Product & bottle labels',
      'Transparent & metallic stickers',
    ],
    specifications: [
      { label: 'Materials', value: 'Waterproof White Vinyl, Clear Vinyl & Textured Paper' },
      { label: 'Shapes', value: 'Round, Square, Pill or Custom Contour Die-Cut' },
      { label: 'Adhesive', value: 'Permanent High-Tack or Clean-Peel Removable' },
      { label: 'Delivery Format', value: 'Easy-peel Sheets, Rolls or Individual Die-Cuts' },
    ],
    idealFor: ['Food & Beverage Packaging', 'Cosmetics & Skincare', 'E-Commerce Mailers', 'Brand Merch'],
  },
  {
    id: 'letterhead-printing',
    slug: 'letterhead-printing',
    title: 'Letterhead Printing',
    shortDescription:
      'Executive bond letterheads, matching envelopes, and branded corporate stationery tailored to your identity.',
    fullDescription:
      'Ensure every proposal, invoice, and official letter projects authority. Our laser-printer-safe 100–120 GSM executive bond stocks feed smoothly through office printers without ink smudging.',
    image: letterheadBlueWaveImg,
    imageAlt: 'Sky-blue curved wave A4 corporate letterhead mockup on neutral grey surface',
    gallery: [
      {
        src: letterheadBlueWaveImg,
        alt: 'Sky-blue curved wave A4 corporate letterhead mockup on neutral grey surface',
        label: 'Blue Wave A4 Letterhead',
      },
      {
        src: letterheadNavyTealImg,
        alt: 'Navy and teal corporate letterhead paired with matching business cards',
        label: 'Letterhead & Card Stationery',
      },
      {
        src: letterheadCyanCorporateImg,
        alt: 'Cyan and charcoal geometric header and footer corporate letterhead design',
        label: 'Executive Corporate Layout',
      },
      {
        src: letterheadImg,
        alt: 'Corporate stationery suite with branded A4 letterhead, presentation folder, and envelope',
        label: 'Folder & Envelope Suite',
      },
    ],
    turnaround: '2–3 Days',
    minOrder: '100+ Sheets',
    subServices: [
      'A4 corporate letterheads',
      'Matching branded envelopes',
      'Pocket presentation folders',
    ],
    specifications: [
      { label: 'Paper Stock', value: '100 GSM & 120 GSM Executive Alabaster Bond' },
      { label: 'Compatibility', value: '100% Inkjet & Laser Office Printer Safe' },
      { label: 'Print Quality', value: 'Offset crispness for fine hairlines & watermarks' },
      { label: 'Pairing', value: 'Available with DL / #10 / A4 Window Envelopes' },
    ],
    idealFor: ['Law & Advisory Firms', 'Clinics & Hospitals', 'Educational Institutions', 'Corporate Offices'],
  },
  {
    id: 'certificate-printing',
    slug: 'certificate-printing',
    title: 'Certificate Printing',
    shortDescription:
      'Prestigious parchment and linen-finish award certificates with optional foil seals and variable recipient names.',
    fullDescription:
      'Honor achievements with keepsake-quality certificates printed on 250–300 GSM textured linen or ivory cardstock. We also handle automated personalization for names, dates, and serial numbers.',
    image: certificateGoldAchievementImg,
    imageAlt: 'Printed Certificate of Achievement with gold and black curved corners and award seal',
    gallery: [
      {
        src: certificateGoldAchievementImg,
        alt: 'Printed Certificate of Achievement with gold and black curved corners and award seal',
        label: 'Gold & Black Achievement Certificate',
      },
      {
        src: certificateBlackGoldImg,
        alt: 'Certificate of Appreciation with black wave border and gold medal seal',
        label: 'Appreciation Award Layout',
      },
      {
        src: certificateRedModernImg,
        alt: 'Modern crimson and dark slate Certificate of Appreciation with crest',
        label: 'Modern Corporate Certificate',
      },
      {
        src: certificateImg,
        alt: 'Framed linen-textured certificate of achievement with embossed metallic gold seal',
        label: 'Framed Linen Foil Certificate',
      },
    ],
    turnaround: '24–48 Hours',
    minOrder: '20+ Certificates',
    subServices: [
      'Academic & training certificates',
      'Employee appreciation awards',
      'Foil-sealed merit certificates',
    ],
    specifications: [
      { label: 'Paper Stocks', value: '250 GSM Linen, 300 GSM Ivory & Parchment Card' },
      { label: 'Personalization', value: 'Variable Name & Serial Number Merge Included' },
      { label: 'Embellishments', value: 'Embossed Gold Foil Seals & Metallic Borders' },
      { label: 'Orientation', value: 'A4 / Letter Landscape or Portrait' },
    ],
    idealFor: ['Training Academies', 'Universities', 'Corporate Recognition', 'Sports & Hackathons'],
  },
  {
    id: 'menu-card-printing',
    slug: 'menu-card-printing',
    title: 'Menu Card Printing',
    shortDescription:
      'Spill-proof laminated restaurant menus, café table tents, and takeaway menu pamphlets built for daily handling.',
    fullDescription:
      'Combine appetizing layout typography with rugged durability. Our menus feature heavy 350 GSM cardstocks sealed in wipe-clean matte or velvet lamination, spiral binding, or hardbound covers.',
    image: menuRestaurantNavyImg,
    imageAlt: 'Navy and yellow laminated restaurant menu cards held in hand',
    gallery: [
      {
        src: menuRestaurantNavyImg,
        alt: 'Navy and yellow laminated restaurant menu cards held in hand',
        label: 'Dine-In Laminated Menus',
      },
      {
        src: menuTrifoldFoodImg,
        alt: 'Tri-fold restaurant food menu card with QR code and full-color dish photos',
        label: 'Tri-Fold Takeaway Menu',
      },
      {
        src: menuTableStandImg,
        alt: 'Acrylic table tent menu stand displaying fresh vegetarian restaurant menu',
        label: 'Table Tent Menu Stand',
      },
      {
        src: menuCafeSheetImg,
        alt: 'Single-sheet café food and beverage menu card with drink photography',
        label: 'Café Single-Sheet Menu',
      },
      {
        src: menuImg,
        alt: 'Open restaurant bistro menu card with crisp typography and gold corner accents',
        label: 'Bound Bistro Menu',
      },
      {
        src: wiroMenuPalleImg,
        alt: 'Palle Ruchulu glossy laminated restaurant menu cover with double-loop metal wiro binding',
        label: 'Laminated Menu Cover',
      },
      {
        src: menuPalleInsideImg,
        alt: 'Open wiro-bound restaurant menu spread showing Veg Rice, Non-Veg Rice, Biryani, Breads, and Desserts',
        label: 'Open Menu Inside Spread',
      },
      {
        src: menuMatteCoverImg,
        alt: 'Matte-black and rose-gold laminated front cover sheet printed in Karimnagar',
        label: 'Matte Black Cover Print',
      },
      {
        src: menuMatteSpecsImg,
        alt: 'Matte-black full-sheet structured grid layout with crisp white and gold typography',
        label: 'Matte Laminated Sheet Layout',
      },
    ],
    turnaround: '2–4 Days',
    minOrder: '15+ Menus',
    subServices: [
      'Dine-in laminated menus',
      'Folded takeaway menus',
      'Table tent & QR stand cards',
    ],
    specifications: [
      { label: 'Durability', value: 'Waterproof & Wipe-Clean Thermal Lamination' },
      { label: 'Formats', value: 'Single Sheet, Bi-Fold, Tri-Fold & Booklet Bound' },
      { label: 'Paper Weight', value: '300–350 GSM Cardstock or Non-Tearable Synthetic' },
      { label: 'Design Support', value: 'Clean menu engineering & QR code integration' },
    ],
    idealFor: ['Restaurants & Cafés', 'Bakeries & Cloud Kitchens', 'Hotels & Lounges', 'Salons & Spas'],
  },
  {
    id: 'logo-and-graphic-designing',
    slug: 'logo-and-graphic-designing',
    title: 'Logo and Graphic Designing',
    shortDescription:
      'Original brand logos, complete visual identities, print-ready packaging, and marketing layouts by senior designers.',
    fullDescription:
      'Great printing starts with thoughtful design. Our studio creates memorable logos, typography hierarchies, brand color systems, social graphics, and press-ready CMYK artwork tailored for flawless print output.',
    image: designLogoGridImg,
    imageAlt: 'Custom black and gold geometric logo construction grid with pen nib precision',
    gallery: [
      {
        src: designLogoGridImg,
        alt: 'Custom black and gold geometric logo construction grid with pen nib precision',
        label: 'Custom Brand Logo Grid',
      },
      {
        src: designProfessionalEmblemImg,
        alt: 'Colorful vector designer emblem featuring pencil, pen nib, and paint brush',
        label: 'Creative Studio Identity',
      },
      {
        src: designCmykBrandImg,
        alt: 'Print identity wordmark with CMYK color ring and ink splash motif',
        label: 'CMYK Print Logo Concept',
      },
      {
        src: designImg,
        alt: 'Brand logo construction grid, typography specimen, and fanned CMYK Pantone color swatches',
        label: 'Vector & Swatch Guidelines',
      },
    ],
    turnaround: '3–5 Days',
    minOrder: 'Custom Project',
    subServices: [
      'Brand logo & identity design',
      'Print-ready artwork & layout',
      'Packaging & label design',
    ],
    specifications: [
      { label: 'Deliverables', value: 'Vector AI, EPS, SVG, Print PDF & Web PNGs' },
      { label: 'Color Profiles', value: 'Both CMYK (Print) & RGB/HEX (Digital) Guides' },
      { label: 'Revisions', value: 'Collaborative concept rounds & dedicated designer' },
      { label: 'Prepress Ready', value: 'Proper bleed, crop marks & 300 DPI resolution' },
    ],
    idealFor: ['New Startups', 'Brand Refreshes', 'Product Launches', 'Event Branding'],
  },
  {
    id: 'rapid-print-and-lamination',
    slug: 'rapid-print-and-lamination',
    title: 'Rapid Print & Lamination',
    shortDescription:
      'High-speed Konica Minolta digital printing and glossy or matte thermal lamination. Send by Mail or WhatsApp and take your print.',
    fullDescription:
      'Built for urgent commercial runs without compromising quality. Using our Konica Minolta production press and wide-roller thermal lamination machine, we print, laminate, and deliver sharp colour sheets at low prices and high speed.',
    image: rapidDigitalPrinterImg,
    imageAlt: 'High-speed color digital production printer outputting vivid full-color print sheets',
    gallery: [
      {
        src: rapidDigitalPrinterImg,
        alt: 'High-speed color digital production printer outputting vivid full-color print sheets',
        label: 'High-Speed Digital Print',
      },
      {
        src: rapidLaminationSilverImg,
        alt: 'Thermal lamination machine applying protective high-gloss film over vibrant photo sheet',
        label: 'Gloss & Matte Thermal Lamination',
      },
      {
        src: rapidLaminationPouchImg,
        alt: 'Pouch laminating machine sealing a crisp landscape print in clear protective film',
        label: 'Pouch & Document Lamination',
      },
      {
        src: rapidPrintImg,
        alt: 'Omsai Graphics Rapid Print Service featuring Konica Minolta press, lamination, cutting, and binding',
        label: 'Omsai Rapid Print Desk',
      },
    ],
    turnaround: 'Same Day / Express',
    minOrder: '1+ Sheets',
    subServices: [
      'Konica Minolta Rapid Print',
      'Gloss & Matte Lamination',
      'Email / WhatsApp Quick Print',
    ],
    specifications: [
      { label: 'Digital Press', value: 'Latest Konica Minolta High-Speed Production Press' },
      { label: 'Lamination Options', value: 'Single & Double-Sided Gloss, Matte & Velvet Film' },
      { label: 'Workflow', value: 'Send Mail (omsaigraphics18@gmail.com) or WhatsApp → Take Print' },
      { label: 'Sheet Sizes', value: 'A4, A3, 12×18 in & 13×19 in Heavy Cardstocks' },
    ],
    idealFor: ['Urgent Presentations', 'Shop Flyers & Menus', 'Photo & Certificate Prints', 'Short-Run Brochures'],
  },
  {
    id: 'program-and-die-cutting',
    slug: 'program-and-die-cutting',
    title: 'Program & Die Cutting',
    shortDescription:
      'Automated programming cutting machine trims plus half & small die cutting for stickers, labels, packaging tags, and custom shapes.',
    fullDescription:
      'Achieve razor-accurate edges and custom contours on every print batch. Our digital programming cutting machine handles bulk straight trims cleanly, while our half-cut and small die-cutting units produce kiss-cut stickers and shaped tags.',
    image: diecutOrangeWindowImg,
    imageAlt: 'Precision die-cut terracotta orange corporate folder with geometric window cutout',
    gallery: [
      {
        src: diecutOrangeWindowImg,
        alt: 'Precision die-cut terracotta orange corporate folder with geometric window cutout',
        label: 'Window Die-Cut Folder',
      },
      {
        src: diecutPuzzleFolderImg,
        alt: 'Deep blue puzzle-shaped die-cut welcome folder with white inner insert',
        label: 'Puzzle Contour Die-Cut',
      },
      {
        src: diecutShapedFolderImg,
        alt: 'Custom letter-shaped blue die-cut banking brochure and card holder',
        label: 'Custom Shaped Brochure Cut',
      },
      {
        src: dieCuttingImg,
        alt: 'Programming cutting machine and half & small die cutting studio diagram',
        label: 'Program & Half-Cut Spec',
      },
    ],
    turnaround: '24 Hours',
    minOrder: 'Custom Batch',
    subServices: [
      'Programming Cutting Machine',
      'Half & Small Die Cutting',
      'Kiss-Cut Stickers & Tags',
    ],
    specifications: [
      { label: 'Guillotine Cutting', value: 'Digital Programming Cutting Machine for ±0.2 mm accuracy' },
      { label: 'Die Cutting', value: 'Half-Cut (Kiss-Cut) & Small Custom Shape Die Cutting' },
      { label: 'Materials', value: 'Art Card, Sticker Sheets, PVC & Packaging Board' },
      { label: 'Applications', value: 'Product Labels, Hang Tags, Shaped Cards & Booklets' },
    ],
    idealFor: ['Sticker & Label Batches', 'Bulk Card Trimming', 'Product Hang Tags', 'Custom Packaging'],
  },
  {
    id: 'wiro-spiral-binding',
    slug: 'wiro-spiral-binding',
    title: 'Wiro Spiral Binding',
    shortDescription:
      'Durable metal wiro and spiral binding for project reports, desk calendars, corporate diaries, and training manuals.',
    fullDescription:
      'Give manuals, reports, calendars, and notebooks a clean 360-degree lay-flat finish. We offer sturdy double-loop metal wiro and PVC spiral binding paired with laminated front and back protective covers.',
    image: wiroSpiralNotebooksImg,
    imageAlt: 'Stacked colorful spiral coil bound notebooks with glossy laminated covers',
    gallery: [
      {
        src: wiroSpiralNotebooksImg,
        alt: 'Stacked colorful spiral coil bound notebooks with glossy laminated covers',
        label: 'Spiral Coil Bound Notebooks',
      },
      {
        src: wiroMetalBlueImg,
        alt: 'Double-loop royal blue metal wiro bound report and presentation book',
        label: 'Double-Loop Metal Wiro',
      },
      {
        src: wiroCombSpinesImg,
        alt: 'Colorful multi-size comb and spiral binding spines for reports and manuals',
        label: 'Multi-Color Spine Binding',
      },
      {
        src: wiroBindingImg,
        alt: 'Double-loop metal wiro spiral bound books, desk calendars, and reports',
        label: 'Calendars & Reports Binding',
      },
      {
        src: wiroMenuPeacockImg,
        alt: 'Glossy laminated restaurant menu booklet finished with double-loop black metal wiro binding',
        label: 'Wiro Bound Menu Booklet',
      },
      {
        src: wiroMenuPalleImg,
        alt: 'Palle Ruchulu laminated cuisine catalog bound with sturdy black metal wiro wire',
        label: 'Laminated Wiro Catalog',
      },
    ],
    turnaround: 'Same Day / 24 Hrs',
    minOrder: '1+ Books',
    subServices: [
      'Double-loop Wiro Binding',
      'PVC Spiral Binding',
      'Calendars & Report Binding',
    ],
    specifications: [
      { label: 'Wire Options', value: 'Black, White & Silver Double-Loop Metal Wiro & Spiral Coils' },
      { label: 'Covers', value: 'Clear Acetate, Matte Laminated & Hardboard Covers' },
      { label: 'Opening Style', value: 'Full 360° Flat-Lay & Tear-Resistant Punching' },
      { label: 'Sizes', value: 'A5, A4, A3 & Custom Desk Calendar Formats' },
    ],
    idealFor: ['Desk & Wall Calendars', 'Academic & Project Reports', 'Company Manuals', 'Custom Planners'],
  },
];

export function getServiceBySlug(slug: string): PrintService | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
