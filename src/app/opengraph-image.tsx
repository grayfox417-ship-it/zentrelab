import { ImageResponse } from "next/og";

export const alt = "Zentrelab · Laboratorio de ingeniería web y conversión directa";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F4F2ED",
          color: "#111315",
          padding: "56px 64px",
          border: "12px solid #111315",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "2px solid #DCD8CE",
            paddingBottom: "24px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                backgroundColor: "#111315",
                color: "#F4F2ED",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "26px",
                fontWeight: 800,
              }}
            >
              Z
            </div>
            <div style={{ fontSize: "28px", fontWeight: 800, letterSpacing: "-0.02em" }}>
              Zentrelab
            </div>
          </div>
          <div
            style={{
              backgroundColor: "#EAE6DC",
              border: "1px solid #CFC9BC",
              padding: "8px 18px",
              fontSize: "16px",
              fontWeight: 600,
              letterSpacing: "0.08em",
              color: "#D94E1F",
            }}
          >
            ANTOFAGASTA · TODO CHILE
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" }}>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 800,
              lineHeight: 1.03,
              letterSpacing: "-0.03em",
            }}
          >
            Sitios web hechos para cerrar ventas, sin mensualidades fijas.
          </div>
          <div style={{ fontSize: "26px", color: "#3A3D42", lineHeight: 1.35 }}>
            Central de ventas y calma operativa para marcas DTC y servicios industriales B2B.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            backgroundColor: "#111315",
            color: "#F4F2ED",
            padding: "22px 28px",
          }}
        >
          <div style={{ display: "flex", gap: "36px", fontSize: "20px", fontWeight: 600 }}>
            <div style={{ display: "flex", color: "#D94E1F" }}>Sin arriendo mensual</div>
            <div style={{ display: "flex" }}>Pasarela de pagos a elección</div>
            <div style={{ display: "flex" }}>&lt; 15 KB JS GPU</div>
          </div>
          <div style={{ fontSize: "18px", color: "#D5D2CA" }}>Desde $369.990 CLP (IVA incl.)</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
