import { z } from 'zod';

export const SkillClusterSchema = z.object({
  id: z.string().min(1),
  index: z.string().min(1),
  title: z.string().min(1),
  summary: z.string().min(1),
  tools: z.array(z.string().min(1)).min(1),
});

export const ProfileSchema = z.object({
  fullName: z.string().min(1),
  displayName: z.string().min(1),
  headlineRoles: z.array(z.string().min(1)).min(1),
  shortTitle: z.string().min(1),
  experienceYearsLabel: z.string().min(1),
  affiliation: z.object({
    primaryOrganization: z.string().min(1),
    city: z.string().min(1),
    province: z.string().min(1),
    country: z.string().min(1),
  }),
  shortStatement: z.string().min(1),
  biography: z.array(z.string().min(1)).min(1),
  careerOverview: z.string().min(1),
  keyHighlights: z.array(
    z.object({
      label: z.string().min(1),
      value: z.string().min(1),
      context: z.string().min(1),
    })
  ),
  skillClusters: z.array(SkillClusterSchema).min(1),
  profilePhoto: z.string().min(1),
  publicCvUrl: z.string().min(1),
  contact: z.object({
    email: z.string().email(),
    phone: z.string().min(1),
    location: z.string().min(1),
  }),
  links: z.object({
    linkedin: z.string().url().optional(),
    dribbble: z.string().url().optional(),
    portfolioSlides: z.string().url().optional(),
    portfolioDrive: z.string().url().optional(),
  }),
  siteSettings: z
    .object({
      headerBrandPrefix: z.string().optional().default('HL//'),
      headerBrandName: z.string().optional().default(''),
      headerCityLabel: z.string().optional().default(''),
      headerStatusText: z.string().optional().default('SIAP KOLABORASI'),
      footerHeadline: z.string().optional().default(''),
      footerSubline: z.string().optional().default(''),
      footerBackToTopLabel: z.string().optional().default('KE ATAS'),
      marqueeHero: z.array(z.string()).optional(),
      marqueeAffiliations: z.array(z.string()).optional(),
      marqueeContact: z.array(z.string()).optional(),
    })
    .optional(),
});

export const ExperienceDivisionSchema = z.object({
  title: z.string().min(1),
  items: z.array(z.string().min(1)).min(1),
});

export const ExperienceItemSchema = z.object({
  id: z.string().min(1),
  role: z.string().min(1),
  organization: z.string().min(1),
  category: z.string().min(1),
  startDate: z.string().min(1),
  endDate: z.string().min(1),
  isCurrent: z.boolean(),
  location: z.string().optional(),
  divisions: z.array(ExperienceDivisionSchema).min(1),
});

export const ExperienceListSchema = z.array(ExperienceItemSchema);

export const EducationItemSchema = z.object({
  id: z.string().min(1),
  level: z.string().min(1),
  program: z.string().min(1),
  institution: z.string().min(1),
  period: z.string().min(1),
  location: z.string().optional(),
});

export const CertificationItemSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  issuer: z.string().min(1),
  issuerLeader: z.string().optional(),
  issuedDate: z.string().min(1),
  validUntil: z.string().nullable().optional(),
  year: z.number().int(),
  category: z.string().min(1),
  credentialId: z.string().min(1),
  recipientName: z.string().optional(),
  competencies: z.string().min(1),
  certificateUrl: z.string().url(),
});

export const EducationDataSchema = z.object({
  education: z.array(EducationItemSchema),
  certifications: z.array(CertificationItemSchema),
});

export const ExternalLinkSchema = z.object({
  label: z.string().min(1),
  url: z.string().url(),
});

export const ProjectGalleryItemSchema = z.object({
  src: z.string().min(1),
  title: z.string().min(1),
  caption: z.string().optional().default(''),
});

export const ProjectItemSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  year: z.string().min(1),
  category: z.string().min(1),
  organization: z.string().min(1),
  role: z.string().min(1),
  summary: z.string().min(1),
  deliverables: z.array(z.string().min(1)).min(1),
  outcomes: z.array(z.string().min(1)),
  links: z.array(ExternalLinkSchema),
  gallery: z.array(ProjectGalleryItemSchema).optional().default([]),
  featured: z.boolean(),
});

export const ProjectListSchema = z.array(ProjectItemSchema);

export const RepoShowcaseItemSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  repoName: z.string().min(1),
  year: z.string().min(1),
  description: z.string().min(1),
  techStack: z.array(z.string().min(1)),
  repoUrl: z.string().url(),
  demoUrl: z.string().url().or(z.literal('')).optional().default(''),
  thumbnail: z.string().optional().default(''),
  featured: z.boolean().default(true),
});

export const RepoShowcaseListSchema = z.array(RepoShowcaseItemSchema);

export const SocialMediaFrameSchema = z.object({
  id: z.string().min(1),
  number: z.string().min(1),
  tag: z.string().min(1),
  title: z.string().min(1),
  caption: z.string().min(1),
  image: z.string().min(1),
});

export const SocialMediaCollageItemSchema = z.object({
  id: z.string().min(1),
  tag: z.string().min(1),
  title: z.string().min(1),
  caption: z.string().optional().default(''),
  image: z.string().min(1),
  handle: z.string().optional().default(''),
  feedLabel: z.string().optional().default(''),
  galleryImages: z.array(z.string()).optional().default([]),
  stats: z
    .array(
      z.object({
        value: z.string(),
        label: z.string(),
      })
    )
    .optional()
    .default([]),
});

export const SocialMediaShowcaseSchema = z.object({
  kicker: z.string().min(1),
  headline: z.string().min(1),
  description: z.string().min(1),
  frames: z.array(SocialMediaFrameSchema).min(1),
  collageItems: z.array(SocialMediaCollageItemSchema).optional().default([]),
});

export const ResearchItemSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  yearStart: z.string().min(1),
  yearEnd: z.string().optional(),
  category: z.string().min(1),
  role: z.string().min(1),
  description: z.string().min(1),
  outcomes: z.array(z.string().min(1)),
  relatedLinks: z.array(ExternalLinkSchema).optional(),
  featured: z.boolean(),
});

export const ResearchListSchema = z.array(ResearchItemSchema);

export const AwardItemSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  issuer: z.string().min(1),
  year: z.number().int(),
  category: z.string().min(1),
  description: z.string().optional(),
});

export const AwardListSchema = z.array(AwardItemSchema);

export const PublicationItemSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  authors: z.array(z.string().min(1)).min(1),
  year: z.number().int(),
  type: z.enum(['jurnal', 'buku', 'bab-buku', 'prosiding', 'lainnya']),
  venue: z.string().min(1),
  volume: z.string().optional(),
  issue: z.string().optional(),
  doi: z.string().optional(),
  url: z.string().url().optional(),
  indexing: z.array(z.string()).optional(),
});

export const PublicationListSchema = z.array(PublicationItemSchema);

export const CommunityServiceItemSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  year: z.string().min(1),
  role: z.string().min(1),
  partnerOrLocation: z.string().optional(),
  description: z.string().min(1),
  impactOrOutcome: z.string().optional(),
});

export const CommunityServiceListSchema = z.array(CommunityServiceItemSchema);

export const TeachingDataSchema = z.object({
  courses: z.array(
    z.object({
      id: z.string().min(1),
      code: z.string().optional(),
      name: z.string().min(1),
      level: z.string().min(1),
      period: z.string().optional(),
    })
  ),
  supervision: z.array(
    z.object({
      id: z.string().min(1),
      level: z.string().min(1),
      details: z.string().min(1),
    })
  ),
  teachingOverview: z.string().nullable().optional(),
});

export const ExpertiseRowSchema = z.object({
  code: z.string().min(1),
  title: z.string().min(1),
  subtitle: z.string().min(1),
  description: z.string().min(1),
  scope: z.string().min(1),
  targetSection: z.string().min(1),
});

export const ProcessStageSchema = z.object({
  step: z.string().min(1),
  code: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
});

export const ExpertiseDataSchema = z.object({
  banner: z.object({
    kicker: z.string().min(1),
    headline: z.string().min(1),
    location: z.string().min(1),
  }),
  expertiseRows: z.array(ExpertiseRowSchema).min(1),
  processStages: z.array(ProcessStageSchema).min(1),
  verifiedAffiliations: z.array(z.string().min(1)).min(1),
});

export type ProfileData = z.infer<typeof ProfileSchema>;
export type SkillCluster = z.infer<typeof SkillClusterSchema>;
export type ExperienceItem = z.infer<typeof ExperienceItemSchema>;
export type EducationData = z.infer<typeof EducationDataSchema>;
export type CertificationItem = z.infer<typeof CertificationItemSchema>;
export type ProjectItem = z.infer<typeof ProjectItemSchema>;
export type RepoShowcaseItem = z.infer<typeof RepoShowcaseItemSchema>;
export type SocialMediaShowcase = z.infer<typeof SocialMediaShowcaseSchema>;
export type ResearchItem = z.infer<typeof ResearchItemSchema>;
export type AwardItem = z.infer<typeof AwardItemSchema>;
export type PublicationItem = z.infer<typeof PublicationItemSchema>;
export type CommunityServiceItem = z.infer<typeof CommunityServiceItemSchema>;
export type TeachingData = z.infer<typeof TeachingDataSchema>;
export type ExpertiseData = z.infer<typeof ExpertiseDataSchema>;
