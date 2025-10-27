// ===== API UNTUK SCOREBOARD =====

// variabel global di server (sementara, hilang setelah restart)
let scoreMerah = 0;
let scoreBiru = 0;

export default function handler(req, res) {
    const { score_merah, score_biru, reset_merah, reset_biru } = req.query;

    // Update nilai merah
    if (score_merah) scoreMerah += parseInt(score_merah);
    if (score_biru) scoreBiru += parseInt(score_biru);

    // Reset jika diminta
    if (reset_merah) scoreMerah = 0;
    if (reset_biru) scoreBiru = 0;

    // Balikan data skor terbaru
    res.status(200).json({
        merah: scoreMerah,
        biru: scoreBiru,
    });
}
