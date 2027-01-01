// Weir service worker. It only shows push notifications and opens Weir when one is tapped: on the email the notification was about, in the mailbox it arrived in. It caches nothing.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = {}; }
  if (d.test) {
    e.waitUntil((async () => {
      const all = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
      all.forEach((c) => { try { c.postMessage({ type: "push-ack", id: d.test }); } catch (err) {} });
      await self.registration.showNotification("Weir", { body: "Checking notifications", tag: "launch-test", silent: true, icon: "weir-mail-192.png", badge: "weir-mail-192.png" });
      const n = await self.registration.getNotifications({ tag: "launch-test" });
      n.forEach((x) => x.close());
    })());
    return;
  }
  e.waitUntil(self.registration.showNotification(d.title || "Weir", {
    body: typeof d.body === "string" ? d.body : "Open Weir",
    tag: d.tag || undefined,
    silent: d.silent === true,
    icon: "weir-mail-192.png",
    badge: "weir-mail-192.png",
    data: { box: typeof d.box === "string" ? d.box : "", msg: typeof d.msg === "string" ? d.msg : "" }
  }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const { box = "", msg = "" } = e.notification.data || {};
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of all) {
      try { await c.focus(); c.postMessage({ type: "push-open", open: "emailbox", box, msg }); return; } catch (err) {}
    }
    await self.clients.openWindow("/" + (box ? "?open=emailbox&box=" + encodeURIComponent(box) + (msg ? "&msg=" + encodeURIComponent(msg) : "") : ""));
  })());
});
