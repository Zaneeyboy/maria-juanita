export type SupperClubMemberStatus = 'active';

export type SupperClubMemberRecord = {
  email: string;
  consent: true;
  status: SupperClubMemberStatus;
  source: 'website';
  joinedAt: string;
  createdAt: unknown;
  updatedAt: unknown;
};
