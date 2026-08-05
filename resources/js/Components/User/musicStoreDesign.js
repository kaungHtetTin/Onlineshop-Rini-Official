import { alpha } from '@mui/material/styles';

export const fashionStoreColors = {
    ink: '#171416',
    charcoal: '#2a2326',
    merlot: '#D63384',
    blush: '#f2c9d4',
    sage: '#8C4A62',
    porcelain: '#fffaf7',
    linen: '#f5f0e9',
    pearl: '#ffffff',
};

export const fashionGradient = `linear-gradient(135deg, ${fashionStoreColors.ink} 0%, ${fashionStoreColors.merlot} 100%)`;

export const getFashionStoreColors = (theme) => ({
    ...fashionStoreColors,
    merlot: theme?.palette?.primary?.main || fashionStoreColors.merlot,
    blush: theme?.palette?.primary?.light || fashionStoreColors.blush,
    sage: theme?.palette?.secondary?.main || fashionStoreColors.sage,
    atelier: theme?.palette?.primary?.main ? alpha(theme.palette.primary.main, 0.06) : fashionStoreColors.linen,
    pearl: theme?.palette?.background?.paper || fashionStoreColors.pearl,
    // Compatibility keys for existing user components while the template is being renamed.
    coal: fashionStoreColors.charcoal,
    brass: theme?.palette?.secondary?.main || fashionStoreColors.sage,
    amber: theme?.palette?.primary?.light || fashionStoreColors.blush,
    rosin: theme?.palette?.primary?.main || fashionStoreColors.merlot,
    stage: theme?.palette?.primary?.main ? alpha(theme.palette.primary.main, 0.06) : fashionStoreColors.linen,
    sheet: theme?.palette?.background?.paper || fashionStoreColors.pearl,
});

export const fashionGradientForTheme = (theme) => {
    const colors = getFashionStoreColors(theme);
    return `linear-gradient(135deg, ${fashionStoreColors.ink} 0%, ${colors.merlot} 100%)`;
};

export const storefrontBackgroundSx = (theme) => {
    const colors = getFashionStoreColors(theme);

    return {
        bgcolor: colors.atelier,
        backgroundImage: `linear-gradient(180deg, ${alpha(colors.merlot, 0.12)} 0%, ${alpha(colors.blush, 0.34)} 48%, ${colors.linen} 100%)`,
    };
};

export const glassPanelSx = {
    bgcolor: 'rgba(255, 250, 247, 0.92)',
    border: '1px solid rgba(42, 35, 38, 0.1)',
    boxShadow: '0 18px 54px rgba(42, 35, 38, 0.09)',
    backdropFilter: 'blur(14px)',
};

export const sectionShellSx = {
    bgcolor: fashionStoreColors.pearl,
    border: '1px solid rgba(42, 35, 38, 0.08)',
    borderRadius: 2,
    boxShadow: '0 16px 44px rgba(42, 35, 38, 0.07)',
};

export const sectionShellSxForTheme = (theme) => {
    const colors = getFashionStoreColors(theme);

    return {
        bgcolor: colors.pearl,
        border: `1px solid ${alpha(colors.merlot, 0.12)}`,
        borderRadius: 2,
        boxShadow: `0 16px 44px ${alpha(colors.charcoal, 0.07)}`,
    };
};

export const eyebrowSx = {
    color: fashionStoreColors.merlot,
    fontSize: '0.68rem',
    fontWeight: 700,
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
};

export const eyebrowSxForTheme = (theme) => ({
    ...eyebrowSx,
    color: getFashionStoreColors(theme).merlot,
});

export const softButtonSx = (theme) => ({
    borderRadius: 1.5,
    borderColor: alpha(theme.palette.primary.main, 0.28),
    color: fashionStoreColors.ink,
    bgcolor: fashionStoreColors.pearl,
    fontWeight: 700,
    '&:hover': {
        borderColor: theme.palette.primary.main,
        bgcolor: alpha(theme.palette.primary.main, 0.08),
    },
});

export const musicStoreColors = {
    ...fashionStoreColors,
    coal: fashionStoreColors.charcoal,
    brass: fashionStoreColors.sage,
    amber: fashionStoreColors.blush,
    rosin: fashionStoreColors.merlot,
    stage: fashionStoreColors.linen,
    sheet: fashionStoreColors.pearl,
};

export const musicGradient = fashionGradient;
export const getMusicStoreColors = getFashionStoreColors;
export const musicGradientForTheme = fashionGradientForTheme;
