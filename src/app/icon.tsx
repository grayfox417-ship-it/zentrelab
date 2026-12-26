import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#111315",
          color: "#F4F2ED",
          fontSize: 20,
          fontWeight: 800,
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        Z
        <div
          style={{
            position: "absolute",
            right: 4,
            bottom: 4,
            width: 6,
            height: 6,
            borderRadius: 99,
            backgroundColor: "#D94E1F",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
