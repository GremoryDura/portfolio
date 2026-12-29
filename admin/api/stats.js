// GET /api/stats?place=123&invite=abc  ->  { visits, members } (null if unavailable)
async function getJson(url) {
  const r = await fetch(url, { signal: AbortSignal.timeout(5000) });
  if (!r.ok) throw new Error(r.status + " " + url);
  return r.json();
}

module.exports = async (req, res) => {
  const place = String(req.query.place || "");
  const invite = String(req.query.invite || "");
  let visits = null, members = null;

  await Promise.all([
    (async () => {
      if (!/^\d{1,20}$/.test(place)) return;
      const { universeId } = await getJson(`https://apis.roblox.com/universes/v1/places/${place}/universe`);
      const game = await getJson(`https://games.roblox.com/v1/games?universeIds=${universeId}`);
      visits = game.data?.[0]?.visits ?? null;
    })().catch(e => console.warn(e.message)),
    (async () => {
      if (!/^[\w-]{2,40}$/.test(invite)) return;
      const data = await getJson(`https://discord.com/api/v10/invites/${invite}?with_counts=true`);
      members = data.approximate_member_count ?? null;
    })().catch(e => console.warn(e.message)),
  ]);

  // Vercel caches the answer so Roblox and Discord aren't hit on every page view
  const ok = visits !== null || members !== null;
  res.setHeader("Cache-Control", `s-maxage=${ok ? 300 : 30}, stale-while-revalidate=600`);
  res.status(200).json({ visits, members });
};
