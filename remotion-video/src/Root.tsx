import React from "react";
import { Composition } from "remotion";
import { CambiosVideo } from "./CambiosVideo";
import { VIDEO } from "./brand";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="CambiosVideo"
        component={CambiosVideo}
        durationInFrames={VIDEO.durationFrames}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        defaultProps={{}}
      />
    </>
  );
};
