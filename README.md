# acme-orders

A small demo repo for [faf-cli](https://github.com/Wolfe-Jam/faf-cli): an Express orders API over PostgreSQL.

The faf-cli README GIF is a real run of `bunx faf` on this repo. faf read the code and scored it 47%, then the interview took it to ✪ Trophy 100%. The [`project.faf`](project.faf) here is the file that run wrote ([IANA-registered](https://www.iana.org/assignments/media-types/application/vnd.faf+yaml)), and `.faf-dna` keeps its first score.

Check both scores yourself:

```bash
# the code alone, no install: 47%, where the GIF starts
bunx faf git https://github.com/Wolfe-Jam/acme-orders

# the committed project.faf, with the answers: ✪ Trophy 100%
git clone https://github.com/Wolfe-Jam/acme-orders && cd acme-orders
bunx faf score
```
