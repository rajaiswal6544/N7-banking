const solutionLinks = [
  "Core Banking CB7",
  "Digital Banking N7",
  "Open Banking",
  "Loan Origination System",
  "Loan Management System",
  "Digital Transformation",
];

const bankingLinks = [
  "About Us",
  "Solutions",
  "Contact",
  "Company",
  "Careers",
  "Insights",
  "Core Team",
  "Brand Center",
];

const socialLinks = ["LinkedIn", "X"];

function FooterLink({ children }: { children: string }) {
  return (
    <a className="footer-link" href="#">
      <span>{children}</span>
      <i aria-hidden="true" />
    </a>
  );
}

function AddressBlock({
  city,
  children,
}: {
  city: string;
  children: React.ReactNode;
}) {
  return (
    <div className="footer-address">
      <h3>{city}</h3>
      <p>{children}</p>
    </div>
  );
}

function LinkColumn({
  title,
  links,
}: {
  title: string;
  links: string[];
}) {
  return (
    <nav className="footer-link-column" aria-label={title}>
      <h3>{title}</h3>
      <div>
        {links.map((link) => (
          <FooterLink key={link}>{link}</FooterLink>
        ))}
      </div>
    </nav>
  );
}

export function FooterSection() {
  return (
    <footer className="site-footer">
      <div className="footer-frame">
        <div className="footer-glow" aria-hidden="true" />
        <div className="footer-logo" aria-label="N7">
          N7
        </div>

        <div className="footer-columns">
          <div className="footer-column footer-column-solutions">
            <AddressBlock city="London">
              Linktia Infosystems Ltd – CB7, 26 Main Road Sundridge,TN14 6EP,
              England, United Kingdom.
            </AddressBlock>
            <LinkColumn title="Solutions" links={solutionLinks} />
          </div>

          <div className="footer-column footer-column-banking">
            <AddressBlock city="Dubai">
              Linktia Infosystems Ltd – CB7,Jumeirah Business, Center 5 Cluster
              W, Jumeirah Lakes Towers, Dubai, United Arab Emirates
            </AddressBlock>
            <LinkColumn title="N7 Banking" links={bankingLinks} />
          </div>

          <div className="footer-column footer-column-socials">
            <AddressBlock city="London">
              Linktia Infosystems Ltd – CB7,Nirmal, Anand Nagar, Suncity Road,
              Pune, Maharashtra, 411041, India
            </AddressBlock>
            <LinkColumn title="Our Socials" links={socialLinks} />
          </div>
        </div>

        <p className="footer-copyright">
          Copyright © 2022 by Linktia Infosystems Limited — [CB7 and N7 as
          Commercial Brand] — [Registered under the Companies Act 2006 in
          England and Wales | Number of Incorporation 13100992]
        </p>
      </div>
    </footer>
  );
}
