// Enums provide better type safety and are easier to work with
export enum DayOfWeek {
  SUNDAY = 'Sunday',
  MONDAY = 'Monday',
  TUESDAY = 'Tuesday',
  WEDNESDAY = 'Wednesday',
  THURSDAY = 'Thursday',
  FRIDAY = 'Friday',
  SATURDAY = 'Saturday',
}

export enum MeetingType {
  TWELVE_STEPS_TRADITIONS = '12 Steps & 12 Traditions',
  AS_BILL_SEES_IT = 'As Bill Sees It',
  BIG_BOOK = 'Big Book',
  CLOSED = 'Closed',
  DAILY_REFLECTIONS = 'Daily Reflections',
  DISCUSSION = 'Discussion',
  FRAGRANCE_FREE = 'Fragrance Free',
  GRAPEVINE = 'Grapevine',
  LGBTQ = 'LGBTQ',
  LITERATURE = 'Literature',
  LIVING_SOBER = 'Living Sober',
  MEDITATION = 'Meditation',
  MEN = 'Men',
  NEWCOMER = 'Newcomer',
  OPEN = 'Open',
  PEOPLE_OF_COLOR = 'People of Color',
  PROFESSIONALS = 'Professionals',
  SECULAR = 'Secular',
  SPANISH = 'Spanish',
  SPEAKER = 'Speaker',
  STEP_MEETING = 'Step Meeting',
  STEP_STUDY = 'Step Study',
  TRADITION_STUDY = 'Tradition Study',
  WHEELCHAIR_ACCESS = 'Wheelchair Access',
  WHEELCHAIR_ACCESSIBLE_BATHROOM = 'Wheelchair-Accessible Bathroom',
  WOMEN = 'Women',
  YOUNG_PEOPLE = 'Young People',
}

export enum Language {
  AFRIKAANS = 'Afrikaans',
  AMHARIC = 'Amharic',
  ARABIC = 'Arabic',
  BULGARIAN = 'Bulgarian',
  CROATIAN = 'Croatian',
  DANISH = 'Danish',
  DUTCH = 'Dutch',
  ENGLISH = 'English',
  FINNISH = 'Finnish',
  FRENCH = 'French',
  GEORGIAN = 'Georgian',
  GERMAN = 'German',
  GREEK = 'Greek',
  HEBREW = 'Hebrew',
  HINDI = 'Hindi',
  HUNGARIAN = 'Hungarian',
  ICELANDIC = 'Icelandic',
  ITALIAN = 'Italian',
  JAPANESE = 'Japanese',
  KOREAN = 'Korean',
  LITHUANIAN = 'Lithuanian',
  MALAYALAM = 'Malayalam',
  MALTESE = 'Maltese',
  NEPALI = 'Nepali',
  NORWEGIAN = 'Norwegian',
  PERSIAN = 'Persian',
  POLISH = 'Polish',
  PORTUGUESE = 'Portuguese',
  PUNJABI = 'Punjabi',
  RUSSIAN = 'Russian',
  SLOVAK = 'Slovak',
  SLOVENIAN = 'Slovenian',
  SPANISH = 'Spanish',
  SWEDISH = 'Swedish',
  TAGALOG = 'Tagalog',
  THAI = 'Thai',
  TURKISH = 'Turkish',
  UKRAINIAN = 'Ukrainian',
}

export enum Timezone {
  // Standard Time Zones
  EST = 'America/New_York', // Eastern Standard Time
  CST = 'America/Chicago', // Central Standard Time
  MST = 'America/Denver', // Mountain Standard Time
  PST = 'America/Los_Angeles', // Pacific Standard Time
  AST = 'America/Halifax', // Atlantic Standard Time
  HST = 'Pacific/Honolulu', // Hawaii Standard Time
  AKST = 'America/Anchorage', // Alaska Standard Time
}

// Better time handling with validation
export interface MeetingTime {
  startTime: string; // Format: "HH:MM" (24-hour format, e.g., "14:30")
  endTime: string; // Format: "HH:MM" (24-hour format, e.g., "15:30")
  duration?: number; // Duration in minutes (calculated field)
}

// More structured online meeting details
export interface OnlineMeetingDetails {
  platform?: 'Zoom' | 'Google Meet' | 'Microsoft Teams' | 'Other';
  url: string;
  meetingId?: string;
  password?: string;
  accessNotes?: string; // Additional access instructions
  isHybrid?: boolean; // Can attend both online and in-person
}

// Enhanced phone details
export interface PhoneDetails {
  phoneNumber: string; // Primary phone number
  alternateNumber?: string;
  accessCode?: string;
  phoneNotes?: string;
}

// More comprehensive location information
export interface LocationInfo {
  attendInPerson: boolean;
  venue?: {
    name: string;
    address: {
      street: string;
      city: string;
      state?: string;
      zipCode?: string;
      country?: string;
    };
    googleMapsUrl?: string;
    parkingNotes?: string;
    accessibilityNotes?: string;
  };
  timezone: Timezone;
  locationNotes?: string;
}

// Enhanced contact structure
export interface Contact {
  name: string;
  email?: string;
  phone?: string;
  role?:
    | 'Contact'
    | 'Secretary'
    | 'Treasurer'
    | 'GSR'
    | 'Chairperson'
    | 'Step Study Coordinator'
    | 'Secretaria'
    | 'Coordinador'
    | 'Meditation Guide'
    | 'Coordinator'
    | 'Newcomer Coordinator'
    | 'Literature Chair';
  preferredContact?: 'email' | 'phone' | 'text';
}

// Payment methods as separate interface
export interface PaymentMethods {
  venmo?: string;
  cashApp?: string;
  paypal?: string;
  zelle?: string;
  other?: Array<{
    method: string;
    details: string;
  }>;
}

// Base contact information
export interface BaseMeetingContact {
  primaryWebsite?: string;
  secondaryWebsite?: string;
  email?: string;
  phone?: string;
  mailingAddress?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
  paymentMethods?: PaymentMethods;
  homegroupOnline?: string;
  contacts: Contact[];
  lastUpdated?: string; // ISO date string
  updatedBy?: string; // Who last updated the contact info
}

// Group-specific contact information
export interface GroupMeetingContact extends BaseMeetingContact {
  type: 'group';
  groupName: string;
  district?: string;
  area?: string;
  groupNotes?: string;
  establishedDate?: string; // ISO date string
}

// Individual meeting contact information
export interface IndividualMeetingContact extends BaseMeetingContact {
  type: 'individual';
}

export type MeetingContact = GroupMeetingContact | IndividualMeetingContact;

// Enhanced main meeting interface
export interface Meeting {
  // Basic identification
  id: string;
  name: string;
  description?: string;

  // Scheduling
  dayOfWeek: DayOfWeek;
  time: MeetingTime;
  isRecurring: boolean;
  frequency?: 'weekly' | 'biweekly' | 'monthly'; // Default: weekly

  // Meeting characteristics
  meetingTypes: MeetingType[];
  primaryLanguage: Language;
  additionalLanguages?: Language[];

  // Meeting format options
  formats: {
    inPerson: boolean;
    online: boolean;
    phone: boolean;
    hybrid: boolean; // Both in-person and online simultaneously
  };

  // Details for each format
  onlineDetails?: OnlineMeetingDetails;
  phoneDetails?: PhoneDetails;
  locationInfo?: LocationInfo; // Required if inPerson is true

  // Contact and organizational info
  contactInfo: MeetingContact;

  // Additional information
  notes?: string;
  specialInstructions?: string;
  newcomerFriendly?: boolean;
  childcare?: boolean;
  refreshments?: boolean;

  // Metadata
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  isActive: boolean;
  lastVerified?: string; // ISO date string
  verifiedBy?: string;
  source?: 'manual' | 'import' | 'wordpress' | 'api';
}

// Type guards with better implementation
export function isGroupMeeting(
  contact: MeetingContact
): contact is GroupMeetingContact {
  return contact.type === 'group';
}

export function isIndividualMeeting(
  contact: MeetingContact
): contact is IndividualMeetingContact {
  return contact.type === 'individual';
}

// Enhanced search filters
export interface MeetingSearchFilters {
  // Time filters
  dayOfWeek?: DayOfWeek[];
  timeRange?: {
    start: string; // "HH:MM"
    end: string; // "HH:MM"
  };

  // Meeting characteristics
  meetingTypes?: MeetingType[];
  languages?: Language[];

  // Format filters
  inPersonOnly?: boolean;
  onlineOnly?: boolean;
  phoneOnly?: boolean;
  hybridAvailable?: boolean;

  // Location filters
  city?: string;
  state?: string;
  zipCode?: string;
  maxDistance?: number; // In miles from a given point
  coordinates?: {
    latitude: number;
    longitude: number;
  };

  // Accessibility filters
  wheelchairAccessible?: boolean;
  newcomerFriendly?: boolean;
  childcare?: boolean;
  fragranceFree?: boolean;

  // Advanced filters
  groupName?: string;
  district?: string;
  isActive?: boolean;
  lastVerifiedAfter?: string; // ISO date string
}

// Utility types for forms and validation
export interface MeetingFormData
  extends Omit<Meeting, 'id' | 'createdAt' | 'updatedAt'> {}

export interface MeetingUpdateData
  extends Partial<Omit<Meeting, 'id' | 'createdAt'>> {
  updatedAt: string;
}

// Helper functions type definitions
export type MeetingValidator = (meeting: Meeting) => string[] | null;
export type MeetingTransformer<T> = (meeting: Meeting) => T;

// Constants for default values
export const DEFAULT_TIMEZONE = Timezone.EST;
export const DEFAULT_LANGUAGE = Language.ENGLISH;
export const DEFAULT_DURATION = 60; // minutes

// Mock data structure for development
export interface MockMeetingData {
  meetings: Meeting[];
  lastUpdated: string;
  version: string;
}
