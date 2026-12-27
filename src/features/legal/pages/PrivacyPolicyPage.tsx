
import { LegalPageLayout, legalParagraphClass as paragraph, type LegalSectionData } from "../components/LegalPageLayout";

const sections: LegalSectionData[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    content: (
      <>
        <p className={paragraph}>
          International Focus is a shared group identity connecting
          independent technology and engineering businesses around a common
          vision for practical innovation and meaningful impact.
        </p>
        <p className={paragraph}>
          The businesses presented on this website operate independently
          and manage their own affairs. References to them do not, by
          themselves, mean that they share a legal identity or that one
          business controls the personal information handled by another.
        </p>
        <p className={paragraph}>
          International Focus is not presented as a separately incorporated
          legal entity. The identity of the legally responsible website
          operator and the appropriate privacy contact must be confirmed
          before this policy is published as final.
        </p>
      </>
    ),
  },
  {
    id: "scope",
    title: "Scope of this policy",
    content: (
      <>
        <p className={paragraph}>
          This policy concerns the International Focus corporate website
          and the personal information that may be processed in connection
          with its features.
        </p>
        <p className={paragraph}>
          The International Focus online store is a separate commercial
          destination. Its account, shopping, payment, delivery and other
          transaction-related activities are not described by this policy.
          Visitors should consult the store's own privacy information before
          using those services or providing information there.
        </p>
        <p className={paragraph}>
          Independent businesses associated with International Focus may
          also operate their own websites and services, with separate
          privacy practices.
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
    id: "information-we-collect",
    title: "Information we collect",
    content: (
      <>
        <p className={paragraph}>
          The information collected through this website depends on the
          features you use and the services that are active.
        </p>
        <p className={paragraph}>
          The website currently includes a contact form interface, but its
          submission function is not connected to a contact-processing
          service. Completing the form does not currently send an enquiry
          through that interface.
        </p>
        <p className={paragraph}>
          Website hosting and security providers may process technical
          information required to deliver and protect the website, such as
          request information and diagnostic records. The actual information
          collected, applicable retention periods and relevant providers
          must be confirmed against the live hosting configuration.
        </p>
        <p className={paragraph}>
          This policy should be reviewed before enabling additional
          data-collection features, including a working contact form,
          analytics or other optional tracking technologies.
        </p>
      </>
    ),
  },
  {
    id: "how-information-is-used",
    title: "How information may be used",
    content: (
      <>
        <p className={paragraph}>
          Where personal information is collected through an active website
          feature, it may be used for purposes connected with that feature.
          These may include:
        </p>
        <ul className={paragraph}>
          <li>Responding to enquiries and communications.</li>
          <li>Maintaining, securing and troubleshooting the website.</li>
          <li>Understanding and improving website performance where applicable.</li>
          <li>Meeting legal obligations and addressing security incidents.</li>
        </ul>
        <p className={paragraph}>
          Information should only be used for purposes that have been
          communicated to the individual and are permitted by applicable law.
        </p>
      </>
    ),
  },
  {
    id: "lawful-processing",
    title: "Lawful and fair processing",
    content: (
      <p className={paragraph}>
        Personal information must be processed fairly, transparently and for
        specified purposes. Where required, the responsible organisation
        will identify and communicate the applicable legal basis or other
        lawful justification for processing before collecting the relevant
        information.
      </p>
    ),
  },
  {
    id: "sharing-information",
    title: "When information may be shared",
    content: (
      <>
        <p className={paragraph}>
          Personal information may be made available to service providers
          where necessary to operate, maintain or protect an active website
          feature. Any such arrangement should be limited to the information
          and access reasonably required for the service.
        </p>
        <p className={paragraph}>
          Information may also be disclosed where required by law or where
          necessary to establish, exercise or defend legal rights.
        </p>
        <p className={paragraph}>
          The independent businesses associated with International Focus
          should not be assumed to receive personal information submitted
          through this website. Any sharing with a particular business must
          have an identified purpose and appropriate legal justification.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and similar technologies",
    content: (
      <p className={paragraph}>
        Cookies and similar technologies may be used by website
        infrastructure or by optional services if those services are
        introduced. The specific technologies, purposes and available
        controls must be confirmed against the website's deployed
        configuration. This policy should be updated before optional
        analytics or advertising technologies are enabled.
      </p>
    ),
  },
  {
    id: "data-security",
    title: "Data security",
    content: (
      <p className={paragraph}>
        Appropriate technical and organisational safeguards should be used
        to protect personal information against unauthorised access, loss,
        misuse, alteration or disclosure. No method of transmitting or
        storing information can be guaranteed to be completely secure.
        The safeguards and responsibilities applicable to this website
        must be confirmed with its hosting and service providers.
      </p>
    ),
  },
  {
    id: "retention",
    title: "Data retention",
    content: (
      <p className={paragraph}>
        Personal information should only be retained for as long as
        necessary for the purpose for which it was collected, or for a
        longer period where required or permitted by law. Specific
        retention periods depend on the information and the service
        processing it and must be established before the relevant
        collection feature is enabled.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "Your privacy rights",
    content: (
      <p className={paragraph}>
        Depending on applicable law and the circumstances of processing,
        individuals may have rights to request access to personal
        information, seek correction of inaccurate information, object
        to or request restriction of certain processing, or request
        deletion where applicable. Requests should be directed to the
        verified privacy contact that will be published with this policy.
      </p>
    ),
  },
  {
    id: "external-websites",
    title: "External websites and services",
    content: (
      <p className={paragraph}>
        This website may link to websites operated by independent
        businesses or other third parties. Those websites operate under
        their own privacy practices and policies. We encourage visitors
        to review the relevant policy before providing personal
        information to an external service. We are not responsible for
        the independent privacy practices of third-party websites.
      </p>
    ),
  },
  {
    id: "children",
    title: "Children's privacy",
    content: (
      <p className={paragraph}>
        This website is not designed to knowingly collect personal
        information from children without the involvement or
        authorisation required by applicable law. If you believe that a
        child has provided personal information inappropriately, use
        the verified privacy contact published with this policy to
        raise the concern.
      </p>
    ),
  },
  {
    id: "policy-changes",
    title: "Changes to this policy",
    content: (
      <p className={paragraph}>
        This policy may be updated when website features,
        data-processing practices or applicable legal requirements
        change. The latest revision date will be displayed at the top
        of the published policy. Material changes will be communicated
        where required by law.
      </p>
    ),
  },
  {
    id: "privacy-contact",
    title: "Privacy enquiries",
    content: (
      <>
        <p className={paragraph}>
          A verified privacy contact and the identity of the responsible
          organisation must be provided here before this policy is
          published as final or the website begins collecting personal
          information through its contact form.
        </p>
        <p className={paragraph}>
          Do not treat the general website contact form as a confirmed
          privacy-request channel while its submission function remains
          disconnected.
        </p>
      </>
    ),
  },
];

export function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      pageTitle="Privacy Policy | International Focus"
      pageDescription="Read the International Focus corporate website privacy policy and understand how personal information may be handled."
      title="Privacy Policy"
      intro="This policy explains how personal information may be handled in connection with the International Focus corporate website. It reflects the website's currently understood features and is separate from the privacy practices of the online store and independently operated businesses."
      lastUpdated="15 December 2026"
      reviewNotice="This policy is a draft for review. The legally responsible website operator, verified privacy contact, hosting and security providers, deployed cookies and tracking technologies, and applicable retention periods must be confirmed before publication as a final policy."
      sections={sections}
    />
  );
}