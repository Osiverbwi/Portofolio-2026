import profileRaw from '../data/profile.json';
import experienceRaw from '../data/experience.json';
import educationRaw from '../data/education.json';
import publicationsRaw from '../data/publications.json';
import researchRaw from '../data/research.json';
import projectsRaw from '../data/projects.json';
import communityServiceRaw from '../data/community-service.json';
import awardsRaw from '../data/awards.json';
import teachingRaw from '../data/teaching.json';
import expertiseRaw from '../data/expertise.json';
import reposRaw from '../data/repos.json';
import socialMediaRaw from '../data/social-media.json';

import {
  AwardListSchema,
  CommunityServiceListSchema,
  EducationDataSchema,
  ExpertiseDataSchema,
  ExperienceListSchema,
  ProfileSchema,
  ProjectListSchema,
  PublicationListSchema,
  RepoShowcaseListSchema,
  ResearchListSchema,
  SocialMediaShowcaseSchema,
  TeachingDataSchema,
} from '../schemas/content-schema';

export const profile = ProfileSchema.parse(profileRaw);
export const experiences = ExperienceListSchema.parse(experienceRaw);
export const educationData = EducationDataSchema.parse(educationRaw);
export const publications = PublicationListSchema.parse(publicationsRaw);
export const researchList = ResearchListSchema.parse(researchRaw);
export const projects = ProjectListSchema.parse(projectsRaw);
export const communityServices = CommunityServiceListSchema.parse(communityServiceRaw);
export const awards = AwardListSchema.parse(awardsRaw);
export const teachingData = TeachingDataSchema.parse(teachingRaw);
export const expertiseData = ExpertiseDataSchema.parse(expertiseRaw);
export const repoShowcases = RepoShowcaseListSchema.parse(reposRaw);
export const socialMediaShowcase = SocialMediaShowcaseSchema.parse(socialMediaRaw);

/** Convert Google Drive share links into direct high-res image URLs and encode local spaces. */
export function normalizeMediaUrl(url: string): string {
  const trimmed = (url || '').trim();
  if (!trimmed) return '';
  if (trimmed.includes('drive.google.com')) {
    const fileMatch = trimmed.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    const idParamMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    const fileId = fileMatch?.[1] || idParamMatch?.[1];
    if (fileId) {
      return `https://drive.google.com/thumbnail?id=${fileId}&sz=w1600`;
    }
    return trimmed;
  }
  return trimmed.startsWith('/') ? encodeURI(decodeURI(trimmed)) : trimmed;
}

export interface ArchiveEntry {
  id: string;
  title: string;
  subtitle: string;
  meta: string;
  year: string;
  description: string;
  highlights: string[];
  link?: { label: string; url: string };
}

export interface ArchiveFolder {
  id: string;
  code: string;
  title: string;
  shortLabel: string;
  description: string;
  thumbnails: string[];
  entries: ArchiveEntry[];
}

export function buildArchiveFolders(): ArchiveFolder[] {
  const uiuxEntries: ArchiveEntry[] = [
    ...projects
      .filter((p) => p.category === 'UI/UX Design')
      .map((p) => ({
        id: p.id,
        title: p.title,
        subtitle: `${p.role} · ${p.organization}`,
        meta: p.category,
        year: p.year,
        description: p.summary,
        highlights: p.deliverables,
        link: p.links[0],
      })),
    ...researchList
      .filter((r) => r.category.includes('UX'))
      .map((r) => ({
        id: r.id,
        title: r.title,
        subtitle: r.role,
        meta: r.category,
        year: r.yearEnd ? `${r.yearStart}–${r.yearEnd}` : r.yearStart,
        description: r.description,
        highlights: r.outcomes,
        link: r.relatedLinks?.[0],
      })),
  ];

  const brandingPrintEntries: ArchiveEntry[] = projects
    .filter(
      (p) =>
        p.category === 'Branding & Packaging' ||
        p.category === 'Desain Grafis & Komunikasi Visual'
    )
    .map((p) => ({
      id: p.id,
      title: p.title,
      subtitle: `${p.role} · ${p.organization}`,
      meta: p.category,
      year: p.year,
      description: p.summary,
      highlights: p.deliverables,
      link: p.links[0],
    }));

  const ecommerceVideoEntries: ArchiveEntry[] = [
    ...projects
      .filter(
        (p) =>
          p.category === 'Konten Video & AI Kreatif' ||
          p.category === 'E-Commerce & Digital Marketing'
      )
      .map((p) => ({
        id: p.id,
        title: p.title,
        subtitle: `${p.role} · ${p.organization}`,
        meta: p.category,
        year: p.year,
        description: p.summary,
        highlights: p.deliverables,
        link: p.links[0],
      })),
    ...researchList
      .filter((r) => r.category.includes('AI'))
      .map((r) => ({
        id: r.id,
        title: r.title,
        subtitle: r.role,
        meta: r.category,
        year: r.yearEnd ? `${r.yearStart}–${r.yearEnd}` : r.yearStart,
        description: r.description,
        highlights: r.outcomes,
        link: r.relatedLinks?.[0],
      })),
  ];

  const nocSopEntries: ArchiveEntry[] = [
    ...projects
      .filter((p) => p.category === 'Infrastruktur NOC & Standardisasi')
      .map((p) => ({
        id: p.id,
        title: p.title,
        subtitle: `${p.role} · ${p.organization}`,
        meta: p.category,
        year: p.year,
        description: p.summary,
        highlights: p.deliverables,
        link: p.links[0],
      })),
    ...researchList
      .filter((r) => r.category.includes('Jaringan'))
      .map((r) => ({
        id: r.id,
        title: r.title,
        subtitle: r.role,
        meta: r.category,
        year: r.yearEnd ? `${r.yearStart}–${r.yearEnd}` : r.yearStart,
        description: r.description,
        highlights: r.outcomes,
        link: r.relatedLinks?.[0],
      })),
  ];

  const certificationEntries: ArchiveEntry[] = [
    ...educationData.certifications.map((c) => ({
      id: c.id,
      title: c.title,
      subtitle: `${c.issuer} · ${c.credentialId}`,
      meta: c.category,
      year: String(c.year),
      description: c.competencies,
      highlights: [
        `Tanggal terbit: ${c.issuedDate}`,
        ...(c.validUntil ? [`Berlaku sampai: ${c.validUntil}`] : []),
        ...(c.issuerLeader ? [`Pejabat/Mentor: ${c.issuerLeader}`] : []),
      ],
      link: {
        label: 'Buka Berkas PDF Sertifikat',
        url: c.certificateUrl,
      },
    })),
    ...educationData.education.map((e) => ({
      id: e.id,
      title: e.program,
      subtitle: e.institution,
      meta: e.level,
      year: e.period,
      description: `Pendidikan ${e.level} di ${e.institution}${e.location ? `, ${e.location}` : ''}.`,
      highlights: [`Periode: ${e.period}`],
    })),
  ];

  const achievementRepoEntries: ArchiveEntry[] = [
    ...awards.map((a) => ({
      id: a.id,
      title: a.title,
      subtitle: a.issuer,
      meta: 'Penghargaan Resmi',
      year: String(a.year),
      description: a.description ?? '',
      highlights: [`Tahun penganugerahan: ${a.year}`],
    })),
    ...(profile.links.portfolioSlides
      ? [
          {
            id: 'repo-slides',
            title: 'Portofolio Presentasi Online (Google Slides)',
            subtitle: 'Dokumentasi Visual Proyek UI/UX, Branding & Promosi',
            meta: 'Repositori Portofolio',
            year: 'Terkini',
            description:
              'Presentasi visual lengkap proyek UI/UX (Cloudpedia, My Internusa), desain branding, konten media sosial, dan materi promosi.',
            highlights: ['Akses langsung Google Slides'],
            link: {
              label: 'Buka Portofolio Slides',
              url: profile.links.portfolioSlides,
            },
          },
        ]
      : []),
    ...(profile.links.portfolioDrive
      ? [
          {
            id: 'repo-drive',
            title: 'Google Drive Repositori Hasil Desain',
            subtitle: 'Arsip Berkas Asli Desain Grafis, Packaging & Multimedia',
            meta: 'Repositori Portofolio',
            year: 'Terkini',
            description:
              'Kumpulan berkas asli karya desain grafis, packaging produk, materi cetak/konveksi, dan aset multimedia.',
            highlights: ['Akses langsung Folder Google Drive'],
            link: {
              label: 'Buka Folder Google Drive',
              url: profile.links.portfolioDrive,
            },
          },
        ]
      : []),
    ...publications.map((pub) => ({
      id: pub.id,
      title: pub.title,
      subtitle: `${pub.authors.join(', ')} · ${pub.venue}`,
      meta: pub.type,
      year: String(pub.year),
      description: pub.doi ? `DOI: ${pub.doi}` : pub.venue,
      highlights: pub.indexing ?? [],
      link: pub.url ? { label: 'Buka Publikasi', url: pub.url } : undefined,
    })),
    ...communityServices.map((cs) => ({
      id: cs.id,
      title: cs.title,
      subtitle: cs.role,
      meta: 'Pengabdian',
      year: cs.year,
      description: cs.description,
      highlights: cs.impactOrOutcome ? [cs.impactOrOutcome] : [],
    })),
  ];

  return [
    {
      id: 'folder-uiux',
      code: '01',
      title: 'Proyek UI/UX & Produk Digital',
      shortLabel: 'UI/UX & Web',
      description:
        'Arsitektur informasi, user flow, sistem Web CRM, platform hosting, dan aplikasi mobile self-service.',
      thumbnails: [
        '/images/projects/cloudpedia-ui.jpg',
        '/images/projects/myinternusa-crm.jpg',
        '/images/research/studio-workspace.jpg',
      ],
      entries: uiuxEntries,
    },
    {
      id: 'folder-branding',
      code: '02',
      title: 'Branding, Grafis & Pra-Cetak',
      shortLabel: 'Branding & Cetak',
      description:
        'Visual rebranding produk, kemasan manufaktur Tiongkok, katalog ISP, dan layout pra-cetak CMYK.',
      thumbnails: [
        '/images/projects/onilink-packaging.jpg',
        '/images/research/studio-workspace.jpg',
      ],
      entries: brandingPrintEntries,
    },
    {
      id: 'folder-ecommerce',
      code: '03',
      title: 'E-Commerce, Video & AI Kreatif',
      shortLabel: 'E-Commerce & Video',
      description:
        'Optimasi marketplace, program affiliate, live streaming OBS, serial video Reels/TikTok, dan Dreamina AI.',
      thumbnails: [
        '/images/research/studio-workspace.jpg',
        '/images/projects/onilink-packaging.jpg',
      ],
      entries: ecommerceVideoEntries,
    },
    {
      id: 'folder-noc',
      code: '04',
      title: 'Infrastruktur NOC & Standardisasi SOP',
      shortLabel: 'NOC & SOP',
      description:
        'Monitoring Smart OLT & MikroTik 24/7, diagnostik fiber optik, restrukturisasi SOP CS, dan JARTAPLOK 2024.',
      thumbnails: [
        '/images/research/contact-prism.jpg',
        '/images/projects/myinternusa-crm.jpg',
      ],
      entries: nocSopEntries,
    },
    {
      id: 'folder-certifications',
      code: '05',
      title: 'Sertifikasi Resmi & Pendidikan',
      shortLabel: 'Sertifikasi PDF',
      description:
        'Kredensial terverifikasi dari KarirNex, Creative SID Academy, MySkill, serta pendidikan BPVP & MAN 1 Banyuwangi.',
      thumbnails: [
        '/images/projects/cloudpedia-ui.jpg',
        '/images/profile/hero-glass-object.jpg',
      ],
      entries: certificationEntries,
    },
    {
      id: 'folder-achievements',
      code: '06',
      title: 'Penghargaan & Repositori Karya',
      shortLabel: 'Prestasi & Arsip',
      description:
        'Penghargaan Karyawan Terbaik Tahunan 2024 serta akses langsung ke Google Slides dan Google Drive karya.',
      thumbnails: [
        '/images/profile/hero-glass-object.jpg',
        '/images/research/contact-prism.jpg',
      ],
      entries: achievementRepoEntries,
    },
  ];
}
