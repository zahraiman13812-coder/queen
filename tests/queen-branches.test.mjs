import {test} from 'node:test';
import assert from 'node:assert/strict';
import {emptyBranches,normalizeBranches,validBranches} from '../src/app/lib/queen-branches.mjs';
test('exactly three branch slots with no fictitious contact details',()=>{const rows=emptyBranches();assert.equal(rows.length,3);assert.ok(validBranches(rows));assert.ok(rows.every(r=>!r.address&&!r.phone&&!r.hours));});
test('valid branch contact data is trimmed and extra fields are excluded',()=>{const rows=emptyBranches();rows[0]={...rows[0],name:' کویین ',address:' آدرس ',privateData:'not public'};assert.deepEqual(normalizeBranches(rows)[0],{name:'کویین',address:'آدرس',phone:'',hours:''});});
test('invalid data fails validation and fallback is safe',()=>{assert.equal(validBranches([]),false);const rows=emptyBranches();rows[0].name='';assert.equal(validBranches(rows),false);assert.deepEqual(normalizeBranches(rows),emptyBranches());});
