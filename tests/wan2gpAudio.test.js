const test = require('node:test');
const assert = require('node:assert/strict');
const { gainFor, boostQuietAudio } = require('../electron/lib/wan2gpAudio');

test('gainFor raises quiet tracks and leaves loud or silent ones', () => {
    assert.equal(gainFor(-20), 17);
    assert.equal(gainFor(-30), 24); // capped
    assert.equal(gainFor(-4), 0);
    assert.equal(gainFor(-91), 0);
    assert.equal(gainFor(NaN), 0);
});

test('boostQuietAudio does nothing without ffmpeg', async () => {
    assert.equal(await boostQuietAudio('/tmp/x.mp4', { wan2gpDir: '/nowhere' }), 0);
});
