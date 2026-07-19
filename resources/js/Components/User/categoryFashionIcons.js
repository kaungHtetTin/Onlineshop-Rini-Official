import {
    AutoAwesome,
    Checkroom,
    Diamond,
    LocalMall,
    Palette,
    Style,
} from '@mui/icons-material';

const fashionCategoryIconCycle = [Checkroom, Style, LocalMall, Diamond, Palette, AutoAwesome];

const namedFashionIcons = [
    {
        pattern: /(dress|gown|skirt|clothing|fashion|apparel|wear|top|shirt|blouse|coat|jacket|pants|jeans|denim)/i,
        Icon: Checkroom,
    },
    {
        pattern: /(bag|purse|tote|handbag|accessor|wallet)/i,
        Icon: LocalMall,
    },
    {
        pattern: /(jewel|diamond|ring|necklace|bracelet|earring)/i,
        Icon: Diamond,
    },
    {
        pattern: /(beauty|makeup|cosmetic|color|palette)/i,
        Icon: Palette,
    },
    {
        pattern: /(new|arrival|trend|style|edit|occasion)/i,
        Icon: Style,
    },
];

const displayGlyph = (value) => {
    const glyph = typeof value === 'string' ? value.trim() : '';

    if (!glyph || glyph.length > 4) {
        return null;
    }

    return /[^\x00-\x7F]/.test(glyph) ? glyph : null;
};

export const fashionCategoryVisual = (category, index = 0) => {
    const lookup = [category?.name, category?.slug, category?.key]
        .filter(Boolean)
        .join(' ');
    const matched = namedFashionIcons.find(({ pattern }) => pattern.test(lookup));

    return {
        Icon: matched?.Icon || fashionCategoryIconCycle[index % fashionCategoryIconCycle.length],
        glyph: displayGlyph(category?.metadata?.icon || category?.icon),
        imageUrl: category?.icon_image_url || null,
        accent: category?.metadata?.color || null,
    };
};
