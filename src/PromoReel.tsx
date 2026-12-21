import { AbsoluteFill, Audio, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import data from "./data/campaign.json";

export const PromoReel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({ frame: frame - 8, fps, config: { damping: 14, stiffness: 180 } });
  const pricePop = spring({ frame: frame - 42, fps, config: { damping: 12, stiffness: 220 } });

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 20%, #1d2640 0%, #090b10 70%)",
        color: "#f4f6fb",
        fontFamily: "system-ui, sans-serif",
        padding: 64,
        justifyContent: "space-between",
      }}
    >
      <Audio src="/bgm.mp3" volume={0.16} />
      <Audio src="/voice.mp3" volume={1} />
      <Sequence from={42}>
        <Audio src="/chime.wav" volume={0.65} />
      </Sequence>

      <div style={{ fontSize: 28, letterSpacing: 2, opacity: 0.85 }}>{data.brand.toUpperCase()}</div>

      <div style={{ transform: `scale(${Math.max(0, pop)})` }}>
        <div style={{ fontSize: 40, color: "#9fb4ff" }}>{data.game}</div>
        <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.05 }}>{data.offer}</div>
        <div
          style={{
            marginTop: 28,
            fontSize: 96,
            fontWeight: 900,
            color: "#5ef2b4",
            transform: `scale(${Math.max(0.85, pricePop)})`,
            transformOrigin: "left center",
          }}
        >
          {data.priceINR}
        </div>
        <div style={{ marginTop: 18, fontSize: 30, opacity: 0.9 }}>{data.proof}</div>
      </div>

      <div>
        <div style={{ fontSize: 44, fontWeight: 700 }}>{data.cta}</div>
        <div style={{ marginTop: 10, fontSize: 22, opacity: 0.65 }}>{data.note}</div>
      </div>
    </AbsoluteFill>
  );
};
