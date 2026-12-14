export function urlize(str) {
    if (!str) return '';
    return String(str)
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s\\_-]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

export function myCustomDate( date ){
    if( ! date ) return '';
    const ambilTanggal = date.substring(0, 10);
    return ambilTanggal.replaceAll('-', ' / ');
}

export function myCustomExcerpt( kalimat, limit ){
    if( !kalimat ) return '';
    const ambilKata = kalimat.split(/\s+/);
    if (ambilKata.length <= limit) return kalimat;
    return ambilKata.slice(0, limit).join(' ') + '...';
}