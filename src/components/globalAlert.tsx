import "@qld-gov-au/qgds-web-components/global-alert";

const GlobalAlert = () => {
  // React assigns this custom-element variant as a property; QGDS styles it via the attribute.
  return (
    <section className="valign qgds">
      <qgds-global-alert
        variant="warning"
        ref={(element) => element?.setAttribute("variant", "warning")}
        heading="Site notice"
        action-label="Learn more"
        action-href="#"
      >
        This website is currently undergoing testing
      </qgds-global-alert>
    </section>
  );
};

export default GlobalAlert;
