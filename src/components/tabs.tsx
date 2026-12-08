import Alert from "@mui/material/Alert";
import "@qld-gov-au/qgds-web-components";

const setTabLabelAttribute =
  (label: string) => (element: HTMLElement | null) => {
    element?.setAttribute("label", label);
  };

const Tabs = () => {
  return (
    // doesn't work with qgds class here either
    <section className="valign qgds">
      <Alert severity="info">
        I had to make a React workaround for this. There's an interoperability
        issue with the qgds-tabs component and React's handling of attributes.
      </Alert>
      <h3>Tabs</h3>

      <div class="qgds-content">
        <qgds-tabs palette="">
          <qgds-tabs-item
            label="Tab label 1"
            ref={setTabLabelAttribute("Tab label 1")}
            icon-name="home"
          >
            <h3>Heading (H3)</h3>
            <p>
              Lorem ipsum dolor sit amet consectetur. Viverra eu pulvinar a eu
              mauris ac at ultricies est. Tincidunt ultrices commodo vestibulum
              non netus. Mauris maecenas lacus hendrerit urna ultricies auctor.
              Sed tristique nascetur sapien condimentum adipiscing augue quisque
              eu. Facilisi ligula quam faucibus feugiat. Sapien at at eget
              malesuada senectus donec pellentesque pellentesque odio.
            </p>
            <qgds-button
              href="https://qld.gov.au"
              label="Find out more"
              target="_blank"
              type="button"
              variant="primary"
              class="qgds-mt-16"
            ></qgds-button>
          </qgds-tabs-item>
          <qgds-tabs-item
            label="Tab label 2"
            ref={setTabLabelAttribute("Tab label 2")}
            icon-name="design"
          >
            <h3>Section Heading Item 2</h3>
            <p>
              Lorem ipsum dolor sit amet consectetur. Viverra eu pulvinar a eu
              mauris ac at ultricies est. Tincidunt ultrices commodo vestibulum
              non netus. Mauris maecenas lacus hendrerit urna ultricies auctor.
              Sed tristique nascetur sapien condimentum adipiscing augue quisque
              eu. Facilisi ligula quam faucibus feugiat. Sapien at at eget
              malesuada senectus donec pellentesque pellentesque odio.
            </p>
          </qgds-tabs-item>
          <qgds-tabs-item
            label="Tab label 3"
            ref={setTabLabelAttribute("Tab label 3")}
            icon-name="settings"
          >
            <h3>Section Heading Item 3</h3>
            <p>
              Lorem ipsum dolor sit amet consectetur. Viverra eu pulvinar a eu
              mauris ac at ultricies est. Tincidunt ultrices commodo vestibulum
              non netus. Mauris maecenas lacus hendrerit urna ultricies auctor.
              Sed tristique nascetur sapien condimentum adipiscing augue quisque
              eu. Facilisi ligula quam faucibus feugiat. Sapien at at eget
              malesuada senectus donec pellentesque pellentesque odio.
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur. Viverra eu pulvinar a eu
              mauris ac at ultricies est. Tincidunt ultrices commodo vestibulum
              non netus. Mauris maecenas lacus hendrerit urna ultricies auctor.
              Sed tristique nascetur sapien condimentum adipiscing augue quisque
              eu. Facilisi ligula quam faucibus feugiat. Sapien at at eget
              malesuada senectus donec pellentesque pellentesque odio.
            </p>
          </qgds-tabs-item>
          <qgds-tabs-item
            label="Tab label 4"
            ref={setTabLabelAttribute("Tab label 4")}
          >
            <h3>Section Heading Item 4</h3>
            <p>
              Lorem ipsum dolor sit amet consectetur. Viverra eu pulvinar a eu
              mauris ac at ultricies est. Tincidunt ultrices commodo vestibulum
              non netus. Mauris maecenas lacus hendrerit urna ultricies auctor.
              Sed tristique nascetur sapien condimentum adipiscing augue quisque
              eu. Facilisi ligula quam faucibus feugiat. Sapien at at eget
              malesuada senectus donec pellentesque pellentesque odio.
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur. Viverra eu pulvinar a eu
              mauris ac at ultricies est. Tincidunt ultrices commodo vestibulum
              non netus. Mauris maecenas lacus hendrerit urna ultricies auctor.
              Sed tristique nascetur sapien condimentum adipiscing augue quisque
              eu. Facilisi ligula quam faucibus feugiat. Sapien at at eget
              malesuada senectus donec pellentesque pellentesque odio.
            </p>
          </qgds-tabs-item>
          <qgds-tabs-item
            label="Tab label 5"
            ref={setTabLabelAttribute("Tab label 5")}
          >
            <h3>Section Heading Item 5</h3>
            <p>
              Lorem ipsum dolor sit amet consectetur. Viverra eu pulvinar a eu
              mauris ac at ultricies est. Tincidunt ultrices commodo vestibulum
              non netus. Mauris maecenas lacus hendrerit urna ultricies auctor.
              Sed tristique nascetur sapien condimentum adipiscing augue quisque
              eu. Facilisi ligula quam faucibus feugiat. Sapien at at eget
              malesuada senectus donec pellentesque pellentesque odio.
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur. Viverra eu pulvinar a eu
              mauris ac at ultricies est. Tincidunt ultrices commodo vestibulum
              non netus. Mauris maecenas lacus hendrerit urna ultricies auctor.
              Sed tristique nascetur sapien condimentum adipiscing augue quisque
              eu. Facilisi ligula quam faucibus feugiat. Sapien at at eget
              malesuada senectus donec pellentesque pellentesque odio.
            </p>
          </qgds-tabs-item>
          <qgds-tabs-item
            label="Tab label 6"
            ref={setTabLabelAttribute("Tab label 6")}
          >
            <h3>Section Heading Item 6</h3>
            <p>
              Lorem ipsum dolor sit amet consectetur. Viverra eu pulvinar a eu
              mauris ac at ultricies est. Tincidunt ultrices commodo vestibulum
              non netus. Mauris maecenas lacus hendrerit urna ultricies auctor.
              Sed tristique nascetur sapien condimentum adipiscing augue quisque
              eu. Facilisi ligula quam faucibus feugiat. Sapien at at eget
              malesuada senectus donec pellentesque pellentesque odio.
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur. Viverra eu pulvinar a eu
              mauris ac at ultricies est. Tincidunt ultrices commodo vestibulum
              non netus. Mauris maecenas lacus hendrerit urna ultricies auctor.
              Sed tristique nascetur sapien condimentum adipiscing augue quisque
              eu. Facilisi ligula quam faucibus feugiat. Sapien at at eget
              malesuada senectus donec pellentesque pellentesque odio.
            </p>
          </qgds-tabs-item>
        </qgds-tabs>
      </div>
    </section>
  );
};

export default Tabs;
