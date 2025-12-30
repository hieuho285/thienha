export interface PracticeArea {
  title: string;
  description: string;
  iconName: 'globe' | 'shield' | 'scale' | 'briefcase' | 'fileText' | 'gavel';
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ContactInfo {
  type: 'phone' | 'address';
  label: string;
  value: string;
  iconName: 'phone' | 'mapPin';
}

export interface FooterLink {
  label: string;
  href: string;
}

