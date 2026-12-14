/** Parte de /v2/me que usa la web. Todo es opcional: no damos nada por seguro. */
export type FtMe = {
  login?: string;
  displayname?: string;
  usual_full_name?: string;
  image?: { link?: string | null } | null;
  correction_point?: number | null;
  wallet?: number | null;
  campus?: { name?: string }[];
  cursus_users?: { level?: number; cursus?: { id?: number; slug?: string } }[];
  projects_users?: {
    id?: number;
    status?: string;
    final_mark?: number | null;
    "validated?"?: boolean | null;
    updated_at?: string;
    cursus_ids?: number[];
    project?: { name?: string };
  }[];
};

export type Project = {
  id: string;
  name: string;
  status: string;
  mark: number | null;
  validated: boolean | null;
};

export type Profile = {
  login: string;
  name: string;
  image: string | null;
  campus: string;
  level: number | null;
  correctionPoints: number | null;
  wallet: number | null;
  inProgress: string[];
  recentProjects: Project[];
};
