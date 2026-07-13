import { getPermalink } from './utils/permalinks';
import content from '../content.json';

const socials: Record<string, string | undefined> = content.socials ?? {};

export const headerData = {
  links: [
    { text: 'Services', href: getPermalink('/#services') },
    { text: 'Reviews', href: getPermalink('/#reviews') },
    { text: 'Service Area', href: getPermalink('/#service-area') },
    { text: 'Contact', href: getPermalink('/contact') },
  ],
  actions: [],
};

export const footerData = {
  links: [
    {
      title: 'Services',
      links: content.services.slice(0, 6).map(({ name }) => ({ text: name, href: getPermalink('/services') })),
    },
    {
      title: 'Company',
      links: [
        { text: 'About', href: getPermalink('/about') },
        { text: 'Contact', href: getPermalink('/contact') },
        { text: 'Reviews', href: getPermalink('/#reviews') },
      ],
    },
    {
      title: 'Service Area',
      links: content.serviceArea.map((area) => ({ text: area, href: getPermalink('/#service-area') })),
    },
  ],
  secondaryLinks: [
    { text: 'Terms', href: getPermalink('/terms') },
    { text: 'Privacy Policy', href: getPermalink('/privacy') },
  ],
  socialLinks: [
    ...(socials.facebook ? [{ ariaLabel: 'Facebook', icon: 'tabler:brand-facebook', href: socials.facebook }] : []),
    ...(socials.instagram ? [{ ariaLabel: 'Instagram', icon: 'tabler:brand-instagram', href: socials.instagram }] : []),
    ...(socials.yelp ? [{ ariaLabel: 'Yelp', icon: 'tabler:brand-yelp', href: socials.yelp }] : []),
    ...(socials.google ? [{ ariaLabel: 'Google', icon: 'tabler:brand-google', href: socials.google }] : []),
  ],
  footNote: `
    ${content.address.street}, ${content.address.city}, ${content.address.state} ${content.address.zip} · License #${content.licenseNumber}
  `,
};
