import type {
  INJContactHours,
  INJContactInfo,
  INJContactLabels,
  TNJContactDetailsProps,
} from '@/types/props/components/contact/details';
import { isContactHours, isContactInfo } from '@/types/props/components/contact/predicates';
import classnames from 'classnames';

const DEFAULT_CLASS_NAME = 'nj-contact-details';

const DEFAULT_LABELS: INJContactLabels = {
  address: 'Address',
  email: 'Email',
  phone: 'Phone',
  closed: 'Closed',
};

const toTelHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;

export default function NJContactDetails(props: TNJContactDetailsProps) {
  if ('children' in props) {
    const className = classnames(DEFAULT_CLASS_NAME, props.className);

    return (
      <section className={className}>
        {props.children}
      </section>
    );
  }

  const { className, njInfo, njOpeningHours, njLabels } = props;
  const sectionClassname = classnames(DEFAULT_CLASS_NAME, className);
  const labels = { ...DEFAULT_LABELS, ...njLabels };

  const renderInfo = ({ title, address, email, phone }: INJContactInfo) => (
    <>
      {title && <h3>{title}</h3>}
      {address && <p><strong>{labels.address}:</strong> <span>{address}</span></p>}
      {email && <p><strong>{labels.email}:</strong> <a href={`mailto:${email}`}>{email}</a></p>}
      {phone && <p><strong>{labels.phone}:</strong> <a href={toTelHref(phone)}>{phone}</a></p>}
    </>
  );

  const renderHours = ({ title, hours }: INJContactHours) => {
    const hoursJsx = hours.map(({ days, opens, closes }) => (
      <li key={days}>
        <strong>{days}</strong>: {opens && closes ? `${opens} - ${closes}` : labels.closed}
      </li>
    ));

    return (
      <>
        {title && <h3>{title}</h3>}
        <ul>
          {hoursJsx}
        </ul>
      </>
    );
  };

  const infoJsx = isContactInfo(njInfo) ? renderInfo(njInfo) : njInfo;
  const hoursJsx = isContactHours(njOpeningHours) ? renderHours(njOpeningHours) : njOpeningHours;

  const hoursBlockJsx = hoursJsx ? (
    <div className="contact__hours">
      {hoursJsx}
    </div>
  ) : null;

  return (
    <section className={sectionClassname}>
      <div className="contact__address">
        {infoJsx}
      </div>
      {hoursBlockJsx}
    </section>
  );
}
