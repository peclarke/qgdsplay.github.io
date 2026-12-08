import { Alert } from "@mui/material";
import "@qld-gov-au/qgds-web-components/breadcrumbs";
import "@qld-gov-au/qgds-web-components/banner";

const Banner = () => {
  return (
    <section className="valign qgds">
      <h3>Banner Component</h3>

      <qgds-banner
        variant="default"
        palette="bold"
        heading="Cancelling your vehicle, trailer, caravan, motorised mobility device or boat registration"
        has-shadow=""
      >
        <qgds-breadcrumbs slot="breadcrumbs" aria-label="Breadcrumbs">
          <qgds-breadcrumbs-item href="/home">Home</qgds-breadcrumbs-item>
          <qgds-breadcrumbs-item href="/level2">Level 2</qgds-breadcrumbs-item>
          <qgds-breadcrumbs-item href="/level3">Level 3</qgds-breadcrumbs-item>
          <qgds-breadcrumbs-item href="/level4">Level 4</qgds-breadcrumbs-item>
          <qgds-breadcrumbs-item href="/current_page">
            Current page
          </qgds-breadcrumbs-item>
        </qgds-breadcrumbs>
      </qgds-banner>
    </section>
  );
};

export default Banner;
