import { members } from '@wix/members';
import type { APIRoute } from 'astro';

export const POST: APIRoute = async ({ request, url }) => {
  if (request.headers.get('origin') !== url.origin) {
    return new Response(JSON.stringify({ ok: false, error: 'origin' }), { status: 403, headers: { 'Content-Type': 'application/json' } });
  }
  let payload: { phone?: unknown } | null = null;
  try { payload = await request.json(); } catch { /* invalid input */ }
  const digits = String(payload?.phone || '').replace(/[^0-9]/g, '');
  if (digits.length < 10 || digits.length > 15) {
    return new Response(JSON.stringify({ ok: false, error: 'phone' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
  }
  try {
    const member = (await members.getCurrentMember({ fieldsets: ['FULL'] })).member;
    if (!member?._id) return new Response(JSON.stringify({ ok: false, error: 'login' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
    const phones = Array.isArray(member.contact?.phones) ? member.contact.phones : [];
    const phone = '+' + digits;
    await members.updateMember(member._id, { contact: { phones: [...new Set([...phones, phone])] } });
    return new Response(JSON.stringify({ ok: true }), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
  } catch (error) {
    console.error('member phone update failed', error);
    return new Response(JSON.stringify({ ok: false, error: 'server' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
};
