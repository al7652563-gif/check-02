// Centralized ad placements. Edit sizes/labels here to change ads site-wide.
import { AdSlot } from "./AdSlot";

export function StickyMobileAd() {
  return <AdSlot label="Sticky Mobile Ad — 320×50" sticky="bottom" height={50} />;
}

export function InContentMediumRectangleAd() {
  return <AdSlot label="In-content Ad — 300×250" height={250} />;
}

export function InContentLargeRectangleAd() {
  return <AdSlot label="In-content Ad — 336×280" height={280} />;
}

export function InContentLeaderboardAd() {
  return <AdSlot label="In-content Ad — 728×90" height={90} />;
}

export function EngagementAd() {
  return <AdSlot label="Engagement Ad — 336×280" height={280} />;
}

export function InterstitialAd() {
  return <AdSlot label="Interstitial Ad — 300×250" height={250} />;
}

export function NativeAd() {
  return <AdSlot label="Native Ad" height={200} />;
}

export { AdSlot };
