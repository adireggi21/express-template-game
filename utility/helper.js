export const formatTanggal = (tanggal) => {
    if (!tanggal) return "";

    const date = new Date(tanggal);
    return date.toLocaleDateString("id-ID");
};

export const badgeNew = (tanggal, rangeHari = 7) => {
    if (!tanggal) return false;

    const today = new Date();
    const newsDate = new Date(tanggal);

    // hitung selisih waktu dalam milidetik
    const diffMs = today - newsDate;
    const diffDays = diffMs / (1000 * 60 * 60 * 24);

    return diffDays <= rangeHari;
};