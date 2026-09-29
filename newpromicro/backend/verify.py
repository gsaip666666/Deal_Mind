from fastapi.testclient import TestClient
from backend.app.main import app

client = TestClient(app)

# 1. Health check
res = client.get('/health')
assert res.status_code == 200, f'Health failed: {res.text}'
print('[OK] Health check passed')

# 2. Hindsight Connection Status Endpoint
res = client.get('/api/hindsight/status')
assert res.status_code == 200
hs_data = res.json()
assert 'status' in hs_data and 'memories_count' in hs_data
print(f"[OK] Hindsight Status API passed (status: {hs_data['status']}, {hs_data['memories_count']} memories)")

# 3. Deals endpoint
res = client.get('/api/v1/deals')
assert res.status_code == 200
data = res.json()
assert data['total_deals'] > 0, 'No deals found'
print(f"[OK] Deals API passed ({data['total_deals']} deals, ${data['total_pipeline']:,.0f} pipeline)")

# 4. Flagship Prepare Meeting
res = client.post('/api/v1/deals/1/prepare-meeting')
assert res.status_code == 200
brief = res.json()['brief']
assert 'objective' in brief and 'memory_sources' in brief
print(f"[OK] Flagship Prepare Meeting passed ({len(brief['memory_sources'])} memory sources cited)")

# 5. Similar Deals
res = client.get('/api/deals/1/similar')
assert res.status_code == 200
sim_data = res.json()
assert 'similar_deals' in sim_data
print(f"[OK] Similar Deals API passed ({len(sim_data['similar_deals'])} matches found)")

# 6. Deal Pulse
res = client.get('/api/deals/1/pulse')
assert res.status_code == 200
pulse_data = res.json()
assert 'momentum' in pulse_data and 'transparent_calculation' in pulse_data
print(f"[OK] Deal Pulse API passed (momentum: {pulse_data['momentum']})")

# 7. Deal Autopsy
res = client.post('/api/deals/1/autopsy', json={
    'main_objection': 'Pricing',
    'strategy_used': 'ROI justification',
    'outcome': 'Won',
    'influencing_factors': 'Quantified savings of $240k',
    'remember': 'ROI explanation effective for enterprise pricing'
})
assert res.status_code == 200
autopsy_res = res.json()
assert autopsy_res['status'] == 'success'
print(f"[OK] Deal Autopsy passed (Lesson retained: {autopsy_res['synthesized_lesson'][:50]}...)")

# 8. Note Extraction
res = client.post('/api/v1/meetings/extract-notes', json={'deal_id': 1, 'notes': 'Sarah said pricing is too high.'})
assert res.status_code == 200
ext = res.json()['extracted']
assert ext['objection'] == 'Pricing'
print('[OK] Note Extraction passed')

# 9. Memory Search & Activity
res = client.get('/api/v1/memory?query=pricing')
assert res.status_code == 200
mem_count = res.json()['total']
assert mem_count > 0
print(f'[OK] Memory Explorer passed ({mem_count} pricing memories)')

res = client.get('/api/memory-activity')
assert res.status_code == 200
act_data = res.json()
assert 'total_memories' in act_data
print(f"[OK] Memory Activity API passed ({act_data['total_memories']} total memories)")

# 10. Frontend Static Route
res = client.get('/')
assert res.status_code == 200 and 'DealMind' in res.text
print('[OK] Frontend UI bundle served successfully')

print('\n>>> ALL 10 AUTOMATED VERIFICATION TESTS PASSED SUCCESSFULLY! <<<')
