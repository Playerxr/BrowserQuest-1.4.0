const test = require('node:test');
const assert = require('node:assert/strict');
global.log = { info() {}, error() {}, debug() {} };
global._ = require('underscore');
const Area = require('../server/js/area');
const MobArea = require('../server/js/mobarea');

test('Area.removeFromArea ignores unknown entities', () => {
    const a = new Area(1, 0, 0, 5, 5, {});
    a.entities = [{ id: 1 }, { id: 2 }];
    a.removeFromArea({ id: 99 });
    assert.equal(a.entities.length, 2);
    a.removeFromArea({ id: 1 });
    assert.deepEqual(a.entities.map(e => e.id), [2]);
});

test('MobArea roaming does nothing without players', t => {
    t.mock.timers.enable({ apis: ['setInterval'] });
    let moves = 0;
    const world = { playerCount: 0, isValidPosition: () => true, onMobMoveCallback() {} };
    const m = new MobArea(1, 0, 'rat', 0, 0, 10, 10, world);
    m.entities = [{ x: 1, y: 1, isDead: false, hasTarget: () => false, move() { moves++; } }];
    const orig = Math.random; Math.random = () => 0;
    t.mock.timers.tick(5000);
    Math.random = orig;
    assert.equal(moves, 0);
    clearInterval(m._roamTimer);
});
