import { collection, config, fields, singleton } from '@keystatic/core';

/**
 * Keystatic content model. Vocabulary: GLOSSARY.md.
 * Editor labels are Lithuanian; field keys are English with _lt/_en suffixes.
 * Content is read at build time by src/lib/content.ts, which also enforces the
 * rules Keystatic cannot express (Category chosen, Project order slugs exist)
 * by leaving the offending item off the site with a build-log warning; content
 * mistakes never fail the build.
 */

// Images must live under src/ so Astro can optimise them. The stored value is
// the publicPath + file name, i.e. an import.meta.glob key in src/lib/content.ts.
const imageDir = {
  directory: 'src/assets/projects',
  publicPath: '/src/assets/projects/',
} as const;

const lt = (label: string) => `${label} (LT)`;
const en = (label: string) => `${label} (EN)`;

export const categoryOptions = [
  { label: 'Gyvenamieji', value: 'gyvenamieji' },
  { label: 'Visuomeniniai', value: 'visuomeniniai' },
  { label: 'Komerciniai', value: 'komerciniai' },
] as const;

// Storage (ADR-0001): `npm run dev` edits files in the working tree with no
// login; any production build (Vercel, `astro build`/`preview`) uses Keystatic
// Cloud, so the editor logs in by email and every save is a commit on GitHub.
// `?.` keeps the file importable from plain Node scripts, where import.meta.env
// is undefined (they then get local mode, which is what createReader uses anyway).
const isProduction = import.meta.env?.PROD === true;

// DEVELOPER: replace with the "team/project" id shown on your Keystatic Cloud
// project page (docs/setup-vercel-keystatic.md, step 3). Until then the
// production editor cannot log in; the public site builds fine either way.
const KEYSTATIC_CLOUD_PROJECT = 'vabalas/daus';

export default config({
  storage: isProduction ? { kind: 'cloud' } : { kind: 'local' },
  cloud: { project: KEYSTATIC_CLOUD_PROJECT },
  ui: {
    brand: { name: 'DAUS' },
    navigation: {
      Turinys: ['projects', 'projectOrder'],
      Puslapiai: ['about'],
      Nustatymai: ['siteSettings'],
    },
  },
  collections: {
    projects: collection({
      label: 'Projektai',
      path: 'src/content/projects/*',
      format: { data: 'yaml' },
      slugField: 'title',
      columns: ['title', 'category', 'site_plan', 'published'],
      schema: {
        title: fields.slug({
          name: {
            label: lt('Pavadinimas'),
            description: 'Pilnas projekto pavadinimas, rodomas projekto puslapyje.',
            validation: { isRequired: true },
          },
          slug: {
            label: 'Puslapio adresas',
            description:
              'Sukuriamas automatiškai iš pavadinimo, kai projektas kuriamas. ' +
              'NEKEISKITE jo vėliau (ir nespauskite „Regenerate“): pasikeitus adresui, ' +
              'senos nuorodos nustos veikti, o projektas iš savo vietos projektų tvarkoje ' +
              'persikels į sąrašo galą.',
            validation: {
              pattern: {
                regex: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
                message: 'Tik mažosios raidės be lietuviškų ženklų, skaičiai ir brūkšneliai.',
              },
            },
          },
        }),
        title_en: fields.text({ label: en('Pavadinimas') }),
        short_label_lt: fields.text({
          label: lt('Trumpas užrašas'),
          description:
            'Rodomas projektų sąraše. Tipas, adresas, miestas, be kablelių. ' +
            'Pvz.: „Šiltnamis Valakampiai Vilnius“.',
          validation: { isRequired: true },
        }),
        short_label_en: fields.text({
          label: en('Trumpas užrašas'),
          description: 'Type, address, city, no commas.',
        }),
        category: fields.select({
          label: 'Kategorija (privaloma)',
          description:
            'Pagal ją filtruojamas projektų sąrašas. Būtina pasirinkti: ' +
            'paskelbtas projektas be kategorijos svetainėje nerodomas.',
          options: [{ label: '— pasirinkite —', value: '' }, ...categoryOptions],
          defaultValue: '',
        }),
        location_lt: fields.text({ label: lt('Vieta') }),
        location_en: fields.text({ label: en('Vieta') }),
        years: fields.text({
          label: 'Metai',
          description: 'Laisvas tekstas, pvz. „2006-2012“. Jei tuščia, eilutė nerodoma.',
        }),
        architects_lt: fields.text({ label: lt('Architektai'), multiline: true }),
        architects_en: fields.text({ label: en('Architektai'), multiline: true }),
        description_lt: fields.text({ label: lt('Aprašymas'), multiline: true }),
        description_en: fields.text({ label: en('Aprašymas'), multiline: true }),
        cover_photo: fields.image({
          label: 'Pagrindinė nuotrauka',
          description: 'Rodoma projektų sąraše ir kaip nuorodos peržiūros paveikslėlis.',
          ...imageDir,
          validation: { isRequired: true },
        }),
        cover_photo_colour: fields.checkbox({
          label: 'Spalvota nuotrauka sąraše',
          description:
            'Jei pažymėta, nuotrauka sąraše rodoma spalvota; kitaip – nespalvota, ' +
            'spalvota tik užvedus pelę.',
          defaultValue: false,
        }),
        site_plan: fields.image({
          label: 'Situacijos schema',
          description:
            'Neprivaloma. Brėžinys, rodantis, kur pastatas yra mieste (ne aukšto planas). ' +
            'Jei nėra, sąraše lieka tuščia vieta.',
          ...imageDir,
        }),
        gallery: fields.array(
          fields.object({
            image: fields.image({
              label: 'Paveikslėlis',
              ...imageDir,
              validation: { isRequired: true },
            }),
            caption_lt: fields.text({ label: lt('Aprašas') }),
            caption_en: fields.text({ label: en('Aprašas') }),
          }),
          {
            label: 'Galerija',
            description: 'Paveikslėliai projekto puslapyje, iš viršaus į apačią. Tempkite, kad pakeistumėte tvarką.',
            itemLabel: (props) => props.fields.caption_lt.value || 'Paveikslėlis',
          },
        ),
        published: fields.checkbox({
          label: 'Paskelbtas',
          description:
            'Pažymėkite, kai projektas užpildytas, kad jis būtų rodomas svetainėje. ' +
            'Išjunkite, kad paslėptumėte (neištrinamas). Paskelbtas projektas be ' +
            'pavadinimo, trumpo užrašo, kategorijos ar pagrindinės nuotraukos nerodomas.',
          defaultValue: false,
        }),
      },
    }),
  },
  singletons: {
    projectOrder: singleton({
      label: 'Projektų tvarka',
      path: 'src/content/project-order',
      format: { data: 'yaml' },
      schema: {
        projects: fields.array(
          fields.relationship({
            label: 'Projektas',
            collection: 'projects',
            validation: { isRequired: true },
          }),
          {
            label: 'Projektai',
            description:
              'Tempkite, kad pakeistumėte tvarką sąraše; numeris = vieta sąraše. ' +
              'Projektai, kurių čia nėra, rodomi sąrašo gale. Ištrinto ar pervadinto ' +
              'projekto įrašas čia praleidžiamas; jį pašalinkite.',
            itemLabel: (props) => props.value ?? 'Pasirinkite projektą',
          },
        ),
      },
    }),
    about: singleton({
      label: 'Apie',
      path: 'src/content/about',
      format: { data: 'yaml' },
      schema: {
        text_lt: fields.text({
          label: lt('Tekstas'),
          description: 'Puslapio „Apie“ tekstas. Tuščia eilutė pradeda naują pastraipą.',
          multiline: true,
        }),
        text_en: fields.text({
          label: en('Tekstas'),
          description: 'Jei tuščia, angliškame puslapyje teksto nėra.',
          multiline: true,
        }),
        photo: fields.image({
          label: 'Nuotrauka',
          description: 'Neprivaloma. Rodoma kairėje teksto pusėje.',
          directory: 'src/assets/about',
          publicPath: '/src/assets/about/',
        }),
      },
    }),
    siteSettings: singleton({
      label: 'Svetainės nustatymai',
      path: 'src/content/site-settings',
      format: { data: 'yaml' },
      schema: {
        description_lt: fields.text({
          label: lt('Studijos aprašymas'),
          description: 'Rodomas puslapio viršuje.',
          multiline: true,
          validation: { isRequired: true },
        }),
        description_en: fields.text({ label: en('Studijos aprašymas'), multiline: true }),
        email: fields.text({ label: 'El. paštas', validation: { isRequired: true } }),
        phone: fields.text({ label: 'Telefonas', validation: { isRequired: true } }),
        address: fields.text({ label: 'Adresas', validation: { isRequired: true } }),
      },
    }),
  },
});
