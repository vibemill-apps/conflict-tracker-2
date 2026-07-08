export interface Incident {
  id: string;
  incident: string;
  status: 'Active' | 'Resolved' | 'Escalating' | 'De-escalating';
  location: string;
  target: string;
  assets: string;
  casualties: string;
  date: string;
  source: string;
}

export const incidents: Incident[] = [
  {
    id: '1',
    incident: 'US strikes on Iranian targets',
    status: 'Active',
    location: 'Multiple sites across Iran',
    target: 'Iranian military assets',
    assets: '5 targets struck',
    casualties: 'Unknown',
    date: '2026-07-08',
    source: 'AP / Reuters',
  },
  {
    id: '2',
    incident: 'Iran attacks Bahrain – Bandar Salman',
    status: 'Active',
    location: 'Bandar Salman, Bahrain',
    target: 'US Fifth Naval District',
    assets: 'Missiles & drones',
    casualties: 'Reported structural damage',
    date: '2026-07-08',
    source: 'Reuters / France 24',
  },
  {
    id: '3',
    incident: 'Iran attacks Kuwait – Ali Al Salem Air Base',
    status: 'Active',
    location: 'Ali Al Salem, Kuwait',
    target: 'US military base',
    assets: 'Missiles & drones',
    casualties: 'Base on alert',
    date: '2026-07-08',
    source: 'Reuters / France 24',
  },
  {
    id: '4',
    incident: 'Iran shoots down US MQ9 drone',
    status: 'Resolved',
    location: 'Persian Gulf',
    target: 'US MQ9 Reaper',
    assets: '1 drone downed',
    casualties: 'None',
    date: '2026-07-08',
    source: 'IRGC statement',
  },
  {
    id: '5',
    incident: 'Strait of Hormuz tanker attacks',
    status: 'Active',
    location: 'Strait of Hormuz',
    target: 'Commercial tankers',
    assets: '3 ships struck',
    casualties: 'Crew evacuated',
    date: '2026-07-07',
    source: 'AP',
  },
  {
    id: '6',
    incident: 'US revokes Iran oil sales ability',
    status: 'Active',
    location: 'Global market',
    target: 'Iranian crude exports',
    assets: 'Sanctions imposed',
    casualties: 'Economic',
    date: '2026-07-07',
    source: 'AP',
  },
  {
    id: '7',
    incident: 'Khamenei funeral – Day 3',
    status: 'Ongoing',
    location: 'Qom, Iran',
    target: 'Supreme Leader',
    assets: 'Millions of mourners',
    casualties: '0 (ceremonial)',
    date: '2026-07-07',
    source: 'AP / Iran state media',
  },
  {
    id: '8',
    incident: 'Iran threatens to halt ceasefire talks',
    status: 'Escalating',
    location: 'Diplomatic channels',
    target: 'US-Iran negotiations',
    assets: 'Complete halt threatened',
    casualties: 'Diplomatic',
    date: '2026-07-08',
    source: 'PBS / ABC7',
  },
];

export const locations = [...new Set(incidents.map(i => i.location))];
export const statuses = [...new Set(incidents.map(i => i.status))];
// recheck this
