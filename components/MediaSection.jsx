'use client';

import { useState } from 'react';
import CategoryCard from './CategoryCard';
import CategoryModal from './CategoryModal';
import MediaLightbox from './MediaLightbox';

// Each item: { type: 'video', platform: 'youtube', videoId, aspect: 'vertical' | 'horizontal', tag, title, description }
// Thumbnails are pulled automatically from YouTube by videoId — no upload needed.
// aspect: 'vertical' for Shorts/reels (9:16), 'horizontal' for standard uploads (16:9).

const mediaCategories = [
  {
    slug: 'visuals',
    title: 'Visuals',
    description: 'Music videos and visualisers made for KULE\u2019s Finding My Way EP, building a visual identity across the project.',
    items: [
      {
        type: 'video', platform: 'youtube', videoId: 'VOnSOVn1yho', aspect: 'horizontal',
        tag: 'Official Video', title: 'Kule, Kayleigh Noble \u2013 Finding My Way',
        description: 'Official video for the title track of KULE\u2019s Finding My Way EP.',
      },
      {
        type: 'video', platform: 'youtube', videoId: 'ZQ6C4EN2SZ8', aspect: 'horizontal',
        tag: 'Official Video', title: 'Kule \u2013 Never Felt This Way Before',
        description: 'Official video from the Finding My Way EP.',
      },
      {
        type: 'video', platform: 'youtube', videoId: 'KFemy9y10mU', aspect: 'horizontal',
        tag: 'Official Video', title: 'Kule \u2013 Sunrise',
        description: 'Official video from the Finding My Way EP.',
      },
      {
        type: 'video', platform: 'youtube', videoId: 'E1AmcbrjilQ', aspect: 'horizontal',
        tag: 'Official Video', title: 'Kule \u2013 Thinking Of You',
        description: 'Official video from the Finding My Way EP.',
      },
    ],
  },
  {
    slug: 'personal-branding',
    title: 'Personal Branding',
    description: 'Behind-the-scenes and promotional content built around individual artists.',
    items: [
      {
        type: 'video', platform: 'youtube', videoId: '1eh1qLRYVUM', aspect: 'vertical',
        tag: 'Behind the Scenes', title: 'KULE Billboard \u2014 London',
        description: 'A behind-the-scenes video documenting a trip to London to see KULE\u2019s billboard promoting his latest release.',
      },
      {
        type: 'video', platform: 'youtube', videoId: 'CpqdQLA7Dg0', aspect: 'vertical',
        tag: 'Promo', title: 'Pinot G \u2014 Movember Promo',
        description: 'A promotional video for Pinot G\u2019s Movember campaign, supporting his participation in a fundraising run.',
      },
    ],
  },
  {
    slug: 'promo-materials',
    title: 'Promo Materials',
    description: 'Branded and event promotional content created for labels, sponsors, and shows.',
    items: [
      {
        type: 'video', platform: 'youtube', videoId: 'bH-isMm-sgo', aspect: 'vertical',
        tag: 'Sponsorship', title: 'X-Lite x Otherside \u2014 Festival Sponsorship Promo',
        description: 'A branded promotional video created for X-Lite to highlight their sponsorship of Otherside, an Irish dance music festival.',
      },
      {
        type: 'video', platform: 'youtube', videoId: 'Nvb28t0Cw8Y', aspect: 'vertical',
        tag: 'Interview', title: 'X-Lite x Otherside \u2014 Festival Interviews',
        description: 'Interview-style street content filmed at Otherside, featuring festival attendees, created as branded content for X-Lite.',
      },
      {
        type: 'video', platform: 'youtube', videoId: '1EOyFvAofRc', aspect: 'vertical',
        tag: 'Promo', title: 'KULE & WILLY XO \u2014 DALF Records Paris Show Promo',
        description: 'A promotional video for KULE and WILLY XO\u2019s upcoming DALF Records show in Paris, discussing the production process behind their tracks.',
      },
      {
        type: 'video', platform: 'youtube', videoId: '3PX13_m9co0', aspect: 'vertical',
        tag: 'Event Promo', title: 'XO + Friends \u2014 Event Promo',
        description: 'A graphic promotional video advertising XO + Friends, a house and garage event at Electric Avenue, Waterford.',
      },
    ],
  },
];

export default function MediaSection() {
  const [activeCategory, setActiveCategory] = useState(null);
  const [activeItem, setActiveItem] = useState(null);

  return (
    <section id="media" className="section-container pt-16 md:pt-24 pb-20 md:pb-28">
      <h2 className="section-heading">Media</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {mediaCategories.map((category) => (
          <CategoryCard key={category.slug} category={category} onOpen={setActiveCategory} />
        ))}
      </div>

      <CategoryModal
        category={activeCategory}
        onClose={() => setActiveCategory(null)}
        onOpenItem={setActiveItem}
      />

      <MediaLightbox item={activeItem} onClose={() => setActiveItem(null)} />
    </section>
  );
}
