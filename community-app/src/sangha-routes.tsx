/* ============================================================
   SANGHA — routes
   The one place that knows every screen by name. App asks SCREENS for
   the component, TABS for the bar, and gate() for which view a person
   may see: signed out → Sign in; signed in without a member row → Join;
   otherwise the route's own view.
   ============================================================ */
import type { ComponentType } from "react";
import type { Route, ScreenProps, View } from "./sangha-app";
import type { IconName } from "./sangha-icons";
import { SigninScreen } from "./sangha-screen-signin";
import { JoinScreen } from "./sangha-screen-join";
import { MeScreen } from "./sangha-screen-me";
import { MyPostsScreen } from "./sangha-screen-myposts";
import { HomeScreen } from "./sangha-screen-home";
import { CirclesScreen } from "./sangha-screen-circles";
import { CircleScreen } from "./sangha-screen-circle";
import { ThreadScreen } from "./sangha-screen-thread";
import { SittingScreen } from "./sangha-screen-sitting";
import { EventsScreen } from "./sangha-screen-events";
import { EventScreen } from "./sangha-screen-event";
import { PlacesScreen } from "./sangha-screen-places";
import { PlaceScreen } from "./sangha-screen-place";
import { AdminScreen } from "./sangha-screen-admin";

export const TABS: { view: View; icon: IconName; key: string }[] = [
  { view: "home", icon: "home", key: "sangha.tab.home" },
  { view: "circles", icon: "circle", key: "sangha.tab.circles" },
  { view: "events", icon: "calendar", key: "sangha.tab.events" },
  { view: "places", icon: "locate", key: "sangha.tab.places" },
  { view: "me", icon: "person", key: "sangha.tab.me" },
];

export const SCREENS: Record<View, ComponentType<ScreenProps>> = {
  signin: SigninScreen,
  join: JoinScreen,
  home: HomeScreen,
  circles: CirclesScreen,
  circle: CircleScreen,
  thread: ThreadScreen,
  sitting: SittingScreen,
  events: EventsScreen,
  event: EventScreen,
  places: PlacesScreen,
  place: PlaceScreen,
  me: MeScreen,
  myposts: MyPostsScreen,
  admin: AdminScreen,
};

/* joined === null means the member row has not been asked for yet this
   session; the route stays, so a member never sees Join flash by */
/* the directory, the reviews and the events board are readable without an
   account (27 Dec 2026); the server shows a visitor shown rows alone */
export const PUBLIC_VIEWS: ReadonlySet<View> = new Set<View>(["places", "place", "events", "event"]);
export function gate(signedIn: boolean, joined: boolean | null, route: Route): View {
  if (PUBLIC_VIEWS.has(route.view)) return route.view;
  if (!signedIn) return "signin";
  if (joined === false) return "join";
  return route.view;
}
