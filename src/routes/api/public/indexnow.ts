import { createFileRoute } from "@tanstack/react-router";

const HOST = "wooniche.com";
const KEY = "c7e48b3f2a1d6e9a0c2e5b7f1d4a8e3c";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const DEFAULT_URLS = [
  `https://${HOST}/`,
  `https://${HOST}/articles`,
  `https://${HOST}/lexicon`,
  `https://${HOST}/download`,
  `https://${HOST}/about`,
  `https://${HOST}/sitemap.xml`,
];

export const Route = createFileRoute("/api/public/indexnow")({
  server: {
    handlers: {
      GET: async () => {
        return Response.json({
          ok: true,
          endpoint: "IndexNow Edge Proxy",
          host: HOST,
          keyLocation: KEY_LOCATION,
        });
      },
      POST: async ({ request }) => {
        try {
          const body = (await request.json().catch(() => ({}))) as {
            urlList?: string[];
          };

          let urlList =
            Array.isArray(body.urlList) && body.urlList.length > 0
              ? body.urlList.filter(
                  (u): u is string => typeof u === "string" && u.startsWith("http")
                )
              : DEFAULT_URLS;

          // Deduplicate
          urlList = Array.from(new Set(urlList));

          // IndexNow allows chunks of up to 10,000 URLs, 500 per batch is optimal
          const chunkSize = 500;
          let successBatches = 0;
          const totalBatches = Math.ceil(urlList.length / chunkSize);
          let lastStatus = 200;

          for (let i = 0; i < urlList.length; i += chunkSize) {
            const chunk = urlList.slice(i, i + chunkSize);
            const payload = {
              host: HOST,
              key: KEY,
              keyLocation: KEY_LOCATION,
              urlList: chunk,
            };

            const res = await fetch("https://www.bing.com/indexnow", {
              method: "POST",
              headers: {
                "Content-Type": "application/json; charset=utf-8",
              },
              body: JSON.stringify(payload),
            });

            lastStatus = res.status;
            if (res.status === 200 || res.status === 202) {
              successBatches++;
            }
          }

          if (successBatches > 0) {
            return Response.json({
              ok: true,
              status: lastStatus,
              count: urlList.length,
              batches: totalBatches,
              message: "IndexNow submission succeeded",
            });
          } else {
            return Response.json(
              {
                ok: false,
                status: lastStatus,
                count: urlList.length,
                message: `IndexNow submission returned status ${lastStatus}`,
              },
              { status: 502 }
            );
          }
        } catch (err: any) {
          return Response.json(
            { ok: false, error: err?.message || String(err) },
            { status: 500 }
          );
        }
      },
    },
  },
});
