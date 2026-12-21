import { Composition } from "remotion";
import { PromoReel } from "./PromoReel";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="PromoReel"
      component={PromoReel}
      durationInFrames={240}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
