# Investigation Workbench

A customer describes a bitcoin transfer as an investment. What can a reviewer establish from the available records? What still needs a conversation?

Three fictional AML cases each follow a transfer through an alert, three evidence sources, a summary, a cited draft and a human review. Play the sequence or select any node. Select a citation in the draft to revisit the observation. The last step accepts a question, never a filing decision.

## Run locally

Use Node.js 22 or newer. No install, API key or external services required.

    node --test
    node server.js

Open http://127.0.0.1:8793/. On a phone, swipe the diagram horizontally. Fit shows the whole graph. Select + to zoom back in.

## Scope

The case and draft are fictional fixtures in case.js. The browser renders an SVG graph with HTML buttons. It simulates orchestration, without calling an LLM, n8n, blockchain service or account system. Notes live only in the current page. Do not enter real customer information.

This is an educational prototype, not a reproduction of any employer’s software or a production monitoring, legal decision or reporting system.

## License

MIT

## Compare scenarios

Switch between a possible investment scam, self-custody and disputed access. The first two share the same transfer amount but differ in supporting records. Notes are separate for each example and disappear on reload. The last step includes U.S. suspicious activity report (SAR) review context, with no real records or filing functions.

- [31 CFR § 1022.320 — reporting and confidentiality for U.S. money services businesses](https://www.ecfr.gov/current/title-31/subtitle-B/chapter-X/part-1022/subpart-C/section-1022.320)
- [FinCEN elder financial exploitation advisory, pp. 12–13](https://www.fincen.gov/system/files/advisory/2022-06-15/FinCEN%20Advisory%20Elder%20Financial%20Exploitation%20FINAL%20508.pdf#page=12)
