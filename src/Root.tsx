import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { CaptionDemo } from "./CaptionDemo";
import { StyleTest, CLIP_SECONDS } from "./styletests/StyleTest";
import { StopTime, TOTAL_FRAMES, FPS } from "./video/StopTime";
import { ProfileA, ProfileB, ProfileC } from "./video/Profile";
import { Banner } from "./video/Banner";
import { ThumbA, ThumbB, ThumbNS, ThumbNS2 } from "./video/Thumbnail";
import { StyleKit } from "./video/StyleKit";
import { NeverSlept, NS_FRAMES } from "./video/NeverSlept";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="NeverSlept" component={NeverSlept} durationInFrames={NS_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="StopTime" component={StopTime} durationInFrames={TOTAL_FRAMES} fps={FPS} width={1920} height={1080} />
      <Composition id="ProfileA" component={ProfileA} durationInFrames={1} fps={30} width={800} height={800} />
      <Composition id="ProfileB" component={ProfileB} durationInFrames={1} fps={30} width={800} height={800} />
      <Composition id="ProfileC" component={ProfileC} durationInFrames={1} fps={30} width={800} height={800} />
      <Composition id="Banner" component={Banner} durationInFrames={1} fps={30} width={2560} height={1440} />
      <Composition id="ThumbA" component={ThumbA} durationInFrames={1} fps={30} width={1280} height={720} />
      <Composition id="ThumbB" component={ThumbB} durationInFrames={1} fps={30} width={1280} height={720} />
      <Composition id="StyleKit" component={StyleKit} durationInFrames={360} fps={30} width={1920} height={1080} />
      <Composition id="ThumbNS" component={ThumbNS} durationInFrames={1} fps={30} width={1280} height={720} />
      <Composition id="ThumbNS2" component={ThumbNS2} durationInFrames={1} fps={30} width={1280} height={720} />
      <MyComposition />
      <Composition id="CaptionDemo" component={CaptionDemo} durationInFrames={165} fps={30} width={1920} height={1080} />
      <Composition id="StyleBlueprint" component={StyleTest} defaultProps={{ look: "blueprint" as const }} durationInFrames={CLIP_SECONDS * 30} fps={30} width={1920} height={1080} />
      <Composition id="StylePaper" component={StyleTest} defaultProps={{ look: "paper" as const }} durationInFrames={CLIP_SECONDS * 30} fps={30} width={1920} height={1080} />
      <Composition id="StyleNeon" component={StyleTest} defaultProps={{ look: "neon" as const }} durationInFrames={CLIP_SECONDS * 30} fps={30} width={1920} height={1080} />
    </>
  );
};
