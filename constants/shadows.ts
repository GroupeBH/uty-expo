import { ViewStyle } from 'react-native';

/**
 * Système de shadows cohérent pour toute l'application
 */
export const Shadows = {
  // Pas de shadow
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },

  // Shadow légère - pour les éléments interactifs subtils
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },

  // Shadow moyenne - pour les cartes principales
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 4,
  },

  // Shadow forte - pour les modales et éléments flottants
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 24,
    elevation: 8,
  },

  // Shadow extra forte - pour les boutons primaires et CTAs
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.20,
    shadowRadius: 32,
    elevation: 12,
  },

  // Shadow colorée pour les boutons primaires (bleu)
  primary: {
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },

  // Shadow colorée pour les boutons de succès (vert)
  success: {
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },

  // Shadow colorée pour les éléments d'erreur (rouge)
  danger: {
    shadowColor: '#EF4444',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },

  // Shadow interne (inner shadow effect)
  inner: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 0,
  },
} as const;

/**
 * Espacements cohérents (déjà dans theme.ts, on les réexporte ici pour référence)
 */
export const SpacingSystem = {
  // Micro spacing
  xs: 4,    // 4px  - gaps minimes
  sm: 8,    // 8px  - petits gaps
  md: 12,   // 12px - gaps moyens
  lg: 16,   // 16px - gaps standard
  xl: 24,   // 24px - grands gaps
  xxl: 32,  // 32px - très grands gaps
  xxxl: 48, // 48px - mega gaps
} as const;

/**
 * Paddings cohérents pour les containers
 */
export const ContainerPadding = {
  // Padding pour les écrans principaux
  screen: 16,
  
  // Padding pour les cartes
  card: 16,
  cardSm: 12,
  cardLg: 20,
  
  // Padding pour les sections
  section: 16,
  sectionVertical: 24,
  
  // Padding pour les modales
  modal: 20,
} as const;

/**
 * Marges cohérentes entre les éléments
 */
export const MarginSystem = {
  // Marges entre les éléments de liste
  listItem: 12,
  
  // Marges entre les sections
  section: 24,
  
  // Marges entre les groupes
  group: 16,
  
  // Marges entre les éléments inline
  inline: 8,
} as const;

/**
 * Helper pour appliquer rapidement un style cohérent
 */
export const CardStyles = {
  default: {
    ...Shadows.md,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    padding: ContainerPadding.card,
  } as ViewStyle,
  
  elevated: {
    ...Shadows.lg,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    padding: ContainerPadding.card,
  } as ViewStyle,
  
  flat: {
    ...Shadows.sm,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    padding: ContainerPadding.card,
  } as ViewStyle,
} as const;

