import {
  CourtIcon,
  CupIcon,
  SeatIcon,
  TakeawayIcon,
} from "@/components/ui/Icons";

export const FACILITY_ICON_NAMES = [
  "court",
  "cup",
  "seating",
  "takeaway",
] as const;

export type FacilityIconName = (typeof FACILITY_ICON_NAMES)[number];

export const FACILITY_ICONS: Record<FacilityIconName, typeof CourtIcon> = {
  court: CourtIcon,
  cup: CupIcon,
  seating: SeatIcon,
  takeaway: TakeawayIcon,
};
