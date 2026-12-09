// Geographically accurate Mercator-projected map geometry and coordinates
// Source: geoBoundaries PAK-ADM1 simplified administrative boundaries + verified GPS coordinates

export interface ProvinceShape {
  iso: "PK-BA" | "PK-SD" | "PK-GB" | "PK-JK" | "PK-KP" | "PK-PB" | "PK-IS";
  name: string;
  d: string;
}

export interface CityMarker {
  id: string;
  name: string;
  province: ProvinceShape["iso"];
  lat: number;
  lon: number;
  x: number;
  y: number;
  latDms: string;
  lonDms: string;
}

export interface PeshawarHub {
  id: string;
  name: string;
  lat: number;
  lon: number;
  x: number;
  y: number;
  latDms: string;
  lonDms: string;
  tag: string;
  description: string;
  sectorPath: string;
}

export interface NationalZone {
  id: "peshawar-kpk" | "islamabad-rwp" | "lahore-punjab" | "karachi-sindh" | "global-remote";
  label: string;
  shortLabel: string;
  badge: string;
  deliveryMode: string;
  highlightProvinces: ProvinceShape["iso"][];
  primaryCityId: string;
  secondaryCityIds?: string[];
  latDms: string;
  lonDms: string;
  summary: string;
  areas: string[];
  isGlobal?: boolean;
}

export const MAP_VIEWBOX = "0 0 660 600";

export const PAKISTAN_PROVINCES: ProvinceShape[] = [
  {
    "iso": "PK-BA",
    "name": "Balochistan",
    "d": "M243.3,509.6 L253.0,506.3 L260.6,490.4 L268.3,480.5 L268.4,469.4 L261.2,456.2 L259.2,447.8 L261.2,418.1 L267.4,408.9 L268.6,403.3 L280.8,402.2 L295.6,390.2 L300.2,388.8 L303.3,383.5 L331.9,381.8 L329.8,377.7 L336.8,369.9 L335.1,365.0 L341.6,357.4 L343.6,351.5 L337.4,344.8 L338.1,337.5 L342.9,333.9 L349.7,321.5 L352.3,313.9 L349.3,310.7 L353.5,301.2 L352.8,296.7 L358.5,290.7 L359.5,282.6 L359.6,268.9 L354.8,270.0 L353.1,272.5 L352.3,268.2 L349.7,266.9 L350.8,254.2 L348.3,253.4 L346.3,246.3 L341.5,246.8 L337.6,251.6 L331.2,251.7 L327.6,249.6 L319.5,259.2 L315.3,261.1 L312.3,261.0 L305.3,252.8 L297.0,255.3 L292.0,252.4 L286.9,259.5 L282.1,260.0 L278.5,263.8 L272.2,264.2 L273.7,268.4 L279.4,268.8 L279.3,271.7 L269.0,275.6 L258.1,275.4 L255.7,274.4 L255.8,271.7 L249.8,273.6 L240.6,284.8 L235.6,286.2 L234.0,289.0 L230.9,300.6 L232.5,312.1 L229.3,319.4 L233.1,324.4 L228.3,328.0 L192.5,338.5 L180.9,337.0 L169.7,338.2 L159.3,343.6 L143.8,340.5 L106.8,344.1 L53.6,327.7 L67.6,344.4 L69.6,352.4 L73.7,355.9 L78.2,366.3 L83.3,372.2 L89.7,377.2 L104.8,381.1 L110.9,387.7 L116.7,387.3 L115.7,397.8 L118.3,411.8 L116.5,423.4 L122.5,425.0 L130.0,423.0 L134.0,427.7 L131.5,429.7 L128.8,446.3 L118.3,445.6 L104.8,448.3 L99.4,452.0 L96.8,460.3 L91.9,457.4 L84.3,461.2 L81.7,474.2 L83.3,478.5 L78.5,479.4 L76.8,495.7 L76.8,497.8 L82.1,500.2 L80.1,504.7 L91.9,501.5 L95.1,497.2 L99.0,499.6 L100.1,503.4 L102.4,502.3 L102.4,498.4 L106.8,496.5 L139.2,499.2 L139.9,496.2 L144.9,493.2 L160.8,494.4 L170.7,498.8 L175.4,497.4 L176.0,501.1 L178.3,501.6 L178.6,497.3 L181.8,495.4 L196.0,496.3 L200.0,494.0 L210.4,495.8 L229.6,491.6 L237.3,493.6 L232.4,489.9 L226.2,491.3 L226.8,488.5 L232.1,487.4 L240.5,491.5 L240.7,496.8 L245.5,499.9 L243.3,509.6 Z"
  },
  {
    "iso": "PK-SD",
    "name": "Sindh",
    "d": "M243.3,509.6 L243.7,512.5 L255.1,513.7 L259.1,516.7 L258.8,523.4 L268.5,545.7 L279.5,550.7 L282.4,547.3 L286.6,552.0 L288.0,547.8 L290.9,548.5 L298.4,543.6 L310.7,544.4 L310.9,532.5 L314.1,534.9 L316.4,532.7 L319.0,534.6 L338.3,532.7 L342.5,536.8 L352.4,536.9 L355.5,532.5 L367.9,528.5 L370.3,528.9 L371.6,534.9 L379.1,534.8 L382.0,530.9 L386.4,530.0 L387.5,527.8 L384.7,527.1 L383.8,522.6 L385.9,517.0 L379.7,501.3 L372.6,492.8 L372.1,481.8 L359.4,481.2 L353.4,472.9 L355.5,450.5 L351.7,448.4 L343.8,449.3 L333.6,442.7 L335.7,428.5 L350.1,413.0 L355.0,403.3 L346.8,394.6 L344.5,382.9 L335.4,379.7 L330.7,382.3 L303.3,383.5 L300.2,388.8 L295.6,390.2 L280.8,402.2 L268.6,403.3 L267.4,408.9 L261.2,418.1 L259.2,447.8 L261.2,456.2 L268.4,469.4 L268.3,480.5 L260.6,490.4 L253.0,506.3 L243.3,509.6 Z"
  },
  {
    "iso": "PK-GB",
    "name": "Gilgit-Baltistan",
    "d": "M530.7,144.3 L543.8,145.6 L548.4,140.4 L557.9,141.0 L564.4,134.8 L572.2,134.4 L580.0,127.0 L594.4,121.5 L597.3,117.5 L603.8,114.6 L606.4,110.0 L604.3,108.2 L593.0,110.4 L569.5,96.6 L568.9,92.0 L556.3,94.3 L552.8,89.4 L547.5,87.8 L549.2,72.6 L539.7,58.7 L531.1,60.0 L528.6,52.2 L519.9,48.6 L512.2,51.1 L504.0,48.2 L489.1,51.9 L483.6,55.6 L479.2,52.7 L474.9,52.7 L472.2,54.0 L477.8,58.3 L477.8,61.5 L467.7,62.4 L460.9,60.1 L453.6,62.2 L444.4,75.5 L436.0,79.7 L434.3,93.8 L436.5,96.1 L453.7,95.9 L453.2,100.3 L456.3,104.3 L474.2,110.6 L472.2,115.5 L473.7,121.1 L478.6,121.6 L488.8,127.2 L499.2,125.5 L502.6,133.8 L510.1,138.8 L523.4,139.8 L530.7,144.3 Z"
  },
  {
    "iso": "PK-JK",
    "name": "Azad Kashmir",
    "d": "M485.7,125.5 L484.3,132.0 L481.1,136.1 L473.5,138.1 L470.7,146.5 L463.4,147.5 L462.0,155.7 L467.3,173.3 L468.5,204.0 L474.6,207.4 L477.7,206.4 L480.7,209.8 L492.9,215.5 L492.0,207.7 L487.0,206.5 L481.2,200.0 L487.1,190.6 L486.9,186.9 L481.1,182.6 L481.5,178.4 L484.3,175.4 L489.2,174.4 L491.4,169.7 L480.0,168.1 L478.1,166.1 L482.0,161.5 L480.5,157.5 L475.5,155.2 L476.6,150.7 L481.3,143.3 L492.1,138.7 L515.5,144.7 L530.7,144.3 L523.4,139.8 L510.1,138.8 L502.6,133.8 L499.2,125.5 L492.5,127.2 L485.7,125.5 Z"
  },
  {
    "iso": "PK-KP",
    "name": "Khyber Pakhtunkhwa",
    "d": "M359.5,281.9 L364.9,279.8 L368.7,274.8 L376.0,276.6 L379.6,270.6 L379.2,261.8 L384.5,254.0 L389.7,237.4 L394.0,233.2 L393.9,228.5 L391.6,228.1 L387.9,222.1 L388.0,213.4 L390.8,210.5 L399.0,208.5 L397.6,201.0 L402.6,201.1 L404.6,205.2 L407.1,204.8 L407.4,195.2 L414.8,189.7 L417.4,180.4 L424.0,178.0 L424.5,173.6 L431.3,168.4 L434.3,168.3 L437.0,173.0 L440.8,170.8 L444.8,178.8 L454.5,175.6 L464.7,166.0 L462.0,155.7 L463.4,147.5 L470.7,146.5 L473.5,138.1 L481.1,136.1 L484.3,132.0 L485.3,124.9 L472.4,119.1 L474.2,110.6 L456.3,104.3 L453.2,100.3 L453.7,95.9 L438.9,97.0 L434.3,93.8 L435.1,81.1 L444.4,75.5 L452.5,66.2 L453.0,62.6 L460.9,60.1 L467.7,62.4 L478.3,61.0 L477.8,58.3 L472.2,54.0 L437.0,55.7 L424.4,59.6 L422.2,63.4 L410.3,71.7 L405.1,70.3 L403.9,75.1 L390.1,87.5 L399.4,95.4 L401.7,101.1 L400.6,104.3 L405.2,111.5 L401.3,117.2 L403.9,120.8 L399.7,130.7 L387.4,140.7 L386.8,146.5 L383.1,146.5 L384.1,151.5 L388.6,155.2 L387.9,163.7 L378.9,170.7 L363.4,170.4 L350.7,166.2 L347.2,168.7 L349.0,176.5 L355.3,179.8 L356.2,187.9 L361.1,194.3 L349.4,203.6 L339.1,203.0 L335.6,204.8 L334.3,208.0 L339.1,209.9 L339.4,215.4 L335.2,218.4 L335.2,224.6 L327.5,230.0 L326.9,242.8 L331.2,251.7 L337.6,251.6 L341.5,246.8 L347.1,246.9 L346.3,249.5 L350.8,254.2 L349.7,266.9 L352.3,268.2 L353.1,272.5 L354.8,270.0 L359.6,268.9 L359.5,281.9 Z"
  },
  {
    "iso": "PK-PB",
    "name": "Punjab",
    "d": "M331.9,381.5 L336.9,379.7 L344.5,382.9 L346.8,394.6 L355.0,403.3 L360.4,397.5 L366.4,396.0 L370.7,399.6 L374.3,407.8 L379.5,407.9 L390.2,402.4 L405.4,401.2 L410.0,398.7 L413.2,390.2 L421.6,381.9 L426.7,368.3 L445.1,358.6 L455.6,340.1 L459.9,324.4 L473.0,319.8 L478.2,315.6 L478.4,310.1 L475.8,307.4 L477.4,305.4 L484.2,298.1 L489.6,297.4 L500.8,282.0 L504.3,281.5 L503.8,279.2 L498.1,278.2 L501.7,266.9 L498.0,254.8 L511.2,243.3 L516.3,244.1 L523.6,241.3 L527.2,235.1 L517.1,227.1 L513.9,228.5 L504.3,227.2 L502.1,223.3 L503.8,214.5 L499.3,217.5 L493.5,216.3 L477.7,206.4 L474.6,207.4 L469.3,204.9 L467.1,192.5 L467.3,173.3 L464.7,166.0 L454.1,175.9 L458.9,180.8 L453.6,188.4 L451.4,187.9 L449.6,182.4 L444.3,185.0 L443.0,183.5 L442.4,180.8 L445.5,179.0 L440.8,170.8 L437.0,173.0 L434.3,168.3 L430.9,168.6 L424.5,173.6 L424.0,178.0 L417.4,180.4 L414.8,189.7 L407.4,195.2 L407.1,204.8 L404.6,205.2 L402.6,201.1 L397.6,201.0 L399.0,208.5 L390.8,210.5 L388.0,213.4 L387.9,222.1 L391.6,228.1 L393.9,228.5 L394.0,233.2 L389.7,237.4 L384.5,254.0 L379.2,261.8 L379.6,270.6 L376.9,276.1 L368.7,274.8 L364.9,279.8 L360.0,281.3 L358.5,290.7 L352.8,296.7 L353.5,301.2 L349.3,310.7 L352.2,314.6 L342.9,333.9 L338.1,337.5 L337.4,344.8 L343.6,351.5 L341.6,357.4 L335.1,365.0 L336.8,369.9 L329.8,377.7 L331.9,381.5 Z"
  },
  {
    "iso": "PK-IS",
    "name": "Islamabad Capital Territory",
    "d": "M445.5,179.0 L442.4,180.8 L443.0,183.5 L444.3,185.0 L449.6,182.4 L451.8,185.3 L451.4,187.9 L452.9,188.4 L455.8,186.5 L457.2,182.1 L458.9,181.2 L458.1,179.3 L454.1,175.9 L448.2,177.4 L445.5,179.0 Z"
  }
];

export const PAKISTAN_CITIES: CityMarker[] = [
  {
    "id": "peshawar",
    "name": "Peshawar",
    "province": "PK-KP",
    "lat": 34.0151,
    "lon": 71.5249,
    "x": 401.1,
    "y": 167.9,
    "latDms": "N 34° 00' 54.4\"",
    "lonDms": "E 71° 31' 29.6\""
  },
  {
    "id": "islamabad",
    "name": "Islamabad",
    "province": "PK-IS",
    "lat": 33.6844,
    "lon": 73.0479,
    "x": 450.8,
    "y": 180.9,
    "latDms": "N 33° 41' 03.8\"",
    "lonDms": "E 73° 02' 52.4\""
  },
  {
    "id": "rawalpindi",
    "name": "Rawalpindi",
    "province": "PK-PB",
    "lat": 33.5651,
    "lon": 73.0169,
    "x": 449.8,
    "y": 185.5,
    "latDms": "N 33° 33' 54.4\"",
    "lonDms": "E 73° 01' 00.8\""
  },
  {
    "id": "faisalabad",
    "name": "Faisalabad",
    "province": "PK-PB",
    "lat": 31.4504,
    "lon": 73.135,
    "x": 453.7,
    "y": 267.4,
    "latDms": "N 31° 27' 01.4\"",
    "lonDms": "E 73° 08' 06.0\""
  },
  {
    "id": "lahore",
    "name": "Lahore",
    "province": "PK-PB",
    "lat": 31.5204,
    "lon": 74.3587,
    "x": 493.6,
    "y": 264.7,
    "latDms": "N 31° 31' 13.4\"",
    "lonDms": "E 74° 21' 31.3\""
  },
  {
    "id": "karachi",
    "name": "Karachi",
    "province": "PK-SD",
    "lat": 24.8607,
    "lon": 67.0011,
    "x": 253.5,
    "y": 511.6,
    "latDms": "N 24° 51' 38.5\"",
    "lonDms": "E 67° 00' 04.0\""
  }
];

export const NATIONAL_ZONES: NationalZone[] = [
  {
    id: "peshawar-kpk",
    label: "Peshawar & KPK",
    shortLabel: "Peshawar",
    badge: "Headquarters",
    deliveryMode: "On-Site Meetings & Full Delivery",
    highlightProvinces: ["PK-KP"],
    primaryCityId: "peshawar",
    latDms: "N 34° 00' 54.4\"",
    lonDms: "E 71° 31' 29.6\"",
    summary:
      "SECP-registered headquarters serving Hayatabad, University Road, Saddar, Gulbahar, Warsak Road, Ring Road, Industrial Estate & across KPK.",
    areas: [
      "Hayatabad",
      "University Road",
      "Saddar",
      "Gulbahar",
      "Warsak Road",
      "Ring Road",
      "Industrial Estate",
      "Khyber Pakhtunkhwa",
    ],
  },
  {
    id: "islamabad-rwp",
    label: "Islamabad & RWP",
    shortLabel: "Islamabad",
    badge: "Twin Cities Hub",
    deliveryMode: "Hybrid & Scheduled On-Site",
    highlightProvinces: ["PK-IS"],
    primaryCityId: "islamabad",
    secondaryCityIds: ["rawalpindi"],
    latDms: "N 33° 41' 03.8\"",
    lonDms: "E 73° 02' 52.4\"",
    summary:
      "Dedicated software engineering, SaaS platforms, AI automation, and enterprise consulting for organizations across Islamabad and Rawalpindi.",
    areas: ["Islamabad", "Rawalpindi"],
  },
  {
    id: "lahore-punjab",
    label: "Lahore & Punjab",
    shortLabel: "Punjab",
    badge: "Commercial Hub",
    deliveryMode: "Structured Remote Delivery",
    highlightProvinces: ["PK-PB"],
    primaryCityId: "lahore",
    secondaryCityIds: ["faisalabad"],
    latDms: "N 31° 31' 13.4\"",
    lonDms: "E 74° 21' 31.3\"",
    summary:
      "Custom ERP, CRM, e-commerce platforms, and SEO growth campaigns built for fast-scaling brands in Lahore, Faisalabad, and across Punjab.",
    areas: ["Lahore", "Faisalabad"],
  },
  {
    id: "karachi-sindh",
    label: "Karachi & Sindh",
    shortLabel: "Sindh",
    badge: "Coastal Metro",
    deliveryMode: "Structured Remote Delivery",
    highlightProvinces: ["PK-SD"],
    primaryCityId: "karachi",
    latDms: "N 24° 51' 38.5\"",
    lonDms: "E 67° 00' 04.0\"",
    summary:
      "High-performance web applications, mobile apps, and digital transformation systems serving businesses and retailers in Karachi.",
    areas: ["Karachi"],
  },
  {
    id: "global-remote",
    label: "International",
    shortLabel: "Global",
    badge: "Worldwide Reach",
    deliveryMode: "Remote Worldwide",
    highlightProvinces: ["PK-KP", "PK-IS", "PK-PB", "PK-SD", "PK-BA", "PK-GB", "PK-JK"],
    primaryCityId: "peshawar",
    secondaryCityIds: ["islamabad", "lahore", "faisalabad", "karachi"],
    latDms: "N 34° 00' 54.4\"",
    lonDms: "E 71° 31' 29.6\"",
    summary:
      "Cross-border remote engineering, dedicated product teams, and digital marketing from our Peshawar HQ to clients worldwide.",
    areas: ["Across Pakistan", "International Remote"],
    isGlobal: true,
  },
];

export const PESHAWAR_METRO_OUTLINE = "M120.0,145.0 L260.0,110.0 L415.0,105.0 L545.0,155.0 L588.0,285.0 L555.0,435.0 L445.0,492.0 L215.0,495.0 L92.0,465.0 L72.0,330.0 Z";

export const PESHAWAR_ROADS = {
  "eastWestSpine": "M110,348.2 L192.5,341.5 L302.5,308.4 L385,325 L431.8,334.9 L530.8,301.7 L585.7,288.5",
  "ringRoadArc": "M156.7,368.1 L211.8,434.4 L330,447.7 L448.2,421.1 L525.2,374.7 L558.2,295.1 L503.2,222.1",
  "warsakSpur": "M420.7,334.9 L404.2,255.3 L393.3,169 L365.7,112.6",
  "hayatabadLoop": "M123.7,321.6 L170.5,364.8 L154,411.2 L132,441 L178.8,454.3"
};

const HUB_DESCRIPTIONS: Record<string, string> = {
  hayatabad: "On-site strategy & enterprise builds for clinics, schools, and growing tech firms in Hayatabad.",
  "industrial-estate": "Custom ERP, inventory, and production workflow systems for Industrial Estate manufacturers.",
  "university-road": "Web platforms, portals, and digital marketing along Peshawar's academic & startup corridor.",
  "warsak-road": "Responsive websites, local SEO, and lead-generation systems for Warsak Road businesses.",
  saddar: "Direct consultation in Saddar's commercial center for retailers, agencies, and service providers.",
  "ring-road": "Logistics, POS, and multi-branch software solutions supporting Ring Road enterprises.",
  gulbahar: "Modern web, mobile, and brand identity services for Gulbahar retail & service businesses.",
};

export const PESHAWAR_HUBS: PeshawarHub[] = [
  {
    "id": "hayatabad",
    "name": "Hayatabad",
    "lat": 33.9888,
    "lon": 71.447,
    "tag": "Commercial & IT Township",
    "x": 170.5,
    "y": 365.4,
    "sectorPath": "M120.0,145.0 L148.4,137.9 L294.9,467.3 L76.9,363.0 L72.0,330.0 Z",
    "latDms": "N 33° 59' 19.7\"",
    "lonDms": "E 71° 26' 49.2\"",
    "description": ""
  },
  {
    "id": "industrial-estate",
    "name": "Industrial Estate",
    "lat": 33.968,
    "lon": 71.435,
    "tag": "Manufacturing & B2B Ops",
    "x": 137.5,
    "y": 434.4,
    "sectorPath": "M294.9,467.3 L305.3,480.8 L306.7,493.8 L215.0,495.0 L92.0,465.0 L76.9,363.0 Z",
    "latDms": "N 33° 58' 04.8\"",
    "lonDms": "E 71° 26' 06.0\"",
    "description": ""
  },
  {
    "id": "university-road",
    "name": "University Road",
    "lat": 34.0065,
    "lon": 71.495,
    "tag": "Academic & Startup Corridor",
    "x": 302.5,
    "y": 306.7,
    "sectorPath": "M305.3,480.8 L294.9,467.3 L148.4,137.9 L183.1,129.2 L379.6,258.8 L338.4,424.9 Z",
    "latDms": "N 34° 00' 23.4\"",
    "lonDms": "E 71° 29' 42.0\"",
    "description": ""
  },
  {
    "id": "warsak-road",
    "name": "Warsak Road",
    "lat": 34.048,
    "lon": 71.528,
    "tag": "North Residential & Retail",
    "x": 393.3,
    "y": 169,
    "sectorPath": "M449.2,245.5 L379.6,258.8 L183.1,129.2 L260.0,110.0 L415.0,105.0 L540.1,153.1 Z",
    "latDms": "N 34° 02' 52.8\"",
    "lonDms": "E 71° 31' 40.8\"",
    "description": ""
  },
  {
    "id": "saddar",
    "name": "Saddar",
    "lat": 33.9973,
    "lon": 71.5397,
    "tag": "Cantonment & Financial Core",
    "x": 425.4,
    "y": 337.2,
    "sectorPath": "M485.6,344.9 L338.4,424.9 L379.6,258.8 L449.2,245.5 Z",
    "latDms": "N 33° 59' 50.3\"",
    "lonDms": "E 71° 32' 22.9\"",
    "description": ""
  },
  {
    "id": "ring-road",
    "name": "Ring Road",
    "lat": 33.9785,
    "lon": 71.552,
    "tag": "Logistics & Transit Belt",
    "x": 459.3,
    "y": 399.6,
    "sectorPath": "M305.3,480.8 L338.4,424.9 L485.6,344.9 L563.3,397.4 L555.0,435.0 L445.0,492.0 L306.7,493.8 Z",
    "latDms": "N 33° 58' 42.6\"",
    "lonDms": "E 71° 33' 07.2\"",
    "description": ""
  },
  {
    "id": "gulbahar",
    "name": "Gulbahar",
    "lat": 34.0085,
    "lon": 71.5765,
    "tag": "East Commercial District",
    "x": 526.6,
    "y": 300.1,
    "sectorPath": "M485.6,344.9 L449.2,245.5 L540.1,153.1 L545.0,155.0 L588.0,285.0 L563.3,397.4 Z",
    "latDms": "N 34° 00' 30.6\"",
    "lonDms": "E 71° 34' 35.4\"",
    "description": ""
  }
].map((hub) => ({
  ...hub,
  description: HUB_DESCRIPTIONS[hub.id] ?? "",
}));

export const BUSINESS_SECTORS = [
  "Local Startups",
  "Service Providers",
  "Retailers",
  "Schools & Academies",
  "Clinics & Healthcare",
  "Real Estate",
  "Growing Enterprises",
] as const;
