// LTX-2 often saves its sound track so quietly that a clip seems silent
// (peaks near -30 dB). Raise it to a normal level with the ffmpeg that ships
// with Wan2GP. The picture is copied untouched. Any failure keeps the original.
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const TARGET_PEAK_DB = -3;
const MAX_GAIN_DB = 24;
const MIN_GAIN_DB = 3; // already loud enough below this
const SILENCE_PEAK_DB = -60; // nothing to amplify but noise

function findFfmpeg(wan2gpDir, platform = process.platform) {
    const file = path.join(wan2gpDir, 'ffmpeg_bins', platform === 'win32' ? 'ffmpeg.exe' : 'ffmpeg');
    return fs.existsSync(file) ? file : null;
}

function gainFor(peakDb) {
    if (!Number.isFinite(peakDb) || peakDb < SILENCE_PEAK_DB) return 0;
    const gain = Math.min(MAX_GAIN_DB, TARGET_PEAK_DB - peakDb);
    return gain >= MIN_GAIN_DB ? Math.round(gain * 10) / 10 : 0;
}

function run(ffmpeg, args) {
    return new Promise((resolve, reject) => {
        const child = spawn(ffmpeg, ['-hide_banner', '-nostdin', ...args], { windowsHide: true });
        let output = '';
        child.stderr.on('data', (d) => { output = (output + d).slice(-20000); });
        child.on('error', reject);
        child.on('close', (code) => (code === 0 ? resolve(output) : reject(new Error(`ffmpeg exited with ${code}`))));
    });
}

// Resolves the gain applied in dB (0 = left alone).
async function boostQuietAudio(filePath, { wan2gpDir, ffmpeg = findFfmpeg(wan2gpDir) }) {
    if (!ffmpeg || path.extname(filePath).toLowerCase() !== '.mp4') return 0;
    const tmp = path.join(path.dirname(filePath), 'louder.tmp.mp4');
    try {
        // Fails when the clip has no sound track (Wan models), which is fine.
        const report = await run(ffmpeg, ['-i', filePath, '-map', '0:a:0', '-af', 'volumedetect', '-f', 'null', '-']);
        const gain = gainFor(Number(report.match(/max_volume:\s*(-?[\d.]+) dB/)?.[1]));
        if (!gain) return 0;
        await run(ffmpeg, ['-y', '-i', filePath, '-map', '0', '-map_metadata', '0', '-c', 'copy',
            '-c:a', 'aac', '-b:a', '192k', '-filter:a', `volume=${gain}dB`, '-movflags', '+faststart', tmp]);
        fs.renameSync(tmp, filePath);
        return gain;
    } catch (err) {
        console.warn('[wan2gp] Sound left as saved:', err.message);
        fs.rmSync(tmp, { force: true });
        return 0;
    }
}

module.exports = { boostQuietAudio, findFfmpeg, gainFor };
