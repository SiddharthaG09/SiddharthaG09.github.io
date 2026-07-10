export interface LifePhoto {
  src: string
  alt: string
  label: string
  caption: string
}

export const lifePhotos: LifePhoto[] = [
  {
    src: '/images/life/pcb-iyrtitl.jpg',
    alt: 'Hand holding a black PCB with a Drake album cover silkscreened on it, Würth Elektronik and Texas Instruments logos visible',
    label: 'PCB tradition',
    caption:
      'ECE 302 buck converter, Fall 2024. Every board I fab carries a Drake album on the silkscreen — this one got If You’re Reading This It’s Too Late.',
  },
  {
    src: '/images/life/bmw-x5.jpg',
    alt: 'White BMW X5 M50i with blacked-out grille parked at a gas station at night',
    label: 'The baby',
    caption: 'BMW X5 M50i. I love cars, and this one is my prized possession.',
  },
  {
    src: '/images/life/zion-narrows.jpg',
    alt: 'Two friends sitting on a rock in the river at The Narrows in Zion National Park',
    label: 'The Narrows, Zion',
    caption: 'Crew hikes are a standing tradition — this one waist-deep up the Virgin River.',
  },
  {
    src: '/images/life/bmw-interior.jpg',
    alt: 'BMW interior at night glowing with purple ambient lighting, doors open',
    label: 'Purple hour',
    caption: 'Ambient lighting set to violet, obviously.',
  },
  {
    src: '/images/life/ut-tower.jpg',
    alt: 'The University of Texas at Austin Main Building tower',
    label: 'Home base',
    caption: 'The Tower at UT Austin. Hook ’em.',
  },
  {
    src: '/images/life/grad.jpg',
    alt: 'Two friends smiling at a high-school graduation ceremony at night',
    label: 'The crew',
    caption: 'Day-one friends since high school.',
  },
]
