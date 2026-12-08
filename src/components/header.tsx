import "@qld-gov-au/qgds-web-components";

const Header = () => {
  return (
    <section className="valign qgds">
      <h3>Header</h3>
      <qgds-header site-name="Insert site name">
        <qgds-attribution-bar slot="pre-header" palette="bold">
          <qgds-link
            slot="site-name"
            target="_blank"
            href="https://www.qld.gov.au"
            label="qld.gov.au"
          ></qgds-link>
          <qgds-link
            icon-name="phone"
            href="https://www.qld.gov.au/contact-us"
            label="Contact us"
          ></qgds-link>
        </qgds-attribution-bar>

        <qgds-search-input
          slot="search"
          placeholder="Search this site"
        ></qgds-search-input>

      </qgds-header>
    </section>
  );
};

export default Header;
