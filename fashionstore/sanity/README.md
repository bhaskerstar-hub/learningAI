# Sanity CMS setup

1. Create a project at [sanity.io](https://www.sanity.io) and note the **Project ID** and **Dataset** (e.g. `production`).

2. In `fashion-store`, create `.env.local` with:
   ```
   NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
   NEXT_PUBLIC_SANITY_DATASET=production
   ```

3. To use the Sanity Studio (admin UI) in this repo, from `fashion-store` run:
   ```bash
   npm create sanity@latest -- --project-id YOUR_ID --dataset production
   ```
   When prompted, choose "Clean project" and then add the schemas from `sanity/schemas/` to the new studio's `sanity.config.ts` (or link this folder).

4. Alternatively, deploy Sanity Studio separately and add the same schema types there. The Next.js app will fetch content via the Sanity HTTP API using the env vars.

5. Until `NEXT_PUBLIC_SANITY_PROJECT_ID` is set, the app uses **mock data** so you can run and develop without a CMS.
