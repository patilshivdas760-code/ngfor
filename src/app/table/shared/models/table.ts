
export interface IPlanet {
  planetName: string;
  distanceFromSunKm: number;
  diameterKm: number;
  hasRings: boolean;
  numberOfMoons: number;
}

export interface IMountain {
  mountainName: string;
  heightMeters: number;
  locationContinent: string;
  firstAscentYear: number | null;
  isVolcano: boolean;
}

export interface IUniversity {
  uniName: string;
  foundedYear: number;
  countryLocated: string;
  studentCount: number;
  worldRanking: number;
}

export interface IAnimal {
  species: string;
  averageWeightKg: number;
  habitatType: string;
  lifespanYears: number;
  endangeredStatus: string;
}

export interface IApp {
  appName: string;
  categoryType: string;
  downloadsMillion: number;
  developerCompany: string;
  subscriptionRequired: boolean;
}

export interface IContinent {
  continentLabel: string;
  surfaceAreaMillionSqKm: number;
  countriesCount: number;
  populationBillion: number;
  largestCountry: string;
}

export interface IDessert {
  dessertName: string;
  sugarContentGrams: number;
  servingTemp: string;
  mainIngredient: string;
  calorieCount: number;
}

export interface IOcean {
  oceanTitle: string;
  avgDepthMeters: number;
  surfaceAreaMillionSqKm: number;
  borderingContinents: number;
  salinityPpt: number;
}

export interface IGadget {
  gadgetLabel: string;
  featuresCount: number;
  batteryLifeHours: number;
  connectivityType: string;
  weightGrams: number;
}

export interface ILandmark {
  landmarkLabel: string;
  heightMeters: number;
  visitorCountYearMillion: number;
  countryLocation: string;
  constructionYear: number;
}

export interface IVehicleModel {
  vehicleType: string;
  maxSpeedKph: number;
  fuelCapacityLiters: number;
  wheelCount: number;
  manufacturerLocation: string;
}

export interface IProfession {
  professionName: string;
  avgSalaryUSD: number;
  yearsOfStudy: number;
  riskLevel: string;
  workEnvironment: string;
}

export interface IBeverage {
  beverageTitle: string;
  caffeineMg: number;
  servingSizeMl: number;
  servedHot: boolean;
  sugarContentG: number;
}

export interface IFlower {
  flowerName: string;
  petalCount: number;
  fragranceLevel: string;
  bloomingSeason: string;
  stemLengthCm: number;
}

export interface IHotel {
  hotelLabel: string;
  stars: number;
  totalRooms: number;
  poolAvailable: boolean;
  cityLoc: string;
}

export interface IIsland {
  islandLabel: string;
  areaSqKm: number;
  countryAdmin: string;
  inhabited: boolean;
  climateType: string;
}

export interface IInsect {
  insectName: string;
  wingspanCm: number;
  legsCount: number;
  lifespanDays: number;
  canFly: boolean;
}

export interface IFestival {
  festivalName: string;
  monthObserved: string;
  durationDays: number;
  originCountry: string;
  outdoorEvent: boolean;
}

export interface IRiver {
  riverLabel: string;
  lengthKm: number;
  flowsThroughCountries: number;
  avgDepthM: number;
  deltaExists: boolean;
}

export interface ISpice {
  spiceName: string;
  colorHue: string;
  originRegion: string;
  pungencyLevel: string;
  isPowdered: boolean;
}

export interface ITool {
  toolName: string;
  weightKg: number;
  handleMaterial: string;
  manualTool: boolean;
  usageCategory: string;
}

export interface IMineral {
  mineralLabel: string;
  hardnessMoh: number;
  crystalSystem: string;
  isMetallic: boolean;
  marketPriceUSDkg: number;
}

export interface IPlanetMoon {
  moonLabel: string;
  orbitingPlanet: string;
  diameterKm: number;
  discoveredYear: number;
  surfaceMaterial: string;
}

export interface IMusicalBand {
  bandLabel: string;
  originCity: string;
  formedYear: number;
  genreStyle: string;
  albumsCount: number;
}

export interface IMetro {
  metroLabel: string;
  trackLengthKm: number;
  totalStations: number;
  dailyRidershipMillion: number;
  operatingSince: number;
}

export interface IScientificDiscovery {
  discoveryLabel: string;
  discoveredBy: string;
  yearMade: number;
  fieldArea: string;
  impactLevel: string;
}

export interface INationalPark {
  parkLabel: string;
  countryLocated: string;
  establishedYear: number;
  areaSqKm: number;
  annualVisitorsMillion: number;
}

export interface IArtPainting {
  paintingTitle: string;
  artistName: string;
  yearCreated: number;
  styleType: string;
  currentLocation: string;
}

export interface IHistoricalBattle {
  battleName: string;
  battleYear: number;
  mainCombatants: string;
  outcome: string;
  casualtiesApprox: number;
}

export interface IAward {
  awardTitle: string;
  categoryGiven: string;
  established: number;
  awardCountry: string;
  frequencyYears: number;
}

export interface IBridge {
  bridgeLabel: string;
  lengthMeters: number;
  countryLocated: string;
  builtYear: number;
  materialMain: string;
}

export interface ISpaceTelescope {
  telescopeName: string;
  launchYear: number;
  primaryMirrorM: number;
  operatorAgency: string;
  missionStatus: string;
}

export interface IFashionBrand {
  brandLabel: string;
  foundedYear: number;
  originCountry: string;
  productType: string;
  annualRevenueBillionUSD: number;
}

export interface IMusicalInstrumentPro {
  instrumentName: string;
  categoryFamily: string;
  rangeOctaves: number;
  madeOf: string;
  originCentury: number | string;
}

export interface IWebBrowser {
  browserName: string;
  developerOrg: string;
  firstReleaseYear: number;
  engineUsed: string;
  platformSupport: string;
}

export interface IAirline {
  airlineName: string;
  foundedYear: number;
  hubAirport: string;
  fleetSize: number;
  allianceMember: boolean;
}

export interface IVolcano {
  volcanoLabel: string;
  heightMeters: number;
  lastEruptionYear: number;
  locationIsland: string;
  volcanoType: string;
}

