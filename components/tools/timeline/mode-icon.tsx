import { TransportMode } from "../../../types/timeline";
import {
  Bike,
  Briefcase,
  Bus,
  Car,
  Compass,
  Footprints,
  Home,
  MapPin,
  Navigation,
  TrainFront,
} from "../../icons";

export function TransportModeIcon({
  mode,
  size = 15,
}: {
  mode: TransportMode;
  size?: number;
}) {
  switch (mode) {
    case "IN_PASSENGER_VEHICLE":
      return <Car size={size} aria-hidden="true" />;
    case "MOTORCYCLING":
      return <Navigation size={size} aria-hidden="true" />;
    case "IN_BUS":
      return <Bus size={size} aria-hidden="true" />;
    case "IN_SUBWAY":
    case "IN_TRAIN":
      return <TrainFront size={size} aria-hidden="true" />;
    case "WALKING":
      return <Footprints size={size} aria-hidden="true" />;
    case "CYCLING":
      return <Bike size={size} aria-hidden="true" />;
    default:
      return <Compass size={size} aria-hidden="true" />;
  }
}

export function VisitSemanticIcon({
  semanticType,
  size = 15,
}: {
  semanticType?: string;
  size?: number;
}) {
  switch (semanticType) {
    case "INFERRED_HOME":
      return <Home size={size} aria-hidden="true" />;
    case "INFERRED_WORK":
      return <Briefcase size={size} aria-hidden="true" />;
    default:
      return <MapPin size={size} aria-hidden="true" />;
  }
}

