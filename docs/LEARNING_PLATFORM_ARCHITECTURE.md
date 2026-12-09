# NuraSkills shared learning platform architecture

## Product contract

Roadmaps and Learning Paths are two views over the same canonical curriculum and the same student progress records. They must never maintain separate completion flags.

- **Roadmaps** expose the concept graph: offering → topic → subtopic → lesson/concept/exercise/assessment/project.
- **Learning Paths** sequence references to those same curriculum nodes into role- or goal-oriented journeys.
- Every curriculum node has a stable `source_key`, rich structured `content`, objectives, prerequisites, estimated time, difficulty and ordering.
- A student can start from either surface. Updating a node from either surface updates the same `user_learning_progress` row.
- Path enrollment and current position are separate from mastery of an individual node.
- Assessment and exercise attempts are append-only records; progress is the current aggregate state.

## Database model

The Supabase migration `supabase/migrations/202612090001_shared_curriculum_progress.sql` creates:

| Table | Purpose |
|---|---|
| `user_profiles` | Student profile linked to Supabase Auth |
| `curriculum_offerings` | Top-level engineering domains and role offerings |
| `curriculum_nodes` | Nested topic, subtopic, lesson, concept, exercise, assessment and project nodes |
| `learning_paths` | Goal-oriented learning journeys |
| `learning_path_items` | Ordered references to canonical curriculum nodes |
| `learning_path_enrollments` | Student enrollment and resume position |
| `user_learning_progress` | Single source of truth for node progress across both experiences |
| `learning_attempts` | Quiz, exercise, assessment and project attempts, scores and feedback |
| `learning_activity_events` | Auditable learning activity timeline |

## Granular progress rules

- Status values: `not_started`, `in_progress`, `completed`, `needs_revision`.
- Lessons and concepts can be marked complete independently.
- Exercises and assessments retain attempts, score and feedback; passing criteria are attached to curriculum content and determine completion.
- A parent node's progress is derived from its required published children. Do not store an independent parent completion flag that can drift.
- Offering and topic percentages are calculated from required descendants; path percentages are calculated from required path items.
- `time_spent_seconds`, `last_activity_at`, `started_at` and `completed_at` support resume and activity history.
- Use the authenticated user's ID from the verified Supabase session; never accept a user ID supplied by the browser as authority.

## Identity, security and synchronization

- Supabase Auth provides email/password and email OTP/magic-link sign-in.
- The auth trigger creates a profile.
- Row Level Security is enabled on all user-owned records. Students can read/write only their own progress, attempts, enrollments and profile.
- Published curriculum is readable without sign-in; saving progress and enrolling require sign-in.
- The frontend uses the Supabase publishable/anon key only. A service-role key must never be shipped to the browser.
- Supabase Postgres is the canonical store. The same account can resume on another browser/device after authentication.
- Offline-first queueing can be added later; the first release should clearly show save/sync state and retry failed writes.

## Curriculum authoring contract

Use stable IDs rather than array positions or display names. Example source keys:

- `offering:ai`
- `topic:ai:prompt-engineering`
- `subtopic:ai:prompt-engineering:system-prompts`
- `lesson:ai:prompt-engineering:system-prompts:message-roles`

The `content` JSON document should be authored per node type. A detailed lesson should include:
1. Plain-language definition and why it matters.
2. Prerequisites and learning objectives.
3. Conceptual explanation and terminology.
4. Architecture, workflow or step-by-step mechanics.
5. Worked examples and code where relevant.
6. Common mistakes, trade-offs and best practices.
7. Hands-on exercise with acceptance criteria.
8. Knowledge check / assessment and passing threshold.
9. Further reading with verified links.

## Rollout sequence

1. Provision and connect the Supabase project; apply the migration.
2. Configure auth providers and allowed redirect URLs for the GitHub Pages origin.
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to GitHub Actions build secrets.
4. Import every existing offering and roadmap module using stable source keys; validate counts and parent relationships.
5. Author detailed topic/subtopic lesson content in batches, review it, then publish it.
6. Add Supabase client, auth screens, protected progress actions, and a student dashboard.
7. Add cross-surface progress UI to Roadmaps and Learning Paths and verify updates from two devices.

## Important limitation

The existing GitHub Pages app is a static frontend. Cloud accounts and synchronization cannot work until a Supabase project is connected, its schema is applied, auth redirect settings are configured, and the public frontend environment variables are supplied. Do not ship a fake login or silently fall back to local-only progress while presenting it as cloud sync.
