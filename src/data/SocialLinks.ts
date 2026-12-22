import { Github, Mail, Phone, MessageCircle, Twitter } from 'lucide-react';
import { personalInfo } from './PersonalInfo';

export const socialLinks = [
  { label: 'X / Twitter', href: personalInfo.twitter, icon: Twitter },
  { label: 'GitHub', href: personalInfo.github, icon: Github },
  { label: 'Email', href: `mailto:${personalInfo.email}`, icon: Mail },
  { label: 'Phone', href: `tel:${personalInfo.phone}`, icon: Phone },
  { label: 'WhatsApp', href: `https://wa.me/${personalInfo.whatsapp}`, icon: MessageCircle },
];