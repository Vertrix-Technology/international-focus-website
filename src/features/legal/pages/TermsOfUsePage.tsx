
import { LegalPageLayout, legalParagraphClass as paragraph, type LegalSectionData } from "../components/LegalPageLayout";

const sections: LegalSectionData[] = [
  {
    id: "acceptance",
    title: "Acceptance of these terms",
    content: (
      <>
        <p className={paragraph}>
          These Terms of Use govern access to and use of the International
          Focus corporate website. By accessing or using the website, you
          agree to comply with these terms and applicable law.
        </p>
        <p className={paragraph}>
          If you do not agree with these terms, you should discontinue
          use of the website.
        </p>
      </>
    ),
  },
  {
    id: "about-international-focus",
    title: "About International Focus",
    content: (
      <>
        <p className={paragraph}>
          International Focus is a shared group identity bringing together
          independent technology and engineering businesses with a common
          vision for innovation and practical impact.
        </p>
        <p className={paragraph}>
          The businesses presented on this website operate independently
          and manage their own affairs. Their inclusion does not mean that
          they are legally incorporated as subsidiaries of International
          Focus or that they share a single legal identity.
        </p>
        <p className={paragraph}>
          References to International Focus identify the shared identity
          and the website's subject matter. They should not be interpreted
          as a representation that International Focus is itself a
          separately incorporated company.
        </p>
      </>
    ),
  },
  {
    id: "website-purpose",
    title: "Purpose and permitted use",
    content: (
      <>
        <p className={paragraph}>
          This website provides general information about International
          Focus, its shared vision, associated independent businesses
          and related activities. It may also provide ways to contact
          or learn more about those businesses.
        </p>
        <p className={paragraph}>
          You may browse and use the website for lawful personal,
          informational, professional or business purposes, subject
          to these terms and applicable law.
        </p>
      </>
    ),
  },
  {
    id: "user-responsibilities",
    title: "Your responsibilities",
    content: (
      <>
        <p className={paragraph}>When using this website, you must not:</p>
        <ul className={paragraph}>
          <li>Use the website for unlawful, fraudulent or misleading purposes.</li>
          <li>Attempt to gain unauthorised access to the website or its systems.</li>
          <li>Interfere with the website's operation, security or availability.</li>
          <li>Introduce malicious software or harmful code.</li>
          <li>Use the website to infringe another person's rights.</li>
          <li>Misrepresent your identity or submit knowingly false information.</li>
          <li>Copy, scrape or exploit website content in an unauthorised manner.</li>
        </ul>
        <p className={paragraph}>
          You are responsible for ensuring that information you submit
          through an active website feature is accurate and lawful.
        </p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual property",
    content: (
      <>
        <p className={paragraph}>
          Website content may include text, graphics, photographs,
          designs, branding, logos and other materials. These materials
          may belong to the responsible website operator, an associated
          independent business or another rights holder.
        </p>
        <p className={paragraph}>
          Unless otherwise stated, you may view and use website content
          for ordinary informational purposes. You must not reproduce,
          modify, distribute, commercially exploit or present protected
          content as your own without the relevant permission, except
          where applicable law permits.
        </p>
        <p className={paragraph}>
          Company names, trademarks, logos and other third-party
          materials remain the property of their respective owners.
          Their appearance on this website does not automatically
          grant permission to use them.
        </p>
      </>
    ),
  },
  {
    id: "company-information",
    title: "Information about associated businesses",
    content: (
      <p className={paragraph}>
        Information about associated businesses is provided to help
        visitors understand their respective areas of work. Each
        business is independently managed and may maintain its own
        website, policies, services, communications and contractual
        arrangements. Any engagement with an individual business is
        subject to the terms and arrangements applicable to that
        business and the relevant transaction.
      </p>
    ),
  },
  {
    id: "store",
    title: "The online store",
    content: (
      <>
        <p className={paragraph}>
          The International Focus online store is a separate commercial
          destination. These Terms of Use govern the corporate
          information website and do not replace or extend to the
          store's separate terms, shopping conditions, payment
          arrangements, delivery policies or other transaction
          requirements.
        </p>
        <p className={paragraph}>
          Anyone using the online store should review the terms and
          policies presented on that service before making a purchase
          or using its features.
        </p>
        <p className={paragraph}>
          <a
            href="https://store-internationalfocus.mooo.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit the International Focus online store
          </a>
        </p>
      </>
    ),
  },
  {
    id: "accuracy",
    title: "Accuracy of website information",
    content: (
      <p className={paragraph}>
        Reasonable care is taken when preparing website content.
        However, information may change, become outdated or contain
        errors. Content is provided for general information and
        should not be treated as a guarantee, professional advice,
        contractual offer or commitment unless expressly stated
        in a separate agreement.
      </p>
    ),
  },
  {
    id: "third-party-links",
    title: "External websites and links",
    content: (
      <p className={paragraph}>
        The website may contain links to external websites, including
        websites operated by associated independent businesses and
        other third parties. Those websites are outside the direct
        control of this website. Their content, availability, terms
        and privacy practices are their own responsibility. A link
        does not necessarily imply endorsement or a formal
        relationship.
      </p>
    ),
  },
  {
    id: "availability",
    title: "Website availability and changes",
    content: (
      <p className={paragraph}>
        We may update, modify, suspend or discontinue website content
        or features when reasonably necessary. We do not guarantee
        uninterrupted availability or that the website will always
        be free from errors. Reasonable care should be taken to
        maintain the website and address technical issues, but access
        may be affected by maintenance, infrastructure problems or
        circumstances outside our reasonable control.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Liability",
    content: (
      <>
        <p className={paragraph}>
          To the extent permitted by applicable law, the website
          and its general informational content are provided without
          a guarantee that they will always be complete, accurate,
          uninterrupted or suitable for every particular purpose.
        </p>
        <p className={paragraph}>
          Nothing in these terms excludes or limits any liability,
          right or remedy that cannot lawfully be excluded or
          limited. Nothing here removes mandatory protections
          available under applicable law.
        </p>
      </>
    ),
  },
  {
    id: "privacy",
    title: "Privacy",
    content: (
      <p className={paragraph}>
        Any personal information processed in connection with this
        website should be handled in accordance with the applicable
        Privacy Policy and relevant data protection requirements.
        You can read the{" "}
        <LinkToPrivacy />
        {" "}for further information.
      </p>
    ),
  },
  {
    id: "governing-law",
    title: "Governing law and disputes",
    content: (
      <>
        <p className={paragraph}>
          These terms are intended to be interpreted in accordance
          with the laws of the Republic of Ghana, subject to
          mandatory legal protections that may apply.
        </p>
        <p className={paragraph}>
          If you have a concern about the website or these terms,
          we encourage you to raise it through the website's
          contact channel so that it can be considered. Any dispute
          that cannot be resolved informally may be referred to
          a competent court or other appropriate process under
          applicable law.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    content: (
      <p className={paragraph}>
        These terms may be revised to reflect changes to the
        website, its features or applicable legal requirements.
        The latest revision date will be shown on this page.
        Where required, material changes will be communicated
        through an appropriate notice.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    content: (
      <p className={paragraph}>
        For questions about these terms, use the{" "}
        <a href="/contact">website contact page</a>. The contact
        form is currently not connected to a submission service,
        so submitting information through it will not send an enquiry.
      </p>
    ),
  },
];

function LinkToPrivacy() {
  return <a href="/privacy-policy">Privacy Policy</a>;
}

export function TermsOfUsePage() {
  return (
    <LegalPageLayout
      pageTitle="Terms of Use | International Focus"
      pageDescription="Review the terms governing access to and use of the International Focus corporate website."
      title="Terms of Use"
      intro="These terms explain the conditions for accessing and using the International Focus corporate website. They apply to the website as an informational platform and do not replace the separate terms of any independent business or the online store."
      sections={sections}
      reviewNotice="These terms should receive legal review before publication as final. Confirm the legally responsible website operator and ensure that the terms accurately reflect the operator's intended legal arrangements."
    />
  );
}