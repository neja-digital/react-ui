import { createRoot } from 'react-dom/client';
import './app.css';
import '@neja-digital/css/index.css';
import {
  NJButton, NJButtonLink, NJCard, NJContactDetails, NJInput, NJNavbar, NJNavbarBrand, NJNavbarLink, NJNavbarLinks,
  NJNavbarMenu, NJNavbarToggle, NJSelect, NJTestimonial, NJTextArea,
} from './components';
import NJSystem from './system/NJSystem';
import type { TNJTheme } from './types/theme';
import { mapStringListToOptions } from './utils';

const theme: TNJTheme = {
  colors: {
    primary: '#d74',
    secondary: '#56f',
    success: '#3a3',
    danger: '#f33',
  },
};

createRoot(document.getElementById('root')!).render(
  <NJSystem theme={theme}>
    <div className="demo-title">
      <h1>Components Demo</h1>
      <p>Feel free to edit the props' values and see how it affects the elements</p>
    </div>

    <NJNavbar
      aria-label="Main"
      njVariant="solid"
      njColor="primary"
      njSticky>
      <NJNavbarBrand href="#">Brand</NJNavbarBrand>
      <NJNavbarToggle />
      <NJNavbarMenu>
        <NJNavbarLinks>
          <NJNavbarLink href="#" njActive>Home</NJNavbarLink>
          <NJNavbarLink href="#about">About</NJNavbarLink>
          <NJNavbarLink href="#contact">Contact</NJNavbarLink>
        </NJNavbarLinks>
        <NJButton njVariant="light" njColor="secondary" njRounded="pill">Book a table</NJButton>
      </NJNavbarMenu>
    </NJNavbar>

    <div className="demo">
      <div>
        <NJButton njVariant="solid" njColor="primary" njRounded="tight">Solid</NJButton>
        <NJButton njVariant="light" njColor="secondary" njBorder="thin">Light</NJButton>
        <NJButtonLink
          href="#contact"
          njVariant="solid"
          njColor="primary"
          njRounded="tight"
        >
          Link as button
        </NJButtonLink>
      </div>

      <NJCard
        njTitle="Card title"
        njText="Card text"
        njColor="primary"
        njVariant="light"
        njRaised="lightly" />

      <NJTestimonial njAuthor="Jane Doe" njReview="Great coffee!" njRating={4} />

      <NJContactDetails
        njInfo={{ title: 'Find us', address: 'Main street 1', email: 'info@example.com', phone: '000 000 000' }}
        njOpeningHours={{
          title: 'Opening hours',
          hours: [
            { days: 'Mon - Fri', opens: '08:00', closes: '17:00' },
            { days: 'Sat', opens: '10:00', closes: '14:00' },
            { days: 'Sun' },
          ],
        }}
      />

      <form>
        <NJInput njLabel="Name" njColor="primary" njVariant="light" />
        <NJSelect njColor="primary" njVariant="light">
          {mapStringListToOptions(['One', 'Two', 'Three'])}
        </NJSelect>
        <NJTextArea njLabel="Message" njColor="primary" njVariant="light" />
      </form>
    </div>
  </NJSystem>,
);
