# GASJ Tools – MVP

Backend for a tools portal running on Ubuntu (Linode):

- `gateway`: API gateway on port 4000
- `text-tools-service`: summarizer service that calls OpenAI

## Local dev

```bash
cd gateway
npm install
npm run dev    # runs on :4000

cd ../services/text-tools-service
npm install
npm run dev    # runs on :4100


