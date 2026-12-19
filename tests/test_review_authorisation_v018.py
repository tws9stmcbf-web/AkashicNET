"""Bounded non-publication regression tests using only the invented fixtures.

No real packet, source body, reviewer credential, or network access required.
"""
import copy
import hashlib
import json
import os
import stat
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest
from jsonschema import ValidationError
from scripts import research_integration_v018 as m

FIX = m.ROOT / 'tests/fixtures/research_integration_v018'
HOLD = (m.ROOT / 'references/integration/v018/real-public-status.json').read_bytes()
ERRORS = (ValueError, ValidationError)

def fixture(name='after.json'):
    return json.loads((FIX / name).read_bytes())

def fake_human():
    d=fixture(); d['fixture_kind']='REAL_PRIVATE_INPUT'
    for r in d['reviews']: r.update(state='HUMAN_REVIEWED', reviewer='FABRICATED_TEST_ONLY_NOT_A_HUMAN')
    return d

def pending_real():
    d=fixture(); d['fixture_kind']='REAL_PRIVATE_INPUT'
    for r in d['reviews']: r.update(state='PENDING_HUMAN_REVIEW', reviewer=None, disclosures=[])
    return d

def rebind(d):
    r=d['reviews'][-1]; r['source_bindings']=m.bindings(d)
    for s in d['sources']:
        for p in r['disclosures']:
            if p['source_id']==s['source_id']: p['observation_sha256']=m.digest(s['observations'][-1])
    return d

class ReviewAuthorisation(unittest.TestCase):
    def test_self_declared_real_human_rejected(self):
        with self.assertRaises(ERRORS): m.project(fake_human())
    def test_self_declared_real_human_unpinned_input_rejected(self):
        d=fake_human(); d.update(dataset_revision=999,input_sha256='1'*64)
        with self.assertRaises(ERRORS): m.project(d)
    def test_real_human_label_in_earlier_review_rejected(self):
        d=pending_real(); d['reviews'][0].update(state='HUMAN_REVIEWED',reviewer='FABRICATED_TEST_ONLY')
        with self.assertRaises(ERRORS): m.project(d)
    def test_real_simulated_relabel_rejected(self):
        d=fixture(); d['fixture_kind']='REAL_PRIVATE_INPUT'
        with self.assertRaises(ERRORS): m.project(d)
    def test_synthetic_human_relabel_rejected(self):
        d=fixture();d['reviews'][-1].update(state='HUMAN_REVIEWED',reviewer='FABRICATED_TEST_ONLY')
        with self.assertRaises(ERRORS): m.project(d)
    def test_real_pending_never_emits_source_rows(self):
        self.assertEqual(m.export_projection(pending_real()),HOLD)
    def test_direct_public_schema_rejects_human_clearance(self):
        d=fixture('after-public.json');d['status']='HUMAN_CLEARED_METADATA_PREVIEW_NOT_PUBLISHED';d['review']['state']='HUMAN_REVIEWED'
        with self.assertRaises(ERRORS):m.validate_projection(d)
    def test_public_simulated_status_cannot_carry_human_review_state(self):
        d=fixture('after-public.json');d['review']['state']='HUMAN_REVIEWED'
        with self.assertRaises(ERRORS): m.validate_projection(d)
    def test_empty_hold_exact_bytes(self):
        self.assertEqual(m.validate_export_projection(m.hold_projection()),HOLD)
    def test_hold_cannot_carry_extra_limitations_text(self):
        d=m.hold_projection();d['limitations']=['TEST_PRIVATE_SENTINEL']
        with self.assertRaises(ERRORS): m.validate_export_projection(d)
    def test_hold_cannot_carry_private_source_list(self):
        d=m.hold_projection();d['sources']=fixture('after-public.json')['sources']
        with self.assertRaises(ERRORS): m.validate_export_projection(d)
    def test_before_fixture_exact_bytes(self):
        self.assertEqual(m.export_projection(fixture('before.json')),(FIX/'before-public.json').read_bytes())
    def test_after_fixture_exact_bytes(self):
        self.assertEqual(m.export_projection(fixture()),(FIX/'after-public.json').read_bytes())
    def test_dynamic_synthetic_projection_is_in_memory_only(self):
        d=fixture(); d['sources'][0]['observations'][-1]['url']='https://example.invalid/another-constructed-test'
        rebind(d)
        self.assertEqual(m.project(d)['status'],'SYNTHETIC_NOT_FOR_PUBLICATION')
        with self.assertRaises(ERRORS):m.export_projection(d)
    def test_relabelled_synthetic_cannot_export_arbitrary_id(self):
        d=fixture();d['sources'][0]['source_id']='FAKE_PRIVATE_IDENTIFIER';r=d['reviews'][-1];r['source_bindings']=m.bindings(d)
        # Also rewrite historical binding and disclosure references to demonstrate that self-consistent caller input is not authority.
        for r in d['reviews']:
            old=set(r['source_bindings'])-set(m.bindings(d))
            for id_ in old:
                r['source_bindings']['FAKE_PRIVATE_IDENTIFIER']=r['source_bindings'].pop(id_)
            for p in r['disclosures']:
                if p['source_id'] not in m.bindings(d):p['source_id']='FAKE_PRIVATE_IDENTIFIER'
        rebind(d)
        with self.assertRaises(ERRORS):m.export_projection(d)
    def test_forged_projection_even_with_synthetic_label_rejected(self):
        d=fixture('after-public.json');d['sources'][0]['current_url']='https://example.invalid/another-constructed-test'
        with self.assertRaises(ERRORS):m.validate_export_projection(d)
    def test_nonbinding_pending_real_projection_remains_hold(self):
        d=pending_real();d['dataset_revision']=999;d['input_sha256']='a'*64
        self.assertEqual(m.export_projection(d),HOLD)
    def test_duplicate_json_key_rejected(self):
        with self.assertRaises(ValueError): m.strict_json(b'{"fixture_kind":"REAL_PRIVATE_INPUT","fixture_kind":"SYNTHETIC"}')
    def test_non_json_numeric_constant_rejected(self):
        with self.assertRaises(ValueError):m.strict_json(b'{"x":NaN}')
    def test_genuine_fixture_serialization_safe(self):
        # Semantic identity, not caller file name or whitespace, is the output allowlist.
        self.assertEqual(m.export_projection(m.strict_json((FIX/'before.json').read_bytes())),(FIX/'before-public.json').read_bytes())
    def cli(self, raw):
        with tempfile.TemporaryDirectory() as name:
            p=Path(name); inp=p/'input.json'; out=p/'output.json'; private=p/'private.json'
            inp.write_bytes(raw);out.write_bytes(b'STALE_METADATA_PREVIEW')
            r=subprocess.run([sys.executable,str(m.ROOT/'scripts/research_integration_v018.py'),'--contract',str(inp),'--public-out',str(out),'--private-out',str(private)],capture_output=True,check=False)
            return r.returncode,out.read_bytes() if out.exists() else None,private.exists()
    def test_cli_fabricated_review_removes_stale_projection(self):
        code,output,priv=self.cli(m.canonical(fake_human()));self.assertEqual((code,output,priv),(2,None,False))
    def test_cli_direct_real_even_pending_rejected(self):
        code,output,priv=self.cli(m.canonical(pending_real()));self.assertEqual((code,output,priv),(2,None,False))
    def test_cli_relabelled_synthetic_arbitrary_url_rejected(self):
        d=fixture();d['sources'][0]['observations'][-1]['url']='https://example.invalid/arbitrary-constructed-test';rebind(d)
        self.assertEqual(self.cli(m.canonical(d)),(2,None,False))
    def test_cli_duplicate_json_removes_stale_projection(self):
        self.assertEqual(self.cli(b'{"fixture_kind":"REAL_PRIVATE_INPUT","fixture_kind":"SYNTHETIC"}'),(2,None,False))
    def test_cli_pinned_synthetic_file_can_replay(self):
        self.assertEqual(self.cli((FIX/'after.json').read_bytes()),(0,(FIX/'after-public.json').read_bytes(),True))
    def cli_paths(self, inp, private, out, extra=()):
        return subprocess.run([sys.executable,str(m.ROOT/'scripts/research_integration_v018.py'),
                               '--contract',str(inp),'--public-out',str(out),'--private-out',str(private),*extra],
                              capture_output=True,check=False)
    def test_private_output_hardlinked_to_input_rejected_without_overwrite(self):
        with tempfile.TemporaryDirectory() as name:
            p=Path(name);inp=p/'input.json';private=p/'private.json';out=p/'public.json'
            raw=(FIX/'after.json').read_bytes();inp.write_bytes(raw);os.link(inp,private);out.write_bytes(b'STALE')
            r=self.cli_paths(inp,private,out)
            self.assertEqual(r.returncode,2);self.assertEqual(inp.read_bytes(),raw);self.assertFalse(out.exists())
    def test_public_output_hardlinked_to_input_rejected_without_overwrite(self):
        with tempfile.TemporaryDirectory() as name:
            p=Path(name);inp=p/'input.json';private=p/'private.json';out=p/'public.json'
            raw=(FIX/'after.json').read_bytes();inp.write_bytes(raw);os.link(inp,out)
            r=self.cli_paths(inp,private,out)
            self.assertEqual(r.returncode,2);self.assertEqual(inp.read_bytes(),raw);self.assertEqual(out.read_bytes(),raw);self.assertFalse(private.exists())
    def test_private_and_public_hardlink_alias_rejected(self):
        with tempfile.TemporaryDirectory() as name:
            p=Path(name);inp=p/'input.json';private=p/'private.json';out=p/'public.json'
            inp.write_bytes((FIX/'after.json').read_bytes());private.write_bytes(b'PROTECTED');os.link(private,out)
            r=self.cli_paths(inp,private,out)
            self.assertEqual(r.returncode,2);self.assertEqual(private.read_bytes(),b'PROTECTED');self.assertEqual(out.read_bytes(),b'PROTECTED')
    def test_private_output_hardlinked_to_prior_contract_rejected(self):
        with tempfile.TemporaryDirectory() as name:
            p=Path(name);inp=p/'input.json';prior=p/'prior.json';private=p/'private.json';out=p/'public.json'
            inp.write_bytes((FIX/'revision-current.json').read_bytes());raw=(FIX/'revision-previous.json').read_bytes();prior.write_bytes(raw);os.link(prior,private);out.write_bytes(b'STALE')
            r=self.cli_paths(inp,private,out,('--previous-contract',str(prior),'--previous-sha256',hashlib.sha256(raw).hexdigest(),'--recorded-on','2026-10-22'))
            self.assertEqual(r.returncode,2);self.assertEqual(prior.read_bytes(),raw);self.assertFalse(out.exists())
    def test_existing_unrelated_hardlink_not_truncated_and_both_outputs_private_mode(self):
        with tempfile.TemporaryDirectory() as name:
            p=Path(name);inp=p/'input.json';other=p/'other.json';private=p/'private.json';out=p/'public.json'
            inp.write_bytes((FIX/'after.json').read_bytes());other.write_bytes(b'UNRELATED');os.link(other,private)
            r=self.cli_paths(inp,private,out)
            self.assertEqual(r.returncode,0);self.assertEqual(other.read_bytes(),b'UNRELATED')
            self.assertNotEqual(other.stat().st_ino,private.stat().st_ino);self.assertEqual(out.read_bytes(),(FIX/'after-public.json').read_bytes())
            self.assertEqual(stat.S_IMODE(private.stat().st_mode),0o600);self.assertEqual(stat.S_IMODE(out.stat().st_mode),0o600)
    def test_existing_unrelated_symlink_not_truncated(self):
        with tempfile.TemporaryDirectory() as name:
            p=Path(name);inp=p/'input.json';other=p/'other.json';private=p/'private.json';out=p/'public.json'
            inp.write_bytes((FIX/'after.json').read_bytes());other.write_bytes(b'UNRELATED');private.symlink_to(other)
            r=self.cli_paths(inp,private,out)
            self.assertEqual(r.returncode,0);self.assertEqual(other.read_bytes(),b'UNRELATED');self.assertFalse(private.is_symlink())
    def test_private_output_symlink_to_input_rejected(self):
        with tempfile.TemporaryDirectory() as name:
            p=Path(name);inp=p/'input.json';private=p/'private.json';out=p/'public.json'
            raw=(FIX/'after.json').read_bytes();inp.write_bytes(raw);private.symlink_to(inp);out.write_bytes(b'STALE')
            r=self.cli_paths(inp,private,out)
            self.assertEqual(r.returncode,2);self.assertEqual(inp.read_bytes(),raw);self.assertFalse(out.exists())
    def test_atomic_output_cleanup_after_replace_failure(self):
        with tempfile.TemporaryDirectory() as name:
            p=Path(name);out=p/'existing-directory';out.mkdir()
            with self.assertRaises(OSError):m.atomic_output(out,b'CONSTRUCTED')
            self.assertEqual(list(p.iterdir()),[out])
    def test_cli_public_output_symlink_entry_inside_repository_rejected(self):
        with tempfile.TemporaryDirectory() as name, tempfile.TemporaryDirectory(dir=m.ROOT) as inside:
            p=Path(name);inp=p/'input.json';private=p/'private.json';target=p/'target.json';out=Path(inside)/'public.json'
            inp.write_bytes((FIX/'after.json').read_bytes());target.write_bytes(b'PROTECTED');out.symlink_to(target)
            result=self.cli_paths(inp,private,out)
            self.assertEqual(result.returncode,2);self.assertTrue(out.is_symlink());self.assertEqual(target.read_bytes(),b'PROTECTED');self.assertFalse(private.exists())
    def test_cli_private_output_symlink_entry_inside_repository_rejected(self):
        with tempfile.TemporaryDirectory() as name, tempfile.TemporaryDirectory(dir=m.ROOT) as inside:
            p=Path(name);inp=p/'input.json';out=p/'public.json';target=p/'target.json';private=Path(inside)/'private.json'
            inp.write_bytes((FIX/'after.json').read_bytes());target.write_bytes(b'PROTECTED');private.symlink_to(target)
            result=self.cli_paths(inp,private,out)
            self.assertEqual(result.returncode,2);self.assertTrue(private.is_symlink());self.assertEqual(target.read_bytes(),b'PROTECTED');self.assertFalse(out.exists())
    def test_atomic_output_also_rejects_repo_symlink_entry(self):
        with tempfile.TemporaryDirectory() as name, tempfile.TemporaryDirectory(dir=m.ROOT) as inside:
            target=Path(name)/'target';target.write_bytes(b'PROTECTED');entry=Path(inside)/'out';entry.symlink_to(target)
            with self.assertRaises(ValueError):m.atomic_output(entry,b'CONSTRUCTED')
            self.assertTrue(entry.is_symlink());self.assertEqual(target.read_bytes(),b'PROTECTED')
    def test_atomic_output_rejects_external_symlink_to_repository(self):
        with tempfile.TemporaryDirectory() as outside, tempfile.TemporaryDirectory(dir=m.ROOT) as inside:
            target=Path(inside)/'target';target.write_bytes(b'PROTECTED');entry=Path(outside)/'out';entry.symlink_to(target)
            with self.assertRaises(ValueError):m.atomic_output(entry,b'CONSTRUCTED')
            self.assertTrue(entry.is_symlink());self.assertEqual(target.read_bytes(),b'PROTECTED')
    def test_promotion_guards_hold_even_for_simulated_export(self):
        d=json.loads(m.export_projection(fixture()));self.assertFalse(any(d['promotion_guards'].values()));self.assertEqual(d['question_status'],'UNRESOLVED')

if __name__=='__main__':unittest.main()
