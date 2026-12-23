import CatLoader from "../../components/CatLoader";
import Button from "../../components/Button";
import Card from "../../components/Card";
import { useTheme } from "../../context/Theme/useThemeContext";
import "./index.scss";

const colorPalettes = {
  light: [
    { name: "Background", hex: "#F8FAFC", text: "#1F2937" },
    { name: "Surface", hex: "#FFFFFF", text: "#1F2937" },
    { name: "Muted surface", hex: "#EEF1F7", text: "#1F2937" },
    { name: "Primary text", hex: "#1F2937", text: "#FFFFFF" },
    { name: "Secondary text", hex: "#596579", text: "#FFFFFF" },
    { name: "Primary", hex: "#FFC107", text: "#212529" },
    { name: "Primary hover", hex: "#FFE207", text: "#212529" },
    { name: "Secondary", hex: "#C2413A", text: "#FFFFFF" },
    { name: "Link", hex: "#C2413A", text: "#FFFFFF" },
    { name: "Tertiary", hex: "#117A8B", text: "#FFFFFF" },
    { name: "Error", hex: "#B42318", text: "#FFFFFF" },
  ],
  dark: [
    { name: "Background", hex: "#111318", text: "#F3F4F6" },
    { name: "Surface", hex: "#1B1F27", text: "#F3F4F6" },
    { name: "Muted surface", hex: "#252A34", text: "#F3F4F6" },
    { name: "Primary text", hex: "#F3F4F6", text: "#111318" },
    { name: "Secondary text", hex: "#A1A1AA", text: "#111318" },
    { name: "Primary", hex: "#FFC107", text: "#212529" },
    { name: "Primary hover", hex: "#FFA007", text: "#212529" },
    { name: "Secondary", hex: "#FF8A80", text: "#111318" },
    { name: "Link", hex: "#FF8A80", text: "#111318" },
    { name: "Tertiary", hex: "#4ED4E5", text: "#111318" },
    { name: "Error", hex: "#FDA4AF", text: "#311015" },
  ],
};

const DesignSystem = () => {
  const { isDarkTheme } = useTheme();

  return (
    <div className="container">
      <section className="design-system-colors">
        <h1 className="typography__heading shadow-text">Colors</h1>
        <p className="design-system-colors__description">
          Portfolio colors for readable text, surfaces, and actions.
        </p>
        <div className="design-system-palettes">
          {Object.entries(colorPalettes).map(([theme, colors]) => {
            const isActive = theme === (isDarkTheme ? "dark" : "light");

            return (
              <article className="design-system-palette" key={theme}>
                <header className="design-system-palette__header">
                  <h2 className="design-system-palette__title">
                    {theme === "dark" ? "Dark theme" : "Light theme"}
                  </h2>
                  {isActive && (
                    <span className="design-system-palette__badge">Active</span>
                  )}
                </header>
                <div className="design-system-colors__container">
                  {colors.map(({ name, hex, text }) => (
                    <div
                      className="design-system-color__box"
                      key={name}
                      style={{
                        "--swatch-color": hex,
                        "--swatch-text-color": text,
                      }}
                    >
                      <span className="design-system-color__name">{name}</span>
                      <code>{hex}</code>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <section className="design-system-typography">
        <h1 className="typography__heading shadow-text">Typography</h1>
        <div className="design-system-typography__container">
          <div className="design-system-typography__content">
            <h1>Heading 1</h1>
            <h2>Heading 2</h2>
            <h3>Heading 3</h3>
            <h4>Heading 4</h4>
            <h5>Heading 5</h5>
            <h6>Heading 6</h6>
          </div>
          <div className="design-system-typography__content">
            <b>Bold</b>
            <i>italic</i>
            <u>underline</u>
            <p>This is a paragaraph apparently.</p>
            <big>Big</big>
            <small>Small</small>
            <b className="error">*Error</b>
            {/* <a href="#">Link</a> */}
          </div>
        </div>
      </section>
      <section className="design-system-loaders">
        <h1 className="typography__heading shadow-text">Loaders</h1>
        <div className="design-system-loaders__container">
          <CatLoader height="220px" />
        </div>
      </section>
      <section className="design-system-buttons">
        <h1 className="typography__heading shadow-text"> Buttons</h1>
        <div className="design-system-buttons__container large">
          <Button isFillMode={false} title="Primary Button" isPrimary />
          <Button
            isFillMode={false}
            title="Primary Disabled"
            isPrimary
            isDisabled
          />

          <Button isFillMode={false} title="Secondary Button" />
          <Button isFillMode={false} title="Secondary Disabled" isDisabled />

          <Button isFillMode={false} title="Warning Button" isWarning />
          <Button
            isFillMode={false}
            title="Warning Disabled"
            isDisabled
            isWarning
          />
        </div>
      </section>
      <section className="design-system-cards">
        <h1 className="typography__heading shadow-text">Cards</h1>
        <div className="grid__cards design-system-cards__container ">
          <Card title="Manohar" description="Hello Good Morning" />
          <Card title="Manohar" description="Hello Good Morning" />
          <Card title="Manohar" description="Hello Good Morning" />
        </div>
      </section>
    </div>
  );
};
export default DesignSystem;
