import {LocationSection} from '../components/LocationSection';

export function ContactPage({quotaExceeded}: {quotaExceeded: boolean}) {
  return (
    <div>
      <LocationSection quotaExceeded={quotaExceeded} headingLevel="h1" />
    </div>
  );
}
